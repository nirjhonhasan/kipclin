import { createStore } from "../../utils/store.ts";

export type Area = { id: number; name: string; city: string; description: string; isActive: boolean };

export const areaStore = createStore<Area>("Area", [
  { id: 1, name: "Dhanmondi", city: "Dhaka", description: "Dhanmondi area", isActive: true },
]);
