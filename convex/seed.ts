import { mutation } from "./_generated/server";
import { ConvexError } from "convex/values";

// Seed sample bookings for testing
export const seedSampleBookings = mutation({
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

    if (!user || user.role !== "admin") {
      throw new ConvexError({
        message: "Only admins can seed data",
        code: "FORBIDDEN",
      });
    }

    const sampleBookings = [
      {
        patientName: "Rajesh Kumar",
        patientPhone: "9876543210",
        patientEmail: "rajesh@example.com",
        patientAge: 45,
        patientGender: "male" as const,
        address: "Bistupur, Jamshedpur-831001",
        services: ["Computerized E.C.G.", "Thyroid Function Test"],
        bookingType: "home_collection" as const,
        preferredDate: "2025-10-08",
        preferredTime: "09:00 AM",
        status: "pending" as const,
        notes: "Patient prefers morning collection",
      },
      {
        patientName: "Priya Sharma",
        patientPhone: "9123456789",
        patientEmail: "priya@example.com",
        patientAge: 32,
        patientGender: "female" as const,
        address: "Sakchi, Jamshedpur-831001",
        services: ["Digital X-ray (Dr. System)", "Complete Blood Count"],
        bookingType: "lab_visit" as const,
        preferredDate: "2025-10-07",
        preferredTime: "02:00 PM",
        status: "confirmed" as const,
      },
      {
        patientName: "Amit Verma",
        patientPhone: "9988776655",
        patientAge: 28,
        patientGender: "male" as const,
        address: "Kadma, Jamshedpur-831005",
        services: ["Pulmonary Function Test", "Ambulatory B.P."],
        bookingType: "home_collection" as const,
        preferredDate: "2025-10-09",
        preferredTime: "11:00 AM",
        status: "in_progress" as const,
        assignedCollector: "Ravi Singh",
      },
      {
        patientName: "Sunita Devi",
        patientPhone: "8877665544",
        patientEmail: "sunita@example.com",
        patientAge: 55,
        patientGender: "female" as const,
        address: "Mango, Jamshedpur-831012",
        services: ["Pap-smear", "Thyroid Function Test"],
        bookingType: "lab_visit" as const,
        preferredDate: "2025-10-06",
        preferredTime: "10:00 AM",
        status: "completed" as const,
      },
      {
        patientName: "Vikas Singh",
        patientPhone: "7766554433",
        patientAge: 38,
        patientGender: "male" as const,
        address: "Adityapur, Jamshedpur-832109",
        services: ["Histopathology & Biopsy"],
        bookingType: "lab_visit" as const,
        preferredDate: "2025-10-05",
        preferredTime: "03:00 PM",
        status: "cancelled" as const,
        notes: "Patient rescheduled",
      },
    ];

    for (const booking of sampleBookings) {
      await ctx.db.insert("bookings", {
        ...booking,
        createdBy: user._id,
      });
    }

    return { success: true, count: sampleBookings.length };
  },
});
