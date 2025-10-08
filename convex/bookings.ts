import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { ConvexError } from "convex/values";

// Valid services list for validation
const VALID_SERVICES = [
  "Computerized E.C.G.",
  "Digital X-ray (Dr. System)",
  "Ambulatory B.P.",
  "Pulmonary Function Test",
  "Computerized Path Lab",
  "Thyroid Function Test",
  "Pap-smear",
  "Histopathology",
  "Biopsy",
];

// Validation helpers
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone: string): boolean {
  // Indian phone number format (10 digits)
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone.replace(/\s+/g, ''));
}

function isValidDate(dateStr: string): boolean {
  const date = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today && !isNaN(date.getTime());
}

function sanitizeString(str: string, maxLength: number): string {
  return str.trim().slice(0, maxLength);
}

// Get all bookings (admin/staff only)
export const getBookings = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "Not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .unique();

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Access denied",
        code: "FORBIDDEN",
      });
    }

    const bookings = await ctx.db.query("bookings").order("desc").collect();
    return bookings;
  },
});

// Create a new booking (public - no authentication required)
export const createBooking = mutation({
  args: {
    patientName: v.string(),
    patientPhone: v.string(),
    patientEmail: v.optional(v.string()),
    patientAge: v.optional(v.number()),
    patientGender: v.optional(v.union(v.literal("male"), v.literal("female"), v.literal("other"))),
    address: v.string(),
    services: v.array(v.string()),
    bookingType: v.union(v.literal("home_collection"), v.literal("lab_visit")),
    preferredDate: v.string(),
    preferredTime: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check for duplicate bookings (same phone, same date within last 5 minutes)
    const recentBookings = await ctx.db
      .query("bookings")
      .filter((q) => q.eq(q.field("patientPhone"), args.patientPhone.replace(/\s+/g, '')))
      .order("desc")
      .take(5);

    const fiveMinutesAgo = Date.now() - (5 * 60 * 1000);
    const recentDuplicate = recentBookings.find(
      booking => booking._creationTime > fiveMinutesAgo
    );

    if (recentDuplicate) {
      throw new ConvexError({
        message: "You have already submitted a booking recently. Please wait a few minutes before submitting another one.",
        code: "CONFLICT",
      });
    }

    // Validate patient name
    const patientName = sanitizeString(args.patientName, 100);
    if (patientName.length < 2) {
      throw new ConvexError({
        message: "Patient name must be at least 2 characters",
        code: "BAD_REQUEST",
      });
    }

    // Validate phone number
    const cleanPhone = args.patientPhone.replace(/\s+/g, '');
    if (!isValidPhone(cleanPhone)) {
      throw new ConvexError({
        message: "Invalid phone number. Must be a valid Indian mobile number (10 digits starting with 6-9)",
        code: "BAD_REQUEST",
      });
    }

    // Validate email if provided
    if (args.patientEmail && args.patientEmail.trim() !== "") {
      if (!isValidEmail(args.patientEmail)) {
        throw new ConvexError({
          message: "Invalid email address",
          code: "BAD_REQUEST",
        });
      }
    }

    // Validate age if provided
    if (args.patientAge !== undefined) {
      if (args.patientAge < 1 || args.patientAge > 150) {
        throw new ConvexError({
          message: "Age must be between 1 and 150",
          code: "BAD_REQUEST",
        });
      }
    }

    // Validate address
    const address = sanitizeString(args.address, 500);
    if (address.length < 10) {
      throw new ConvexError({
        message: "Please provide a complete address (minimum 10 characters)",
        code: "BAD_REQUEST",
      });
    }

    // Validate services
    if (args.services.length === 0) {
      throw new ConvexError({
        message: "Please select at least one service",
        code: "BAD_REQUEST",
      });
    }

    if (args.services.length > 20) {
      throw new ConvexError({
        message: "Too many services selected",
        code: "BAD_REQUEST",
      });
    }

    // Validate each service against allowed list
    const invalidServices = args.services.filter(
      service => !VALID_SERVICES.includes(service)
    );
    if (invalidServices.length > 0) {
      throw new ConvexError({
        message: "Invalid service(s) selected",
        code: "BAD_REQUEST",
      });
    }

    // Validate date
    if (!isValidDate(args.preferredDate)) {
      throw new ConvexError({
        message: "Invalid date. Date must be today or in the future",
        code: "BAD_REQUEST",
      });
    }

    // Validate time slot
    if (!args.preferredTime || args.preferredTime.trim() === "") {
      throw new ConvexError({
        message: "Please select a time slot",
        code: "BAD_REQUEST",
      });
    }

    // Sanitize notes
    const notes = args.notes ? sanitizeString(args.notes, 1000) : undefined;

    const bookingId = await ctx.db.insert("bookings", {
      patientName,
      patientPhone: cleanPhone,
      patientEmail: args.patientEmail?.trim() || undefined,
      patientAge: args.patientAge,
      patientGender: args.patientGender,
      address,
      services: args.services,
      bookingType: args.bookingType,
      preferredDate: args.preferredDate,
      preferredTime: args.preferredTime,
      status: "pending",
      notes,
      paymentStatus: "pending",
    });

    return bookingId;
  },
});

// Update booking status (admin/staff only)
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
        message: "Not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .unique();

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Access denied",
        code: "FORBIDDEN",
      });
    }

    await ctx.db.patch(args.bookingId, {
      status: args.status,
    });
  },
});

// Delete booking (admin only)
export const deleteBooking = mutation({
  args: {
    bookingId: v.id("bookings"),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "Not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .unique();

    if (!user || user.role !== "admin") {
      throw new ConvexError({
        message: "Only admins can delete bookings",
        code: "FORBIDDEN",
      });
    }

    // Get booking details before deletion for audit log
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) {
      throw new ConvexError({
        message: "Booking not found",
        code: "NOT_FOUND",
      });
    }

    await ctx.db.delete(args.bookingId);

    // Create audit log entry
    await ctx.db.insert("auditLogs", {
      userId: user._id,
      userEmail: user.email,
      action: "delete_booking",
      entityType: "booking",
      entityId: args.bookingId,
      details: JSON.stringify({
        patientName: booking.patientName,
        patientPhone: booking.patientPhone,
        bookingType: booking.bookingType,
        status: booking.status,
      }),
    });
  },
});

// Update booking details (admin/staff only)
export const updateBooking = mutation({
  args: {
    bookingId: v.id("bookings"),
    assignedCollector: v.optional(v.string()),
    totalAmount: v.optional(v.number()),
    paymentStatus: v.optional(v.union(v.literal("pending"), v.literal("paid"), v.literal("partial"))),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError({
        message: "Not authenticated",
        code: "UNAUTHENTICATED",
      });
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", identity.email!))
      .unique();

    if (!user || (user.role !== "admin" && user.role !== "staff")) {
      throw new ConvexError({
        message: "Access denied",
        code: "FORBIDDEN",
      });
    }

    const updateData: Record<string, string | number | undefined> = {};
    if (args.assignedCollector !== undefined) updateData.assignedCollector = args.assignedCollector;
    if (args.totalAmount !== undefined) updateData.totalAmount = args.totalAmount;
    if (args.paymentStatus !== undefined) updateData.paymentStatus = args.paymentStatus;
    if (args.notes !== undefined) updateData.notes = args.notes;

    await ctx.db.patch(args.bookingId, updateData);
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