"use client";

import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import { useAuth } from "@clerk/nextjs";
import { ReactNode } from "react";

// Initialize Convex client
const convex = new ConvexReactClient(
  process.env.NEXT_PUBLIC_CONVEX_URL as string
);

interface ConvexClientProviderProps {
  children: ReactNode;
}

/**
 * Convex Client Provider
 *
 * Provides Convex client to the app with Clerk authentication integration.
 * Wrap your app with this provider to enable Convex queries and mutations.
 *
 * @example
 * ```tsx
 * // In your layout.tsx
 * <ConvexClientProvider>
 *   {children}
 * </ConvexClientProvider>
 * ```
 */
export function ConvexClientProvider({ children }: ConvexClientProviderProps) {
  return (
    <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
      {children}
    </ConvexProviderWithClerk>
  );
}

/**
 * Export the convex client for direct access if needed
 */
export { convex };
