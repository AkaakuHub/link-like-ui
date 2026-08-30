import { rhythmGameOptionComponentOverrides } from "./componentOverrides/rhythmGameOption";
import { createLinkLikeTheme } from "./createLinkLikeTheme";
import { rhythmGameOptionTokens } from "./rhythmGameOptionTokens";

export const rhythmGameOptionTheme = createLinkLikeTheme({
	palette: {
		primary: {
			main: rhythmGameOptionTokens.button.okColor,
			contrastText: "#ffffff",
		},
	},
	components: rhythmGameOptionComponentOverrides,
});
