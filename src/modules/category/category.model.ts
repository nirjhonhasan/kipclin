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

export const categoryStore = createStore<Category>("Category", [
  { id: 1, name: "Plastic", description: "Plastic items", image: "plastic.jpg", acceptedExamples: ["Bottles"], pricePerKg: 20, isActive: true },
  { id: 2, name: "Paper", description: "Paper items", image: "paper.jpg", acceptedExamples: ["Newspapers"], pricePerKg: 15, isActive: true },
]);
