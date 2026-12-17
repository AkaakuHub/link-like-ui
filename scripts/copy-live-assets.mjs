import { cp } from "node:fs/promises";

for (const folder of ["fonts", "rhythmPrepare", "rhythmGameDeckDetail"]) {
	await cp(`src/assets/${folder}`, `dist/assets/${folder}`, {
		recursive: true,
	});
}
