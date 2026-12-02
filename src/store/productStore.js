import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "../config/supabaseClient";
import { mapProductFromDb, mapProductToDb } from "../utils/supabaseMappers";
import productSeedData from "../db/products.json";

const isUuid = (id) =>
  typeof id === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

export const useProductStore = create(
  persist(
    (set, get) => ({
      productInfo: productSeedData,
      selectedProduct: null,
      isLoading: false,
      hasFetched: false,
      error: null,

      fetchProducts: async () => {
        set({ isLoading: true, error: null });
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("is_deleted", false)
          .order("created_at", { ascending: false });

        if (error) {
          const fallback = get().productInfo.length
            ? get().productInfo
            : productSeedData;
          set({
            productInfo: fallback,
            isLoading: false,
            hasFetched: true,
            error: error.message,
          });
          return fallback;
        }

        const mapped = (data || []).map(mapProductFromDb);
        const nextList = mapped.length > 0 ? mapped : get().productInfo;
        set({ productInfo: nextList, isLoading: false, hasFetched: true });
        return nextList;
      },

      getProductById: (productId) => {
        const product = get().productInfo.find((item) => item.id === productId);
        set({ selectedProduct: product || null });
        return product;
      },

      addProduct: async (newProduct) => {
        try {
          const { data, error } = await supabase
            .from("products")
            .insert(mapProductToDb(newProduct))
            .select()
            .single();

          if (!error && data) {
            const created = mapProductFromDb(data);
            set({ productInfo: [created, ...get().productInfo] });
            return created;
          }
        } catch {
          // Fall back to local persisted store
        }

        const localCreated = {
          id: `PRD-${Date.now()}`,
          status: "Active",
          currency: "INR",
          isDeleted: false,
          ...newProduct,
        };
        set({ productInfo: [localCreated, ...get().productInfo] });
        return localCreated;
      },

      updateProduct: async (productId, updatedData) => {
        let updatedRecord = null;
        if (isUuid(productId)) {
          try {
            const { data, error } = await supabase
              .from("products")
              .update(mapProductToDb(updatedData, true))
              .eq("id", productId)
              .select()
              .single();
            if (!error && data) updatedRecord = mapProductFromDb(data);
          } catch {
            // Fall back to local update
          }
        }

        set({
          productInfo: get().productInfo.map((product) =>
            product.id === productId
              ? updatedRecord || { ...product, ...updatedData }
              : product,
          ),
        });
      },

      deleteProduct: async (productId) => {
        if (isUuid(productId)) {
          try {
            await supabase
              .from("products")
              .update({
                is_deleted: true,
                deleted_at: new Date().toISOString(),
              })
              .eq("id", productId);
          } catch {
            // Continue with local state removal
          }
        }

        set({
          productInfo: get().productInfo.filter(
            (product) => product.id !== productId,
          ),
          selectedProduct:
            get().selectedProduct?.id === productId
              ? null
              : get().selectedProduct,
        });
      },

      clearSelectedProduct: () => {
        set({ selectedProduct: null });
      },

      resetToSeedData: () => {
        set({
          productInfo: productSeedData,
          selectedProduct: null,
          hasFetched: false,
          error: null,
        });
      },
    }),
    {
      name: "productData",
      partialize: (state) => ({ productInfo: state.productInfo }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...(persistedState || {}),
      }),
    },
  ),
);
