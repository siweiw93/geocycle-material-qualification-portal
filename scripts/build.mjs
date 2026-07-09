import { build } from "esbuild";
import { copyFile, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist/assets", { recursive: true });

await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  outfile: "dist/assets/index.js",
  format: "esm",
  jsx: "automatic",
  loader: {
    ".jsx": "jsx"
  }
});

const html = await readFile("index.html", "utf8");
const productionHtml = html.replace(
  '<script type="module" src="/src/main.jsx"></script>',
  '<script type="module" src="./assets/index.js"></script>'
);

await writeFile("dist/index.html", productionHtml);
await copyFile("README.md", "dist/README.md");
await cp("public", "dist", { recursive: true });

console.log("Built dist/index.html with esbuild.");
