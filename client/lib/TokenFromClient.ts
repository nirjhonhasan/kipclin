import { authClient } from "./auth-client";

// For client components (browser): gets the JWT of the logged in user.
// Returns undefined when nobody is logged in.
const getTokenFromClient = async () => {
    const { data } = await authClient.token();
    return data?.token;
};

export default getTokenFromClient;
