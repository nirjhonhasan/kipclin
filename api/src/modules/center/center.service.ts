import { centerStore } from "./center.model.ts";
import { requestStore } from "../request/request.model.ts";
import { text } from "../../utils/validate.ts";

export const getAllCenters = () => centerStore.all();
export const getActiveCenters = () => centerStore.all({ isActive: true });

const clean = (body: any) => ({
  name: text(body.name, "name"),
  address: text(body.address, "address"),
  contactNumber: String(body.contactNumber ?? ""),
  isActive: body.isActive !== false,
});

export const createCenter = (body: any) => centerStore.create(clean(body));

export const updateCenter = async (id: number, body: any) => {
  const center = await centerStore.find(id);
  return centerStore.save(Object.assign(center, clean({ ...center, ...body })));
};

export const deleteCenter = async (id: number) => {
  const center = await centerStore.find(id);
  if ((await requestStore.all({ "items.centerId": id })).length > 0) {
    center.isActive = false;
    await centerStore.save(center);
    return "Center is in use, so it was deactivated";
  }
  await centerStore.remove(id);
  return "Center deleted";
};
