import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

export async function requireAdminAccess(request: Request | NextRequest) {
  const token = await getToken({
    req: request as NextRequest,
    secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  });

  if (token?.role !== "admin") {
    throw new Error("Unauthorized");
  }
}