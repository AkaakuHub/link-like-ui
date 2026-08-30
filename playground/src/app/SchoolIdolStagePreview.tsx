import { Button, Stack, ThemeProvider, Typography } from "@mui/material";
import { schoolIdolStageTheme } from "../../../src";

export function SchoolIdolStagePreview() {
	return (
		<ThemeProvider theme={schoolIdolStageTheme}>
			<Stack spacing={2} sx={{ alignItems: "center" }}>
				<Typography variant="h6">スクステ</Typography>
				<Button>リトライ</Button>
				<Button color="secondary">ライブに戻る</Button>
				<Button color="error">リタイア</Button>
				<Button disabled>リトライ</Button>
			</Stack>
		</ThemeProvider>
	);
}
