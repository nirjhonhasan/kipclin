// Stats are calculated from the records, never typed in
import { requestStore } from "../request/request.model.ts";
import type { PickupRequest, Item } from "../request/request.model.ts";
import { paymentStore } from "../payment/payment.model.ts";
import { userStore, CUSTOMER_ID, OPERATOR_ID } from "../user/user.model.ts";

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

export const customerStats = async () => {
  const mine = await requestStore.all({ customerId: CUSTOMER_ID });
  const paid = await paymentStore.all({ customerId: CUSTOMER_ID, status: "PAID" });
  return { ...summary(mine), totalPaid: sum(paid, (p) => p.amount), recentRequests: mine.slice(-5).reverse() };
};

export const operatorStats = async () => summary(await requestStore.all({ operatorId: OPERATOR_ID }));

export const adminStats = async () => {
  const requests = await requestStore.all();
  const items = itemsOf(requests);
  const paid = await paymentStore.all({ status: "PAID" });
  return {
    ...summary(requests),
    totalCustomers: (await userStore.all({ role: "CUSTOMER" })).length,
    totalOperators: (await userStore.all({ role: "OPERATOR" })).length,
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
