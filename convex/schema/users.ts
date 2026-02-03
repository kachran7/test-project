import { defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Users table schema
 *
 * This table stores user information synced from Clerk.
 * It's automatically populated when users sign in via the webhook.
 */
export const usersTable = defineTable({
  // Clerk user ID (primary identifier)
  clerkId: v.string(),

  // Basic info
  email: v.string(),
  firstName: v.optional(v.string()),
  lastName: v.optional(v.string()),
  imageUrl: v.optional(v.string()),

  // Subscription/billing
  plan: v.optional(v.union(
    v.literal("free"),
    v.literal("pro"),
    v.literal("enterprise")
  )),
  stripeCustomerId: v.optional(v.string()),
  stripeSubscriptionId: v.optional(v.string()),

  // Metadata
  createdAt: v.number(),
  updatedAt: v.number(),
  lastLoginAt: v.optional(v.number()),

  // Settings
  settings: v.optional(v.object({
    theme: v.optional(v.union(v.literal("light"), v.literal("dark"), v.literal("system"))),
    notifications: v.optional(v.boolean()),
    timezone: v.optional(v.string()),
  })),
})
  .index("by_clerk_id", ["clerkId"])
  .index("by_email", ["email"])
  .index("by_stripe_customer", ["stripeCustomerId"]);
