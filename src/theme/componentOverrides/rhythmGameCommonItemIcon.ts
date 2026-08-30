import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { getRhythmGameCommonItemImageRect } from "../rhythmGameCommonItemIcon";
import { rhythmGameCommonItemIconTokens } from "../rhythmGameCommonItemIconTokens";

const tokens = rhythmGameCommonItemIconTokens;
const itemRootSelector =
	".MuiBadge-root:has(> .MuiBadge-badge.MuiBadge-colorSecondary)";
const withinItemIcon = (style: CSSObject): CSSObject => ({
	[`${itemRootSelector} &`]: style,
});
const rootSize: CSSObject = {
	boxSizing: "border-box",
	position: "relative",
	left: 0,
	top: 0,
	width: tokens.root.width,
	height: tokens.root.height,
	minWidth: tokens.root.width,
	minHeight: tokens.root.height,
	padding: 0,
	border: 0,
	borderRadius: 0,
	background: "transparent",
	boxShadow: "none",
	overflow: "visible",
};
const imageRect = (
	kind: Parameters<typeof getRhythmGameCommonItemImageRect>[0],
): CSSObject => {
	const rect = getRhythmGameCommonItemImageRect(kind);
	return {
		position: "absolute",
		left: rect.left,
		top: rect.top,
		width: rect.width,
		height: rect.height,
		background: "#ffffff",
		objectFit: "contain",
	};
};

export const rhythmGameCommonItemIconOverrides: Components<Theme> = {
	MuiBadge: {
		styleOverrides: {
			root: {
				"&:has(> .MuiBadge-badge.MuiBadge-colorSecondary)": rootSize,
			},
			badge: {
				"&.MuiBadge-colorSecondary": {
					boxSizing: "border-box",
					left: tokens.count.left,
					top: tokens.count.top,
					right: "auto",
					bottom: "auto",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: "max-content",
					minWidth: tokens.count.minimumWidth,
					height: tokens.count.height,
					padding: `0 ${tokens.count.horizontalPadding}px`,
					borderRadius: tokens.count.borderRadius,
					background: tokens.count.background,
					backgroundImage: "none",
					color: "#ffffff",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.count.fontSize,
					fontWeight: 700,
					lineHeight: 1,
					transform: "none",
				},
			},
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinItemIcon({
				...rootSize,
				background: "#ffffff",
				"& > img": imageRect("item"),
			}),
		},
	},
	MuiCard: {
		styleOverrides: {
			root: withinItemIcon(rootSize),
		},
	},
	MuiCardMedia: {
		styleOverrides: {
			root: withinItemIcon(imageRect("card")),
		},
	},
	MuiImageListItem: {
		styleOverrides: {
			root: withinItemIcon({
				...rootSize,
				"& > img, & > .MuiBox-root": imageRect("music"),
			}),
		},
	},
	MuiPaper: {
		styleOverrides: {
			outlined: withinItemIcon({
				...rootSize,
				"& > .MuiBox-root": imageRect("sticker"),
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinItemIcon({
				...rootSize,
				"& > img, & > .MuiBox-root": imageRect("emoji"),
				"&::before, &::after": { display: "none" },
			}),
		},
	},
};
