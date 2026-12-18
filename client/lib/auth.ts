import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

// The MongoDB Atlas login comes from .env.local (same as api/.env)
const username = encodeURIComponent(process.env.DB_USERNAME as string);
const password = encodeURIComponent(process.env.DB_PASSWORD as string);
const client = new MongoClient(`mongodb+srv://${username}:${password}@cluster0.j3el2ic.mongodb.net/`);
const db = client.db(process.env.DB_NAME || "kipclin");

export const auth = betterAuth({

    database: mongodbAdapter(db, {
        client,
    }),

    // Gives the JWT that Express will check (see lib/TokenFromServer.ts)
    plugins: [jwt()],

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