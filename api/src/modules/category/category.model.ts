// Model: what a category looks like, and where the data lives
import { createStore } from "../../utils/store.ts";

export type Category = {
  id: number;
  name: string;
  description: string;
  image: string;
  acceptedExamples: string[];
  pricePerKg: number;
  isActive: boolean;
};

export const categoryStore = createStore<Category>("Category", "categories");
