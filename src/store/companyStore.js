import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "../config/supabaseClient";
import { mapCompanyFromDb, mapCompanyToDb } from "../utils/supabaseMappers";
import companySeedData from "../db/company.json";

const isUuid = (id) =>
  typeof id === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

export const useCompanyStore = create(
  persist(
    (set, get) => ({
      companyInfo: companySeedData,
      selectedCompany: null,
      isLoading: false,
      hasFetched: false,
      error: null,

      fetchCompanies: async () => {
        set({ isLoading: true, error: null });
        const { data, error } = await supabase
          .from("companies")
          .select("*")
          .eq("is_deleted", false)
          .order("created_at", { ascending: false });

        if (error) {
          const fallback = get().companyInfo.length
            ? get().companyInfo
            : companySeedData;
          set({
            companyInfo: fallback,
            isLoading: false,
            hasFetched: true,
            error: error.message,
          });
          return fallback;
        }

        const mapped = (data || []).map(mapCompanyFromDb);
        const nextList = mapped.length > 0 ? mapped : get().companyInfo;
        set({ companyInfo: nextList, isLoading: false, hasFetched: true });
        return nextList;
      },

      getCompanyById: (companyCode) => {
        const company = get().companyInfo.find(
          (item) => item.id === companyCode,
        );
        set({ selectedCompany: company || null });
        return company;
      },

      addCompany: async (newCompany) => {
        try {
          const { data, error } = await supabase
            .from("companies")
            .insert(mapCompanyToDb(newCompany))
            .select()
            .single();

          if (!error && data) {
            const created = mapCompanyFromDb(data);
            set({ companyInfo: [created, ...get().companyInfo] });
            return created;
          }
        } catch {
          // Fall back to local persisted store
        }

        const localCreated = {
          id: `CMP-${Date.now()}`,
          status: "Active",
          isDeleted: false,
          ...newCompany,
        };
        set({ companyInfo: [localCreated, ...get().companyInfo] });
        return localCreated;
      },

      updateCompany: async (companyId, updatedData) => {
        let updatedRecord = null;
        if (isUuid(companyId)) {
          try {
            const { data, error } = await supabase
              .from("companies")
              .update(mapCompanyToDb(updatedData, true))
              .eq("id", companyId)
              .select()
              .single();
            if (!error && data) updatedRecord = mapCompanyFromDb(data);
          } catch {
            // Fall back to local update
          }
        }

        set({
          companyInfo: get().companyInfo.map((company) =>
            company.id === companyId
              ? updatedRecord || { ...company, ...updatedData }
              : company,
          ),
        });
      },

      deleteCompany: async (companyId) => {
        if (isUuid(companyId)) {
          try {
            await supabase
              .from("companies")
              .update({
                is_deleted: true,
                deleted_at: new Date().toISOString(),
              })
              .eq("id", companyId);
          } catch {
            // Continue with local state removal
          }
        }

        set({
          companyInfo: get().companyInfo.filter(
            (company) => company.id !== companyId,
          ),
          selectedCompany:
            get().selectedCompany?.id === companyId
              ? null
              : get().selectedCompany,
        });
      },

      clearSelectedCompany: () => {
        set({ selectedCompany: null });
      },

      resetToSeedData: () => {
        set({
          companyInfo: companySeedData,
          selectedCompany: null,
          hasFetched: false,
          error: null,
        });
      },
    }),
    {
      name: "companyData",
      partialize: (state) => ({ companyInfo: state.companyInfo }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...(persistedState || {}),
      }),
    },
  ),
);
