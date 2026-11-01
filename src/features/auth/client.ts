import { getSafeReturnPath } from "@/lib/auth-navigation";
import { authClient } from "@/lib/auth-client";

export const signInWithGoogle = async (returnTo = "/dashboard") => {
    await authClient.signIn.social({
        provider: "google",
        callbackURL: getSafeReturnPath(returnTo),
    });
};
