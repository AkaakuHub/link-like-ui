import {
	Avatar,
	Button,
	Card,
	CardContent,
	CardMedia,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	ImageList,
	ImageListItem,
	Stack,
	ToggleButton,
	ToggleButtonGroup,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { formatCardUsage } from "../../../src/theme/rhythmGameGrandPrixCardUsage";

type CardImageType = "afterTraining" | "beforeTraining";

type RhythmGameGrandPrixCardUsageDialogProps = {
	empty: boolean;
	onClose: () => void;
	open: boolean;
};

function RhythmGameGrandPrixCardUsageDialog({
	empty,
	onClose,
	open,
}: RhythmGameGrandPrixCardUsageDialogProps) {
	const [cardImageType, setCardImageType] =
		useState<CardImageType>("beforeTraining");
	const usage = formatCardUsage(75.23);
	const cells = Array.from({ length: 10 }, (_, index) => ({
		owned: index !== 0,
		rank: index + 1,
	}));

	return (
		<Dialog fullWidth maxWidth="xl" onClose={onClose} open={open} scroll="body">
			<IconButton aria-label="閉じる" onClick={onClose} />
			<DialogTitle component="div">
				<Typography variant="h6">使用率TOP10のカード一覧</Typography>
				<Typography variant="body1">
					{"ランキングスコア500位以内のユーザーに使用されているカードの内、\nこのステージでの使用率がTOP10のカード一覧です。"}
				</Typography>
				<ToggleButtonGroup
					exclusive
					onChange={(_event, value: CardImageType | null) => {
						if (value !== null) setCardImageType(value);
					}}
					value={cardImageType}
				>
					<ToggleButton value="beforeTraining">特訓前</ToggleButton>
					<ToggleButton value="afterTraining">特訓後</ToggleButton>
				</ToggleButtonGroup>
			</DialogTitle>
			<DialogContent>
				{empty ? (
					<Card variant="outlined">該当するデータがありません。</Card>
				) : (
					<ImageList cols={5} gap={15}>
						{cells.map(({ owned, rank }) => (
							<ImageListItem key={rank}>
							<Card raised={!owned}>
								<CardMedia />
								<Avatar>4</Avatar>
								{!owned && <Chip label="未所持" variant="outlined" />}
								<CardContent>
									<Stack direction="row">
										<Chip label={`${rank}位`} />
										<Typography variant="body2">
											<span>{usage}</span>
											<span>%</span>
										</Typography>
									</Stack>
									<Typography variant="h6">日野下 花帆</Typography>
									<Typography variant="subtitle1">
										{"Bloom the smile, Bloom the dream!\n"}
									</Typography>
								</CardContent>
							</Card>
							</ImageListItem>
						))}
					</ImageList>
				)}
			</DialogContent>
			<DialogActions>
				<Button onClick={onClose}>閉じる</Button>
			</DialogActions>
		</Dialog>
	);
}

export function RhythmGameGrandPrixCardUsagePreview() {
	const [dialog, setDialog] = useState<"data" | "empty" | null>(null);

	return (
		<>
			<Button onClick={() => setDialog("data")}>カード使用率一覧を開く</Button>
			<Button onClick={() => setDialog("empty")}>カード使用率空一覧を開く</Button>
			<RhythmGameGrandPrixCardUsageDialog
				empty={dialog === "empty"}
				onClose={() => setDialog(null)}
				open={dialog !== null}
			/>
		</>
	);
}
