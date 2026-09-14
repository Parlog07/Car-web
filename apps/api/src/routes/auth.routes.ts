import { Router, type Request, type Response } from "express";
import { UserRole, UserStatus } from "@prisma/client";
import { z } from "zod";

import { clearAuthCookies, ensureDefaultAdmin, hashPassword, sanitizeUser, setAuthCookies, signAuthToken, verifyPassword } from "../lib/auth.js";
import { requireAuth } from "../middleware/auth.js";
import { createUser, getUserByEmail, getUserById, updateUserProfile } from "../lib/user-store.js";

const router = Router();

const registerSchema = z
  .object({
    fullName: z.string().trim().min(3, "Full name is required"),
    email: z.string().trim().email("Valid email is required"),
    phone: z.string().trim().min(8, "Phone number is required"),
    role: z.enum(["CLIENT", "ORGANIZER"]).optional().default("CLIENT"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must include an uppercase letter")
      .regex(/[a-z]/, "Password must include a lowercase letter")
      .regex(/[0-9]/, "Password must include a number"),
    confirmPassword: z.string()
  })
  .refine((payload) => payload.password === payload.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match"
  });

router.post("/register", async (req, res) => {
  await ensureDefaultAdmin();
  const payload = registerSchema.parse(req.body);
  const normalizedEmail = payload.email.toLowerCase();
  const existingUser = await getUserByEmail(normalizedEmail);

  if (existingUser) {
    return res.status(409).json({ message: "An account already exists for this email address" });
  }

  const role = payload.role === "ORGANIZER" ? UserRole.ORGANIZER : UserRole.CLIENT;

  const user = await createUser({
    fullName: payload.fullName,
    email: normalizedEmail,
    phone: payload.phone,
    passwordHash: await hashPassword(payload.password),
    role,
    status: UserStatus.ACTIVE
  });

  const token = signAuthToken(user);
  setAuthCookies(res, token, user.role);

  return res.status(201).json({
    message: "Registration successful",
    session: {
      user: sanitizeUser(user),
      role: user.role
    }
  });
});

const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(8, "Password is required")
});

async function processLogin(req: Request, res: Response, targetRole?: UserRole) {
  await ensureDefaultAdmin();
  const payload = loginSchema.parse(req.body);
  const normalizedEmail = payload.email.toLowerCase();
  const user = await getUserByEmail(normalizedEmail);

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  if (targetRole === UserRole.ADMIN && user.role !== UserRole.ADMIN) {
    return res.status(403).json({ message: "This account does not have admin access" });
  }

  if (user.status !== UserStatus.ACTIVE) {
    return res.status(403).json({ message: `Account is ${user.status.toLowerCase()}` });
  }

  const isPasswordValid = await verifyPassword(payload.password, user.passwordHash);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = signAuthToken(user);
  setAuthCookies(res, token, user.role);

  return res.json({
    session: {
      user: sanitizeUser(user),
      role: user.role
    }
  });
}

router.post("/login", async (req, res) => processLogin(req, res));
router.post("/admin/login", async (req, res) => processLogin(req, res, UserRole.ADMIN));

router.get("/session", requireAuth, async (req, res) => {
  const user = await getUserById(req.auth!.sub);

  if (!user) {
    clearAuthCookies(res);
    return res.status(401).json({ message: "Session not found" });
  }

  return res.json({
    authenticated: true,
    user: sanitizeUser(user)
  });
});

router.patch("/profile", requireAuth, async (req, res) => {
  const payload = z
    .object({
      fullName: z.string().trim().min(3, "Full name is required").optional(),
      phone: z.string().trim().min(8, "Phone number is required").optional(),
      bio: z.string().optional(),
      avatarUrl: z.string().optional(),
      currentPassword: z.string().optional(),
      newPassword: z.string().optional()
    })
    .parse(req.body);

  const existingUser = await getUserById(req.auth!.sub);
  if (!existingUser) {
    clearAuthCookies(res);
    return res.status(404).json({ message: "User not found" });
  }

  let newPasswordHash: string | undefined;

  if (payload.newPassword) {
    if (!payload.currentPassword) {
      return res.status(400).json({ message: "Current password is required to change password" });
    }
    const isValid = await verifyPassword(payload.currentPassword, existingUser.passwordHash);
    if (!isValid) {
      return res.status(400).json({ message: "Incorrect current password" });
    }
    if (payload.newPassword.length < 8) {
      return res.status(400).json({ message: "New password must be at least 8 characters" });
    }
    newPasswordHash = await hashPassword(payload.newPassword);
  }

  const updatedUser = await updateUserProfile(req.auth!.sub, {
    fullName: payload.fullName,
    phone: payload.phone,
    bio: payload.bio,
    avatarUrl: payload.avatarUrl,
    passwordHash: newPasswordHash
  });

  return res.json({
    message: "Profile updated successfully",
    user: sanitizeUser(updatedUser!)
  });
});

router.post("/logout", (_req, res) => {
  clearAuthCookies(res);
  return res.json({
    message: "Logged out successfully"
  });
});

export default router;
