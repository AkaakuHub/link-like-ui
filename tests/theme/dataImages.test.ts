import { describe, expect, it } from "vitest";
import { questLiveMenuTokens } from "../../src/theme/questLiveMenuTokens";
import { schoolIdolStageTokens } from "../../src/theme/schoolIdolStageTokens";
import { soundSettingsTokens } from "../../src/theme/soundSettingsTokens";
import { linkLikeTokens } from "../../src/theme/tokens";

const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
const pngEndChunk = [0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130];

function collectPngDataUrls(value: unknown): string[] {
	if (typeof value === "string") {
		const prefix = "data:image/png;base64,";
		const start = value.indexOf(prefix);
		if (start === -1) return [];

		const end = value.indexOf(")", start);
		return [value.slice(start, end === -1 ? undefined : end)];
	}

	if (value === null || typeof value !== "object") return [];
	return Object.values(value).flatMap(collectPngDataUrls);
}

describe("テーマ内蔵PNG", () => {
	it("全data URLが完全なPNGとして復号できる", () => {
		const dataUrls = collectPngDataUrls([
			linkLikeTokens,
			questLiveMenuTokens,
			schoolIdolStageTokens,
			soundSettingsTokens,
		]);
		expect(dataUrls.length).toBeGreaterThan(0);

		for (const dataUrl of dataUrls) {
			const payload = dataUrl.slice("data:image/png;base64,".length);
			const binary = atob(payload);
			const bytes = Uint8Array.from(binary, (character) =>
				character.charCodeAt(0),
			);

			expect([...bytes.slice(0, pngSignature.length)]).toEqual(pngSignature);
			expect([...bytes.slice(-pngEndChunk.length)]).toEqual(pngEndChunk);
		}
	});
});
