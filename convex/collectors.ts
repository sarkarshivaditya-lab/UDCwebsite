import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { ConvexError } from "convex/values";

// Get all collectors
export const getAllCollectors = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not logged in",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Unauthorized access",
        code: "FORBIDDEN",
      });
    }

    const collectors = await ctx.db.query("collectors").collect();
    return collectors;
  },
});

// Create a new collector
export const createCollector = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    email: v.optional(v.string()),
    expertise: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not logged in",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user || user.role !== "admin") {
      throw new ConvexError({
        message: "Only admins can create collectors",
        code: "FORBIDDEN",
      });
    }

    const collectorId = await ctx.db.insert("collectors", {
      name: args.name,
      phone: args.phone,
      email: args.email,
      expertise: args.expertise,
      isActive: true,
    });

    return collectorId;
  },
});
