import { schoolIdolStageComponentOverrides } from "./componentOverrides/schoolIdolStage";
import { createLinkLikeTheme } from "./createLinkLikeTheme";
import { schoolIdolStageTokens } from "./schoolIdolStageTokens";

export const schoolIdolStageTheme = createLinkLikeTheme({
	palette: {
		primary: {
			main: schoolIdolStageTokens.button.primaryColor,
			contrastText: "#ffffff",
		},
		secondary: {
			main: schoolIdolStageTokens.button.secondaryColor,
			contrastText: "#ffffff",
		},
		error: {
			main: schoolIdolStageTokens.button.errorColor,
			contrastText: "#ffffff",
		},
	},
	components: schoolIdolStageComponentOverrides,
});
