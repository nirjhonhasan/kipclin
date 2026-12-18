import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { APIError } from "better-auth/api";
import { MongoClient, ObjectId } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

// The MongoDB Atlas login comes from .env.local (same as api/.env)
const username = encodeURIComponent(process.env.DB_USERNAME as string);
const password = encodeURIComponent(process.env.DB_PASSWORD as string);
const client = new MongoClient(`mongodb+srv://${username}:${password}@cluster0.j3el2ic.mongodb.net/`);
export const db = client.db(process.env.DB_NAME || "kipclin");

export const auth = betterAuth({

    database: mongodbAdapter(db, {
        client,
    }),

    // Gives the JWT that Express will check (see lib/TokenFromServer.ts)
    plugins: [jwt()],

    // A disabled account (banned: true) cannot log in. The admin disables operators.
    databaseHooks: {
        session: {
            create: {
                before: async (session) => {
                    const user = await db.collection("user").findOne({ _id: new ObjectId(session.userId) });
                    if (user?.banned) throw new APIError("FORBIDDEN", { message: "This account is disabled. Please contact the admin." });
                },
            },
        },
    },

    emailAndPassword: {
        enabled: true,
    },

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },

    user: {
        additionalFields: {
            role: {
                defaultValue: "CUSTOMER",
                type: "string",
                input: false
            },
            // The sign up form asks for it. Google users do not have one yet.
            phone: {
                type: "string",
                required: false
            }
        }
    }


});