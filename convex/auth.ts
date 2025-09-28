import { query, mutation } from "./_generated/server";
import { ConvexError } from "convex/values";
import { v } from "convex/values";

// Create or update user profile
export const createOrUpdateUser = mutation({
  args: {},
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .unique();

    if (existingUser) {
      // Update existing user
      await ctx.db.patch(existingUser._id, {
        name: identity.name || existingUser.name,
        isActive: true,
      });
      return existingUser._id;
    } else {
      // Create new user - first user becomes admin, others become patients
      const userCount = await ctx.db.query("users").collect();
      const role = userCount.length === 0 ? "admin" : "patient";

      const userId = await ctx.db.insert("users", {
        email: identity.email!,
        name: identity.name || "User",
        role,
        isActive: true,
      });
      return userId;
    }
  },
});

// Get current user
export const getCurrentUser = query({
  args: {},
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .unique();

    return user;
  },
});

// Check if user is admin or staff
export const checkAdminAccess = query({
  args: {},
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return false;
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .unique();

    return user?.role === "admin" || user?.role === "staff";
  },
});

// Update user role (admin only)
export const updateUserRole = mutation({
  args: {
    userId: v.id("users"),
    role: v.union(v.literal("admin"), v.literal("staff"), v.literal("patient")),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .unique();

    if (!currentUser || currentUser.role !== "admin") {
      throw new ConvexError({
        message: "Access denied. Admin role required.",
        code: "FORBIDDEN",
      });
    }

    await ctx.db.patch(args.userId, {
      role: args.role,
    });

    return { success: true };
  },
});