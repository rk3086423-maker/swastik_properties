import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    phone?: string | null;
    accessToken?: string;
  }

  interface Session {
    accessToken?: string;
    user: DefaultSession["user"] & {
      id: string;
      role: string;
      phone?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    id?: string;
    role?: string;
    phone?: string | null;
  }
}
