"use client";

import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";

// Must be NEXT_PUBLIC_*: Next.js only inlines those into browser code, and
// only at build time, so the production host needs it set before building.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

// Only production builds send events, so `pnpm dev` doesn't mix local
// testing into the production PostHog data.
const isProduction = process.env.NODE_ENV === "production";

if (typeof window !== "undefined" && isProduction && !token) {
  console.warn(
    "PostHog token missing: set NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN and rebuild.",
  );
}

if (typeof window !== "undefined" && isProduction && token) {
  posthog.init(token, {
    // Sent through our own domain (see the rewrites in next.config.ts) so
    // ad blockers don't drop the events.
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    person_profiles: "identified_only",
    // Pageviews are captured by <PostHogPageView /> on every client-side
    // route change.
    capture_pageview: false,
    capture_pageleave: true,
  });
}

export function NextHogProvider({ children }: { children: React.ReactNode }) {
  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
}
  