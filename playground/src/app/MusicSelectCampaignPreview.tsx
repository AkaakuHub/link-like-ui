import {
	Avatar,
	Button,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	Divider,
	List,
	ListItem,
	Typography,
} from "@mui/material";
import { useState } from "react";

const campaigns = [
	{
		title: "キャンペーン",
		detail: "キャンペーンの詳細",
		limit: "08月31日まで",
	},
	{
		title: "キャンペーン",
		detail: "キャンペーンの詳細",
		limit: "09月30日まで",
	},
	{
		title: "キャンペーン",
		detail: "キャンペーンの詳細",
		limit: "10月31日まで",
	},
	{
		title: "キャンペーン",
		detail: "キャンペーンの詳細",
		limit: "11月30日まで",
	},
] as const;

type CampaignDialogState = "data" | "empty" | null;

export function MusicSelectCampaignPreview() {
	const [state, setState] = useState<CampaignDialogState>(null);

	return (
		<>
			<Button onClick={() => setState("data")}>開催中キャンペーンを開く</Button>
			<Button onClick={() => setState("empty")}>キャンペーン空一覧を開く</Button>
			<Dialog onClose={() => setState(null)} open={state !== null}>
				<DialogContent aria-label="開催中のキャンペーン">
					<Typography data-campaign-heading="true">
						開催中のキャンペーン
					</Typography>
					<Divider data-campaign-divider="true" />
					<List aria-label="キャンペーン一覧">
						{state === "data" &&
							campaigns.map((campaign) => (
								<ListItem
									data-campaign-cell="true"
									disablePadding
									key={campaign.limit}
								>
									<Avatar data-campaign-icon="true" />
									<Chip data-campaign-title="true" label={campaign.title} />
									<Typography data-campaign-detail="true">
										{campaign.detail}
									</Typography>
									<Typography data-campaign-limit="true">
										{campaign.limit}
									</Typography>
								</ListItem>
							))}
					</List>
				</DialogContent>
				<DialogActions>
					<Button
						aria-label="キャンペーン一覧を閉じる"
						onClick={() => setState(null)}
					>
						閉じる
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
