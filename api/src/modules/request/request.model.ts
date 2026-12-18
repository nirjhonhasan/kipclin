import { createStore } from "../../utils/store.ts";
import type { UserId } from "../user/user.model.ts";

export type Status =
  | "REQUESTED" | "APPROVED" | "REJECTED" | "SCHEDULED" | "COLLECTED"
  | "AWAITING_PAYMENT" | "PAID" | "COMPLETED" | "CANCELLED";

export type Item = {
  categoryId: number;
  categoryName: string;
  unitPrice: number;
  estimatedWeight: number;
  description: string;
  wasteImage: string;
  actualWeight?: number;
  recyclableWeight?: number;
  nonRecyclableWeight?: number;
  centerId?: number;
  processingNotes?: string;
  processingStatus: "PENDING" | "PROCESSED";
};

export type PickupRequest = {
  id: number;
  requestNumber: string;
  customerId: UserId;
  customerName: string;
  operatorId?: UserId;
  operatorName?: string;
  areaId: number;
  address: string;
  instructions: string;
  preferredDate: string;
  preferredSlot: string;
  scheduledDate?: string;
  scheduledSlot?: string;
  items: Item[];
  estimatedFee: number;
  finalFee?: number;
  status: Status;
  paymentStatus: "UNPAID" | "PENDING" | "PAID" | "FAILED";
  collectionDate?: string;
  collectionNotes?: string;
  proofImage?: string;
  rejectionReason?: string;
  history: { status: Status; time: string }[];
  createdAt: string;
};

export const requestStore = createStore<PickupRequest>("Request", "requests");
