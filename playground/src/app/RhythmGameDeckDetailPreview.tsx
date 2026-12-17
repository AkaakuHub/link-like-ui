import {
	Box,
	Button,
	Card,
	CardContent,
	CardMedia,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	List,
	ListItem,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";

const cards = [
	{
		smile: 4200,
		pure: 3600,
		cool: 3100,
		mental: 380,
		description:
			"ボルテージPt.を獲得する。\nさらにメンタルが50%以上の時、追加でボルテージPt.を獲得する。",
	},
	{
		smile: 3800,
		pure: 4100,
		cool: 3200,
		mental: 410,
		description:
			"このステージ中、獲得するLOVEを増加する。\nさらに手札をすべて捨てて、デッキから手札上限までスキルを引く。",
	},
	{
		smile: 3400,
		pure: 3700,
		cool: 4300,
		mental: 390,
		description:
			"メンタルを回復する。\nさらに次に使用するスキルハート獲得効果による獲得数を増加する。",
	},
	{
		smile: 4000,
		pure: 3500,
		cool: 3900,
		mental: 400,
		description:
			"スキルハートを獲得する。\nさらにこのセクション中、AP回復速度を増加する。",
	},
	{
		smile: 3600,
		pure: 4000,
		cool: 3700,
		mental: 420,
		description:
			"このステージ中、ハート上限を増加する。\nさらにボルテージLv.が8以上の時、APを回復する。",
	},
	{
		smile: 0,
		pure: 0,
		cool: 0,
		mental: 0,
		description: "\n",
	},
] as const;

export type DetailCard = {
	smile: number;
	pure: number;
	cool: number;
	mental: number;
	description: string;
	image?: string;
	empty: boolean;
};
function DeckDetailCell({ card, order }: { card: DetailCard; order: number }) {
	return (
		<ListItem data-deck-detail-cell="true" disablePadding>
			<Typography data-deck-card-order="true">{order}</Typography>
			<Card data-deck-card-info="true">
				<Box data-deck-card-view="true">
					<CardMedia
						image={card.image}
						data-card-empty={card.empty}
						data-deck-card-image="true"
					/>
				</Box>
				<CardContent data-deck-card-content="true">
					<Stack aria-label="カードパラメータ" direction="row">
						<Chip data-deck-skill-title="true" label="スキル" />
						<Chip data-deck-param="smile" label={card.smile} />
						<Chip data-deck-param="pure" label={card.pure} />
						<Chip data-deck-param="cool" label={card.cool} />
						<Chip data-deck-param="mental" label={card.mental} />
					</Stack>
					<Typography data-deck-description="true">
						{card.description}
					</Typography>
				</CardContent>
			</Card>
		</ListItem>
	);
}

export function RhythmGameDeckDetailPreview() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>デッキ詳細を開く</Button>
			<DeckDetailDialog
				open={open}
				close={() => setOpen(false)}
				cards={cards.map((card, i) => ({
					...card,
					empty: i === cards.length - 1,
				}))}
			/>
		</>
	);
}
export function DeckDetailDialog({
	open,
	close,
	cards,
	container,
}: {
	open: boolean;
	close: () => void;
	cards: DetailCard[];
	container?: HTMLElement;
}) {
	return (
		<Dialog container={container} onClose={close} open={open}>
			<DialogContent aria-label="デッキ詳細">
				<List aria-label="デッキカード詳細">
					{cards.map((card, index) => (
						<DeckDetailCell card={card} key={index + 1} order={index + 1} />
					))}
				</List>
			</DialogContent>
			<DialogActions>
				<Button color="inherit" aria-label="デッキ詳細を閉じる" onClick={close}>
					閉じる
				</Button>
			</DialogActions>
		</Dialog>
	);
}
