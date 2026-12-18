// All status changes and fee rules live here
import { requestStore } from "./request.model.ts";
import type { PickupRequest, Status, Item } from "./request.model.ts";
import { categoryStore } from "../category/category.model.ts";
import { areaStore } from "../area/area.model.ts";
import { centerStore } from "../center/center.model.ts";
import { ADMIN_ID } from "../user/user.model.ts";
import { findOperator } from "../user/user.service.ts";
import type { UserId } from "../user/user.model.ts";
import type { AuthUser } from "../../utils/auth.ts";
import { notify } from "../notification/notification.service.ts";
import { AppError } from "../../utils/appError.ts";
import { paginate } from "../../utils/list.ts";
import { positive, text } from "../../utils/validate.ts";

const SLOTS = ["09:00-12:00", "12:00-15:00", "15:00-18:00"];
const BEFORE_COLLECTION: Status[] = ["REQUESTED", "APPROVED", "SCHEDULED"];

export const MIN_WEIGHT = 5; // kg in total for one request (decision D12)
export const MIN_FEE = 70; // Stripe needs at least 50 US cents, about BDT 63

const money = (n: number) => Math.round(n * 100) / 100;

const setStatus = (request: PickupRequest, status: Status) => {
  request.status = status;
  request.history.push({ status, time: new Date().toISOString() });
};

const mustBe = (request: PickupRequest, allowed: Status[]) => {
  if (!allowed.includes(request.status)) throw new AppError(409, `Not allowed while status is ${request.status}`);
};

const slot = (value: unknown) => {
  if (!SLOTS.includes(value as string)) throw new AppError(400, `slot must be one of ${SLOTS.join(", ")}`);
  return value as string;
};

