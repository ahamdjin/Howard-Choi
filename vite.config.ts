import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react-swc";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import { readFile } from "node:fs/promises";
import { splitJsonFrontmatter } from "./src/lib/blog-frontmatter";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

const shouldPrerender = (routePath: string) => {
  if (routePath === "/results" || routePath === "/ko/results" || routePath === "/es/results") return false;
  if (routePath.startsWith("/location/")) return false;
  if (routePath.startsWith("/admin") || routePath.startsWith("/auth")) return false;
  return true;
};

export default defineConfig({
  server: { host: "::", port: 8080 },
  plugins: [
    {
      name: "published-blog-content",
      enforce: "pre",
      async load(id) {
        const [file, query] = id.split("?");
        if (!file.endsWith(".md") || !new URLSearchParams(query).has("published-blog")) return null;
        this.addWatchFile(file);
        const raw = await readFile(file, "utf8");
        const { data } = splitJsonFrontmatter<{ published?: boolean }>(raw);
        return { code: "export default " + JSON.stringify(data.published === false ? null : raw), map: null };
      },
    },
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        filter: ({ path: routePath }) => shouldPrerender(routePath),
      },
    }),
    nitro(),
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(rootDir, "./src"),
    },
  },
});
