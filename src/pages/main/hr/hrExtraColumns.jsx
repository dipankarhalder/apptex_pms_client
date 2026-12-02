import {
  buildColumns,
  primaryCol,
  textCol,
  dateCol,
  moneyCol,
  statusCol,
} from "../pms/pmsColumns";

export const createShiftColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("shiftName", "Shift Name"),
      textCol("code", "Code", true),
      textCol("startTime", "Start"),
      textCol("endTime", "End"),
      textCol("department", "Department", true),
      statusCol(),
    ],
    handlers,
  );

export const createLeaveColumns = (handlers) =>
  buildColumns(
    [
      textCol("employeeId", "Emp ID", true),
      primaryCol("employeeName", "Employee"),
      textCol("leaveType", "Leave Type", true),
      dateCol("fromDate", "From"),
      textCol("days", "Days"),
      statusCol(),
    ],
    handlers,
  );

export const createPfColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("uanNumber", "UAN #"),
      textCol("employeeName", "Employee", true),
      moneyCol("employeeContribution", "Emp Share"),
      moneyCol("totalAccumulated", "Accumulated"),
      textCol("month", "Month"),
      statusCol(),
    ],
    handlers,
  );

export const createTaxColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("employeeName", "Employee"),
      textCol("pan", "PAN"),
      textCol("regime", "Regime", true),
      moneyCol("taxableIncome", "Taxable"),
      moneyCol("tdsDeducted", "TDS"),
      statusCol(),
    ],
    handlers,
  );

export const createInsuranceColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("policyNumber", "Policy #"),
      textCol("employeeName", "Employee", true),
      textCol("provider", "Provider", true),
      moneyCol("coverageAmount", "Coverage"),
      dateCol("validUntil", "Valid Until"),
      statusCol(),
    ],
    handlers,
  );

export const createPaidTrainingColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Training Title"),
      textCol("trainer", "Trainer", true),
      textCol("department", "Department", true),
      moneyCol("cost", "Budget"),
      dateCol("startDate", "Start"),
      statusCol(),
    ],
    handlers,
  );

export const createNonPaidTrainingColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Training Title"),
      textCol("instructor", "Instructor", true),
      textCol("department", "Department", true),
      {
        accessorKey: "durationHours",
        header: () => <span>Duration</span>,
        cell: ({ row }) => <span>{row.original.durationHours} hrs</span>,
      },
      dateCol("scheduledDate", "Date"),
      statusCol(),
    ],
    handlers,
  );

export const createRecruitmentColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("jobCode", "Job Code"),
      textCol("jobTitle", "Job Title", true),
      textCol("department", "Department", true),
      textCol("applicants", "Applicants"),
      dateCol("targetDate", "Target Date"),
      statusCol(),
    ],
    handlers,
  );

export const createReviewColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("employeeName", "Employee"),
      textCol("department", "Department", true),
      textCol("productivityScore", "Score"),
      textCol("rating", "Rating"),
      statusCol(),
    ],
    handlers,
  );

export const createExpenseColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("claimCode", "Claim #"),
      textCol("employeeName", "Employee", true),
      textCol("category", "Category", true),
      moneyCol("amount", "Amount"),
      dateCol("submittedDate", "Submitted"),
      statusCol(),
    ],
    handlers,
  );
