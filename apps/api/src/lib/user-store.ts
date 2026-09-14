import { UserRole, UserStatus, type User } from "@prisma/client";
import { prisma } from "./prisma.js";

export type AppUser = Pick<User, "id" | "fullName" | "email" | "phone" | "passwordHash" | "role" | "status" | "avatarUrl" | "bio" | "createdAt">;

const globalForUserStore = globalThis as unknown as {
  memoryUsers?: Map<string, AppUser>;
};

const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
const memoryUsers = globalForUserStore.memoryUsers ?? new Map<string, AppUser>();

if (!globalForUserStore.memoryUsers) {
  globalForUserStore.memoryUsers = memoryUsers;
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function toAppUser(user: User): AppUser {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    passwordHash: user.passwordHash,
    role: user.role,
    status: user.status,
    avatarUrl: user.avatarUrl ?? null,
    bio: user.bio ?? null,
    createdAt: user.createdAt
  };
}

function findMemoryUserByEmail(email: string) {
  const normalizedEmail = normalizeEmail(email);
  for (const user of memoryUsers.values()) {
    if (user.email === normalizedEmail) {
      return user;
    }
  }
  return null;
}

export function getStorageMode() {
  return hasDatabaseUrl ? "database" : "memory";
}

export async function getUserByEmail(email: string) {
  const normalizedEmail = normalizeEmail(email);
  if (!hasDatabaseUrl) {
    return findMemoryUserByEmail(normalizedEmail);
  }
  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail }
  });
  return user ? toAppUser(user) : null;
}

export async function getUserById(id: string) {
  if (!hasDatabaseUrl) {
    return memoryUsers.get(id) ?? null;
  }
  const user = await prisma.user.findUnique({
    where: { id }
  });
  return user ? toAppUser(user) : null;
}

export async function createUser(input: {
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: UserRole;
  status: UserStatus;
  avatarUrl?: string;
  bio?: string;
}) {
  const normalizedEmail = normalizeEmail(input.email);

  if (!hasDatabaseUrl) {
    const user: AppUser = {
      id: crypto.randomUUID(),
      fullName: input.fullName,
      email: normalizedEmail,
      phone: input.phone,
      passwordHash: input.passwordHash,
      role: input.role,
      status: input.status,
      avatarUrl: input.avatarUrl ?? null,
      bio: input.bio ?? null,
      createdAt: new Date()
    };
    memoryUsers.set(user.id, user);
    return user;
  }

  const user = await prisma.user.create({
    data: {
      fullName: input.fullName,
      email: normalizedEmail,
      phone: input.phone,
      passwordHash: input.passwordHash,
      role: input.role,
      status: input.status,
      avatarUrl: input.avatarUrl,
      bio: input.bio
    }
  });

  return toAppUser(user);
}

export async function updateUserProfile(
  id: string,
  input: { fullName?: string; phone?: string; bio?: string; avatarUrl?: string; passwordHash?: string }
) {
  if (!hasDatabaseUrl) {
    const existingUser = memoryUsers.get(id);
    if (!existingUser) return null;
    const updatedUser: AppUser = {
      ...existingUser,
      fullName: input.fullName ?? existingUser.fullName,
      phone: input.phone ?? existingUser.phone,
      bio: input.bio !== undefined ? input.bio : existingUser.bio,
      avatarUrl: input.avatarUrl !== undefined ? input.avatarUrl : existingUser.avatarUrl,
      passwordHash: input.passwordHash ?? existingUser.passwordHash
    };
    memoryUsers.set(id, updatedUser);
    return updatedUser;
  }

  const user = await prisma.user.update({
    where: { id },
    data: input
  });

  return toAppUser(user);
}

export async function listAllUsers() {
  if (!hasDatabaseUrl) {
    return Array.from(memoryUsers.values());
  }
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" }
  });
  return users.map(toAppUser);
}

export async function updateUserStatus(id: string, status: UserStatus) {
  if (!hasDatabaseUrl) {
    const existing = memoryUsers.get(id);
    if (!existing) return null;
    const updated = { ...existing, status };
    memoryUsers.set(id, updated);
    return updated;
  }
  const user = await prisma.user.update({
    where: { id },
    data: { status }
  });
  return toAppUser(user);
}
