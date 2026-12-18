import { cp } from "node:fs/promises";

await cp("src/assets/fonts", "dist/assets/fonts", { recursive: true });

await cp("src/assets/loading", "dist/assets/loading", { recursive: true });
