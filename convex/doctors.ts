import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { ConvexError } from "convex/values";

// Get all doctors (public access for customers to see)
export const getDoctors = query({
  args: {},
  handler: async (ctx) => {
    const doctors = await ctx.db
      .query("doctors")
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();
    
    // Return doctors sorted by chamber, but exclude sensitive contact information for public view
    return doctors
      .sort((a, b) => a.chamberNumber - b.chamberNumber)
      .map(doctor => ({
        _id: doctor._id,
        _creationTime: doctor._creationTime,
        name: doctor.name,
        specialization: doctor.specialization,
        qualification: doctor.qualification,
        chamberNumber: doctor.chamberNumber,
        availableDays: doctor.availableDays,
        startTime: doctor.startTime,
        endTime: doctor.endTime,
        isActive: doctor.isActive,
        // Exclude phone and email for public queries
      }));
  },
});

// Get doctors by chamber number
export const getDoctorsByChamber = query({
  args: { chamberNumber: v.union(v.literal(1), v.literal(2), v.literal(3), v.literal(4)) },
  handler: async (ctx, args) => {
    const doctors = await ctx.db
      .query("doctors")
      .withIndex("by_chamber", (q) => q.eq("chamberNumber", args.chamberNumber))
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();
    
    return doctors;
  },
});

// Get all doctors (admin only)
export const getAllDoctors = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email ?? ""))
      .first();

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Unauthorized access",
        code: "FORBIDDEN",
      });
    }

    const doctors = await ctx.db.query("doctors").collect();
    return doctors.sort((a, b) => a.chamberNumber - b.chamberNumber);
  },
});

// Create a new doctor (admin only)
export const createDoctor = mutation({
  args: {
    name: v.string(),
    specialization: v.string(),
    qualification: v.optional(v.string()),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    chamberNumber: v.union(v.literal(1), v.literal(2), v.literal(3), v.literal(4)),
    availableDays: v.array(v.string()),
    startTime: v.string(),
    endTime: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email ?? ""))
      .first();

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Unauthorized access",
        code: "FORBIDDEN",
      });
    }

    const doctorId = await ctx.db.insert("doctors", {
      name: args.name,
      specialization: args.specialization,
      qualification: args.qualification,
      phone: args.phone,
      email: args.email,
      chamberNumber: args.chamberNumber,
      availableDays: args.availableDays,
      startTime: args.startTime,
      endTime: args.endTime,
      isActive: true,
    });

    return doctorId;
  },
});

// Update doctor information (admin only)
export const updateDoctor = mutation({
  args: {
    id: v.id("doctors"),
    name: v.optional(v.string()),
    specialization: v.optional(v.string()),
    qualification: v.optional(v.string()),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    chamberNumber: v.optional(v.union(v.literal(1), v.literal(2), v.literal(3), v.literal(4))),
    availableDays: v.optional(v.array(v.string())),
    startTime: v.optional(v.string()),
    endTime: v.optional(v.string()),
    isActive: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email ?? ""))
      .first();

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Unauthorized access",
        code: "FORBIDDEN",
      });
    }

    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

// Delete doctor (admin only)
export const deleteDoctor = mutation({
  args: { id: v.id("doctors") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "User not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email ?? ""))
      .first();

    if (!user || user.role !== "admin") {
      throw new ConvexError({
        message: "Only admins can delete doctors",
        code: "FORBIDDEN",
      });
    }

    await ctx.db.delete(args.id);
  },
});