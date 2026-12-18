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
  dbName: process.env.DB_NAME || "kipclin",
  mongoUri: `mongodb+srv://${dbUsername}:${dbPassword}@cluster0.j3el2ic.mongodb.net/`,
};
