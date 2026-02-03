/**
 * Environment Configuration
 *
 * This module provides type-safe access to environment variables
 * across different deployment environments.
 */

type Environment = 'development' | 'staging' | 'production';

interface EnvironmentConfig {
  // Clerk
  clerkPublishableKey: string;
  clerkSecretKey?: string;

  // Convex
  convexUrl: string;

  // App
  appUrl: string;

  // Feature flags
  features: {
    analytics: boolean;
    stripe: boolean;
    emailNotifications: boolean;
  };
}

const getEnvVar = (key: string, defaultValue = ''): string => {
  if (typeof window !== 'undefined') {
    // Client-side: only NEXT_PUBLIC_ vars are available
    return (process.env[key] as string) || defaultValue;
  }
  return process.env[key] || defaultValue;
};

const environments: Record<Environment, EnvironmentConfig> = {
  development: {
    clerkPublishableKey: getEnvVar('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY'),
    clerkSecretKey: getEnvVar('CLERK_SECRET_KEY'),
    convexUrl: getEnvVar('NEXT_PUBLIC_CONVEX_URL'),
    appUrl: getEnvVar('NEXT_PUBLIC_APP_URL', 'http://localhost:3000'),
    features: {
      analytics: false,
      stripe: false,
      emailNotifications: false,
    },
  },
  staging: {
    clerkPublishableKey: getEnvVar('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY'),
    clerkSecretKey: getEnvVar('CLERK_SECRET_KEY'),
    convexUrl: getEnvVar('NEXT_PUBLIC_CONVEX_URL'),
    appUrl: getEnvVar('NEXT_PUBLIC_APP_URL'),
    features: {
      analytics: true,
      stripe: true,
      emailNotifications: false,
    },
  },
  production: {
    clerkPublishableKey: getEnvVar('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY'),
    clerkSecretKey: getEnvVar('CLERK_SECRET_KEY'),
    convexUrl: getEnvVar('NEXT_PUBLIC_CONVEX_URL'),
    appUrl: getEnvVar('NEXT_PUBLIC_APP_URL'),
    features: {
      analytics: true,
      stripe: true,
      emailNotifications: true,
    },
  },
};

/**
 * Get the current environment
 */
export function getCurrentEnvironment(): Environment {
  const env = process.env.NODE_ENV;

  if (env === 'production') {
    // Check if we're in staging based on URL or env var
    if (process.env.VERCEL_ENV === 'preview') {
      return 'staging';
    }
    return 'production';
  }

  return 'development';
}

/**
 * Get configuration for the current environment
 */
export function getConfig(): EnvironmentConfig {
  return environments[getCurrentEnvironment()];
}

/**
 * Check if a feature is enabled
 */
export function isFeatureEnabled(feature: keyof EnvironmentConfig['features']): boolean {
  return getConfig().features[feature];
}

/**
 * Validate that required environment variables are set
 */
export function validateEnv(): { valid: boolean; missing: string[] } {
  const required = [
    'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
    'NEXT_PUBLIC_CONVEX_URL',
  ];

  const serverRequired = [
    'CLERK_SECRET_KEY',
  ];

  const missing: string[] = [];

  for (const key of required) {
    if (!process.env[key]) {
      missing.push(key);
    }
  }

  // Only check server vars on server side
  if (typeof window === 'undefined') {
    for (const key of serverRequired) {
      if (!process.env[key]) {
        missing.push(key);
      }
    }
  }

  return {
    valid: missing.length === 0,
    missing,
  };
}

export { environments };
export type { Environment, EnvironmentConfig };
