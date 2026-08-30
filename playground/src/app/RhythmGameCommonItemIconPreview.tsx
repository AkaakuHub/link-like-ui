import {
	Avatar,
	Badge,
	Box,
	Card,
	CardMedia,
	IconButton,
	ImageListItem,
	Paper,
	Stack,
	Typography,
} from "@mui/material";

const variants = [
	{
		label: "Item",
		content: <Avatar variant="square" />,
	},
	{
		label: "Card",
		content: (
			<Card variant="outlined">
				<CardMedia component="div" />
			</Card>
		),
	},
	{
		label: "Music",
		content: (
			<ImageListItem>
				<Box />
			</ImageListItem>
		),
	},
	{
		label: "Sticker",
		content: (
			<Paper variant="outlined">
				<Box />
			</Paper>
		),
	},
	{
		label: "Emoji",
		content: (
			<IconButton aria-label="Emoji">
				<Box />
			</IconButton>
		),
	},
] as const;

export function RhythmGameCommonItemIconPreview() {
	return (
		<Stack aria-label="共通アイテムicon" direction="row" role="group" spacing={3}>
			{variants.map(({ content, label }) => (
				<Stack key={label} spacing={1} sx={{ alignItems: "center" }}>
					<Badge badgeContent="×99" color="secondary" overlap="rectangular">
						{content}
					</Badge>
					<Typography>{label}</Typography>
				</Stack>
			))}
		</Stack>
	);
}
