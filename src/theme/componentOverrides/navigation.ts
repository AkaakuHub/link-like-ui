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
				height: linkLikeTokens.header.height,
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
			boundaryCount: 99,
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
				"&:hover": {
					backgroundColor: "transparent",
				},
				"&.Mui-selected, &.Mui-selected:hover": {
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
				width: "100%",
				height: linkLikeTokens.footer.height,
				backgroundColor: linkLikeTokens.color.white,
				"&::before, &::after": {
					content: '""',
					position: "absolute",
					top: "50%",
					zIndex: 1,
					width: linkLikeTokens.footer.separatorWidth,
					height: linkLikeTokens.footer.separatorHeight,
					transform: "translateY(-50%)",
					backgroundColor: linkLikeTokens.color.divider,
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
				"&:nth-of-type(1)": {
					left: linkLikeTokens.footer.backLeft,
					top: linkLikeTokens.footer.backTop,
					width: linkLikeTokens.footer.backWidth,
					height: linkLikeTokens.footer.backHeight,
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
						background: linkLikeTokens.gradient.footerMenu,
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
				},
				"&.Mui-selected": {
					color: linkLikeTokens.color.primary,
				},
				"&:nth-of-type(1) > .MuiSvgIcon-root": {
					width: linkLikeTokens.footer.backWidth,
					height: linkLikeTokens.footer.backHeight,
				},
				"&:nth-of-type(3) > .MuiSvgIcon-root": {
					width: linkLikeTokens.footer.homeWidth,
					height: linkLikeTokens.footer.homeHeight,
				},
			},
		},
	},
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
									top: linkLikeTokens.tab.compactOffTop,
									height: linkLikeTokens.tab.compactOffHeight,
									borderBlock: `${linkLikeTokens.tab.dividerWidth} solid ${linkLikeTokens.tab.compactBorder}`,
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
