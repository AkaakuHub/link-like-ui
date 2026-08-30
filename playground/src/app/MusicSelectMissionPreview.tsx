import {
	Badge,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	IconButton,
	LinearProgress,
	Paper,
	Tab,
	Tabs,
	Typography,
} from "@mui/material";
import { useState } from "react";

const ranks = [
	{ name: "C", stars: 1 },
	{ name: "B", stars: 2 },
	{ name: "A", stars: 3 },
	{ name: "S", stars: 4 },
] as const;
const difficulties = ["NORMAL", "HARD", "EXPERT", "MASTER"] as const;
const comboValues = [231, 378, 512, 723] as const;
const totalMissions = [
	{ detail: "ライブを500回クリアしよう", progress: "100 / 500", value: 20 },
	{ detail: "累計スコアを獲得しよう", progress: "350000 / 500000", value: 70 },
	{ detail: "ハイスコアを更新しよう", progress: "450000 / 450000", value: 100 },
] as const;

type MissionView = "complete" | "music" | "total" | null;

export function MusicSelectMissionPreview() {
	const [view, setView] = useState<MissionView>(null);
	const [difficulty, setDifficulty] = useState(0);
	const tab = view === "music" ? 0 : 1;

	return (
		<>
			<Button onClick={() => setView("music")}>楽曲ミッションを開く</Button>
			<Button onClick={() => setView("total")}>総合ミッションを開く</Button>
			<Button onClick={() => setView("complete")}>総合ミッション完了を開く</Button>
			<Dialog onClose={() => setView(null)} open={view !== null}>
				<IconButton aria-label="ミッションを閉じる" onClick={() => setView(null)} />
				<Tabs
					aria-label="ミッション種別"
					onChange={(_, value: number) => setView(value === 0 ? "music" : "total")}
					value={tab}
				>
					<Tab label="楽曲" />
					<Tab
						label={
							<Badge badgeContent="!" color="error">
								<span>総合</span>
							</Badge>
						}
					/>
				</Tabs>
				<DialogContent aria-label="ミッション">
					<Paper data-mission-panel="music" hidden={tab !== 0}>
						<Paper data-mission-heading="score">
							<span data-mission-note="true" />
							<Typography>スコアランク</Typography>
							<Typography data-mission-total-label="true">合計：</Typography>
							<span data-mission-total-star="true" />
							<Typography data-mission-total-count="true">10</Typography>
						</Paper>
						<Paper data-mission-ranks="true">
							{ranks.map((rank) => (
								<Button data-rank={rank.name} key={rank.name}>
									<span data-rank-shine="true" />
									<span data-rank-deco="1" />
									<span data-rank-deco="2" />
									<Typography>{rank.name}</Typography>
									<Paper data-mission-stars="true">
										{Array.from({ length: rank.stars }, (_, index) => (
											<span data-star="true" key={index} />
										))}
									</Paper>
								</Button>
							))}
						</Paper>
						<Paper data-mission-heading="combo">
							<span data-mission-note="true" />
							<Typography>COMBO</Typography>
						</Paper>
						<Paper data-mission-difficulties="true">
							{difficulties.map((label, index) => (
								<Button
									data-difficulty={label.toLowerCase()}
									data-selected={difficulty === index}
									key={label}
									onClick={() => setDifficulty(index)}
								>
									{label}
								</Button>
							))}
						</Paper>
						<Paper data-mission-combos="true">
							{comboValues.map((combo, index) => (
								<Button data-combo="true" key={combo}>
									<Typography data-combo-value="true">
										{combo + difficulty * 100}
									</Typography>
									<Typography data-combo-label="true">COMBO</Typography>
									<Paper data-mission-stars="true">
										{Array.from({ length: index + 1 }, (_, star) => (
											<span data-star="true" key={star} />
										))}
									</Paper>
								</Button>
							))}
						</Paper>
					</Paper>
					<Paper data-mission-panel="total" hidden={tab !== 1}>
						<Button data-total-top-button="class">クラス説明</Button>
						<Button data-total-top-button="reward">プライズ詳細</Button>
						<Paper data-total-list="true">
							{totalMissions.map((mission, index) => (
								<Paper data-total-row="true" key={mission.detail}>
									<span data-class-icon="true" />
									<Typography data-total-detail="true">{mission.detail}</Typography>
									<LinearProgress value={mission.value} variant="determinate" />
									<Typography data-total-progress="true">{mission.progress}</Typography>
									<span data-total-reward-icon="true" />
									<Typography data-total-other="true">他</Typography>
									<Button data-total-receive="true" disabled={index !== 2}>
										プライズ受取
									</Button>
								</Paper>
							))}
						</Paper>
						<Paper data-total-mission="true">
							<Typography data-total-mission-title="true">総合ミッション</Typography>
							<Typography data-total-mission-detail="true">
								3つのミッション全ての評価値をCまで上げよう。
							</Typography>
							<span data-total-mission-reward="true" />
							<Button data-total-receive="true">プライズ受取</Button>
							{view === "complete" && <span data-total-complete="true" />}
						</Paper>
					</Paper>
				</DialogContent>
				<DialogActions>
					<Button aria-label="ミッションを閉じる" onClick={() => setView(null)}>
						閉じる
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
