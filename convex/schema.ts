import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
    role: v.union(v.literal("admin"), v.literal("staff"), v.literal("patient")),
    phone: v.optional(v.string()),
    isActive: v.boolean(),
  }).index("by_email", ["email"]),

  bookings: defineTable({
    patientName: v.string(),
    patientEmail: v.optional(v.string()),
    patientPhone: v.string(),
    patientAge: v.optional(v.number()),
    patientGender: v.optional(v.union(v.literal("male"), v.literal("female"), v.literal("other"))),
    address: v.string(),
    services: v.array(v.string()),
    bookingType: v.union(v.literal("home_collection"), v.literal("lab_visit")),
    preferredDate: v.string(),
    preferredTime: v.string(),
    status: v.union(
      v.literal("pending"), 
      v.literal("confirmed"), 
      v.literal("in_progress"), 
      v.literal("completed"), 
      v.literal("cancelled")
    ),
    notes: v.optional(v.string()),
    assignedCollector: v.optional(v.string()),
    totalAmount: v.optional(v.number()),
    paymentStatus: v.optional(v.union(v.literal("pending"), v.literal("paid"), v.literal("partial"))),
    createdBy: v.optional(v.id("users")),
  })
    .index("by_status", ["status"])
    .index("by_date", ["preferredDate"])
    .index("by_booking_type", ["bookingType"])
    .index("by_assigned_collector", ["assignedCollector"]),

  collectors: defineTable({
    name: v.string(),
    phone: v.string(),
    email: v.optional(v.string()),
    isActive: v.boolean(),
    expertise: v.array(v.string()),
  }),

  doctors: defineTable({
    name: v.string(),
    specialization: v.string(),
    qualification: v.optional(v.string()),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    chamberNumber: v.union(v.literal(1), v.literal(2), v.literal(3), v.literal(4)),
    availableDays: v.array(v.string()),
    startTime: v.string(),
    endTime: v.string(),
    isActive: v.boolean(),
  }).index("by_chamber", ["chamberNumber"]),

  auditLogs: defineTable({
    userId: v.id("users"),
    userEmail: v.string(),
    action: v.string(), // e.g., "delete_booking", "update_doctor", "create_doctor"
    entityType: v.string(), // e.g., "booking", "doctor", "collector"
    entityId: v.string(), // ID of the affected entity
    details: v.optional(v.string()), // JSON string with additional details
  }).index("by_user", ["userId"]).index("by_entity", ["entityType", "entityId"]),
});