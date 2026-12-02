import { create } from "zustand";
import { persist } from "zustand/middleware";

export const createCollectionStore = (storageKey, seedData, idPrefix = "REC") =>
  create(
    persist(
      (set, get) => ({
        items: seedData || [],
        add: (newItem) => {
          const itemWithId = {
            id:
              newItem.id ||
              (typeof crypto !== "undefined" && crypto.randomUUID
                ? crypto.randomUUID()
                : `${idPrefix}-${Date.now()}`),
            ...newItem,
          };
          set({ items: [itemWithId, ...get().items] });
          return itemWithId;
        },
        update: (id, updatedData) =>
          set({
            items: get().items.map((item) =>
              item.id === id ? { ...item, ...updatedData } : item,
            ),
          }),
        remove: (id) =>
          set({ items: get().items.filter((item) => item.id !== id) }),
        resetToSeedData: () => set({ items: seedData || [] }),
      }),
      {
        name: storageKey,
        merge: (persistedState, currentState) =>
          persistedState ?? currentState,
      },
    ),
  );
