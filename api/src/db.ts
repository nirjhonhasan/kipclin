import { MongoClient } from "mongodb";
import { config } from "./config.ts";

const client = new MongoClient(config.mongoUri);

// Modules use this to read and save data, for example: db.collection("categories")
export const db = client.db(config.dbName);

export async function connectToMongoDB() {
  await client.connect();
  await db.command({ ping: 1 });
  console.log(`You successfully connected to MongoDB (database: ${config.dbName})!`);
}

// Indexes keep searches fast and stop duplicates (see docs/03-database-design.md)
export async function createIndexes() {
  const collections = ["users", "categories", "areas", "recyclingCenters", "requests", "payments", "notifications"];
  for (const name of collections) await db.collection(name).createIndex({ id: 1 }, { unique: true });

  await db.collection("requests").createIndex({ requestNumber: 1 }, { unique: true });
  await db.collection("requests").createIndex({ customerId: 1, createdAt: -1 });
  await db.collection("requests").createIndex({ operatorId: 1, status: 1 });
  await db.collection("requests").createIndex({ status: 1, paymentStatus: 1, createdAt: -1 });
  await db.collection("payments").createIndex({ transactionId: 1 }, { unique: true });
  await db.collection("notifications").createIndex({ userId: 1, isRead: 1 });
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}
