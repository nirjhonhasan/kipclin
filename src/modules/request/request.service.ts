// All status changes and fee rules live here
import { requestStore } from "./request.model.ts";
import type { PickupRequest, Status, Item } from "./request.model.ts";
import { categoryStore } from "../category/category.model.ts";
import { areaStore } from "../area/area.model.ts";
import { centerStore } from "../center/center.model.ts";
import { userStore, CUSTOMER_ID, OPERATOR_ID, ADMIN_ID } from "../user/user.model.ts";
import { notify } from "../notification/notification.service.ts";
import { AppError } from "../../utils/appError.ts";
import { paginate } from "../../utils/list.ts";
import { positive, text } from "../../utils/validate.ts";

const SLOTS = ["09:00-12:00", "12:00-15:00", "15:00-18:00"];
const BEFORE_COLLECTION: Status[] = ["REQUESTED", "APPROVED", "SCHEDULED"];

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
export const listForCustomer = (query: any) => list(requestStore.all().filter((r) => r.customerId === CUSTOMER_ID), query);

export const findForCustomer = (id: number) => {
  const request = requestStore.find(id);
  if (request.customerId !== CUSTOMER_ID) throw new AppError(404, "Request not found");
  return request;
};

export const create = (body: any) => {
  const area = areaStore.find(positive(body.areaId, "areaId"));
  if (!area.isActive) throw new AppError(400, "Area is not active");
  if (!Array.isArray(body.items) || body.items.length === 0) throw new AppError(400, "items are required");

  const items: Item[] = body.items.map((item: any) => {
    const category = categoryStore.find(item?.categoryId);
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
  });
  if (new Set(items.map((i) => i.categoryId)).size !== items.length) throw new AppError(400, "Repeated category");

  const now = new Date().toISOString();
  const customer = userStore.find(CUSTOMER_ID);
  const nextNumber = String(requestStore.all().length + 1).padStart(4, "0");

  const request = requestStore.create({
    requestNumber: `WC-${now.slice(0, 10).replaceAll("-", "")}-${nextNumber}`,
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
  });
  notify(ADMIN_ID, "New collection request", request.requestNumber);
  return request;
};

export const cancel = (request: PickupRequest) => {
  mustBe(request, BEFORE_COLLECTION);
  setStatus(request, "CANCELLED");
  notify(request.customerId, "Request cancelled", request.requestNumber);
  return request;
};

// ---------- Admin ----------
export const listForAdmin = (query: any) => list([...requestStore.all()], query);
export const findForAdmin = (id: number) => requestStore.find(id);

const activeOperator = (id: number) => {
  const user = userStore.find(id);
  if (user.role !== "OPERATOR" || !user.isActive) throw new AppError(400, "Choose an active operator");
  return user;
};

export const assign = (id: number, operatorId: number, allowed: Status[]) => {
  const request = requestStore.find(id);
  mustBe(request, allowed);
  request.operatorId = activeOperator(operatorId).id;
  delete request.scheduledDate;
  delete request.scheduledSlot;
  setStatus(request, "APPROVED");
  notify(request.customerId, "Request approved", request.requestNumber);
  notify(operatorId, "New assignment", request.requestNumber);
  return request;
};

export const reject = (id: number, reason: unknown) => {
  const request = requestStore.find(id);
  mustBe(request, BEFORE_COLLECTION);
  request.rejectionReason = text(reason, "reason");
  setStatus(request, "REJECTED");
  notify(request.customerId, "Request rejected", request.rejectionReason);
  return request;
};

// ---------- Operator ----------
export const listForOperator = (query: any) => list(requestStore.all().filter((r) => r.operatorId === OPERATOR_ID), query);

export const findForOperator = (id: number) => {
  const request = requestStore.find(id);
  if (request.operatorId !== OPERATOR_ID) throw new AppError(404, "Request not found");
  return request;
};

export const schedule = (id: number, body: any) => {
  const request = findForOperator(id);
  mustBe(request, ["APPROVED"]);
  const day = date(body.date);
  request.scheduledSlot = slot(body.slot);
  request.scheduledDate = day;
  setStatus(request, "SCHEDULED");
  notify(request.customerId, "Pickup scheduled", request.requestNumber);
  return request;
};

// body: { items: [{ categoryId, actualWeight }], notes, proofImage }
export const collect = (id: number, body: any) => {
  const request = findForOperator(id);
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
  request.finalFee = Math.max(total, 10); // SSLCommerz minimum
  request.collectionDate = new Date().toISOString();
  request.collectionNotes = String(body.notes ?? "");
  request.proofImage = String(body.proofImage ?? "");
  setStatus(request, "COLLECTED");
  setStatus(request, "AWAITING_PAYMENT");
  notify(request.customerId, "Waste collected", `Please pay BDT ${request.finalFee}`);
  return request;
};

export const recordRecycling = (id: number, categoryId: number, body: any) => {
  const request = findForOperator(id);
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
  if (centerId !== undefined && !centerStore.find(centerId).isActive) throw new AppError(400, "Center is not active");

  Object.assign(item, {
    recyclableWeight: yes,
    nonRecyclableWeight: no,
    centerId,
    processingNotes: String(body.notes ?? ""),
    processingStatus: "PROCESSED",
  });
  return request;
};

export const complete = (id: number) => {
  const request = findForOperator(id);
  mustBe(request, ["PAID"]);
  if (request.items.some((i) => i.processingStatus !== "PROCESSED")) throw new AppError(409, "Process every item first");
  setStatus(request, "COMPLETED");
  notify(request.customerId, "Request completed", request.requestNumber);
  notify(ADMIN_ID, "Recycling completed", request.requestNumber);
  return request;
};
