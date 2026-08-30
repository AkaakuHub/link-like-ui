import {
	Button,
	Checkbox,
	Dialog,
	DialogActions,
	DialogContent,
	FormControl,
	FormControlLabel,
	FormGroup,
	FormLabel,
	Radio,
	RadioGroup,
	Stack,
} from "@mui/material";
import { useState } from "react";

const clearFilters = [
	["all", "すべて"],
	["not-clear", "未クリア"],
	["not-full-combo", "未FULL COMBO"],
	["not-all-perfect", "未ALL PERFECT"],
	["not-s-score", "未Sスコア"],
] as const;
const songFilters = [
	["all", "すべて"],
	["original", "オリジナル楽曲"],
	["lovelive", "ラブライブ！シリーズカバー楽曲"],
	["other", "その他のカバー楽曲"],
] as const;
const musicTypeFilters = [
	["all", "すべて"],
	["smile", "スマイル"],
	["pure", "ピュア"],
	["cool", "クール"],
] as const;

function RadioFilterSection({
	grid,
	items,
	label,
	name,
	value,
	onChange,
}: {
	grid: "song" | "standard" | "unit";
	items: ReadonlyArray<readonly [string, string]>;
	label: string;
	name: string;
	value: string;
	onChange: (value: string) => void;
}) {
	return (
		<FormControl data-filter-section={name}>
			<FormLabel>{label}</FormLabel>
			<RadioGroup
				aria-label={label}
				data-filter-grid={grid}
				onChange={(event) => onChange(event.target.value)}
				value={value}
			>
				{items.map(([itemValue, itemLabel]) => (
					<FormControlLabel
						control={<Radio />}
						key={itemValue}
						label={itemLabel}
						value={itemValue}
					/>
				))}
			</RadioGroup>
		</FormControl>
	);
}

export function MusicSelectFilterPreview() {
	const [open, setOpen] = useState(false);
	const [clearFilter, setClearFilter] = useState("all");
	const [songFilter, setSongFilter] = useState("original");
	const [musicTypeFilter, setMusicTypeFilter] = useState("smile");
	const [unitFilter, setUnitFilter] = useState("all");
	const [generationFilter, setGenerationFilter] = useState("all");
	const [characters, setCharacters] = useState(() => new Set(["kozue-selected"]));

	const changeCharacter = (character: string, checked: boolean) => {
		setCharacters((current) => {
			const next = new Set(current);
			if (checked) next.add(character);
			else next.delete(character);
			return next;
		});
	};

	return (
		<>
			<Button onClick={() => setOpen(true)}>楽曲絞り込みを開く</Button>
			<Dialog onClose={() => setOpen(false)} open={open}>
				<DialogContent aria-label="楽曲絞り込み">
					<Stack aria-label="絞り込み項目" data-filter-content="true">
						<RadioFilterSection
							grid="standard"
							items={clearFilters}
							label="クリア状況"
							name="clear"
							onChange={setClearFilter}
							value={clearFilter}
						/>
						<RadioFilterSection
							grid="song"
							items={songFilters}
							label="楽曲カテゴリ"
							name="song"
							onChange={setSongFilter}
							value={songFilter}
						/>
						<RadioFilterSection
							grid="standard"
							items={musicTypeFilters}
							label="タイプ"
							name="music-type"
							onChange={setMusicTypeFilter}
							value={musicTypeFilter}
						/>
						<RadioFilterSection
							grid="unit"
							items={[
								["all", "すべて"],
								["hasunosora", "蓮ノ空女学院スクールアイドルクラブ"],
							]}
							label="歌唱ユニット"
							name="unit"
							onChange={setUnitFilter}
							value={unitFilter}
						/>
						<FormControl data-filter-section="character">
							<FormLabel>歌唱</FormLabel>
							<FormGroup aria-label="歌唱" data-filter-grid="character">
								{["kozue-selected", "kozue-unselected"].map((character) => (
									<FormControlLabel
										control={
											<Checkbox
												checked={characters.has(character)}
												onChange={(event) =>
													changeCharacter(character, event.target.checked)
												}
											/>
										}
										key={character}
										label="梢"
									/>
								))}
							</FormGroup>
						</FormControl>
						<RadioFilterSection
							grid="standard"
							items={[
								["all", "すべて"],
								["103", "103期"],
							]}
							label="期"
							name="generation"
							onChange={setGenerationFilter}
							value={generationFilter}
						/>
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button aria-label="楽曲絞り込みをキャンセル" onClick={() => setOpen(false)}>
						キャンセル
					</Button>
					<Button aria-label="楽曲絞り込みを決定" onClick={() => setOpen(false)}>
						OK
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
