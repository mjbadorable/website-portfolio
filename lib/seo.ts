import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://website-portfolio-rho-amber.vercel.app";

// Per-route metadata: own title and description, a canonical path, and matching
// Open Graph / Twitter tags (a child's openGraph replaces the parent's wholesale).
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const full = `${title} · ${profile.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: profile.name,
      title: full,
      description,
      url: path,
      locale: "en_US",
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: ["/opengraph-image"],
    },
  };
}
