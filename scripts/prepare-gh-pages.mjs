import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const indexPath = path.join(distDir, "index.html");

if (fs.existsSync(indexPath)) {
  // Prevent GitHub Pages Jekyll from skipping underscored assets
  fs.writeFileSync(path.join(distDir, ".nojekyll"), "");
  // Provide SPA-safe 404 fallback that mirrors index.html
  fs.copyFileSync(indexPath, path.join(distDir, "404.html"));
  console.log("Prepared dist/.nojekyll and dist/404.html for GitHub Pages.");
} else {
  throw new Error("dist/index.html not found. Run vite build first.");
}
