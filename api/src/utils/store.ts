// Saves and reads one MongoDB collection. Every record has a number "id" that counts up from 1.
import type { Document } from "mongodb";
import { db } from "../db.ts";
import { AppError } from "./appError.ts";

const counters = db.collection<{ _id: string; seq: number }>("counters");

const nextId = async (collection: string) => {
  const counter = await counters.findOneAndUpdate(
    { _id: collection },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return counter!.seq;
};

export const createStore = <T extends { id: number }>(name: string, collection: string) => {
  const col = db.collection(collection);
  const hideMongoId = { projection: { _id: 0 } };

  return {
    // all() or all({ isActive: true })
    all: async (filter: Document = {}) =>
      (await col.find(filter, hideMongoId).sort({ id: 1 }).toArray()) as unknown as T[],

    find: async (id: number) => {
      const item = (await col.findOne({ id }, hideMongoId)) as unknown as T | null;
      if (!item) throw new AppError(404, `${name} not found`);
      return item;
    },

    nextId: () => nextId(collection),

    create: async (data: Omit<T, "id">, id?: number) => {
      const item = { ...data, id: id ?? (await nextId(collection)) } as T;
      await col.insertOne({ ...item });
      return item;
    },

    // after you change an item, save it
    save: async (item: T) => {
      await col.replaceOne({ id: item.id }, item);
      return item;
    },

    remove: async (id: number) => {
      const result = await col.deleteOne({ id });
      if (!result.deletedCount) throw new AppError(404, `${name} not found`);
    },
  };
};
