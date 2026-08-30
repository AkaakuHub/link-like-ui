import { describe, expect, it } from "vitest";
import * as packageExports from "../../src";
import * as themeExports from "../../src/theme";

describe("theme libraryの公開API", () => {
	it("package rootとtheme entryは対象UI系統のthemeだけを公開する", () => {
		expect(Object.keys(packageExports)).toEqual([
			"linkLikeTheme",
			"questLiveMenuTheme",
			"rhythmGameOptionTheme",
			"schoolIdolStageTheme",
			"soundSettingsTheme",
		]);
		expect(Object.keys(themeExports)).toEqual([
			"linkLikeTheme",
			"questLiveMenuTheme",
			"rhythmGameOptionTheme",
			"schoolIdolStageTheme",
			"soundSettingsTheme",
		]);
	});
});
