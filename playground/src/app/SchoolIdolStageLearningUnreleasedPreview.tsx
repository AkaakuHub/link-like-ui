import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";

type ButtonType = "blue" | "yellow";

export function SchoolIdolStageLearningUnreleasedPreview() {
	const [buttonType, setButtonType] = useState<ButtonType | null>(null);

	return (
		<>
			<Stack direction="row" spacing={2}>
				<Button onClick={() => setButtonType("yellow")}>
					解放条件・黄を開く
				</Button>
				<Button onClick={() => setButtonType("blue")}>
					解放条件・青を開く
				</Button>
			</Stack>
			<Dialog onClose={() => setButtonType(null)} open={buttonType !== null}>
				<DialogTitle>解放条件</DialogTitle>
				<DialogContent aria-label="未解放難易度">
					<Typography data-button-type={buttonType}>
						１つ下の難易度をクリア
					</Typography>
				</DialogContent>
				<DialogActions>
					<Button
						color={buttonType === "blue" ? "secondary" : "primary"}
						onClick={() => setButtonType(null)}
						variant="text"
					>
						OK
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
