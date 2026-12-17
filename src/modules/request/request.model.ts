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

// One PAID sample, so the recycling APIs can be tried without payment
export const requestStore = createStore<PickupRequest>("Request", [
  {
    id: 1, requestNumber: "WC-SAMPLE-0001", customerId: 1, customerName: "Sample Customer", operatorId: 2,
    areaId: 1, address: "House 1, Road 2", instructions: "", preferredDate: "2026-12-20", preferredSlot: "09:00-12:00",
    items: [{ categoryId: 1, categoryName: "Plastic", unitPrice: 20, estimatedWeight: 20, description: "", wasteImage: "", actualWeight: 20, processingStatus: "PENDING" }],
    estimatedFee: 400, finalFee: 400, status: "PAID", paymentStatus: "PAID", history: [], createdAt: "2026-12-17T00:00:00.000Z",
  },
]);
