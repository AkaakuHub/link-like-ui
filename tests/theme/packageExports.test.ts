import { describe, expect, it } from "vitest";
import * as packageExports from "../../src";
import * as themeExports from "../../src/theme";

describe("theme libraryの公開API", () => {
	it("package rootとtheme entryはlinkLikeThemeだけを公開する", () => {
		expect(Object.keys(packageExports)).toEqual(["linkLikeTheme"]);
		expect(Object.keys(themeExports)).toEqual(["linkLikeTheme"]);
	});
});
