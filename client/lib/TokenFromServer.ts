import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// For server components and server actions: gets the JWT of the logged in user.
// Returns undefined when nobody is logged in.
const getTokenFromServer = async () => {
    try {
        const jwtToken = await auth.api.getToken({
            headers: await headers()
        });
        return jwtToken?.token;
    } catch {
        return undefined;
    }
};

export default getTokenFromServer;
