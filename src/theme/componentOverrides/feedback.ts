import type { Components, Theme } from "@mui/material/styles";
import { createLoadingIndicatorSvg } from "../loading";
import { linkLikeTokens } from "../tokens";

const loadingIndicator = `url("data:image/svg+xml,${encodeURIComponent(createLoadingIndicatorSvg())}")`;

export const feedbackOverrides = {
	MuiBadge: {
		styleOverrides: {
			badge: {
				inset: `${linkLikeTokens.badge.inset} ${linkLikeTokens.badge.inset} auto auto`,
				transition: "none",
				width: linkLikeTokens.badge.size,
				minWidth: 0,
				height: linkLikeTokens.badge.size,
				padding: 0,
				borderRadius: 0,
				backgroundColor: "transparent",
				backgroundImage: linkLikeTokens.badge.image,
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
				backgroundSize: "contain",
				color: linkLikeTokens.color.white,
				fontFamily: '"Poppins", sans-serif',
				fontSize: linkLikeTokens.badge.fontSize,
				fontWeight: 400,
				lineHeight: linkLikeTokens.typography.poppinsLineHeight,
			},
		},
	},
	MuiSnackbar: {
		defaultProps: {
			anchorOrigin: {
				vertical: "top",
				horizontal: "center",
			},
			transitionDuration: 0,
		},
		styleOverrides: {
			root: {
				top: linkLikeTokens.alert.top,
				left: 0,
				right: 0,
				bottom: "auto",
				transform: "none",
			},
		},
	},
	MuiSnackbarContent: {
		styleOverrides: {
			root: {
				width: linkLikeTokens.alert.width,
				minWidth: 0,
				maxWidth: "none",
				height: linkLikeTokens.alert.height,
				minHeight: 0,
				padding: 0,
				borderRadius: 0,
				backgroundColor: linkLikeTokens.color.alertBackground,
				boxShadow: "none",
				color: linkLikeTokens.color.white,
				fontSize: linkLikeTokens.alert.fontSize,
				fontWeight: 500,
				lineHeight: linkLikeTokens.typography.notoSansLineHeight,
			},
			message: {
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				width: "100%",
				height: "100%",
				padding: 0,
				textAlign: "center",
			},
		},
	},
	MuiCircularProgress: {
		defaultProps: {
			size: linkLikeTokens.loading.rootSize,
			thickness: 0,
		},
		styleOverrides: {
			root: {
				position: "relative",
				overflow: "visible",
				animation: "none",
				"&::before": {
					content: '""',
					position: "absolute",
					left: linkLikeTokens.loading.indicatorLeft,
					top: linkLikeTokens.loading.indicatorTop,
					width: linkLikeTokens.loading.indicatorSize,
					height: linkLikeTokens.loading.indicatorSize,
					backgroundImage: loadingIndicator,
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					backgroundSize: "contain",
				},
				"&::after": {
					content: `"${linkLikeTokens.loading.text}"`,
					position: "absolute",
					left: linkLikeTokens.loading.textLeft,
					top: linkLikeTokens.loading.textTop,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: linkLikeTokens.loading.textWidth,
					height: linkLikeTokens.loading.textHeight,
					color: linkLikeTokens.color.white,
					fontFamily: '"Poppins", sans-serif',
					fontSize: linkLikeTokens.loading.textFontSize,
					fontWeight: 400,
					lineHeight: linkLikeTokens.typography.poppinsLineHeight,
					whiteSpace: "nowrap",
				},
			},
			svg: {
				display: "none",
			},
		},
	},
} satisfies Components<Theme>;
