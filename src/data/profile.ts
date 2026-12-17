/**
 * Language-independent profile constants & shared types.
 * Localized copy lives in `src/i18n/vi.ts` and `src/i18n/en.ts`.
 */

export const EMAIL = "contact@thanhbt.cv";
export const GITHUB = "https://github.com/user6m14d05y";

export const identity = {
  displayName: "Thành Bùi",
  displayNameEn: "Thanh Bui",
  nickname: "Bong",
  fullName: "Bùi Trọng Thành",
  role: "Full-stack Web Developer",
} as const;

export const navIds = ["about", "skills", "projects", "awards", "contact"] as const;
export type NavId = (typeof navIds)[number];

export type LayerId = "ui" | "api" | "data" | "infra";
export type ProjectKind = "production" | "client" | "design" | "academic";

export const socials = [
  { name: "GitHub", href: GITHUB },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/user6m14d05y/" },
  { name: "Facebook", href: "https://www.facebook.com/05.thanh/" },
  { name: "Instagram", href: "https://www.instagram.com/05_thanh/" },
  { name: "TikTok", href: "https://www.tiktok.com/@user6m14d05y" },
] as const;
