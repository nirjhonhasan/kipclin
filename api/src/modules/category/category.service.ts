// Service: the rules and the work with the data
import { categoryStore } from "./category.model.ts";
import { requestStore } from "../request/request.model.ts";
import { AppError } from "../../utils/appError.ts";
import { positive, text } from "../../utils/validate.ts";

export const getAllCategories = () => categoryStore.all();
export const getActiveCategories = () => categoryStore.all({ isActive: true });
export const getCategory = (id: number) => categoryStore.find(id);

export const getActiveCategory = async (id: number) => {
  const category = await categoryStore.find(id);
  if (!category.isActive) throw new AppError(404, "Category not found");
  return category;
};

// A category price below this would make a 5 kg request too small for card payment (decision D13)
export const MIN_PRICE = 15;

const price = (value: unknown) => {
  const n = positive(value, "pricePerKg");
  if (n < MIN_PRICE) throw new AppError(400, `pricePerKg must be at least ${MIN_PRICE}`);
  return n;
};

const clean = (body: any) => ({
  name: text(body.name, "name"),
  description: text(body.description, "description"),
  image: text(body.image, "image"),
  acceptedExamples: Array.isArray(body.acceptedExamples) ? body.acceptedExamples.map(String) : [],
  pricePerKg: price(body.pricePerKg),
  isActive: body.isActive !== false,
});

const checkName = async (name: string, id?: number) => {
  const taken = (await categoryStore.all()).some((c) => c.id !== id && c.name.toLowerCase() === name.toLowerCase());
  if (taken) throw new AppError(409, "Category name already exists");
};

export const createCategory = async (body: any) => {
  const data = clean(body);
  await checkName(data.name);
  return categoryStore.create(data);
};

export const updateCategory = async (id: number, body: any) => {
  const category = await categoryStore.find(id);
  const data = clean({ ...category, ...body });
  await checkName(data.name, id);
  return categoryStore.save(Object.assign(category, data));
};

// Used categories are only deactivated, so old requests stay correct
export const deleteCategory = async (id: number) => {
  const category = await categoryStore.find(id);
  const used = (await requestStore.all({ "items.categoryId": id })).length > 0;
  if (used) {
    category.isActive = false;
    await categoryStore.save(category);
    return "Category is in use, so it was deactivated";
  }
  await categoryStore.remove(id);
  return "Category deleted";
};
