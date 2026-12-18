import { createStore } from "../../utils/store.ts";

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
  customerId: number;
  customerName: string;
  operatorId?: number;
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
