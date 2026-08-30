import {
	Avatar,
	Badge,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	List,
	ListItem,
	Paper,
	Tab,
	Tabs,
	Typography,
} from "@mui/material";
import { useState } from "react";

const views = [
	"合計クリア回数",
	"合計スコア獲得数",
	"ハイスコア合計値",
	"総合ミッション",
] as const;

const classRewards = [
	{ title: "Dクラス", rewards: 4 },
	{ title: "Cクラス", rewards: 6 },
	{ title: "Bクラス", rewards: 3 },
] as const;

const totalRewards = [
	{ title: "3つのミッション全ての評価値をCまで上げよう。", rewards: 4 },
	{ title: "3つのミッション全ての評価値をBまで上げよう。", rewards: 6 },
	{ title: "3つのミッション全ての評価値をAまで上げよう。", rewards: 3 },
] as const;

type RewardListView = {
	cleared: boolean;
	index: number;
} | null;

function RewardIcons({ count }: { count: number }) {
	return Array.from({ length: count }, (_, index) => (
		<Badge
			badgeContent={`×${index + 1}`}
			color="secondary"
			key={index}
			overlap="rectangular"
		>
			<Avatar variant="square" />
		</Badge>
	));
}

export function MusicSelectMissionRewardListPreview() {
	const [view, setView] = useState<RewardListView>(null);
	const selectedIndex = view?.index ?? 0;
	const rewards = selectedIndex === 3 ? totalRewards : classRewards;

	return (
		<>
			{views.map((label, index) => (
				<Button key={label} onClick={() => setView({ cleared: false, index })}>
					{label}報酬一覧を開く
				</Button>
			))}
			<Button onClick={() => setView({ cleared: true, index: 0 })}>
				達成済み報酬一覧を開く
			</Button>
			<Dialog
				aria-label="ミッション報酬一覧"
				onClose={() => setView(null)}
				open={view !== null}
			>
				<Tabs
					aria-label="ミッション報酬種別"
					onChange={(_, index: number) =>
						setView({ cleared: view?.cleared ?? false, index })
					}
					orientation="vertical"
					value={selectedIndex}
				>
					{views.map((label) => (
						<Tab key={label} label={label} />
					))}
				</Tabs>
				<DialogContent aria-label="ミッション報酬一覧">
					<List data-mission-reward-list="true">
						{rewards.map((reward, index) => (
							<ListItem
								data-mission-reward-cell={
									selectedIndex === 3 ? "total" : "class"
								}
								key={reward.title}
							>
								<Paper data-mission-reward-header="true">
									{selectedIndex !== 3 && (
										<span data-mission-reward-class-icon="true" />
									)}
								<Typography
									data-mission-reward-title={
										selectedIndex === 3 ? "total" : "class"
									}
								>
									{reward.title}
								</Typography>
								</Paper>
								<Paper data-mission-reward-body="true">
									<RewardIcons count={reward.rewards} />
								</Paper>
								{view?.cleared && index === 0 && (
									<span data-mission-reward-cleared="true" />
								)}
							</ListItem>
						))}
					</List>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setView(null)}>閉じる</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
