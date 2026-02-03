/**
 * Convex Auth Configuration
 *
 * This file configures Clerk authentication for Convex.
 * Make sure to set CLERK_ISSUER_URL in your Convex environment variables.
 *
 * Setup instructions:
 * 1. Go to Clerk Dashboard -> JWT Templates
 * 2. Create a new template with the "Convex" preset
 * 3. Copy the Issuer URL
 * 4. Run: npx convex env set CLERK_ISSUER_URL <your-issuer-url>
 */

const authConfig = {
  providers: [
    {
      domain: process.env.CLERK_ISSUER_URL,
      applicationID: "convex",
    },
  ],
};

export default authConfig;
