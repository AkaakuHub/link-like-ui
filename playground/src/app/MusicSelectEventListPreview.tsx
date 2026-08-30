import {
	Button,
	Card,
	CardMedia,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	ImageList,
	ImageListItem,
	Typography,
} from "@mui/material";
import { useState } from "react";

type EventListState = "data" | "empty" | null;

export function MusicSelectEventListPreview() {
	const [state, setState] = useState<EventListState>(null);

	return (
		<>
			<Button onClick={() => setState("data")}>イベント一覧を開く</Button>
			<Button onClick={() => setState("empty")}>イベント空一覧を開く</Button>
			<Dialog onClose={() => setState(null)} open={state !== null}>
				<IconButton
					aria-label="イベント一覧を上から閉じる"
					onClick={() => setState(null)}
				/>
				<DialogTitle>イベント</DialogTitle>
				<DialogContent aria-label="イベント一覧">
					<ImageList aria-label="イベント" cols={1} gap={10}>
						{state === "data" && (
							<>
								<ImageListItem data-event-cell="true">
									<Card data-event-card="true" data-event-locked="false">
										<CardMedia data-event-logo="true" />
									</Card>
								</ImageListItem>
								<ImageListItem data-event-cell="true">
									<Card data-event-card="true" data-event-locked="true">
										<CardMedia data-event-logo="true" />
										<Typography data-event-lock-label="true">
											開催期間外です。
										</Typography>
									</Card>
								</ImageListItem>
							</>
						)}
					</ImageList>
				</DialogContent>
				<DialogActions>
					<Button
						aria-label="イベント一覧を閉じる"
						onClick={() => setState(null)}
					>
						閉じる
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
