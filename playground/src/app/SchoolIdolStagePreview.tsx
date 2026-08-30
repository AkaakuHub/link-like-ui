import { Button, Stack } from "@mui/material";

export function SchoolIdolStagePreview() {
	return (
		<Stack spacing={2} sx={{ alignItems: "center" }}>
			<Button variant="text">リトライ</Button>
			<Button color="secondary" variant="text">
				ライブに戻る
			</Button>
			<Button color="error" variant="text">
				リタイア
			</Button>
			<Button disabled variant="text">
				リトライ
			</Button>
		</Stack>
	);
}
