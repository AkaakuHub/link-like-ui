import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	List,
	ListItem,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { formatGrandPrixSafetyText } from "../../../src/theme/rhythmGameGrandPrixSafety";

const safetyItems = [
	formatGrandPrixSafetyText(8, 28, 123456789),
	formatGrandPrixSafetyText(8, 29, 123456789),
	formatGrandPrixSafetyText(8, 30, 123456789),
] as const;

export function RhythmGameGrandPrixSafetyPreview() {
	const [itemCount, setItemCount] = useState<1 | 2 | 3 | null>(null);

	return (
		<>
			<Button onClick={() => setItemCount(1)}>ランキングスコア獲得1件を開く</Button>
			<Button onClick={() => setItemCount(2)}>ランキングスコア獲得2件を開く</Button>
			<Button onClick={() => setItemCount(3)}>ランキングスコア獲得3件を開く</Button>
			<Dialog
				maxWidth={false}
				onClose={() => setItemCount(null)}
				open={itemCount !== null}
				scroll="paper"
			>
				<IconButton aria-label="閉じる" onClick={() => setItemCount(null)} />
				<DialogTitle>ランキングスコア獲得</DialogTitle>
				<DialogContent>
					<List>
						{safetyItems.slice(0, itemCount ?? 0).map((text) => (
							<ListItem key={text}>
								<Typography>{text}</Typography>
							</ListItem>
						))}
					</List>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setItemCount(null)}>閉じる</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
