import type { Components, Theme } from "@mui/material/styles";
import { linkLikeTokens } from "../tokens";

export const navigationOverrides = {
	MuiAppBar: {
		defaultProps: {
			color: "default",
			elevation: 0,
		},
		styleOverrides: {
			root: {
				width: linkLikeTokens.canvas.width,
				height: linkLikeTokens.header.height,
				marginInline: "auto",
				backgroundColor: linkLikeTokens.color.white,
				backgroundImage: "none",
				color: linkLikeTokens.color.text,
				boxShadow: "none",
			},
		},
	},
	MuiToolbar: {
		defaultProps: {
			disableGutters: true,
		},
		styleOverrides: {
			root: {
				height: linkLikeTokens.header.height,
				minHeight: `${linkLikeTokens.header.height} !important`,
				paddingInline: linkLikeTokens.header.horizontalInset,
			},
		},
	},
	MuiPagination: {
		defaultProps: {
			boundaryCount: Number.MAX_SAFE_INTEGER,
			hideNextButton: true,
			hidePrevButton: true,
			shape: "circular",
		},
		styleOverrides: {
			root: ({ ownerState }) => ({
				"& .MuiPagination-ul": {
					gap:
						ownerState.size === "small"
							? linkLikeTokens.carousel.smallSpacing
							: linkLikeTokens.carousel.spacing,
				},
			}),
		},
	},
	MuiPaginationItem: {
		styleOverrides: {
			root: {
				width: linkLikeTokens.carousel.size,
				height: linkLikeTokens.carousel.size,
				minWidth: 0,
				margin: 0,
				padding: 0,
				border: 0,
				backgroundColor: "transparent",
				backgroundImage: linkLikeTokens.carousel.offImage,
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
				backgroundSize: "contain",
				color: "transparent",
				fontSize: 0,
				"&:hover, &.Mui-focusVisible": {
					backgroundColor: "transparent",
				},
				"&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
					{
						backgroundColor: "transparent",
						backgroundImage: linkLikeTokens.carousel.onImage,
					},
				"&.MuiPaginationItem-sizeSmall": {
					width: linkLikeTokens.carousel.smallSize,
					height: linkLikeTokens.carousel.smallSize,
					backgroundImage: linkLikeTokens.carousel.smallOffImage,
					"&.Mui-selected, &.Mui-selected:hover": {
						backgroundImage: linkLikeTokens.carousel.smallOnImage,
					},
				},
			},
		},
	},
	MuiBottomNavigation: {
		styleOverrides: {
			root: {
				position: "relative",
				width: linkLikeTokens.canvas.width,
				height: linkLikeTokens.footer.height,
				marginInline: "auto",
				borderStyle: "solid",
				borderWidth: 0,
				borderImageSource: linkLikeTokens.footer.backgroundImage,
				borderImageSlice: linkLikeTokens.footer.backgroundSlice,
				borderImageRepeat: "stretch",
				borderImageWidth: `${linkLikeTokens.footer.backgroundBorderTop} ${linkLikeTokens.footer.backgroundBorderRight} ${linkLikeTokens.footer.backgroundBorderBottom} ${linkLikeTokens.footer.backgroundBorderLeft}`,
				borderImageOutset: `${linkLikeTokens.footer.backgroundTopOutset} 0 0`,
				backgroundColor: "transparent",
				"&::before, &::after": {
					content: '""',
					position: "absolute",
					top: "50%",
					zIndex: 1,
					width: linkLikeTokens.footer.separatorWidth,
					height: linkLikeTokens.footer.separatorHeight,
					transform: "translateY(-50%)",
					backgroundColor: linkLikeTokens.footer.separatorColor,
				},
				"&::before": {
					left: linkLikeTokens.footer.separatorLeft,
				},
				"&::after": {
					left: linkLikeTokens.footer.separatorRight,
				},
			},
		},
	},
	MuiBottomNavigationAction: {
		styleOverrides: {
			root: {
				position: "absolute",
				minWidth: 0,
				maxWidth: "none",
				padding: 0,
				color: linkLikeTokens.color.primary,
				"& .MuiBottomNavigationAction-label": {
					display: "none",
				},
				"&:nth-of-type(1), &:nth-of-type(3)": {
					transition: `filter ${linkLikeTokens.interaction.fadeDurationMs}ms linear, opacity ${linkLikeTokens.interaction.fadeDurationMs}ms linear`,
					"&:hover, &.Mui-focusVisible, &.Mui-selected": {
						filter: `brightness(${linkLikeTokens.interaction.highlightBrightness})`,
					},
					"&:active": {
						filter: `brightness(${linkLikeTokens.interaction.pressedBrightness})`,
					},
					"&.Mui-disabled": {
						filter: `brightness(${linkLikeTokens.interaction.pressedBrightness})`,
						opacity: linkLikeTokens.interaction.disabledOpacity,
					},
				},
				"&:nth-of-type(1)": {
					left: linkLikeTokens.footer.backLeft,
					top: linkLikeTokens.footer.backTop,
					width: linkLikeTokens.footer.backWidth,
					height: linkLikeTokens.footer.backHeight,
					background: `${linkLikeTokens.footer.backImage} center / 100% 100% no-repeat`,
				},
				"&:nth-of-type(2)": {
					left: linkLikeTokens.footer.menuLeft,
					top: linkLikeTokens.footer.menuTop,
					width: linkLikeTokens.footer.menuWidth,
					height: linkLikeTokens.footer.menuHeight,
					"&::before, &::after": {
						content: '""',
						position: "absolute",
						left: "50%",
						width: linkLikeTokens.footer.menuLineWidth,
						height: linkLikeTokens.footer.menuLineHeight,
						transform: "translateX(-50%)",
						background: `${linkLikeTokens.footer.menuLineImage} center / 100% 100% no-repeat`,
					},
					"&::before": {
						top: linkLikeTokens.footer.menuLineTop,
					},
					"&::after": {
						top: linkLikeTokens.footer.menuLineBottom,
					},
					"& > .MuiSvgIcon-root": {
						display: "none",
					},
				},
				"&:nth-of-type(3)": {
					left: linkLikeTokens.footer.homeLeft,
					top: linkLikeTokens.footer.homeTop,
					width: linkLikeTokens.footer.homeWidth,
					height: linkLikeTokens.footer.homeHeight,
					background: `${linkLikeTokens.footer.homeImage} center / 100% 100% no-repeat`,
				},
				"&.Mui-selected": {
					color: linkLikeTokens.color.primary,
				},
				"&:nth-of-type(1) > .MuiSvgIcon-root, &:nth-of-type(3) > .MuiSvgIcon-root":
					{
						display: "none",
					},
			},
		},
	},
	MuiTabs: {
		styleOverrides: {
			root: {
				position: "relative",
				width: linkLikeTokens.tab.rootWidth,
				minHeight: linkLikeTokens.tab.height,
				backgroundColor: "transparent",
				"&::before": {
					content: '""',
					position: "absolute",
					inset: 0,
					borderStyle: "solid",
					borderColor: "transparent",
					borderWidth: `0 ${linkLikeTokens.tab.baseBorder}`,
					borderImageSource: linkLikeTokens.tab.baseImage,
					borderImageSlice: linkLikeTokens.tab.baseSlice,
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
					pointerEvents: "none",
				},
				"& .MuiTabs-list": {
					gap: linkLikeTokens.tab.itemGap,
				},
				"& .MuiTabs-indicator": {
					display: "none",
				},
				variants: [
					{
						props: { variant: "fullWidth" },
						style: {
							width: linkLikeTokens.tab.compactWidth,
							minHeight: linkLikeTokens.tab.compactHeight,
							backgroundColor: "transparent",
							"&::before": {
								display: "none",
							},
							"& .MuiTabs-list": {
								gap: 0,
							},
							"& .MuiTab-root": {
								minWidth: linkLikeTokens.tab.compactItemWidth,
								minHeight: linkLikeTokens.tab.compactHeight,
								paddingInline: linkLikeTokens.tab.compactLabelHorizontalPadding,
								paddingBlock: `0 ${linkLikeTokens.tab.compactLabelBottomPadding}`,
								background: "transparent",
								color: linkLikeTokens.color.white,
								fontSize: linkLikeTokens.tab.compactFontSize,
								"&::before": {
									content: '""',
									position: "absolute",
									insetInline: 0,
									top: linkLikeTokens.tab.compactOffTop,
									height: linkLikeTokens.tab.compactOffHeight,
									borderStyle: "solid",
									borderColor: "transparent",
									borderWidth: `0 ${linkLikeTokens.tab.compactOffBorder}`,
									borderImageSource: linkLikeTokens.tab.compactOffImage,
									borderImageSlice: linkLikeTokens.tab.compactOffSlice,
									borderImageRepeat: "stretch",
									borderImageWidth: 1,
									pointerEvents: "none",
								},
								"&.Mui-selected": {
									background: `${linkLikeTokens.tab.compactOnImage} center / 100% 100% no-repeat`,
									color: linkLikeTokens.color.white,
									"&::before": {
										display: "none",
									},
								},
								"&&.Mui-disabled": {
									opacity: 1,
									background: "transparent",
									color: linkLikeTokens.color.selectionDisabledText,
									"&::before": {
										display: "block",
										inset: 0,
										height: "auto",
										borderWidth: linkLikeTokens.tab.compactDisabledBorder,
										borderImageSource: linkLikeTokens.tab.compactDisabledImage,
										borderImageSlice: linkLikeTokens.tab.compactDisabledSlice,
									},
								},
								"&:not(:last-of-type)::after": {
									right: 0,
									width: linkLikeTokens.tab.dividerWidth,
								},
							},
						},
					},
				],
			},
		},
	},
	MuiTab: {
		styleOverrides: {
			root: {
				position: "relative",
				zIndex: 0,
				minWidth: linkLikeTokens.tab.width,
				minHeight: linkLikeTokens.tab.height,
				padding: 0,
				background: "transparent",
				color: linkLikeTokens.color.white,
				fontSize: linkLikeTokens.tab.fontSize,
				fontWeight: 500,
				lineHeight: linkLikeTokens.typography.notoSansLineHeight,
				textTransform: "none",
				"&::before": {
					content: '""',
					position: "absolute",
					inset: 0,
					borderStyle: "solid",
					borderColor: "transparent",
					borderWidth: `0 ${linkLikeTokens.tab.offBorder}`,
					borderImageSource: linkLikeTokens.tab.offImage,
					borderImageSlice: linkLikeTokens.tab.offSlice,
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
					zIndex: -1,
					pointerEvents: "none",
				},
				"&::after": {
					content: '""',
					position: "absolute",
					right: 0,
					top: "50%",
					boxSizing: "border-box",
					width: linkLikeTokens.tab.dividerWidth,
					height: linkLikeTokens.tab.dividerHeight,
					borderStyle: "solid",
					borderColor: "transparent",
					borderWidth: `${linkLikeTokens.tab.dividerBorder} 0`,
					borderImageSource: linkLikeTokens.tab.dividerImage,
					borderImageSlice: linkLikeTokens.tab.dividerSlice,
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
					transform: "translateY(-50%)",
					pointerEvents: "none",
				},
				"&:not(:last-of-type)::after": {
					right: linkLikeTokens.tab.betweenDividerRight,
					width: linkLikeTokens.tab.betweenDividerWidth,
				},
				"&.Mui-selected": {
					background: `${linkLikeTokens.tab.onImage} center / 100% 100% no-repeat`,
					color: linkLikeTokens.color.white,
					"&::before": {
						display: "none",
					},
				},
				"&&.Mui-disabled": {
					opacity: 1,
					background: "transparent",
					color: linkLikeTokens.color.selectionDisabledText,
					"&::before": {
						display: "block",
						borderImageSource: linkLikeTokens.tab.disabledImage,
					},
				},
			},
		},
	},
} satisfies Components<Theme>;
