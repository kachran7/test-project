import { v } from "convex/values";
import { mutation, query } from "../_generated/server";

/**
 * List all projects for the current user
 */
export const list = query({
  args: {
    status: v.optional(v.union(
      v.literal("active"),
      v.literal("archived"),
      v.literal("deleted")
    )),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return [];
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) {
      return [];
    }

    let projectsQuery = ctx.db
      .query("projects")
      .withIndex("by_user", (q) => q.eq("userId", user._id));

    const projects = await projectsQuery.collect();

    // Filter by status if provided
    if (args.status) {
      return projects.filter((p) => p.status === args.status);
    }

    // Default: exclude deleted
    return projects.filter((p) => p.status !== "deleted");
  },
});

/**
 * Get a single project by ID
 */
export const getById = query({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const project = await ctx.db.get(args.id);
    if (!project) {
      return null;
    }

    // Verify ownership
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user || project.userId !== user._id) {
      return null;
    }

    return project;
  },
});

/**
 * Create a new project
 */
export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const now = Date.now();

    const projectId = await ctx.db.insert("projects", {
      userId: user._id,
      name: args.name,
      description: args.description,
      status: "active",
      createdAt: now,
      updatedAt: now,
    });

    // Log the action
    await ctx.db.insert("auditLogs", {
      userId: user._id,
      action: "project.created",
      resource: "projects",
      resourceId: projectId,
      timestamp: now,
    });

    return projectId;
  },
});

/**
 * Update a project
 */
export const update = mutation({
  args: {
    id: v.id("projects"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    status: v.optional(v.union(
      v.literal("active"),
      v.literal("archived"),
      v.literal("deleted")
    )),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }

    const project = await ctx.db.get(args.id);
    if (!project) {
      throw new Error("Project not found");
    }

    // Verify ownership
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user || project.userId !== user._id) {
      throw new Error("Unauthorized");
    }

    const updates: Record<string, any> = {
      updatedAt: Date.now(),
    };

    if (args.name !== undefined) updates.name = args.name;
    if (args.description !== undefined) updates.description = args.description;
    if (args.status !== undefined) updates.status = args.status;

    await ctx.db.patch(args.id, updates);

    // Log the action
    await ctx.db.insert("auditLogs", {
      userId: user._id,
      action: "project.updated",
      resource: "projects",
      resourceId: args.id,
      metadata: { updates: Object.keys(updates) },
      timestamp: Date.now(),
    });

    return { success: true };
  },
});

/**
 * Delete a project (soft delete)
 */
export const remove = mutation({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }

    const project = await ctx.db.get(args.id);
    if (!project) {
      throw new Error("Project not found");
    }

    // Verify ownership
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user || project.userId !== user._id) {
      throw new Error("Unauthorized");
    }

    // Soft delete
    await ctx.db.patch(args.id, {
      status: "deleted",
      updatedAt: Date.now(),
    });

    // Log the action
    await ctx.db.insert("auditLogs", {
      userId: user._id,
      action: "project.deleted",
      resource: "projects",
      resourceId: args.id,
      timestamp: Date.now(),
    });

    return { success: true };
  },
});
