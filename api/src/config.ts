import "dotenv/config";

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is missing in the .env file`);
  return value;
}

// Special characters in a password must be encoded inside the connection link
const dbUsername = encodeURIComponent(required("DB_USERNAME"));
const dbPassword = encodeURIComponent(required("DB_PASSWORD"));

export const config = {
  // The website address that may call this API (CORS)
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  // Stripe secret key (test key for now). Payment does not work without it.
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
  dbName: process.env.DB_NAME || "kipclin",
  mongoUri: `mongodb+srv://${dbUsername}:${dbPassword}@cluster0.j3el2ic.mongodb.net/`,
};
