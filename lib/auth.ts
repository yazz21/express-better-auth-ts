import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db/db.js";
import { account, session, user, verification} from "../db/schema.js";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider:"pg",
    schema: {
      account: account,
      session: session,
      user: user,
      verification: verification
    },
  }), 
    secret: process.env.BETTER_AUTH_SECRET!,
    url: process.env.BETTER_AUTH_URL!,
    emailAndPassword: {
        enabled: true,
        autoSignIn: false
    },
    trustedOrigins: ['http://localhost:5173']
});