const date = (value: unknown) => {
  const day = text(value, "date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(Date.parse(day))) throw new AppError(400, "date must be YYYY-MM-DD");
  return day;
};

// ?search= &status= &paymentStatus= &sort=oldest &page= &limit=
const list = (items: PickupRequest[], query: Record<string, unknown>) => {
  const search = String(query.search ?? "").toLowerCase();
  const found = items.filter(
    (r) =>
      (r.requestNumber.toLowerCase().includes(search) || r.customerName.toLowerCase().includes(search)) &&
      (!query.status || r.status === query.status) &&
      (!query.paymentStatus || r.paymentStatus === query.paymentStatus),
  );
  const direction = query.sort === "oldest" ? 1 : -1;
  found.sort((a, b) => direction * a.createdAt.localeCompare(b.createdAt));
  return paginate(found, query);
};

// ---------- Customer ----------
export const listForCustomer = async (userId: UserId, query: any) => list(await requestStore.all({ customerId: userId }), query);

export const findForCustomer = async (userId: UserId, id: number) => {
  const request = await requestStore.find(id);
  if (request.customerId !== userId) throw new AppError(404, "Request not found");
  return request;
};

export const create = async (customer: AuthUser, body: any) => {
  const area = await areaStore.find(positive(body.areaId, "areaId"));
  if (!area.isActive) throw new AppError(400, "Area is not active");
  if (!Array.isArray(body.items) || body.items.length === 0) throw new AppError(400, "items are required");

  const items: Item[] = await Promise.all(body.items.map(async (item: any) => {
    const category = await categoryStore.find(item?.categoryId);
    if (!category.isActive) throw new AppError(400, `${category.name} is not active`);
    return {
      categoryId: category.id,
      categoryName: category.name,
      unitPrice: category.pricePerKg, // saved, so later price changes do not matter
      estimatedWeight: positive(item.estimatedWeight, "estimatedWeight"),
      description: String(item.description ?? ""),
      wasteImage: String(item.wasteImage ?? ""),
      processingStatus: "PENDING" as const,
    };
  }));
  if (new Set(items.map((i) => i.categoryId)).size !== items.length) throw new AppError(400, "Repeated category");
  const weight = items.reduce((sum, i) => sum + i.estimatedWeight, 0);
  if (weight < MIN_WEIGHT) throw new AppError(400, `A request needs at least ${MIN_WEIGHT} kg in total. You entered ${weight} kg`);

  const now = new Date().toISOString();
  const id = await requestStore.nextId();

  const request = await requestStore.create({
    requestNumber: `WC-${now.slice(0, 10).replaceAll("-", "")}-${String(id).padStart(4, "0")}`,
    customerId: customer.id,
    customerName: customer.name,
    areaId: area.id,
    address: text(body.address, "address"),
    instructions: String(body.instructions ?? ""),
    preferredDate: date(body.preferredDate),
    preferredSlot: slot(body.preferredSlot),
    items,
    estimatedFee: money(items.reduce((sum, i) => sum + i.estimatedWeight * i.unitPrice, 0)),
    status: "REQUESTED",
    paymentStatus: "UNPAID",
    history: [{ status: "REQUESTED", time: now }],
    createdAt: now,
  }, id);
  await notify(ADMIN_ID, "New collection request", request.requestNumber);
  return request;
};

// Who cancels: the customer only before approval (REQUESTED). After approval only the
// assigned operator or the admin can cancel, until the waste is collected.
export const cancel = async (request: PickupRequest, by: "customer" | "operator" | "admin") => {
  if (by === "customer" && request.status !== "REQUESTED") {
    throw new AppError(409, "This request is already approved, so only the operator or the admin can cancel it");
  }
  mustBe(request, BEFORE_COLLECTION);
  setStatus(request, "CANCELLED");
  await requestStore.save(request);

  // tell the other people
  if (by !== "customer") await notify(request.customerId, "Request cancelled", request.requestNumber);
  if (by !== "admin") await notify(ADMIN_ID, "Request cancelled", request.requestNumber);
  if (by === "admin" && request.operatorId) await notify(request.operatorId, "Request cancelled", request.requestNumber);
  return request;
};

// ---------- Admin ----------
export const listForAdmin = async (query: any) => list(await requestStore.all(), query);
export const findForAdmin = (id: number) => requestStore.find(id);

const activeOperator = async (id: unknown) => {
  const operator = await findOperator(String(id)).catch(() => null);
  if (!operator?.isActive) throw new AppError(400, "Choose an active operator");
  return operator;
};

export const assign = async (id: number, operatorId: unknown, allowed: Status[]) => {
  const request = await requestStore.find(id);
  mustBe(request, allowed);
  const operator = await activeOperator(operatorId);
  request.operatorId = operator.id;
  request.operatorName = operator.name;
  delete request.scheduledDate;
  delete request.scheduledSlot;
  setStatus(request, "APPROVED");
  await requestStore.save(request);
  await notify(request.customerId, "Request approved", request.requestNumber);
  await notify(operator.id, "New assignment", request.requestNumber);
  return request;
};

export const reject = async (id: number, reason: unknown) => {
  const request = await requestStore.find(id);
  mustBe(request, BEFORE_COLLECTION);
  request.rejectionReason = text(reason, "reason");
  setStatus(request, "REJECTED");
  await requestStore.save(request);
  await notify(request.customerId, "Request rejected", request.rejectionReason);
  return request;
};

// ---------- Operator ----------
export const listForOperator = async (userId: UserId, query: any) => list(await requestStore.all({ operatorId: userId }), query);

export const findForOperator = async (userId: UserId, id: number) => {
  const request = await requestStore.find(id);
  if (request.operatorId !== userId) throw new AppError(404, "Request not found");
  return request;
};

export const schedule = async (userId: UserId, id: number, body: any) => {
  const request = await findForOperator(userId, id);
  mustBe(request, ["APPROVED"]);
  const day = date(body.date);
  request.scheduledSlot = slot(body.slot);
  request.scheduledDate = day;
  setStatus(request, "SCHEDULED");
  await requestStore.save(request);
  await notify(request.customerId, "Pickup scheduled", request.requestNumber);
  return request;
};

// body: { items: [{ categoryId, actualWeight }], notes, proofImage }
export const collect = async (userId: UserId, id: number, body: any) => {
  const request = await findForOperator(userId, id);
  mustBe(request, ["SCHEDULED"]);

  // check every weight first, then save
  const weights = request.items.map((item) => {
    const sent = body.items?.find((i: any) => i?.categoryId === item.categoryId);
    if (typeof sent?.actualWeight !== "number" || !(sent.actualWeight >= 0)) {
      throw new AppError(400, `actualWeight is required for ${item.categoryName}`);
    }
    return sent.actualWeight as number;
  });
  const total = money(request.items.reduce((sum, item, i) => sum + weights[i] * item.unitPrice, 0));
  if (total === 0) throw new AppError(400, "Total weight cannot be 0");

  request.items.forEach((item, i) => (item.actualWeight = weights[i]));
  request.finalFee = Math.max(total, MIN_FEE); // card payment minimum (decision D8)
  request.collectionDate = new Date().toISOString();
  request.collectionNotes = String(body.notes ?? "");
  request.proofImage = String(body.proofImage ?? "");
  setStatus(request, "COLLECTED");
  setStatus(request, "AWAITING_PAYMENT");
  await requestStore.save(request);
  await notify(request.customerId, "Waste collected", `Please pay BDT ${request.finalFee}`);
  return request;
};

export const recordRecycling = async (userId: UserId, id: number, categoryId: number, body: any) => {
  const request = await findForOperator(userId, id);
  mustBe(request, ["PAID"]);
  const item = request.items.find((i) => i.categoryId === categoryId);
  if (!item) throw new AppError(404, "Item not found");

  const { recyclableWeight: yes, nonRecyclableWeight: no, centerId } = body;
  if (typeof yes !== "number" || typeof no !== "number" || yes < 0 || no < 0) {
    throw new AppError(400, "recyclableWeight and nonRecyclableWeight are required");
  }
  if (Math.abs(yes + no - item.actualWeight!) > 0.001) {
    throw new AppError(400, `Weights must add up to ${item.actualWeight} kg`);
  }
  if (centerId !== undefined && !(await centerStore.find(centerId)).isActive) throw new AppError(400, "Center is not active");

  Object.assign(item, {
    recyclableWeight: yes,
    nonRecyclableWeight: no,
    centerId,
    processingNotes: String(body.notes ?? ""),
    processingStatus: "PROCESSED",
  });
  return requestStore.save(request);
};

export const complete = async (userId: UserId, id: number) => {
  const request = await findForOperator(userId, id);
  mustBe(request, ["PAID"]);
  if (request.items.some((i) => i.processingStatus !== "PROCESSED")) throw new AppError(409, "Process every item first");
  setStatus(request, "COMPLETED");
  await requestStore.save(request);
  await notify(request.customerId, "Request completed", request.requestNumber);
  await notify(ADMIN_ID, "Recycling completed", request.requestNumber);
  return request;
};
