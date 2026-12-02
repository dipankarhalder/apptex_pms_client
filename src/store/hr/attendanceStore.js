import { create } from "zustand";
import { persist } from "zustand/middleware";
import attendanceData from "../../db/hr/attendance.json";

export const useAttendanceStore = create(
  persist(
    (set, get) => ({
      attendance: attendanceData.employees || [],
      selectedAttendance: null,

      getAttendanceByEmployeeId: (employeeId) => {
        const record = get().attendance.find(
          (att) => att.employeeId === employeeId,
        );
        set({ selectedAttendance: record || null });
        return record;
      },

      getAttendanceByStatus: (status) => {
        return get().attendance.filter((att) => {
          const percentage =
            (att.summary.present / attendanceData.totalWorkingDays) * 100;

          if (status === "Excellent") return percentage >= 90;
          if (status === "Good") return percentage >= 75 && percentage < 90;
          if (status === "Poor") return percentage < 75;
          return false;
        });
      },

      addAttendanceRecord: (newRecord) => {
        const normalized = newRecord.summary
          ? newRecord
          : {
              employeeId:
                newRecord.employeeId || `EMP-${Date.now().toString().slice(-4)}`,
              name: newRecord.name || "Employee",
              month: newRecord.month || "February",
              year: Number(newRecord.year || 2026),
              totalWorkingDays: Number(newRecord.totalWorkingDays || 22),
              summary: {
                present: Number(newRecord.present || 0),
                leave: Number(newRecord.leave || 0),
                absent: Number(newRecord.absent || 0),
              },
              days: [],
            };
        set({
          attendance: [...get().attendance, normalized],
        });
      },

      updateAttendanceRecord: (employeeId, updatedData) => {
        const mergeAtt = (att) => {
          if (updatedData.summary) return { ...att, ...updatedData };
          return {
            ...att,
            ...updatedData,
            year:
              updatedData.year !== undefined
                ? Number(updatedData.year)
                : att.year,
            totalWorkingDays:
              updatedData.totalWorkingDays !== undefined
                ? Number(updatedData.totalWorkingDays)
                : att.totalWorkingDays,
            summary: {
              ...att.summary,
              present:
                updatedData.present !== undefined
                  ? Number(updatedData.present)
                  : att.summary?.present,
              leave:
                updatedData.leave !== undefined
                  ? Number(updatedData.leave)
                  : att.summary?.leave,
              absent:
                updatedData.absent !== undefined
                  ? Number(updatedData.absent)
                  : att.summary?.absent,
            },
          };
        };

        set({
          attendance: get().attendance.map((att) =>
            att.employeeId === employeeId ? mergeAtt(att) : att,
          ),
          selectedAttendance:
            get().selectedAttendance?.employeeId === employeeId
              ? mergeAtt(get().selectedAttendance)
              : get().selectedAttendance,
        });
      },

      deleteAttendanceRecord: (employeeId) => {
        set({
          attendance: get().attendance.filter(
            (att) => att.employeeId !== employeeId,
          ),
          selectedAttendance:
            get().selectedAttendance?.employeeId === employeeId
              ? null
              : get().selectedAttendance,
        });
      },

      clearSelectedAttendance: () => {
        set({ selectedAttendance: null });
      },

      resetToSeedData: () => {
        set({
          attendance: attendanceData.employees || [],
          selectedAttendance: null,
        });
      },
    }),
    {
      name: "attendanceData",
      merge: (persistedState, currentState) => persistedState ?? currentState,
    },
  ),
);
