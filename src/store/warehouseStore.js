import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "../config/supabaseClient";
import {
  mapWarehouseFromDb,
  mapWarehouseToDb,
} from "../utils/supabaseMappers";
import warehouseSeedData from "../db/warehouse.json";

const isUuid = (id) =>
  typeof id === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

export const useWarehouseStore = create(
  persist(
    (set, get) => ({
      warehouseList: warehouseSeedData,
      selectedWarehouse: null,
      isLoading: false,
      hasFetched: false,
      error: null,

      fetchWarehouses: async () => {
        set({ isLoading: true, error: null });
        const { data, error } = await supabase
          .from("warehouses")
          .select("*")
          .eq("is_deleted", false)
          .order("created_at", { ascending: false });

        if (error) {
          const fallback = get().warehouseList.length
            ? get().warehouseList
            : warehouseSeedData;
          set({
            warehouseList: fallback,
            isLoading: false,
            hasFetched: true,
            error: error.message,
          });
          return fallback;
        }

        const mapped = (data || []).map(mapWarehouseFromDb);
        const nextList = mapped.length > 0 ? mapped : get().warehouseList;
        set({ warehouseList: nextList, isLoading: false, hasFetched: true });
        return nextList;
      },

      getWarehouseByCode: (warehouseId) => {
        const warehouse = get().warehouseList.find(
          (item) => item.id === warehouseId,
        );
        set({ selectedWarehouse: warehouse || null });
        return warehouse;
      },

      getWarehousesByCompanyId: (companyId) => {
        return get().warehouseList.filter(
          (warehouse) => warehouse.companyId === companyId,
        );
      },

      addWarehouse: async (newWarehouse) => {
        try {
          const { data, error } = await supabase
            .from("warehouses")
            .insert(mapWarehouseToDb(newWarehouse))
            .select()
            .single();

          if (!error && data) {
            const created = mapWarehouseFromDb(data);
            set({ warehouseList: [created, ...get().warehouseList] });
            return created;
          }
        } catch {
          // Fall back to local persisted store
        }

        const localCreated = {
          id: `WH-${Date.now()}`,
          status: "Active",
          isDeleted: false,
          ...newWarehouse,
        };
        set({ warehouseList: [localCreated, ...get().warehouseList] });
        return localCreated;
      },

      updateWarehouse: async (warehouseId, updatedData) => {
        let updatedRecord = null;
        if (isUuid(warehouseId)) {
          try {
            const { data, error } = await supabase
              .from("warehouses")
              .update(mapWarehouseToDb(updatedData, true))
              .eq("id", warehouseId)
              .select()
              .single();
            if (!error && data) updatedRecord = mapWarehouseFromDb(data);
          } catch {
            // Fall back to local update
          }
        }

        set({
          warehouseList: get().warehouseList.map((warehouse) =>
            warehouse.id === warehouseId
              ? updatedRecord || { ...warehouse, ...updatedData }
              : warehouse,
          ),
        });
      },

      deleteWarehouse: async (warehouseId) => {
        if (isUuid(warehouseId)) {
          try {
            await supabase
              .from("warehouses")
              .update({
                is_deleted: true,
                deleted_at: new Date().toISOString(),
              })
              .eq("id", warehouseId);
          } catch {
            // Continue with local state removal
          }
        }

        set({
          warehouseList: get().warehouseList.filter(
            (warehouse) => warehouse.id !== warehouseId,
          ),
          selectedWarehouse:
            get().selectedWarehouse?.id === warehouseId
              ? null
              : get().selectedWarehouse,
        });
      },

      clearSelectedWarehouse: () => {
        set({ selectedWarehouse: null });
      },

      resetToSeedData: () => {
        set({
          warehouseList: warehouseSeedData,
          selectedWarehouse: null,
          hasFetched: false,
          error: null,
        });
      },
    }),
    {
      name: "warehouseData",
      partialize: (state) => ({ warehouseList: state.warehouseList }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...(persistedState || {}),
      }),
    },
  ),
);
