"use client";

import { UserButton as ClerkUserButton } from "@clerk/nextjs";

interface UserButtonProps {
  afterSignOutUrl?: string;
  showName?: boolean;
}

/**
 * User Button Component
 *
 * Displays user avatar with dropdown menu for account management.
 * Wrapper around Clerk's UserButton with custom styling.
 *
 * @example
 * ```tsx
 * <UserButton afterSignOutUrl="/" />
 * ```
 */
export function UserButton({
  afterSignOutUrl = "/",
  showName = false,
}: UserButtonProps) {
  return (
    <ClerkUserButton
      afterSignOutUrl={afterSignOutUrl}
      showName={showName}
      appearance={{
        elements: {
          avatarBox: "h-8 w-8",
          userButtonTrigger: "focus:shadow-none",
          userButtonPopoverCard: "shadow-lg border",
        },
      }}
      userProfileMode="modal"
      userProfileProps={{
        appearance: {
          elements: {
            rootBox: "w-full",
            card: "shadow-none",
          },
        },
      }}
    />
  );
}

/**
 * User Avatar Only
 * For custom implementations where you need just the avatar
 */
export function UserAvatar() {
  return (
    <ClerkUserButton
      appearance={{
        elements: {
          avatarBox: "h-10 w-10",
          userButtonTrigger: "focus:shadow-none",
        },
      }}
    />
  );
}
