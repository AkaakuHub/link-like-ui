import type { Components, Theme } from "@mui/material/styles";
import { linkLikeTokens } from "../tokens";

export const formOverrides = {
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
				position: "relative",
				height: linkLikeTokens.input.height,
				borderRadius: linkLikeTokens.input.radius,
				backgroundColor: "transparent",
				color: linkLikeTokens.color.inputText,
				fontFamily: linkLikeTokens.input.fontFamily,
				fontSize: linkLikeTokens.input.fontSize,
				lineHeight: linkLikeTokens.input.lineHeight,
				"&::before": {
					content: '""',
					position: "absolute",
					inset: 0,
					borderStyle: "solid",
					borderColor: "transparent",
					borderWidth: linkLikeTokens.input.spriteBorder,
					borderImageSource: linkLikeTokens.input.spriteImage,
					borderImageSlice: linkLikeTokens.input.spriteSlice,
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
					transition: `filter ${linkLikeTokens.interaction.fadeDurationMs}ms linear`,
					pointerEvents: "none",
				},
				"&:hover::before, &.Mui-focused::before": {
					filter: `brightness(${linkLikeTokens.interaction.highlightBrightness})`,
				},
				"&:active::before": {
					filter: `brightness(${linkLikeTokens.interaction.pressedBrightness})`,
				},
				"&.Mui-disabled": {
					color: linkLikeTokens.color.inputText,
					"&::before": {
						filter: "none",
						borderImageSource: linkLikeTokens.input.disabledSpriteImage,
						opacity: linkLikeTokens.input.disabledOpacity,
					},
				},
				"&:has(> .MuiSelect-select)": {
					width: linkLikeTokens.dropdown.width,
					height: linkLikeTokens.dropdown.height,
					borderRadius: linkLikeTokens.dropdown.radius,
					fontFamily: '"Poppins", sans-serif',
					backgroundColor: linkLikeTokens.color.white,
					fontSize: linkLikeTokens.dropdown.fontSize,
					lineHeight: linkLikeTokens.typography.poppinsLineHeight,
					"&::before": {
						display: "none",
					},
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
				textAlign: "center",
				"&:-webkit-autofill": {
					WebkitBackgroundClip: "text",
					WebkitTextFillColor: linkLikeTokens.color.inputText,
					caretColor: linkLikeTokens.color.inputText,
				},
				"&.Mui-disabled": {
					color: linkLikeTokens.color.inputText,
					WebkitTextFillColor: linkLikeTokens.color.inputText,
				},
				"&:placeholder-shown": {
					fontFamily: linkLikeTokens.input.placeholderFontFamily,
					lineHeight: linkLikeTokens.input.placeholderLineHeight,
				},
				"&::placeholder": {
					color: linkLikeTokens.input.placeholder,
					fontFamily: linkLikeTokens.input.placeholderFontFamily,
					lineHeight: linkLikeTokens.input.placeholderLineHeight,
					opacity: 1,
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
				background: `${linkLikeTokens.radio.offImage} center / 100% 100% no-repeat`,
				color: "transparent",
				transformOrigin: "center",
				transition: `transform ${linkLikeTokens.interaction.commonTogglePressDurationMs}ms ${linkLikeTokens.interaction.commonTogglePressEasing}`,
				"&:hover, &.Mui-focusVisible": {
					backgroundColor: "transparent",
				},
				"&:active": {
					transform: `scale(${linkLikeTokens.interaction.commonTogglePressedScale})`,
				},
				"&.Mui-checked": {
					backgroundImage: linkLikeTokens.radio.onImage,
					color: "transparent",
				},
				"& .MuiSvgIcon-root": {
					display: "none",
				},
				"&.Mui-disabled": {
					background: "transparent",
					color: "transparent",
					"&::before": {
						content: '""',
						position: "absolute",
						left: 0,
						top: "50%",
						width: linkLikeTokens.radio.disabledSize,
						height: linkLikeTokens.radio.disabledSize,
						borderStyle: "solid",
						borderColor: "transparent",
						borderWidth: linkLikeTokens.radio.disabledBorder,
						borderImageSource: linkLikeTokens.radio.disabledImage,
						borderImageSlice: linkLikeTokens.radio.disabledSlice,
						borderImageRepeat: "stretch",
						borderImageWidth: 1,
						transform: "translateY(-50%)",
					},
				},
				"&.MuiRadio-sizeSmall": {
					width: linkLikeTokens.radio.smallSize,
					height: linkLikeTokens.radio.smallSize,
					backgroundImage: linkLikeTokens.radio.smallOffImage,
					"&.Mui-checked": {
						backgroundImage: linkLikeTokens.radio.smallOnImage,
					},
					"&.Mui-disabled::before": {
						width: linkLikeTokens.radio.smallDisabledSize,
						height: linkLikeTokens.radio.smallDisabledSize,
					},
				},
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
				background: `${linkLikeTokens.checkbox.offImage} center / 100% 100% no-repeat`,
				color: "transparent",
				transformOrigin: "center",
				transition: `transform ${linkLikeTokens.interaction.commonTogglePressDurationMs}ms ${linkLikeTokens.interaction.commonTogglePressEasing}`,
				"&:hover, &.Mui-focusVisible": {
					backgroundColor: "transparent",
				},
				"&:active": {
					transform: `scale(${linkLikeTokens.interaction.commonTogglePressedScale})`,
				},
				"&.Mui-checked": {
					backgroundImage: linkLikeTokens.checkbox.onImage,
					color: "transparent",
				},
				"& .MuiSvgIcon-root": {
					display: "none",
				},
				"&.Mui-disabled": {
					background: "transparent",
					color: "transparent",
					"&::before": {
						content: '""',
						position: "absolute",
						left: 0,
						top: "50%",
						width: linkLikeTokens.checkbox.disabledSize,
						height: linkLikeTokens.checkbox.disabledSize,
						borderStyle: "solid",
						borderColor: "transparent",
						borderWidth: linkLikeTokens.checkbox.disabledBorder,
						borderImageSource: linkLikeTokens.checkbox.disabledImage,
						borderImageSlice: linkLikeTokens.checkbox.disabledSlice,
						borderImageRepeat: "stretch",
						borderImageWidth: 1,
						transform: "translateY(-50%)",
					},
				},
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
				transition: `transform ${linkLikeTokens.switch.transitionDurationMs}ms ${linkLikeTokens.switch.transitionEasing}`,
				"&:hover": {
					backgroundColor: "transparent",
				},
				"&.Mui-disabled": {
					color: linkLikeTokens.color.white,
					"& + .MuiSwitch-track": {
						backgroundColor: linkLikeTokens.switch.disabledOffBackground,
						opacity: linkLikeTokens.switch.disabledOpacity,
					},
				},
				"&.Mui-checked": {
					transform: `translateX(${linkLikeTokens.switch.thumbTravel})`,
					color: linkLikeTokens.color.white,
					"&:hover": {
						backgroundColor: "transparent",
					},
					"& + .MuiSwitch-track": {
						backgroundColor: linkLikeTokens.switch.onBackground,
						opacity: 1,
					},
				},
				"&.Mui-checked.Mui-disabled": {
					color: linkLikeTokens.color.white,
					"& + .MuiSwitch-track": {
						backgroundColor: linkLikeTokens.switch.disabledOnBackground,
						opacity: linkLikeTokens.switch.disabledOpacity,
					},
				},
			},
			thumb: {
				width: linkLikeTokens.switch.thumbSize,
				height: linkLikeTokens.switch.thumbSize,
				border: 0,
				borderRadius: linkLikeTokens.switch.radius,
				boxShadow: "none",
			},
			track: {
				borderRadius: linkLikeTokens.switch.radius,
				backgroundColor: linkLikeTokens.switch.offBackground,
				opacity: 1,
				transition: `background-color ${linkLikeTokens.switch.transitionDurationMs}ms ${linkLikeTokens.switch.transitionEasing}`,
			},
		},
	},
	MuiFormControlLabel: {
		styleOverrides: {
			root: {
				margin: 0,
				"&:has(.MuiRadio-root)": {
					gap: linkLikeTokens.radio.labelGap,
				},
				"&:has(.MuiRadio-root) .MuiFormControlLabel-label": {
					fontSize: linkLikeTokens.radio.fontSize,
					color: linkLikeTokens.color.white,
				},
				"&:has(.MuiRadio-sizeSmall)": {
					gap: linkLikeTokens.radio.smallLabelGap,
				},
				"&:has(.MuiRadio-sizeSmall) .MuiFormControlLabel-label": {
					fontSize: linkLikeTokens.radio.smallFontSize,
				},
				"&:has(.MuiRadio-root) .MuiFormControlLabel-label.Mui-disabled, &:has(.MuiCheckbox-root) .MuiFormControlLabel-label.Mui-disabled":
					{
						color: linkLikeTokens.color.selectionDisabledText,
					},
				"&:has(.MuiCheckbox-root)": {
					gap: linkLikeTokens.checkbox.labelGap,
				},
				"&:has(.MuiCheckbox-root) .MuiFormControlLabel-label": {
					fontSize: linkLikeTokens.checkbox.fontSize,
					color: linkLikeTokens.color.white,
				},
			},
		},
	},
	MuiSelect: {
		defaultProps: {
			MenuProps: {
				anchorOrigin: {
					vertical: "bottom",
					horizontal: "right",
				},
				transformOrigin: {
					vertical: "top",
					horizontal: "right",
				},
				marginThreshold: 0,
				slotProps: {
					paper: {
						style: {
							marginTop: linkLikeTokens.dropdown.menuGap,
							marginLeft: `calc(-1 * ${linkLikeTokens.dropdown.menuRightInset})`,
						},
					},
				},
			},
		},
		styleOverrides: {
			root: {
				width: linkLikeTokens.dropdown.width,
				fontFamily: '"Poppins", sans-serif',
				fontSize: linkLikeTokens.dropdown.fontSize,
				lineHeight: linkLikeTokens.typography.poppinsLineHeight,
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
				"&.Mui-disabled": {
					color: linkLikeTokens.dropdown.textColor,
					WebkitTextFillColor: linkLikeTokens.dropdown.textColor,
				},
			},
			icon: {
				right: linkLikeTokens.dropdown.arrowRight,
				width: linkLikeTokens.dropdown.arrowSize,
				height: linkLikeTokens.dropdown.arrowSize,
				color: linkLikeTokens.color.white,
				backgroundImage: linkLikeTokens.dropdown.arrowImage,
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
				backgroundSize: "contain",
				"& path": {
					display: "none",
				},
				"&.MuiSelect-iconOpen": {
					transform: "none",
				},
				"&.Mui-disabled": {
					color: linkLikeTokens.color.white,
				},
			},
		},
	},
	MuiMenu: {
		defaultProps: {
			transitionDuration: 0,
		},
		styleOverrides: {
			paper: {
				width: linkLikeTokens.dropdown.menuWidth,
				maxHeight: linkLikeTokens.dropdown.menuMaxHeight,
				borderRadius: linkLikeTokens.dropdown.menuRadius,
				boxShadow: "none",
				scrollbarWidth: "none",
				"&::-webkit-scrollbar": {
					display: "none",
				},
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
				backgroundColor: "transparent",
				transformOrigin: "center",
				transition: `transform ${linkLikeTokens.interaction.commonTogglePressDurationMs}ms ${linkLikeTokens.interaction.commonTogglePressEasing}`,
				fontFamily: '"Poppins", sans-serif',
				fontSize: linkLikeTokens.dropdown.menuItemFontSize,
				lineHeight: linkLikeTokens.typography.poppinsLineHeight,
				color: linkLikeTokens.dropdown.textColor,
				WebkitTextStroke: `${linkLikeTokens.dropdown.menuItemOutlineWidth} ${linkLikeTokens.dropdown.textOutlineColor}`,
				paintOrder: "stroke fill",
				"&:hover, &.Mui-focusVisible": {
					backgroundColor: "transparent",
				},
				"&:active": {
					transform: `scale(${linkLikeTokens.interaction.commonTogglePressedScale})`,
				},
				"&.Mui-selected": {
					backgroundColor: "transparent",
					WebkitTextStroke: `${linkLikeTokens.dropdown.menuItemOutlineWidth} ${linkLikeTokens.dropdown.selectedTextOutlineColor}`,
					"&:hover, &.Mui-focusVisible": {
						backgroundColor: "transparent",
					},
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
				"&.Mui-disabled": {
					opacity: 1,
					color: linkLikeTokens.color.selectionDisabledText,
					"&::before": {
						content: '""',
						position: "absolute",
						inset: 0,
						borderStyle: "solid",
						borderColor: "transparent",
						borderWidth: linkLikeTokens.dropdown.disabledBorder,
						borderImageSource: linkLikeTokens.dropdown.disabledImage,
						borderImageSlice: linkLikeTokens.dropdown.disabledSlice,
						borderImageRepeat: "stretch",
						borderImageWidth: 1,
					},
					"&::after": {
						display: "none",
					},
				},
			},
		},
	},
} satisfies Components<Theme>;
