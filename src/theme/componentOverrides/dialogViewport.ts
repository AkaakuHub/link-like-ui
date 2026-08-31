import type { CSSObject } from "@mui/material/styles";

export function fitDialogToViewport(width: number, height: number): CSSObject {
	return {
		scale: `min(calc((100vw - 16px) / ${width}px), calc((100dvh - 16px) / ${height}px), 1)`,
	};
}
