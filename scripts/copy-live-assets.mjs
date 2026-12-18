import { cp } from "node:fs/promises";

await cp("src/assets/fonts", "dist/assets/fonts", { recursive: true });
