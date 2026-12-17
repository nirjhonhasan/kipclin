// Service: the rules and the work with the data
import { categoryStore } from "./category.model.ts";
import { requestStore } from "../request/request.model.ts";
import { AppError } from "../../utils/appError.ts";
import { positive, text } from "../../utils/validate.ts";

export const getAllCategories = () => categoryStore.all();
export const getActiveCategories = () => categoryStore.all().filter((c) => c.isActive);
export const getCategory = (id: number) => categoryStore.find(id);

export const getActiveCategory = (id: number) => {
  const category = categoryStore.find(id);
  if (!category.isActive) throw new AppError(404, "Category not found");
  return category;
};

const clean = (body: any) => ({
  name: text(body.name, "name"),
  description: text(body.description, "description"),
  image: text(body.image, "image"),
  acceptedExamples: Array.isArray(body.acceptedExamples) ? body.acceptedExamples.map(String) : [],
  pricePerKg: positive(body.pricePerKg, "pricePerKg"),
  isActive: body.isActive !== false,
});

const checkName = (name: string, id?: number) => {
  const taken = categoryStore.all().some((c) => c.id !== id && c.name.toLowerCase() === name.toLowerCase());
  if (taken) throw new AppError(409, "Category name already exists");
};

export const createCategory = (body: any) => {
  const data = clean(body);
  checkName(data.name);
  return categoryStore.create(data);
};

export const updateCategory = (id: number, body: any) => {
  const category = categoryStore.find(id);
  const data = clean({ ...category, ...body });
  checkName(data.name, id);
  return Object.assign(category, data);
};

// Used categories are only deactivated, so old requests stay correct
export const deleteCategory = (id: number) => {
  const category = categoryStore.find(id);
  const used = requestStore.all().some((r) => r.items.some((i) => i.categoryId === id));
  if (used) {
    category.isActive = false;
    return "Category is in use, so it was deactivated";
  }
  categoryStore.remove(id);
  return "Category deleted";
};
