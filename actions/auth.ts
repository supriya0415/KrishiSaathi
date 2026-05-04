"use server";

import { db } from "@/lib/db";
import { users } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import crypto from "crypto";

// Helper to get cookies
async function getCookies() {
  return await cookies();
}

// Simple password hashing (in production, use bcrypt)
function hashPassword(password: string): string {
  const salt = process.env.AUTH_SALT || "default-salt-change-in-production";
  return crypto.createHash("sha256").update(salt + password).digest("hex");
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Generate a simple session token
function generateToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  createdAt: Date;
}

export interface SignupResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

export interface LoginResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

/**
 * Sign up a new user
 */
export async function signup(
  email: string,
  password: string,
  name?: string
): Promise<SignupResult> {
  try {
    // Check if user already exists
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);

    if (existing.length > 0) {
      return {
        success: false,
        error: "User already exists with this email",
      };
    }

    // Hash password
    const hashedPassword = hashPassword(password);

    // Create user
    const [newUser] = await db
      .insert(users)
      .values({
        email: email.toLowerCase(),
        password: hashedPassword,
        name: name || null,
      })
      .returning();

    // Set session cookie
    const token = generateToken();
    const cookieStore = await getCookies();
    cookieStore.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    cookieStore.set("user-id", newUser.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return {
      success: true,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        createdAt: newUser.createdAt,
      },
    };
  } catch (error) {
    console.error("Signup error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Signup failed",
    };
  }
}

/**
 * Login an existing user
 */
export async function login(
  email: string,
  password: string
): Promise<LoginResult> {
  try {
    // Find user by email
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);

    if (!user) {
      return {
        success: false,
        error: "Invalid email or password",
      };
    }

    // Verify password
    if (!verifyPassword(password, user.password)) {
      return {
        success: false,
        error: "Invalid email or password",
      };
    }

    // Set session cookies
    const token = generateToken();
    const cookieStore = await getCookies();
    cookieStore.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    cookieStore.set("user-id", user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
      },
    };
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Login failed",
    };
  }
}

/**
 * Logout the current user
 */
export async function logout(): Promise<void> {
  const cookieStore = await getCookies();
  cookieStore.delete("auth-token");
  cookieStore.delete("user-id");
}

/**
 * Get the current logged in user
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await getCookies();
    const userId = cookieStore.get("user-id")?.value;
    if (!userId) {
      return null;
    }

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    };
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}

/**
 * Check if user is logged in
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}