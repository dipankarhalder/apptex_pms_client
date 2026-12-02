import { create } from "zustand";
import { persist } from "zustand/middleware";

import contactsData from "../../db/pms/contacts.json";
import dealsData from "../../db/pms/deals.json";
import activitiesData from "../../db/pms/activities.json";
import vendorsData from "../../db/pms/vendors.json";
import suppliersData from "../../db/pms/suppliers.json";
import trackingsData from "../../db/pms/trackings.json";
import tasksData from "../../db/pms/tasks.json";
import assetsData from "../../db/pms/assets.json";
import reportsData from "../../db/pms/reports.json";
import schedulesData from "../../db/pms/schedules.json";
import teamsData from "../../db/pms/teams.json";
import clientsData from "../../db/pms/clients.json";
import invoicesData from "../../db/pms/invoices.json";
import onboardData from "../../db/pms/onboard.json";
import membersData from "../../db/pms/members.json";
import salariesData from "../../db/pms/salaries.json";
import attendancesData from "../../db/pms/attendances.json";
import resourceReportsData from "../../db/pms/resourceReports.json";
import notificationsData from "../../db/pms/notifications.json";

const createPmsStore = (storageKey, seedData) =>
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
                : `PMS-${Date.now()}`),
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

export const usePmsContactStore = createPmsStore("pmsContactsData", contactsData);
export const usePmsDealStore = createPmsStore("pmsDealsData", dealsData);
export const usePmsActivityStore = createPmsStore("pmsActivitiesData", activitiesData);
export const usePmsVendorStore = createPmsStore("pmsVendorsData", vendorsData);
export const usePmsSupplierStore = createPmsStore("pmsSuppliersData", suppliersData);
export const usePmsTrackingStore = createPmsStore("pmsTrackingsData", trackingsData);
export const usePmsTaskStore = createPmsStore("pmsTasksData", tasksData);
export const usePmsAssetStore = createPmsStore("pmsAssetsData", assetsData);
export const usePmsReportStore = createPmsStore("pmsReportsData", reportsData);
export const usePmsScheduleStore = createPmsStore("pmsSchedulesData", schedulesData);
export const usePmsTeamStore = createPmsStore("pmsTeamsData", teamsData);
export const usePmsClientStore = createPmsStore("pmsClientsData", clientsData);
export const usePmsInvoiceStore = createPmsStore("pmsInvoicesData", invoicesData);
export const usePmsOnboardStore = createPmsStore("pmsOnboardData", onboardData);
export const usePmsMemberStore = createPmsStore("pmsMembersData", membersData);
export const usePmsSalaryStore = createPmsStore("pmsSalariesData", salariesData);
export const usePmsAttendanceStore = createPmsStore("pmsAttendancesData", attendancesData);
export const usePmsResourceReportStore = createPmsStore("pmsResourceReportsData", resourceReportsData);
export const usePmsNotificationStore = createPmsStore("pmsNotificationsData", notificationsData);
