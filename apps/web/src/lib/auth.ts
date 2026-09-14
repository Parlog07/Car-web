import "server-only";

import { cookies } from "next/headers";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type SessionUser = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: "CLIENT" | "ORGANIZER" | "ADMIN";
  status: "ACTIVE" | "SUSPENDED" | "BANNED";
  avatarUrl?: string | null;
  bio?: string | null;
  createdAt: string;
};

async function fetchSession() {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  if (!cookieHeader) {
    return null;
  }

  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const protocol = headerStore.get("x-forwarded-proto") ?? "http";

  if (!host) {
    return null;
  }

  let response: Response;

  try {
    response = await fetch(`${protocol}://${host}/api/auth/session`, {
      method: "GET",
      headers: {
        cookie: cookieHeader
      },
      cache: "no-store"
    });
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Session fetch failed. Is the API server running?", error);
    }

    return null;
  }

  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as {
    authenticated: boolean;
    user: SessionUser;
  };

  return payload.user;
}

export async function getSessionUser() {
  return fetchSession();
}

export async function requireRole(allowedRoles: SessionUser["role"] | SessionUser["role"][]) {
  const user = await fetchSession();
  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  if (!user) {
    redirect("/login");
  }

  if (!roles.includes(user.role)) {
    redirect(user.role === "ADMIN" ? "/admin" : "/dashboard");
  }

  return user;
}

export async function redirectAuthenticatedUser() {
  const user = await fetchSession();

  if (!user) {
    return;
  }

  redirect(user.role === "ADMIN" ? "/admin" : "/dashboard");
}
