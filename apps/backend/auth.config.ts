import { NextAuthConfig } from "next-auth";
export default {
  // Keep middleware config minimal and free of any Node-only or database imports.
  // Actual providers are configured in `auth.ts` (Node runtime only).
  providers: [],
} satisfies NextAuthConfig;
