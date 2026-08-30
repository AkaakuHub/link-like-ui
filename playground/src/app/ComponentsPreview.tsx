import {
	AppBar,
	BottomNavigation,
	BottomNavigationAction,
	Box,
	Snackbar,
	Stack,
	Toolbar,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { CommonControlsPreview } from "./CommonControlsPreview";
import { CommonDialogPreview } from "./CommonDialogPreview";
import { PreviewSection } from "./PreviewSection";
import { SchoolIdolStagePreview } from "./SchoolIdolStagePreview";

export function ComponentsPreview() {
	const [footerAction, setFooterAction] = useState(1);

	return (
		<Box
			component="main"
			sx={{
				minHeight: "100dvh",
				mx: "auto",
				pb: 24,
				px: 1.5,
				pt: 4,
				width: "min(100vw, 56.25dvh)",
			}}
		>
			<AppBar>
				<Toolbar>
					<Typography variant="h4">5.1.0 MUIテーマ</Typography>
				</Toolbar>
			</AppBar>
			<Toolbar />
			<Stack spacing={5} sx={{ alignItems: "center" }}>
				<Typography component="h1" variant="h6">
					トップデモ一覧
				</Typography>
				<CommonControlsPreview />
				<PreviewSection title="Common Popup">
					<CommonDialogPreview />
				</PreviewSection>
				<PreviewSection title="School Idol Stage">
					<SchoolIdolStagePreview />
				</PreviewSection>
			</Stack>

			<Snackbar message="フォロー数が上限に達しています" open />
			<BottomNavigation
				onChange={(_event, value: number) => {
					setFooterAction(value);
				}}
				value={footerAction}
			>
				<BottomNavigationAction icon={<span />} label="戻る" />
				<BottomNavigationAction icon={<span />} label="メニュー" />
				<BottomNavigationAction icon={<span />} label="ホーム" />
			</BottomNavigation>
		</Box>
	);
}
