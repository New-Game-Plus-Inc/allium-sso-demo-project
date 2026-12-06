import type { Profile } from "@alliumcloud/avatar-sso-internal";

export const getDisplayName = (user: Profile) =>
  user.displayName || [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email;

export const getInitials = (user: Profile) =>
  (
    [user.firstName, user.lastName]
      .filter(Boolean)
      .map((part) => part[0])
      .join("") || user.email[0]
  ).toUpperCase();
