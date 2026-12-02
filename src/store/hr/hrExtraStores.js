import { createCollectionStore } from "../createCollectionStore";

import insuranceData from "../../db/hr/insurance.json";
import paidTrainingData from "../../db/hr/paidTraining.json";
import nonPaidTrainingData from "../../db/hr/nonPaidTraining.json";
import shiftsData from "../../db/hr/shifts.json";
import leavesData from "../../db/hr/leaves.json";
import pfData from "../../db/hr/providentFund.json";
import taxesData from "../../db/hr/taxes.json";
import recruitmentData from "../../db/hr/recruitment.json";
import reviewsData from "../../db/hr/reviews.json";
import expensesData from "../../db/hr/expenses.json";

export const useHrInsuranceStore = createCollectionStore("hrInsuranceData", insuranceData, "INS");
export const useHrPaidTrainingStore = createCollectionStore("hrPaidTrainingData", paidTrainingData, "TRNP");
export const useHrNonPaidTrainingStore = createCollectionStore("hrNonPaidTrainingData", nonPaidTrainingData, "TRNNP");
export const useHrShiftStore = createCollectionStore("hrShiftsData", shiftsData, "SHF");
export const useHrLeaveStore = createCollectionStore("hrLeavesData", leavesData, "LVE");
export const useHrPfStore = createCollectionStore("hrPfData", pfData, "PF");
export const useHrTaxStore = createCollectionStore("hrTaxData", taxesData, "TAX");
export const useHrRecruitmentStore = createCollectionStore("hrRecruitmentData", recruitmentData, "REC");
export const useHrReviewStore = createCollectionStore("hrReviewsData", reviewsData, "REV");
export const useHrExpenseStore = createCollectionStore("hrExpensesData", expensesData, "EXP");
