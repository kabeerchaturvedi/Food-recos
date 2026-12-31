import { ANALYTICS_TOKEN } from "@/lib/site";

/** Counts visits with Cloudflare Web Analytics. Left out of local development, and when no token is set. */
export function Analytics() {
  if (!ANALYTICS_TOKEN || process.env.NODE_ENV !== "production") return null;

  return (
    <script
      type="module"
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: ANALYTICS_TOKEN })}
    />
  );
}
