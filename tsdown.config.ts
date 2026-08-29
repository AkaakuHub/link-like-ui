import { defineConfig } from "tsdown";

export default defineConfig({
	dts: true,
	entry: {
		index: "src/index.ts",
		"theme/index": "src/theme/index.ts",
	},
	external: [
		"@emotion/react",
		"@emotion/styled",
		"@mui/material",
		"@mui/material/styles",
		"react",
		"react-dom",
	],
	platform: "neutral",
});
