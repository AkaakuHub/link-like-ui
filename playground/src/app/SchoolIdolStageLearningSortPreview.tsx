import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	FormControlLabel,
	Radio,
	RadioGroup,
	Stack,
} from "@mui/material";
import { useState } from "react";

type SortValue = "default" | "semester" | "songTitle";
type PreviewState = { showSemester: boolean; value: SortValue };

export function SchoolIdolStageLearningSortPreview() {
	const [previewState, setPreviewState] = useState<PreviewState | null>(null);
	const value = previewState?.value ?? "default";

	function open(value: SortValue, showSemester = true) {
		setPreviewState({ showSemester, value });
	}

	return (
		<>
			<Stack direction="row" spacing={2} useFlexGap>
				<Button onClick={() => open("default")}>表示設定・マスタリーを開く</Button>
				<Button onClick={() => open("songTitle")}>表示設定・曲名を開く</Button>
				<Button onClick={() => open("semester")}>表示設定・期を開く</Button>
				<Button onClick={() => open("default", false)}>
					表示設定・期なしを開く
				</Button>
			</Stack>
			<Dialog onClose={() => setPreviewState(null)} open={previewState !== null}>
				<DialogTitle>表示設定</DialogTitle>
				<DialogContent aria-label="表示設定">
					<RadioGroup
						data-learning-sort-options
						onChange={(_, nextValue) => {
							if (
								nextValue !== "default" &&
								nextValue !== "songTitle" &&
								nextValue !== "semester"
							) {
								return;
							}
							setPreviewState((current) =>
								current === null
									? null
									: { ...current, value: nextValue },
							);
						}}
						value={value}
					>
						<FormControlLabel
							control={<Radio />}
							label="  マスタリーLv."
							value="default"
						/>
						<FormControlLabel
							control={<Radio />}
							label="  曲名"
							value="songTitle"
						/>
						{previewState?.showSemester && (
							<FormControlLabel
								control={<Radio />}
								label="  期"
								value="semester"
							/>
						)}
					</RadioGroup>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setPreviewState(null)} variant="text">
						キャンセル
					</Button>
					<Button
						onClick={() => open("default", previewState?.showSemester ?? true)}
						variant="text"
					>
						リセット
					</Button>
					<Button color="secondary" onClick={() => setPreviewState(null)} variant="text">
						決定
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
