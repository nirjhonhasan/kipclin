import { areaStore } from "./area.model.ts";
import { requestStore } from "../request/request.model.ts";
import { AppError } from "../../utils/appError.ts";
import { text } from "../../utils/validate.ts";

export const getAllAreas = () => areaStore.all();
export const getActiveAreas = () => areaStore.all().filter((a) => a.isActive);

const clean = (body: any) => ({
  name: text(body.name, "name"),
  city: text(body.city, "city"),
  description: text(body.description, "description"),
  isActive: body.isActive !== false,
});

const checkUnique = (name: string, city: string, id?: number) => {
  const key = `${name}|${city}`.toLowerCase();
  const taken = areaStore.all().some((a) => a.id !== id && `${a.name}|${a.city}`.toLowerCase() === key);
  if (taken) throw new AppError(409, "Area already exists");
};

export const createArea = (body: any) => {
  const data = clean(body);
  checkUnique(data.name, data.city);
  return areaStore.create(data);
};

export const updateArea = (id: number, body: any) => {
  const area = areaStore.find(id);
  const data = clean({ ...area, ...body });
  checkUnique(data.name, data.city, id);
  return Object.assign(area, data);
};

export const deleteArea = (id: number) => {
  const area = areaStore.find(id);
  if (requestStore.all().some((r) => r.areaId === id)) {
    area.isActive = false;
    return "Area is in use, so it was deactivated";
  }
  areaStore.remove(id);
  return "Area deleted";
};
