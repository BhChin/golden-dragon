import { redirects } from "./config/redirects.mjs";

// Set by `npm run build:cloudflare`: a plain static export for Cloudflare Pages.
const isStaticExport = process.env.STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = isStaticExport
  ? { output: "export", images: { unoptimized: true } }
  : {
      // statusCode rather than `permanent`, which would send 308 instead of 301.
      redirects: async () => redirects.map((r) => ({ ...r, statusCode: 301 })),
    };

export default nextConfig;
