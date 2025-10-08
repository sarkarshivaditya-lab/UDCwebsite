import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { ConvexError } from "convex/values";

const ADMIN_EMAIL = "urbandiagnostics7@gmail.com";

export const updateCurrentUser = mutation({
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

    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first();

    if (existingUser) {
      return existingUser;
    }

    // Only allow admin email to have admin role
    const role = email === ADMIN_EMAIL ? "admin" : "patient";

    const userId = await ctx.db.insert("users", {
      email,
      name,
      role,
      isActive: true,
    });

    return await ctx.db.get(userId);
  },
});