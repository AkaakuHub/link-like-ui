import { createTheme } from "@mui/material/styles";
import { createLoadingIndicatorSvg } from "./loading";
import { linkLikeTokens } from "./tokens";

const interactionTransition = `${linkLikeTokens.interaction.fadeDurationMs}ms linear`;
const loadingIndicator = `url("data:image/svg+xml,${encodeURIComponent(createLoadingIndicatorSvg())}")`;
const selectionMark = {
	"&::after": {
		content: '""',
		position: "absolute",
		inset: 0,
		backgroundColor: linkLikeTokens.color.white,
		clipPath: linkLikeTokens.selection.markClipPath,
	},
} as const;

export const linkLikeTheme = createTheme({
	cssVariables: true,
	palette: {
		mode: "light",
		primary: {
			main: linkLikeTokens.color.primary,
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
			lineHeight: "normal",
		},
		h2: {
			fontSize: linkLikeTokens.typography.popupTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h3: {
			fontSize: linkLikeTokens.typography.listTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h4: {
			fontSize: linkLikeTokens.typography.tab,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h5: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h6: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		subtitle1: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: "normal",
		},
		subtitle2: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		body1: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: "normal",
		},
		body2: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		caption: {
			fontSize: linkLikeTokens.typography.compactTab,
			fontWeight: 500,
			lineHeight: "normal",
		},
		overline: {
			fontSize: linkLikeTokens.typography.supporting,
			fontWeight: 500,
			lineHeight: "normal",
			textTransform: "none",
		},
		button: {
			fontSize: linkLikeTokens.popup.bodyFontSize,
			fontWeight: 500,
			lineHeight: "normal",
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
	components: {
		MuiCssBaseline: {
			styleOverrides: {
				"html, body, #app": {
					minHeight: "100%",
				},
				body: {
					margin: 0,
					color: linkLikeTokens.color.text,
					backgroundColor: linkLikeTokens.color.white,
					fontSynthesis: "none",
				},
				"*": {
					boxSizing: "border-box",
				},
			},
		},
		MuiButtonBase: {
			defaultProps: {
				disableRipple: true,
			},
		},
		MuiButton: {
			defaultProps: {
				disableElevation: true,
				variant: "contained",
			},
			styleOverrides: {
				root: {
					isolation: "isolate",
					position: "relative",
					minWidth: linkLikeTokens.popup.buttonWidth,
					height: linkLikeTokens.popup.buttonHeight,
					border: 0,
					borderRadius: 0,
					background: "transparent",
					boxShadow: "none",
					transition: `filter ${interactionTransition}, opacity ${interactionTransition}`,
					"&::before": {
						content: '""',
						position: "absolute",
						zIndex: -1,
						inset: linkLikeTokens.popup.buttonVisibleInset,
						borderRadius: linkLikeTokens.popup.buttonVisibleRadius,
						boxShadow: `0 0 ${linkLikeTokens.popup.buttonShadowExtent} rgb(0 0 0 / ${linkLikeTokens.popup.buttonShadowOpacity})`,
					},
					"&:hover": {
						boxShadow: "none",
						filter: `brightness(${linkLikeTokens.interaction.highlightBrightness})`,
					},
					"&:active": {
						filter: `brightness(${linkLikeTokens.interaction.pressedBrightness})`,
					},
					"&.Mui-disabled": {
						color: linkLikeTokens.color.disabledText,
						background: "transparent",
						opacity: linkLikeTokens.interaction.disabledOpacity,
						"&::before": {
							background: linkLikeTokens.color.disabledBackground,
						},
					},
					variants: [
						{
							props: { color: "primary", variant: "contained" },
							style: {
								background: "transparent",
								color: linkLikeTokens.color.white,
								"&::before": {
									background: linkLikeTokens.gradient.positiveButton,
								},
							},
						},
						{
							props: { variant: "outlined" },
							style: {
								border: 0,
								background: "transparent",
								color: linkLikeTokens.color.text,
								"&::before": {
									background: linkLikeTokens.color.white,
								},
								"&:hover": {
									border: 0,
									background: "transparent",
								},
							},
						},
					],
				},
			},
		},
		MuiDialog: {
			styleOverrides: {
				paper: {
					width: linkLikeTokens.popup.width,
					maxWidth: `calc(100% - ${linkLikeTokens.popup.viewportGap})`,
					margin: 0,
					borderRadius: `${linkLikeTokens.popup.headerRadius} ${linkLikeTokens.popup.headerRadius} 0 0`,
					background: linkLikeTokens.color.content,
					boxShadow: "none",
					overflow: "visible",
				},
			},
		},
		MuiDialogTitle: {
			styleOverrides: {
				root: {
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: linkLikeTokens.popup.titleWidth,
					height: linkLikeTokens.popup.titleHeight,
					marginInline: "auto",
					padding: 0,
					background: linkLikeTokens.gradient.header,
					color: linkLikeTokens.color.white,
					fontSize: linkLikeTokens.popup.titleFontSize,
					fontWeight: 500,
					lineHeight: "normal",
				},
			},
		},
		MuiDialogContent: {
			styleOverrides: {
				root: {
					width: linkLikeTokens.popup.contentWidth,
					maxHeight: linkLikeTokens.popup.contentMaxHeight,
					marginInline: "auto",
					padding: 0,
					background: linkLikeTokens.color.content,
					fontSize: linkLikeTokens.popup.bodyFontSize,
					color: linkLikeTokens.color.text,
					scrollbarColor: `${linkLikeTokens.color.scrollbar} transparent`,
					scrollbarWidth: "thin",
					"&::-webkit-scrollbar": {
						width: linkLikeTokens.popup.scrollbarWidth,
					},
					"&::-webkit-scrollbar-thumb": {
						backgroundColor: linkLikeTokens.color.scrollbar,
					},
				},
			},
		},
		MuiDialogActions: {
			styleOverrides: {
				root: {
					position: "relative",
					left: "50%",
					width: linkLikeTokens.popup.footerWidth,
					height: linkLikeTokens.popup.footerHeight,
					transform: "translateX(-50%)",
					justifyContent: "center",
					gap: 0,
					padding: 0,
					background: linkLikeTokens.color.white,
				},
			},
		},
		MuiSlider: {
			styleOverrides: {
				root: {
					width: linkLikeTokens.slider.width,
					height: linkLikeTokens.slider.trackHeight,
					padding: `${linkLikeTokens.slider.thumbHeight} 0`,
					color: "transparent",
				},
				rail: {
					height: linkLikeTokens.slider.trackHeight,
					borderRadius: linkLikeTokens.slider.trackHeight,
					opacity: 1,
					background: linkLikeTokens.gradient.sliderRail,
				},
				track: {
					height: linkLikeTokens.slider.trackHeight,
					border: 0,
					borderRadius: linkLikeTokens.slider.trackHeight,
					background: linkLikeTokens.gradient.sliderFill,
				},
				thumb: {
					width: linkLikeTokens.slider.thumbWidth,
					height: linkLikeTokens.slider.thumbHeight,
					backgroundColor: "transparent",
					boxShadow: "none",
					"&::before": {
						width: linkLikeTokens.slider.thumbCoreWidth,
						height: linkLikeTokens.slider.thumbCoreHeight,
						borderRadius: "50%",
						backgroundColor: linkLikeTokens.color.white,
						boxShadow: `0 0 ${linkLikeTokens.slider.thumbShadowExtent} rgb(0 0 0 / ${linkLikeTokens.slider.thumbShadowOpacity})`,
					},
					"&:hover, &.Mui-focusVisible, &.Mui-active": {
						boxShadow: "none",
					},
				},
			},
		},
		MuiTextField: {
			defaultProps: {
				variant: "outlined",
			},
			styleOverrides: {
				root: {
					width: linkLikeTokens.input.width,
				},
			},
		},
		MuiOutlinedInput: {
			styleOverrides: {
				root: {
					height: linkLikeTokens.input.height,
					borderRadius: linkLikeTokens.input.radius,
					backgroundColor: linkLikeTokens.color.content,
					color: linkLikeTokens.color.inputText,
					fontSize: linkLikeTokens.input.fontSize,
					"&:has(> .MuiSelect-select)": {
						width: linkLikeTokens.dropdown.width,
						height: linkLikeTokens.dropdown.height,
						borderRadius: linkLikeTokens.dropdown.radius,
						fontFamily: '"Poppins", sans-serif',
						backgroundColor: linkLikeTokens.color.white,
						fontSize: linkLikeTokens.dropdown.fontSize,
					},
					"& .MuiOutlinedInput-notchedOutline": {
						border: 0,
					},
					"&:hover .MuiOutlinedInput-notchedOutline, &.Mui-focused .MuiOutlinedInput-notchedOutline":
						{
							border: 0,
						},
				},
				input: {
					padding: `0 ${linkLikeTokens.input.horizontalPadding}`,
					"&::placeholder": {
						color: linkLikeTokens.input.placeholder,
						opacity: 1,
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
									paddingInline:
										linkLikeTokens.tab.compactLabelHorizontalPadding,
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
										backgroundColor:
											linkLikeTokens.tab.compactSelectedBackground,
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
		MuiRadio: {
			styleOverrides: {
				root: {
					position: "relative",
					width: linkLikeTokens.radio.size,
					height: linkLikeTokens.radio.size,
					padding: 0,
					borderRadius: "50%",
					background: linkLikeTokens.color.selectionOff,
					color: "transparent",
					"&.Mui-checked": {
						background: linkLikeTokens.gradient.selection,
						color: "transparent",
					},
					"& .MuiSvgIcon-root": {
						display: "none",
					},
					...selectionMark,
				},
			},
		},
		MuiCheckbox: {
			styleOverrides: {
				root: {
					position: "relative",
					width: linkLikeTokens.checkbox.size,
					height: linkLikeTokens.checkbox.size,
					padding: 0,
					borderRadius: "50%",
					background: linkLikeTokens.color.selectionOff,
					color: "transparent",
					"&.Mui-checked": {
						background: linkLikeTokens.gradient.selection,
						color: "transparent",
					},
					"& .MuiSvgIcon-root": {
						display: "none",
					},
					...selectionMark,
				},
			},
		},
		MuiSwitch: {
			styleOverrides: {
				root: {
					width: linkLikeTokens.switch.width,
					height: linkLikeTokens.switch.height,
					padding: 0,
				},
				switchBase: {
					top: linkLikeTokens.switch.thumbInset,
					left: linkLikeTokens.switch.thumbInset,
					padding: 0,
					color: linkLikeTokens.color.white,
					transition: `transform ${linkLikeTokens.switch.transitionDurationMs}ms linear`,
					"&.Mui-checked": {
						transform: `translateX(${linkLikeTokens.switch.thumbTravel})`,
						color: linkLikeTokens.color.white,
						"& + .MuiSwitch-track": {
							backgroundColor: linkLikeTokens.switch.onBackground,
							opacity: 1,
						},
					},
				},
				thumb: {
					width: linkLikeTokens.switch.thumbSize,
					height: linkLikeTokens.switch.thumbSize,
					borderRadius: linkLikeTokens.switch.radius,
					boxShadow: "none",
				},
				track: {
					borderRadius: linkLikeTokens.switch.radius,
					backgroundColor: linkLikeTokens.switch.offBackground,
					opacity: 1,
					transition: `background-color ${linkLikeTokens.switch.transitionDurationMs}ms linear`,
				},
			},
		},
		MuiFormControlLabel: {
			styleOverrides: {
				root: {
					gap: linkLikeTokens.radio.labelGap,
					margin: 0,
					"&:has(.MuiCheckbox-root)": {
						gap: linkLikeTokens.checkbox.labelGap,
					},
					"&:has(.MuiCheckbox-root) .MuiFormControlLabel-label": {
						fontSize: linkLikeTokens.checkbox.fontSize,
					},
				},
				label: {
					fontSize: linkLikeTokens.radio.fontSize,
					color: linkLikeTokens.color.text,
				},
			},
		},
		MuiSelect: {
			styleOverrides: {
				root: {
					width: linkLikeTokens.dropdown.width,
					fontFamily: '"Poppins", sans-serif',
					fontSize: linkLikeTokens.dropdown.fontSize,
					color: linkLikeTokens.dropdown.textColor,
				},
				select: {
					height: linkLikeTokens.dropdown.height,
					minHeight: `${linkLikeTokens.dropdown.height} !important`,
					padding: `0 ${linkLikeTokens.dropdown.textPaddingRight} 0 ${linkLikeTokens.dropdown.textPaddingLeft} !important`,
					display: "flex",
					alignItems: "center",
					WebkitTextStroke: `${linkLikeTokens.dropdown.textOutlineWidth} ${linkLikeTokens.dropdown.textOutlineColor}`,
					paintOrder: "stroke fill",
				},
				icon: {
					right: linkLikeTokens.dropdown.arrowRight,
					width: linkLikeTokens.dropdown.arrowSize,
					height: linkLikeTokens.dropdown.arrowSize,
					color: linkLikeTokens.color.white,
				},
			},
		},
		MuiMenu: {
			styleOverrides: {
				paper: {
					width: linkLikeTokens.dropdown.menuWidth,
					maxHeight: linkLikeTokens.dropdown.menuMaxHeight,
					borderRadius: linkLikeTokens.dropdown.menuRadius,
					boxShadow: `0 0 ${linkLikeTokens.dropdown.shadowFalloff} rgb(0 0 0 / ${linkLikeTokens.dropdown.shadowOpacity})`,
				},
				list: {
					padding: 0,
				},
			},
		},
		MuiMenuItem: {
			styleOverrides: {
				root: {
					position: "relative",
					minHeight: linkLikeTokens.dropdown.menuItemHeight,
					padding: `0 ${linkLikeTokens.dropdown.menuItemPaddingRight} 0 ${linkLikeTokens.dropdown.menuItemPaddingLeft}`,
					fontFamily: '"Poppins", sans-serif',
					fontSize: linkLikeTokens.dropdown.menuItemFontSize,
					color: linkLikeTokens.dropdown.textColor,
					WebkitTextStroke: `${linkLikeTokens.dropdown.menuItemOutlineWidth} ${linkLikeTokens.dropdown.textOutlineColor}`,
					paintOrder: "stroke fill",
					"&.Mui-selected": {
						WebkitTextStroke: `${linkLikeTokens.dropdown.menuItemOutlineWidth} ${linkLikeTokens.dropdown.selectedTextOutlineColor}`,
						"&::after": {
							content: '""',
							position: "absolute",
							right: linkLikeTokens.dropdown.checkRight,
							top: `calc(50% + ${linkLikeTokens.dropdown.checkCenterOffsetY})`,
							width: linkLikeTokens.dropdown.checkSize,
							height: linkLikeTokens.dropdown.checkSize,
							transform: "translateY(-50%)",
							backgroundImage: linkLikeTokens.dropdown.checkImage,
							backgroundSize: "contain",
							backgroundRepeat: "no-repeat",
						},
					},
				},
			},
		},
		MuiCircularProgress: {
			defaultProps: {
				size: linkLikeTokens.loading.size,
				thickness: 0,
			},
			styleOverrides: {
				root: {
					backgroundImage: loadingIndicator,
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					backgroundSize: "contain",
					animation: "none",
				},
				svg: {
					display: "none",
				},
			},
		},
	},
});
