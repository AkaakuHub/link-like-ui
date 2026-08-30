import {
	Avatar,
	Box,
	Button,
	Dialog,
	DialogContent,
	List,
	ListItem,
	Tab,
	Tabs,
	Typography,
} from "@mui/material";
import { useState } from "react";

type RankingListState = "today" | "yesterday" | "total" | "empty" | null;

const tabLabels = [
	"個人ランキング\nスコア（当日）",
	"個人ランキング\nスコア（前日）",
	"トータル\nグランプリPt.",
] as const;
const bandLabels = ["TOP10", "11〜100位", "101〜500位", "501〜1000位"] as const;
const users = [
	{ rank: 1, name: "蓮ノ空女学院", point: "2,632,870,680pt" },
	{ rank: 2, name: "スクールアイドルクラブ", point: "2,418,392,120pt" },
	{ rank: 3, name: "Link！Like！ラブライブ！", point: "2,105,486,300pt" },
	{ rank: 4, name: "みらくらぱーく！", point: "1,986,721,450pt" },
] as const;

function RankingUser({ rank, name, point }: (typeof users)[number]) {
	return (
		<ListItem data-ranking-user="true" disablePadding>
			<Avatar data-ranking-profile="true" />
			{rank <= 3 ? (
				<Typography data-rank={rank} data-ranking-crown="true">
					{rank}
				</Typography>
			) : (
				<Typography data-ranking-number="true">{rank}</Typography>
			)}
			<Typography data-ranking-name="true">{name}</Typography>
			<Typography data-ranking-point="true">{point}</Typography>
		</ListItem>
	);
}

export function RhythmGameGrandPrixRankingListPreview() {
	const [state, setState] = useState<RankingListState>(null);
	const [tab, setTab] = useState(0);
	const [band, setBand] = useState(0);
	const close = () => setState(null);
	const open = (nextState: Exclude<RankingListState, null>) => {
		setTab(nextState === "yesterday" ? 1 : nextState === "total" ? 2 : 0);
		setState(nextState);
	};

	return (
		<>
			<Button onClick={() => open("today")}>当日順位一覧を開く</Button>
			<Button onClick={() => open("yesterday")}>前日順位一覧を開く</Button>
			<Button onClick={() => open("total")}>トータル順位一覧を開く</Button>
			<Button onClick={() => open("empty")}>順位情報なしを開く</Button>
			<Dialog open={state !== null} onClose={close}>
				<DialogContent aria-label="ライブグランプリ順位一覧">
					<Tabs onChange={(_event, value: number) => setTab(value)} value={tab}>
						{tabLabels.map((label) => (
							<Tab key={label} label={label} />
						))}
					</Tabs>
					{state === "empty" ? (
						<Box data-ranking-list-empty="true">
							<Box data-ranking-empty-icon="true">
								<Typography data-ranking-empty-mark="true">!</Typography>
							</Box>
							<Typography data-ranking-empty-message="true">
								現在のランキング情報はありません。
							</Typography>
						</Box>
					) : (
						<>
							<Button aria-label="自分の順位" onClick={() => setBand(0)}>
								<Typography data-my-rank-label="true">自分の順位</Typography>
								<Typography data-my-rank-value="true">99999位</Typography>
							</Button>
							<List aria-label="順位帯">
								{bandLabels.map((label, index) => (
									<Button
										aria-pressed={band === index}
										data-ranking-band="true"
										key={label}
										onClick={() => setBand(index)}
									>
										{label}
									</Button>
								))}
							</List>
							<List aria-label="ランキングユーザー">
								{users.map((user) => (
									<RankingUser key={user.rank} {...user} />
								))}
							</List>
						</>
					)}
					<Button aria-label="順位一覧を閉じる" onClick={close}>
						閉じる
					</Button>
				</DialogContent>
			</Dialog>
		</>
	);
}
