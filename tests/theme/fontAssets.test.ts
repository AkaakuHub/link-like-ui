import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

describe("APK由来font asset", () => {
	it("スクステ用RodinPro-EBが保存済み正本と一致する", async () => {
		const font = await readFile(
			new URL("../../src/assets/fonts/RodinPro-EB.ttf", import.meta.url),
		);
		expect(createHash("sha256").update(font).digest("hex")).toBe(
			"e8af3602e8701af93cbbba5e57c13ef9da35e9cb666f0181a28ec7215b55c624",
		);
	});
});
