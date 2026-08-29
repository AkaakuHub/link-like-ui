import type { Components, Theme } from "@mui/material/styles";
import { createLoadingIndicatorSvg } from "../loading";
import { linkLikeTokens } from "../tokens";

const loadingIndicator = `url("data:image/svg+xml,${encodeURIComponent(createLoadingIndicatorSvg())}")`;

export const feedbackOverrides = {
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
} satisfies Components<Theme>;
