"use client";

import {
  Shield,
  Zap,
  Database,
  Palette,
  Globe,
  Lock,
} from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
}

const defaultFeatures: Feature[] = [
  {
    title: "Authentication Ready",
    description:
      "Clerk integration with social logins, MFA, and user management out of the box.",
    icon: Shield,
  },
  {
    title: "Real-time Database",
    description:
      "Convex provides real-time sync, automatic caching, and type-safe queries.",
    icon: Database,
  },
  {
    title: "Lightning Fast",
    description:
      "Built on Next.js 14 with App Router for optimal performance and SEO.",
    icon: Zap,
  },
  {
    title: "Beautiful UI",
    description:
      "Shadcn/ui components with Tailwind CSS for a polished, customizable design.",
    icon: Palette,
  },
  {
    title: "Deploy Anywhere",
    description:
      "Optimized for Vercel with support for other platforms like Railway and Netlify.",
    icon: Globe,
  },
  {
    title: "Secure by Default",
    description:
      "Built-in security best practices including CSRF protection and input validation.",
    icon: Lock,
  },
];

interface FeaturesProps {
  title?: string;
  subtitle?: string;
  features?: Feature[];
}

/**
 * Features Section Component
 *
 * Displays a grid of features with icons and descriptions.
 * Pass custom features or use the defaults.
 */
export function Features({
  title = "Everything You Need",
  subtitle = "A complete toolkit for building modern SaaS applications",
  features = defaultFeatures,
}: FeaturesProps) {
  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>
        </div>

        {/* Features grid */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative rounded-2xl border bg-card p-8 transition-shadow hover:shadow-lg"
              >
                {/* Icon */}
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>

                {/* Hover gradient */}
                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
