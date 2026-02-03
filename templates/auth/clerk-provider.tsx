"use client";

import { ClerkProvider as BaseClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTheme } from "next-themes";
import { ReactNode } from "react";

interface ClerkProviderProps {
  children: ReactNode;
}

/**
 * Themed Clerk Provider
 *
 * Wraps the Clerk provider with theme support.
 * Automatically switches between light and dark themes.
 */
export function ClerkProvider({ children }: ClerkProviderProps) {
  const { resolvedTheme } = useTheme();

  return (
    <BaseClerkProvider
      appearance={{
        baseTheme: resolvedTheme === "dark" ? dark : undefined,
        variables: {
          colorPrimary: "hsl(222.2, 47.4%, 11.2%)",
          colorTextOnPrimaryBackground: "white",
        },
        elements: {
          formButtonPrimary:
            "bg-primary text-primary-foreground hover:bg-primary/90",
          card: "shadow-none",
          headerTitle: "text-foreground",
          headerSubtitle: "text-muted-foreground",
          socialButtonsBlockButton:
            "border border-input bg-background hover:bg-accent",
          formFieldLabel: "text-foreground",
          formFieldInput:
            "border border-input bg-background text-foreground",
          footerActionLink: "text-primary hover:text-primary/90",
        },
      }}
    >
      {children}
    </BaseClerkProvider>
  );
}
