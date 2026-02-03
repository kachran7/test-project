/**
 * Convex Client Utilities
 *
 * This file provides helper functions and types for working with Convex.
 */

import { ConvexReactClient } from "convex/react";

// Singleton Convex client instance
let convexClient: ConvexReactClient | null = null;

/**
 * Get or create the Convex client instance
 */
export function getConvexClient(): ConvexReactClient {
  if (!convexClient) {
    const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
    if (!convexUrl) {
      throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
    }
    convexClient = new ConvexReactClient(convexUrl);
  }
  return convexClient;
}

/**
 * Type helper for Convex query results
 * Use this to type your query return values
 */
export type QueryResult<T> = T | undefined;

/**
 * Type helper for Convex mutation results
 */
export type MutationResult<T> = Promise<T>;

/**
 * Error class for Convex-related errors
 */
export class ConvexError extends Error {
  constructor(
    message: string,
    public code?: string,
    public details?: unknown
  ) {
    super(message);
    this.name = "ConvexError";
  }
}

/**
 * Handle Convex errors gracefully
 */
export function handleConvexError(error: unknown): never {
  if (error instanceof Error) {
    throw new ConvexError(error.message, "CONVEX_ERROR", error);
  }
  throw new ConvexError("An unknown error occurred", "UNKNOWN_ERROR", error);
}

/**
 * Check if an error is a Convex error
 */
export function isConvexError(error: unknown): error is ConvexError {
  return error instanceof ConvexError;
}
