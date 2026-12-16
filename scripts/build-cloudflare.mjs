// Static export for Cloudflare Pages. Build command: npm run build:cloudflare, output: out
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { redirects } from "../config/redirects.mjs";

const { status } = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1" },
});
if (status !== 0) process.exit(status ?? 1);

writeFileSync(
  "out/_redirects",
  redirects.map((r) => `${r.source} ${r.destination} 301`).join("\n") + "\n",
);
console.log(`Wrote out/_redirects (${redirects.length} rules)`);
