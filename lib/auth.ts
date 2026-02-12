import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { emailOTP } from "better-auth/plugins";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  // plugins: [
  //   emailOTP({
  //     async sendVerificationOTP({ email, otp, type }) {
  //       if (type === "sign-in") {
  //         console.log({
  //           email,
  //           otp,
  //         });
  //       }
  //     },
  //   }),
  // ],
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },
});
