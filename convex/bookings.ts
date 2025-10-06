import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { ConvexError } from "convex/values";

// Get all bookings (admin/staff only)
export const getAllBookings = query({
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

    const bookings = await ctx.db.query("bookings").order("desc").collect();
    return bookings;
  },
});

// Get bookings by status
export const getBookingsByStatus = query({
  args: {
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("in_progress"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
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

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Unauthorized access",
        code: "FORBIDDEN",
      });
    }

    const bookings = await ctx.db
      .query("bookings")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .order("desc")
      .collect();

    return bookings;
  },
});

// Create a new booking
export const createBooking = mutation({
  args: {
    patientName: v.string(),
    patientEmail: v.optional(v.string()),
    patientPhone: v.string(),
    patientAge: v.optional(v.number()),
    patientGender: v.optional(
      v.union(v.literal("male"), v.literal("female"), v.literal("other"))
    ),
    address: v.string(),
    services: v.array(v.string()),
    bookingType: v.union(v.literal("home_collection"), v.literal("lab_visit")),
    preferredDate: v.string(),
    preferredTime: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    let createdBy = undefined;

    if (identity) {
      const user = await ctx.db
        .query("users")
        .withIndex("by_email", (q) => q.eq("email", identity.email!))
        .first();
      createdBy = user?._id;
    }

    const bookingId = await ctx.db.insert("bookings", {
      patientName: args.patientName,
      patientEmail: args.patientEmail,
      patientPhone: args.patientPhone,
      patientAge: args.patientAge,
      patientGender: args.patientGender,
      address: args.address,
      services: args.services,
      bookingType: args.bookingType,
      preferredDate: args.preferredDate,
      preferredTime: args.preferredTime,
      status: "pending",
      notes: args.notes,
      createdBy,
    });

    return bookingId;
  },
});

// Update booking status
export const updateBookingStatus = mutation({
  args: {
    bookingId: v.id("bookings"),
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("in_progress"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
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

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Unauthorized access",
        code: "FORBIDDEN",
      });
    }

    await ctx.db.patch(args.bookingId, {
      status: args.status,
    });

    return args.bookingId;
  },
});

// Assign collector to booking
export const assignCollector = mutation({
  args: {
    bookingId: v.id("bookings"),
    collectorName: v.string(),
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

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Unauthorized access",
        code: "FORBIDDEN",
      });
    }

    await ctx.db.patch(args.bookingId, {
      assignedCollector: args.collectorName,
    });

    return args.bookingId;
  },
});

// Delete booking
export const deleteBooking = mutation({
  args: {
    bookingId: v.id("bookings"),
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
        message: "Only admins can delete bookings",
        code: "FORBIDDEN",
      });
    }

    await ctx.db.delete(args.bookingId);
    return args.bookingId;
  },
});

// Get booking statistics
export const getBookingStats = query({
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

    const allBookings = await ctx.db.query("bookings").collect();

    const stats = {
      total: allBookings.length,
      pending: allBookings.filter((b) => b.status === "pending").length,
      confirmed: allBookings.filter((b) => b.status === "confirmed").length,
      inProgress: allBookings.filter((b) => b.status === "in_progress").length,
      completed: allBookings.filter((b) => b.status === "completed").length,
      cancelled: allBookings.filter((b) => b.status === "cancelled").length,
      homeCollection: allBookings.filter(
        (b) => b.bookingType === "home_collection"
      ).length,
      labVisit: allBookings.filter((b) => b.bookingType === "lab_visit")
        .length,
    };

    return stats;
  },
});
