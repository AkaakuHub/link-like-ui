import { soundSettingsOverrides } from "./componentOverrides/soundSettings";
import { createLinkLikeTheme } from "./createLinkLikeTheme";

export const soundSettingsTheme = createLinkLikeTheme({
	components: soundSettingsOverrides,
});
