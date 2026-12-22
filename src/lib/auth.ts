import { betterAuth } from "better-auth";
import { expo } from "@better-auth/expo";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import { users, sessions, accounts, verifications } from "./schema";
import { sendWelcomeEmail } from "./mailer";
import { cache } from "react";
import { headers } from "next/headers";

export const auth = betterAuth({
  plugins: [expo()],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: users,
      session: sessions,
      account: accounts,
      verification: verifications,
    },
  }),
  user: {
    // Lets signed-in users (web and the Android app) delete their own account.
    deleteUser: { enabled: true },
    additionalFields: {
      isPro: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      subscriptionStatus: {
        type: "string",
        required: false,
        input: false,
      },
      razorpaySubscriptionId: {
        type: "string",
        required: false,
        input: false,
      },
      razorpayCustomerId: {
        type: "string",
        required: false,
        input: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    minPasswordLength: 6,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  trustedOrigins: [
    "https://www.gamifiedaptitude.com",
    "https://gamifiedaptitude.com",
    "http://localhost:3001",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "http://10.0.2.2:3000",
    "http://10.0.2.2:3001",
    "http://localhost:8081",
    "games-apti://",
    "blync://",
    "blync://*",
  ],
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  rateLimit: {
    window: 60,
    max: 10,
    // Every page view reads the session, so counting it here logged people out
    // of the UI after ten pages, or sooner on shared college Wi-Fi.
    customRules: { "/get-session": false },
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          try {
            await sendWelcomeEmail(user.email, user.name ?? 'there');
          } catch (err) {
            console.error('[mailer] welcome email failed:', err);
          }
        },
      },
    },
  },
});

export const getCachedSession = cache(async () => {
  try {
    return await auth.api.getSession({
      headers: await headers(),
    });
  } catch (error) {
    if (error instanceof Error && ((error as any).digest === "DYNAMIC_SERVER_USAGE" || error.message?.includes("Dynamic server usage"))) {
      throw error;
    }
    console.error("[getCachedSession] Error fetching session:", error);
    return null;
  }
});
