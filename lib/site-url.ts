const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

if (!configuredSiteUrl && process.env.NODE_ENV === "production") {
  console.warn(
    "[pathlight] NEXT_PUBLIC_SITE_URL is not set; canonical and sitemap URLs fall back to http://localhost:3000. Set it in the deployment environment.",
  );
}

export const SITE_URL = (configuredSiteUrl ?? "http://localhost:3000").replace(/\/+$/, "");