import { QuestAreas } from "./QuestAreas";
import { SectionEffects } from "./SectionEffects";
import { Jacket } from "./Jacket";
import { StageHeader } from "./StageHeader";
import { useState } from "react";
import { StageNavigation } from "./StageNavigation";
import { QuestMap, Hall } from "./QuestMap";
import { StageTransition } from "./StageTransition";
import { StageMenu } from "./StageMenu";
import { Standby } from "./Standby";
import { LearningList } from "./LearningList";
import { resolveSelection } from "./liveSelection";
import { songs, musicById } from "./songs";
import type { Mode, Availability, Request } from "./modes";
export function StageFlow({
	navigate,
	close,
	start,
	availability,
}: {
	navigate: (action: string) => void;
	close: () => void;
	start: (request: Request) => void;
	availability: Record<Mode["id"], Availability>;
}) {
	const [mode, setMode] = useState<Mode>();
	const [route, setRoute] = useState<number[]>([]);
	const [song, setSong] = useState(songs[0]);
	const [ready, setReady] = useState(false);
	const selection = resolveSelection(mode, route);
	const back = () => {
		if (ready) setReady(false);
		else if (route.length) setRoute(route.slice(0, -1));
		else if (mode) setMode(undefined);
		else close();
	};
	const choose = (id: number) => setRoute([...route, id]);
	const menu = () => {
		setReady(false);
		setRoute([]);
		setMode(undefined);
	};
	const stage = selection.kind === "stage" ? selection.stage : undefined;
	const assignment =
		stage?.musicType === 2 ? musicById(Number(stage.music)) : null;
	const map =
		mode?.id === "quest" && route.length
			? resolveSelection(mode, route.slice(0, 1))
			: null;
	if (!song) throw new Error("楽曲がありません");
	if (ready && mode && stage)
		return (
			<Standby
				stage={stage}
				back={back}
				menu={menu}
				home={close}
				start={start}
				request={{ mode: mode.id, route, stageId: stage.id }}
			/>
		);
	return (
		<>
			<div data-screen="stage">
				<StageHeader
					title={stage ? "ステージ情報" : mode?.steps[route.length]}
				/>
				<StageTransition mode={mode?.id}>
					{map?.kind === "map" && (
						<QuestMap area={map.area} choose={choose} active={!stage} />
					)}
					{selection.kind === "menu" && (
						<StageMenu
							navigate={navigate}
							availability={availability}
							select={setMode}
						/>
					)}
					{selection.kind === "areas" && <QuestAreas choose={choose} />}
					{selection.kind === "songs" && (
						<LearningList song={song} select={setSong} proceed={choose} />
					)}
					{selection.kind === "list" && mode && (
						<article key={route.join("-")} data-stage-panel="">
							<h2>{mode.name}</h2>
							<div data-choices={mode.id} data-scroll="">
								{selection.items.map((item) => (
									<button
										type="button"
										data-action="next"
										key={item.id}
										onClick={() => choose(item.id)}
									>
										{item.label}
									</button>
								))}
							</div>
						</article>
					)}
					{stage && (
						<article data-stage-body="">
							<Hall stage={stage} />
							<SectionEffects stage={stage} />
							<section data-assignment="">
								<strong>課題曲</strong>
								{assignment ? (
									<>
										<Jacket song={assignment} />
										<span>{assignment.title}</span>
									</>
								) : (
									<span>楽曲選択</span>
								)}
							</section>
							<section data-goal="">
								<strong>クエスト条件</strong>
								<p>
									{stage.score !== null && (
										<>{stage.score.toLocaleString("ja-JP")} LOVE</>
									)}
									{stage.livePoint != null && (
										<>{stage.livePoint.toLocaleString("ja-JP")} Pt.</>
									)}
								</p>
							</section>
							<footer>
								{mode?.id === "quest" && (
									<>
										<button type="button" data-action="" disabled>
											チャレンジ
										</button>
										<button type="button" data-action="" disabled>
											スキップ
										</button>
									</>
								)}
								<div>
									{stage.cost !== null && <>消費 {stage.cost}</>}
									<button
										type="button"
										data-action="next"
										onClick={() => setReady(true)}
									>
										決定
									</button>
								</div>
							</footer>
						</article>
					)}
				</StageTransition>
			</div>
			<StageNavigation back={back} menu={menu} home={close} />
		</>
	);
}
