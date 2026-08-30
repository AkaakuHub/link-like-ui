import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Stack,
} from "@mui/material";
import { useState } from "react";

type PauseDialog = "auto" | "back" | "select";

export function RhythmGamePausePreview() {
	const [dialog, setDialog] = useState<PauseDialog>();

	return (
		<>
			<Stack spacing={2}>
				<Button onClick={() => setDialog("select")}>
					スクショウ一時停止メニューを開く
				</Button>
				<Button onClick={() => setDialog("back")}>選曲画面確認を開く</Button>
				<Button onClick={() => setDialog("auto")}>AUTO確認を開く</Button>
			</Stack>
			<Dialog
				maxWidth="xs"
				onClose={() => setDialog(undefined)}
				open={dialog !== undefined}
				scroll={dialog === "auto" ? "body" : "paper"}
			>
				<DialogTitle>{dialog === "auto" ? "AUTO確認" : "一時停止"}</DialogTitle>
				<DialogContent>
					{dialog === "back" && (
						<>
							プレイ状況を破棄して選曲画面へ戻ります。
							<br />
							本当によろしいですか？
						</>
					)}
					{dialog === "auto" && "AUTOプレイを終了しますか？"}
				</DialogContent>
				<DialogActions>
					{dialog === "select" ? (
						<>
							<Button color="inherit" onClick={() => setDialog("back")}>
								選曲画面へ
							</Button>
							<Button color="inherit">最初から</Button>
							<Button onClick={() => setDialog(undefined)}>再開</Button>
						</>
					) : (
						<>
							<Button color="inherit" onClick={() => setDialog(undefined)}>
								{dialog === "auto" ? "終了" : "いいえ"}
							</Button>
							<Button onClick={() => setDialog(undefined)}>
								{dialog === "auto" ? "再開" : "はい"}
							</Button>
						</>
					)}
				</DialogActions>
			</Dialog>
		</>
	);
}
