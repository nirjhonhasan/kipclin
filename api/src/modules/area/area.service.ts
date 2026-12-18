import { areaStore } from "./area.model.ts";
import { requestStore } from "../request/request.model.ts";
import { AppError } from "../../utils/appError.ts";
import { text } from "../../utils/validate.ts";

export const getAllAreas = () => areaStore.all();
export const getActiveAreas = () => areaStore.all({ isActive: true });

const clean = (body: any) => ({
  name: text(body.name, "name"),
  city: text(body.city, "city"),
  description: text(body.description, "description"),
  isActive: body.isActive !== false,
});

const checkUnique = async (name: string, city: string, id?: number) => {
  const key = `${name}|${city}`.toLowerCase();
  const taken = (await areaStore.all()).some((a) => a.id !== id && `${a.name}|${a.city}`.toLowerCase() === key);
  if (taken) throw new AppError(409, "Area already exists");
};

export const createArea = async (body: any) => {
  const data = clean(body);
  await checkUnique(data.name, data.city);
  return areaStore.create(data);
};

export const updateArea = async (id: number, body: any) => {
  const area = await areaStore.find(id);
  const data = clean({ ...area, ...body });
  await checkUnique(data.name, data.city, id);
  return areaStore.save(Object.assign(area, data));
};

export const deleteArea = async (id: number) => {
  const area = await areaStore.find(id);
  if ((await requestStore.all({ areaId: id })).length > 0) {
    area.isActive = false;
    await areaStore.save(area);
    return "Area is in use, so it was deactivated";
  }
  await areaStore.remove(id);
  return "Area deleted";
};
