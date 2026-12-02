import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "../config/supabaseClient";
import { mapStatusFromDb, mapStatusToDb } from "../utils/supabaseMappers";
import statusSeedData from "../db/status.json";

const isUuid = (id) =>
  typeof id === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

export const useStatusStore = create(
  persist(
    (set, get) => ({
      statusList: statusSeedData,
      selectedStatus: null,
      isLoading: false,
      hasFetched: false,
      error: null,

      fetchStatuses: async () => {
        set({ isLoading: true, error: null });
        const { data, error } = await supabase
          .from("statuses")
          .select("*")
          .eq("is_deleted", false)
          .order("created_at", { ascending: false });

        if (error) {
          const fallback = get().statusList.length
            ? get().statusList
            : statusSeedData;
          set({
            statusList: fallback,
            isLoading: false,
            hasFetched: true,
            error: error.message,
          });
          return fallback;
        }

        const mapped = (data || []).map(mapStatusFromDb);
        const nextList = mapped.length > 0 ? mapped : get().statusList;
        set({ statusList: nextList, isLoading: false, hasFetched: true });
        return nextList;
      },

      getStatusById: (statusId) => {
        const status = get().statusList.find((item) => item.id === statusId);
        set({ selectedStatus: status || null });
        return status;
      },

      getStatusByCode: (code) => {
        return get().statusList.find((item) => item.code === code) || null;
      },

      getStatusesByGroup: (groupKey) => {
        return get().statusList.filter(
          (item) => item.groupKey === groupKey && !item.isDeleted,
        );
      },

      addStatus: async (newStatus) => {
        try {
          const { data, error } = await supabase
            .from("statuses")
            .insert(mapStatusToDb(newStatus))
            .select()
            .single();

          if (!error && data) {
            const created = mapStatusFromDb(data);
            set({ statusList: [created, ...get().statusList] });
            return created;
          }
        } catch {
          // Fall back to local persisted store
        }

        const localCreated = {
          id: `STS-${Date.now()}`,
          isDeleted: false,
          ...newStatus,
        };
        set({ statusList: [localCreated, ...get().statusList] });
        return localCreated;
      },

      updateStatus: async (statusId, updatedData) => {
        let updatedRecord = null;
        if (isUuid(statusId)) {
          try {
            const { data, error } = await supabase
              .from("statuses")
              .update(mapStatusToDb(updatedData, true))
              .eq("id", statusId)
              .select()
              .single();
            if (!error && data) updatedRecord = mapStatusFromDb(data);
          } catch {
            // Fall back to local update
          }
        }

        set({
          statusList: get().statusList.map((status) =>
            status.id === statusId
              ? updatedRecord || { ...status, ...updatedData }
              : status,
          ),
        });
      },

      deleteStatus: async (statusId) => {
        if (isUuid(statusId)) {
          try {
            await supabase
              .from("statuses")
              .update({
                is_deleted: true,
                deleted_at: new Date().toISOString(),
              })
              .eq("id", statusId);
          } catch {
            // Continue with local state removal
          }
        }

        set({
          statusList: get().statusList.filter(
            (status) => status.id !== statusId,
          ),
          selectedStatus:
            get().selectedStatus?.id === statusId ? null : get().selectedStatus,
        });
      },

      clearSelectedStatus: () => {
        set({ selectedStatus: null });
      },

      resetToSeedData: () => {
        set({
          statusList: statusSeedData,
          selectedStatus: null,
          hasFetched: false,
          error: null,
        });
      },
    }),
    {
      name: "statusData",
      partialize: (state) => ({ statusList: state.statusList }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...(persistedState || {}),
      }),
    },
  ),
);
