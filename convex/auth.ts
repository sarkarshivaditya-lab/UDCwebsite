import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { ConvexError } from "convex/values";

// Only this email can access admin
const ADMIN_EMAIL = "urbandiagnostics7@gmail.com";

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email ?? ""))
      .first();

    return user;
  },
});

export const ensureUser = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not logged in",
        code: "UNAUTHENTICATED",
      });
    }

    const email = identity.email ?? "";
    const name = identity.name ?? "";

    // Check if user exists
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first();

    if (existingUser) {
      return existingUser;
    }

    // Only allow admin email to have admin role
    const role = email === ADMIN_EMAIL ? "admin" : "patient";

    // Create new user
    const userId = await ctx.db.insert("users", {
      email,
      name,
      role,
      isActive: true,
    });

    return await ctx.db.get(userId);
  },
});

export const checkAdminAccess = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not logged in",
        code: "UNAUTHENTICATED",
      });
    }

    const email = identity.email ?? "";
    
    // Only allow access if email matches admin email
    if (email !== ADMIN_EMAIL) {
      throw new ConvexError({
        message: "Access denied. Only authorized admin can access this page.",
        code: "FORBIDDEN",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first();

    if (!user || user.role !== "admin") {
      throw new ConvexError({
        message: "Access denied. Only authorized admin can access this page.",
        code: "FORBIDDEN",
      });
    }

    return user;
  },
});