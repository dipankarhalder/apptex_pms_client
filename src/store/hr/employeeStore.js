import { create } from "zustand";
import { persist } from "zustand/middleware";
import employeeData from "../../db/hr/employee.json";

export const useEmployeeStore = create(
  persist(
    (set, get) => ({
      employees: employeeData || [],
      selectedEmployee: null,

      getEmployeeById: (employeeId) => {
        const employee = get().employees.find(
          (emp) => emp.jobInfo.employeeId === employeeId,
        );
        set({ selectedEmployee: employee || null });
        return employee;
      },

      getEmployeesByDepartment: (department) => {
        return get().employees.filter(
          (emp) => emp.jobInfo.department === department,
        );
      },

      getEmployeesByShift: (shiftType) => {
        return get().employees.filter(
          (emp) => emp.shiftInfo.shiftType === shiftType,
        );
      },

      addEmployee: (newEmployee) => {
        const normalized = newEmployee.jobInfo
          ? newEmployee
          : {
              personalInfo: {
                firstName: newEmployee.firstName || "Employee",
                lastName: newEmployee.lastName || "",
                dateOfBirth: newEmployee.dateOfBirth || "1995-01-01",
                gender: newEmployee.gender || "Other",
                contact: {
                  email: newEmployee.email || "",
                  phone: newEmployee.phone || "",
                  address: { city: newEmployee.city || "Raipur" },
                },
              },
              jobInfo: {
                employeeId:
                  newEmployee.employeeId || `EMP-${Date.now().toString().slice(-4)}`,
                department: newEmployee.department || "Production",
                position: newEmployee.position || "Staff",
                dateOfJoining: newEmployee.dateOfJoining || "2026-02-01",
                employmentType: newEmployee.employmentType || "Full-time",
                salary: Number(newEmployee.salary || 0),
              },
              shiftInfo: {
                shiftType: newEmployee.shiftType || "Morning",
                workingHours: Number(newEmployee.workingHours || 8),
              },
              performance: {
                attendance: Number(newEmployee.attendance || 225),
                productivityScore: Number(newEmployee.productivityScore || 85),
                safetyIncidents: 0,
              },
            };
        set({
          employees: [...get().employees, normalized],
        });
      },

      updateEmployee: (employeeId, updatedData) => {
        const mergeEmp = (emp) => {
          if (updatedData.jobInfo) return { ...emp, ...updatedData };
          return {
            ...emp,
            personalInfo: {
              ...emp.personalInfo,
              firstName: updatedData.firstName ?? emp.personalInfo?.firstName,
              lastName: updatedData.lastName ?? emp.personalInfo?.lastName,
              contact: {
                ...emp.personalInfo?.contact,
                email:
                  updatedData.email ?? emp.personalInfo?.contact?.email,
                phone:
                  updatedData.phone ?? emp.personalInfo?.contact?.phone,
              },
            },
            jobInfo: {
              ...emp.jobInfo,
              employeeId: updatedData.employeeId ?? emp.jobInfo?.employeeId,
              department: updatedData.department ?? emp.jobInfo?.department,
              position: updatedData.position ?? emp.jobInfo?.position,
              employmentType:
                updatedData.employmentType ?? emp.jobInfo?.employmentType,
              salary:
                updatedData.salary !== undefined
                  ? Number(updatedData.salary)
                  : emp.jobInfo?.salary,
            },
            shiftInfo: {
              ...emp.shiftInfo,
              shiftType: updatedData.shiftType ?? emp.shiftInfo?.shiftType,
            },
            performance: {
              ...emp.performance,
              attendance:
                updatedData.attendance !== undefined
                  ? Number(updatedData.attendance)
                  : emp.performance?.attendance,
            },
          };
        };

        set({
          employees: get().employees.map((emp) =>
            emp.jobInfo.employeeId === employeeId ? mergeEmp(emp) : emp,
          ),
          selectedEmployee:
            get().selectedEmployee?.jobInfo.employeeId === employeeId
              ? mergeEmp(get().selectedEmployee)
              : get().selectedEmployee,
        });
      },

      deleteEmployee: (employeeId) => {
        set({
          employees: get().employees.filter(
            (emp) => emp.jobInfo.employeeId !== employeeId,
          ),
          selectedEmployee:
            get().selectedEmployee?.jobInfo.employeeId === employeeId
              ? null
              : get().selectedEmployee,
        });
      },

      clearSelectedEmployee: () => {
        set({ selectedEmployee: null });
      },

      resetToSeedData: () => {
        set({
          employees: employeeData || [],
          selectedEmployee: null,
        });
      },
    }),
    {
      name: "employeeData",
      merge: (persistedState, currentState) => persistedState ?? currentState,
    },
  ),
);
