import type { Components, Theme } from "@mui/material/styles";
import { linkLikeTokens } from "../tokens";

export const navigationOverrides = {
	MuiTabs: {
		styleOverrides: {
			root: {
				minHeight: linkLikeTokens.tab.height,
				backgroundColor: linkLikeTokens.color.white,
				variants: [
					{
						props: { variant: "fullWidth" },
						style: {
							minHeight: linkLikeTokens.tab.compactHeight,
							"& .MuiTabs-indicator": {
								display: "none",
							},
							"& .MuiTab-root": {
								minWidth: linkLikeTokens.tab.compactItemWidth,
								minHeight: linkLikeTokens.tab.compactHeight,
								paddingInline: linkLikeTokens.tab.compactLabelHorizontalPadding,
								backgroundColor: linkLikeTokens.color.white,
								color: linkLikeTokens.color.text,
								fontSize: linkLikeTokens.tab.compactFontSize,
								"&::before": {
									content: '""',
									position: "absolute",
									insetInline: 0,
									top: `calc(50% - ${linkLikeTokens.tab.compactOffHeight} / 2)`,
									height: linkLikeTokens.tab.compactOffHeight,
									borderBlock: `1px solid ${linkLikeTokens.tab.compactBorder}`,
									pointerEvents: "none",
								},
								"&.Mui-selected": {
									backgroundColor: linkLikeTokens.tab.compactSelectedBackground,
									color: linkLikeTokens.color.white,
									"&::before": {
										display: "none",
									},
								},
							},
						},
					},
				],
			},
			indicator: {
				height: linkLikeTokens.tab.indicatorHeight,
				background: linkLikeTokens.gradient.tabIndicator,
			},
		},
	},
	MuiTab: {
		styleOverrides: {
			root: {
				minWidth: linkLikeTokens.tab.width,
				minHeight: linkLikeTokens.tab.height,
				padding: 0,
				borderRight: `${linkLikeTokens.tab.dividerWidth} solid ${linkLikeTokens.color.divider}`,
				color: linkLikeTokens.color.text,
				fontSize: linkLikeTokens.tab.fontSize,
				fontWeight: 500,
				lineHeight: "normal",
				textTransform: "none",
				"&.Mui-selected": {
					color: linkLikeTokens.color.text,
				},
			},
		},
	},
} satisfies Components<Theme>;
