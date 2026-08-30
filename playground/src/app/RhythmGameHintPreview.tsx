import {
	Button,
	Card,
	Dialog,
	DialogActions,
	DialogContent,
	IconButton,
	MobileStepper,
} from "@mui/material";
import { useState } from "react";
import { getRhythmGameHintPageState } from "../../../src/theme/rhythmGameHint";

const pageCount = 3;

export function RhythmGameHintPreview() {
	const [open, setOpen] = useState(false);
	const [requestedPage, setRequestedPage] = useState(0);
	const state = getRhythmGameHintPageState(requestedPage, pageCount);

	return (
		<>
			<Button onClick={() => setOpen(true)}>詳細・ヒントを開く</Button>
			<Dialog
				maxWidth="lg"
				onClose={() => setOpen(false)}
				open={open}
				scroll="body"
			>
				<DialogContent>
					<Card aria-label={`ヘルプ画像${state.page + 1}`} />
					<IconButton
						aria-label="前へ"
						disabled={state.backDisabled}
						onClick={() => setRequestedPage(state.page - 1)}
					/>
					<IconButton
						aria-label="次へ"
						disabled={state.nextDisabled}
						onClick={() => setRequestedPage(state.page + 1)}
					/>
					<MobileStepper
						activeStep={state.page}
						backButton={null}
						nextButton={null}
						position="static"
						steps={pageCount}
						variant="dots"
					/>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpen(false)}>閉じる</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
