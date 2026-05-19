/**
 * Centralized environment variable access with fallback defaults.
 * Features dependent on missing env vars degrade gracefully —
 * they simply don't mount if the config value is falsy.
 * The build never fails due to a missing optional env var.
 */

export const config = {
  /** Public site URL for OG tags and canonical links */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://boitumelokotane.vercel.app",

  /** Analytics tracking ID (feature disabled if not set) */
  analyticsId: process.env.NEXT_PUBLIC_ANALYTICS_ID || "",

  /** Site title used in metadata */
  siteTitle:
    process.env.NEXT_PUBLIC_SITE_TITLE ||
    "Boitumelo Kotane | Software Engineer",

  /** Site description used in metadata */
  siteDescription:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "Portfolio of Boitumelo Kotane — Full-Stack & Mobile Developer based in Gauteng, South Africa. React, React Native, Node.js, and cloud technologies.",
} as const;
