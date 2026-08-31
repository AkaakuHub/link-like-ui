import {
	Avatar,
	Box,
	Button,
	Checkbox,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	FormControlLabel,
	FormGroup,
	Stack,
} from "@mui/material";
import type { ReactNode } from "react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

const members = [
	["1052", "セラス"],
	["1051", "泉"],
	["1041", "吟子"],
	["1042", "小鈴"],
	["1043", "姫芽"],
	["1031", "花帆"],
	["1032", "さやか"],
	["1033", "瑠璃乃"],
	["1021", "梢"],
	["1022", "綴理"],
	["1023", "慈"],
] as const;
const obtainedSongs = [
	["not-learned", "未習得"],
	["learned", "習得済み"],
] as const;
const bonusSkills = [
	["1", "ボルテージアップ"],
	["2", "メンタルリカバー"],
	["3", "ビートハートアップ"],
	["4", "LOVEボーナス"],
] as const;
const songTypes = [
	["smile", "スマイル"],
	["pure", "ピュア"],
	["cool", "クール"],
] as const;
const semesters = [
	["103", "103期"],
	["104", "104期"],
	["105", "105期"],
] as const;
const videoTypes = [
	["existence", "あり"],
	["non-existence", "なし"],
] as const;

type FilterGrid = "bonus" | "center" | "obtained" | "semester" | "song" | "video";

function FilterCell({
	appeal,
	checked,
	children,
	id,
	onChange,
}: {
	appeal?: string;
	checked: boolean;
	children: ReactNode;
	id: string;
	onChange: (id: string, checked: boolean) => void;
}) {
	return (
		<FormControlLabel
			control={
				<Checkbox
					checked={checked}
					onChange={(event) => onChange(id, event.target.checked)}
				/>
			}
			data-learning-filter-appeal={appeal}
			label={children}
		/>
	);
}

function FilterSection({
	children,
	grid,
	title,
}: {
	children: ReactNode;
	grid: FilterGrid;
	title: string;
}) {
	return (
		<Box data-learning-filter-section={grid}>
			<Box data-learning-filter-title>{title}</Box>
			<FormGroup data-learning-filter-grid={grid}>{children}</FormGroup>
		</Box>
	);
}

export function SchoolIdolStageLearningFilterPreview() {
	const contentRef = useRef<HTMLDivElement>(null);
	const [showSemester, setShowSemester] = useState<boolean | null>(null);
	const [selected, setSelected] = useState(
		() => new Set(["1031", "learned", "smile", "1", "103", "existence"]),
	);
	const [scrollbarHandle, setScrollbarHandle] = useState({ height: 1184, top: 0 });

	const syncScrollbar = useCallback((element: HTMLDivElement) => {
		const scrollableHeight = element.scrollHeight - element.clientHeight;
		const height = element.clientHeight * Math.min(1, element.clientHeight / element.scrollHeight);
		const top =
			scrollableHeight === 0
				? 0
				: (element.clientHeight - height) * (element.scrollTop / scrollableHeight);
		setScrollbarHandle({ height, top });
	}, []);

	useLayoutEffect(() => {
		if (showSemester === null) return;
		const animationFrame = requestAnimationFrame(() => {
			if (contentRef.current) syncScrollbar(contentRef.current);
		});
		return () => cancelAnimationFrame(animationFrame);
	}, [showSemester, syncScrollbar]);

	function changeFilter(id: string, checked: boolean) {
		setSelected((current) => {
			const next = new Set(current);
			if (checked) next.add(id);
			else next.delete(id);
			return next;
		});
	}

	return (
		<>
			<Stack direction="row" spacing={2} useFlexGap>
				<Button onClick={() => setShowSemester(true)}>絞り込み・全分類を開く</Button>
				<Button onClick={() => setShowSemester(false)}>絞り込み・期なしを開く</Button>
			</Stack>
			<Dialog onClose={() => setShowSemester(null)} open={showSemester !== null}>
				<DialogTitle>表示設定</DialogTitle>
				<DialogContent
					aria-label="ラーニング表示絞り込み"
					onScroll={(event) => syncScrollbar(event.currentTarget)}
					ref={contentRef}
				>
					<Box data-learning-filter-content="true">
						<FilterSection grid="center" title="センターメンバー">
							{members.map(([id, label]) => (
								<FilterCell checked={selected.has(id)} id={id} key={id} onChange={changeFilter}>
									<Avatar
										aria-label={label}
										data-learning-filter-member={id}
									/>
								</FilterCell>
							))}
						</FilterSection>
						<FilterSection grid="obtained" title="習得状況">
							{obtainedSongs.map(([id, label]) => (
								<FilterCell checked={selected.has(id)} id={id} key={id} onChange={changeFilter}>
									{label}
								</FilterCell>
							))}
						</FilterSection>
						<FilterSection grid="bonus" title="ボーナススキル">
							{bonusSkills.map(([id, label]) => (
								<FilterCell checked={selected.has(id)} id={id} key={id} onChange={changeFilter}>
									<Box data-learning-filter-bonus={id} data-learning-filter-runtime-image />
									{label}
								</FilterCell>
							))}
						</FilterSection>
						<FilterSection grid="song" title="タイプ">
							{songTypes.map(([id, label]) => (
								<FilterCell
									appeal={id}
									checked={selected.has(id)}
									id={id}
									key={id}
									onChange={changeFilter}
								>
									<Box data-learning-filter-runtime-image />
									{label}
								</FilterCell>
							))}
						</FilterSection>
						{showSemester && (
							<FilterSection grid="semester" title="期">
								{semesters.map(([id, label]) => (
									<FilterCell checked={selected.has(id)} id={id} key={id} onChange={changeFilter}>
										{label}
									</FilterCell>
								))}
							</FilterSection>
						)}
						<FilterSection grid="video" title="リリックビデオ">
							{videoTypes.map(([id, label]) => (
								<FilterCell checked={selected.has(id)} id={id} key={id} onChange={changeFilter}>
									{label}
								</FilterCell>
							))}
						</FilterSection>
					</Box>
				</DialogContent>
				<Box aria-hidden data-learning-filter-scrollbar>
					<Box
						data-learning-filter-scrollbar-handle
						sx={{ height: scrollbarHandle.height, top: scrollbarHandle.top }}
					/>
				</Box>
				<DialogActions>
					<Button onClick={() => setShowSemester(null)}>キャンセル</Button>
					<Button onClick={() => setSelected(new Set())}>リセット</Button>
					<Button onClick={() => setShowSemester(null)}>決定</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
