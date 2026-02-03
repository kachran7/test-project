"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

/**
 * Hero Section Component
 *
 * Main landing page hero section with title, subtitle, and CTAs.
 * Customize the content through props or modify the defaults.
 */
export function Hero({
  title = "Build Your SaaS Faster",
  subtitle = "A production-ready boilerplate with Next.js, Convex, and Clerk. Start building your application in minutes, not weeks.",
  ctaText = "Get Started",
  ctaHref = "/sign-up",
  secondaryCtaText = "View Demo",
  secondaryCtaHref = "/demo",
}: HeroProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32 lg:py-40">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_60%,rgba(59,130,246,0.12),transparent)]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border bg-background/50 px-4 py-1.5 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Now with Next.js 14 & App Router</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
            {subtitle}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              {ctaText}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border bg-background px-8 py-3 text-sm font-semibold shadow-sm transition-colors hover:bg-accent"
            >
              {secondaryCtaText}
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-16 flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground">
              Trusted by developers worldwide
            </p>
            <div className="flex items-center gap-8">
              {/* Placeholder for logos or stats */}
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-2xl font-bold">50k+</div>
              <div className="text-2xl font-bold">99.9%</div>
            </div>
            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              <span>Projects</span>
              <span>Users</span>
              <span>Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
