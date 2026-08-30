import { Box, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

type PreviewSectionProps = {
	children: ReactNode;
	title: string;
};

export function PreviewSection({ children, title }: PreviewSectionProps) {
	return (
		<Box component="section" sx={{ width: "100%" }}>
			<Typography component="h2" variant="h4">
				{title}
			</Typography>
			<Stack spacing={2} sx={{ alignItems: "center", mt: 2 }}>
				{children}
			</Stack>
		</Box>
	);
}
