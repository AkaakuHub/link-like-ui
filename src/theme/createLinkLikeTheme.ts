import { createTheme, type ThemeOptions } from "@mui/material/styles";
import deepmerge from "@mui/utils/deepmerge";
import { linkLikeComponentOverrides } from "./componentOverrides";
import { linkLikeTokens } from "./tokens";

const linkLikeThemeOptions = {
	cssVariables: true,
	palette: {
		mode: "light",
		primary: {
			main: linkLikeTokens.color.primary,
			contrastText: linkLikeTokens.color.white,
		},
		secondary: {
			main: linkLikeTokens.color.secondary,
			contrastText: linkLikeTokens.color.white,
		},
		success: {
			main: linkLikeTokens.color.positive,
			contrastText: linkLikeTokens.color.white,
		},
		error: {
			main: linkLikeTokens.color.error,
			contrastText: linkLikeTokens.color.white,
		},
		text: {
			primary: linkLikeTokens.color.text,
			secondary: linkLikeTokens.color.text,
			disabled: linkLikeTokens.color.disabledText,
		},
		background: {
			default: linkLikeTokens.color.white,
			paper: linkLikeTokens.color.white,
		},
		action: {
			disabled: linkLikeTokens.color.disabledText,
			disabledBackground: linkLikeTokens.color.disabledBackground,
			disabledOpacity: linkLikeTokens.interaction.disabledOpacity,
		},
	},
	typography: {
		fontFamily: '"Noto Sans JP", sans-serif',
		fontSize: 12,
		fontWeightRegular: 500,
		fontWeightMedium: 500,
		fontWeightBold: 500,
		h1: {
			fontSize: linkLikeTokens.typography.pageTitle,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		h2: {
			fontSize: linkLikeTokens.typography.popupTitle,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		h3: {
			fontSize: linkLikeTokens.typography.listTitle,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		h4: {
			fontSize: linkLikeTokens.typography.tab,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		h5: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		h6: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		subtitle1: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		subtitle2: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		body1: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		body2: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		caption: {
			fontSize: linkLikeTokens.typography.compactTab,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
		},
		overline: {
			fontSize: linkLikeTokens.typography.supporting,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
			textTransform: "none",
		},
		button: {
			fontSize: linkLikeTokens.popup.bodyFontSize,
			fontWeight: 500,
			lineHeight: linkLikeTokens.typography.notoSansLineHeight,
			textTransform: "none",
		},
	},
	shape: {
		borderRadius: 0,
	},
	transitions: {
		duration: {
			shortest: linkLikeTokens.interaction.fadeDurationMs,
			shorter: linkLikeTokens.interaction.fadeDurationMs,
			short: linkLikeTokens.interaction.fadeDurationMs,
			standard: linkLikeTokens.interaction.fadeDurationMs,
		},
	},
	components: linkLikeComponentOverrides,
} satisfies ThemeOptions;

export function createLinkLikeTheme(overrides: ThemeOptions = {}) {
	return createTheme(deepmerge(linkLikeThemeOptions, overrides));
}

export const linkLikeTheme = createLinkLikeTheme();
