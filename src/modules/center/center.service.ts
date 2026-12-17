import { centerStore } from "./center.model.ts";
import { requestStore } from "../request/request.model.ts";
import { text } from "../../utils/validate.ts";

export const getAllCenters = () => centerStore.all();
export const getActiveCenters = () => centerStore.all().filter((c) => c.isActive);

const clean = (body: any) => ({
  name: text(body.name, "name"),
  address: text(body.address, "address"),
  contactNumber: String(body.contactNumber ?? ""),
  isActive: body.isActive !== false,
});

export const createCenter = (body: any) => centerStore.create(clean(body));

export const updateCenter = (id: number, body: any) => {
  const center = centerStore.find(id);
  return Object.assign(center, clean({ ...center, ...body }));
};

export const deleteCenter = (id: number) => {
  const center = centerStore.find(id);
  if (requestStore.all().some((r) => r.items.some((i) => i.centerId === id))) {
    center.isActive = false;
    return "Center is in use, so it was deactivated";
  }
  centerStore.remove(id);
  return "Center deleted";
};
