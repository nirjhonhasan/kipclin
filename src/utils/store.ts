// A tiny in-memory "database". Mongoose models will replace this later.
import { AppError } from "./appError.ts";

export const createStore = <T extends { id: number }>(name: string, items: T[]) => ({
  all: () => items,

  find: (id: number) => {
    const item = items.find((i) => i.id === id);
    if (!item) throw new AppError(404, `${name} not found`);
    return item;
  },

  create: (data: Omit<T, "id">) => {
    const id = Math.max(0, ...items.map((i) => i.id)) + 1;
    const item = { ...data, id } as T;
    items.push(item);
    return item;
  },

  remove: (id: number) => {
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) throw new AppError(404, `${name} not found`);
    items.splice(index, 1);
  },
});
