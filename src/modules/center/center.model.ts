import { createStore } from "../../utils/store.ts";

export type Center = { id: number; name: string; address: string; contactNumber: string; isActive: boolean };

export const centerStore = createStore<Center>("Recycling center", "recyclingCenters");
