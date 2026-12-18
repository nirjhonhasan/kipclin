// Stats are calculated from the records, never typed in
import { requestStore } from "../request/request.model.ts";
import type { PickupRequest, Item } from "../request/request.model.ts";
import { paymentStore } from "../payment/payment.model.ts";
import type { UserId } from "../user/user.model.ts";
import { db } from "../../db.ts";

// add up amounts into groups, for example { Plastic: 20, Paper: 5 }
const groupSum = <T>(rows: T[], key: (row: T) => string, value: (row: T) => number) => {
  const result: Record<string, number> = {};
  for (const row of rows) result[key(row)] = (result[key(row)] ?? 0) + value(row);
  return result;
};

const sum = <T>(rows: T[], value: (row: T) => number) => rows.reduce((total, row) => total + value(row), 0);
const itemsOf = (requests: PickupRequest[]) => requests.flatMap((r) => r.items);
const weight = (i: Item) => i.actualWeight ?? 0;

const summary = (requests: PickupRequest[]) => ({
  totalRequests: requests.length,
  byStatus: groupSum(requests, (r) => r.status, () => 1),
  totalCollectedKg: sum(itemsOf(requests), weight),
  wasteByCategory: groupSum(itemsOf(requests), (i) => i.categoryName, weight),
});

export const customerStats = async (userId: UserId) => {
  const mine = await requestStore.all({ customerId: userId });
  const paid = await paymentStore.all({ customerId: userId, status: "PAID" });
  const items = itemsOf(mine);
  const finished = ["COMPLETED", "REJECTED", "CANCELLED"];
  return {
    ...summary(mine),
    totalPaid: sum(paid, (p) => p.amount),
    // money the customer still has to pay
    amountDue: sum(mine.filter((r) => r.status === "AWAITING_PAYMENT"), (r) => r.finalFee ?? 0),
    activeRequests: mine.filter((r) => !finished.includes(r.status)).length,
    recyclableKg: sum(items, (i) => i.recyclableWeight ?? 0),
    nonRecyclableKg: sum(items, (i) => i.nonRecyclableWeight ?? 0),
    monthlyRequests: groupSum(mine, (r) => r.createdAt.slice(0, 7), () => 1),
    monthlySpent: groupSum(paid, (p) => p.paidAt!.slice(0, 7), (p) => p.amount),
    monthlyCollectedKg: groupSum(mine.filter((r) => r.collectionDate), (r) => r.collectionDate!.slice(0, 7), (r) => sum(r.items, weight)),
    recentRequests: mine.slice(-5).reverse(),
  };
};

export const operatorStats = async (userId: UserId) => {
  const mine = await requestStore.all({ operatorId: userId });
  const items = itemsOf(mine);
  const count = (status: string) => mine.filter((r) => r.status === status).length;

  // recyclable and non-recyclable kg for each category, for example { Plastic: { recyclable: 5, nonRecyclable: 1 } }
  const recyclingByCategory: Record<string, { recyclable: number; nonRecyclable: number }> = {};
  for (const item of items.filter((i) => i.processingStatus === "PROCESSED")) {
    const row = (recyclingByCategory[item.categoryName] ??= { recyclable: 0, nonRecyclable: 0 });
    row.recyclable += item.recyclableWeight ?? 0;
    row.nonRecyclable += item.nonRecyclableWeight ?? 0;
  }

  return {
    ...summary(mine),
    // the work waiting for the operator
    toSchedule: count("APPROVED"),
    toCollect: count("SCHEDULED"),
    toProcess: count("PAID"),
    completed: count("COMPLETED"),
    recyclableKg: sum(items, (i) => i.recyclableWeight ?? 0),
    nonRecyclableKg: sum(items, (i) => i.nonRecyclableWeight ?? 0),
    recyclingByCategory,
    monthlyCollectedKg: groupSum(mine.filter((r) => r.collectionDate), (r) => r.collectionDate!.slice(0, 7), (r) => sum(r.items, weight)),
    monthlyAssigned: groupSum(mine, (r) => r.createdAt.slice(0, 7), () => 1),
    processedKgByCenter: groupSum(items.filter((i) => i.centerId), (i) => String(i.centerId), weight),
  };
};

// Real accounts are saved by Better Auth in the "user" collection (not in "users", which holds the sample people)
const countAccounts = (role: string) => db.collection("user").countDocuments({ role: { $regex: `^${role}$`, $options: "i" } });

export const adminStats = async () => {
  const requests = await requestStore.all();
  const operators = await countAccounts("OPERATOR");
  const items = itemsOf(requests);
  const paid = await paymentStore.all({ status: "PAID" });
  return {
    ...summary(requests),
    totalCustomers: await db.collection("user").countDocuments({ role: { $not: { $regex: "^(operator|admin)$", $options: "i" } } }),
    totalOperators: operators,
    // work for the admin
    toApprove: requests.filter((r) => r.status === "REQUESTED").length,
    awaitingPaymentCount: requests.filter((r) => r.status === "AWAITING_PAYMENT").length,
    awaitingPaymentAmount: sum(requests.filter((r) => r.status === "AWAITING_PAYMENT"), (r) => r.finalFee ?? 0),
    activeOperators: operators, // Better Auth has no "disabled" flag yet
    recyclableKg: sum(items, (i) => i.recyclableWeight ?? 0),
    nonRecyclableKg: sum(items, (i) => i.nonRecyclableWeight ?? 0),
    totalRevenue: sum(paid, (p) => p.amount),
    monthlyRequests: groupSum(requests, (r) => r.createdAt.slice(0, 7), () => 1),
    monthlyCollectedKg: groupSum(requests.filter((r) => r.collectionDate), (r) => r.collectionDate!.slice(0, 7), (r) => sum(r.items, weight)),
    monthlyRevenue: groupSum(paid, (p) => p.paidAt!.slice(0, 7), (p) => p.amount),
    collectedKgByArea: groupSum(requests, (r) => String(r.areaId), (r) => sum(r.items, weight)),
    processedKgByCenter: groupSum(items.filter((i) => i.centerId), (i) => String(i.centerId), weight),
  };
};
