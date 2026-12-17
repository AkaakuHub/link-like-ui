import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative } from "node:path";

const assetFiles = [
	"NotoSansJP-Medium.ttf",
	"Poppins-Regular.ttf",
	"RodinPro-B.ttf",
	"RodinPro-EB.ttf",
];
const imageAssetFiles = ["cancel.png", "ok.png"];
const entryFiles = ["dist/index.js", "dist/theme/index.js"];
const cssImportTarget = "dist/styles/index.css";

mkdirSync("dist/assets/fonts", { recursive: true });
mkdirSync("dist/assets/rhythmGameOption", { recursive: true });
mkdirSync("dist/styles", { recursive: true });

for (const assetFile of assetFiles) {
	cpSync(`src/assets/fonts/${assetFile}`, `dist/assets/fonts/${assetFile}`);
}
for (const assetFile of imageAssetFiles) {
	cpSync(
		`src/assets/rhythmGameOption/${assetFile}`,
		`dist/assets/rhythmGameOption/${assetFile}`,
	);
}
cpSync("src/styles/index.css", cssImportTarget);

for (const entryFile of entryFiles) {
	const relativeCssPath = relative(
		dirname(entryFile),
		cssImportTarget,
	).replaceAll("\\", "/");
	const importPath = relativeCssPath.startsWith(".")
		? relativeCssPath
		: `./${relativeCssPath}`;
	const source = readFileSync(entryFile, "utf8");
	writeFileSync(entryFile, `import "${importPath}";\n${source}`);
}
