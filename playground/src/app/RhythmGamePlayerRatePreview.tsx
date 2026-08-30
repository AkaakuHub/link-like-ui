import {
	Avatar,
	Button,
	Card,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	List,
	ListItem,
	ListItemText,
	Menu,
	MenuItem,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";
import {
	fillPlayerRateEntries,
	formatPlayerRate,
	formatPlayerRateTechnicalScore,
	getPlayerRateDifficultyLabel,
} from "../../../src/theme/rhythmGamePlayerRate";

type PlayerRateDisplayEntry = ReturnType<typeof fillPlayerRateEntries>[number];
type PlayerRateDifficulty = NonNullable<PlayerRateDisplayEntry>["difficulty"];

type PlayerRateSort = "default" | "japanese" | "musicLevel" | "technicalScore";

const sortOptions: readonly { label: string; value: PlayerRateSort }[] = [
	{ label: "デフォルト", value: "default" },
	{ label: "50音順", value: "japanese" },
	{ label: "楽曲Lv.順", value: "musicLevel" },
	{ label: "テクニカルスコア", value: "technicalScore" },
];

const difficultyColors = {
	normal: "info",
	hard: "warning",
	expert: "error",
	master: "secondary",
} as const;

function PlayerRateCell({ entry }: { entry: PlayerRateDisplayEntry }) {
	const difficulty: PlayerRateDifficulty = entry?.difficulty ?? "normal";

	return (
		<ListItem>
			<Card variant={entry === null ? "outlined" : "elevation"}>
				<Avatar variant="rounded">
					<span />
				</Avatar>
				<Avatar variant="square">
					<span />
				</Avatar>
				<Chip
					color={entry === null ? "default" : difficultyColors[difficulty]}
					label={entry === null ? "---" : getPlayerRateDifficultyLabel(difficulty)}
				/>
				<ListItemText primary={entry?.musicTitle ?? "---"} />
				<Chip color="primary" label="楽曲Lv" variant="outlined" />
				<Typography variant="body1">{entry?.musicLevel ?? "---"}</Typography>
				<Chip color="secondary" label="TECHNICAL SCORE" variant="outlined" />
				<Typography variant="body2">
					{entry === null
						? "---"
						: formatPlayerRateTechnicalScore(entry.technicalScore)}
				</Typography>
				<Chip color="success" label="レート" variant="outlined" />
				<Typography variant="subtitle1">
					{entry === null ? "---" : formatPlayerRate(entry.musicRate)}
				</Typography>
			</Card>
		</ListItem>
	);
}

const playerRateEntries = fillPlayerRateEntries([
	{
		difficulty: "expert",
		musicLevel: 12,
		musicRate: 1234,
		musicTitle: "楽曲タイトル",
		technicalScore: 123.45678,
	},
]);

export function RhythmGamePlayerRatePreview() {
	const [open, setOpen] = useState(false);
	const [sortAnchor, setSortAnchor] = useState<HTMLElement | null>(null);
	const [sortType, setSortType] = useState<PlayerRateSort>("default");
	const selectedSortLabel =
		sortOptions.find(({ value }) => value === sortType)?.label ?? "デフォルト";

	function closeDialog() {
		setSortAnchor(null);
		setOpen(false);
	}

	return (
		<>
			<Button onClick={() => setOpen(true)}>プレイヤーレート対象楽曲を開く</Button>
			<Dialog
				maxWidth="md"
				onClose={closeDialog}
				open={open}
				scroll="body"
			>
				<DialogTitle>プレイヤーレート対象楽曲</DialogTitle>
				<DialogContent>
					<Stack direction="row">
						<Typography variant="h6">プレイヤーレート</Typography>
						<Typography variant="body1">{formatPlayerRate(10000)}</Typography>
						<Button onClick={(event) => setSortAnchor(event.currentTarget)}>
							{selectedSortLabel}
						</Button>
						<Menu
							anchorEl={sortAnchor}
							anchorOrigin={{ horizontal: "center", vertical: "bottom" }}
							disablePortal
							hideBackdrop
							onClose={() => setSortAnchor(null)}
							open={sortAnchor !== null}
							slotProps={{ list: { dense: true } }}
							transformOrigin={{ horizontal: "center", vertical: "top" }}
							variant="menu"
						>
							{sortOptions.map(({ label, value }) => (
								<MenuItem
									key={value}
									onClick={() => {
										setSortType(value);
										setSortAnchor(null);
									}}
									selected={sortType === value}
								>
									{label}
								</MenuItem>
							))}
						</Menu>
					</Stack>
					<List>
						{playerRateEntries.map((entry, index) => (
							<PlayerRateCell entry={entry} key={index} />
						))}
					</List>
				</DialogContent>
				<DialogActions>
					<Button onClick={closeDialog}>閉じる</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
