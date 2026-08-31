import {
	Avatar,
	Box,
	Button,
	ButtonBase,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Stack,
} from "@mui/material";
import { useState } from "react";
import { getLearningMasteryBonusCellHeight } from "../../../src/theme/schoolIdolStageLearningMasteryBonusGeometry";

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

const acquiredSkills = [
	{
		id: "1",
		level: "Lv.1",
		name: "ボルテージアップ",
		effect: "条件を満たした時、ボルテージPt.を獲得する。",
	},
	{
		id: "4",
		level: "Lv.2",
		name: "LOVEボーナス",
		effect: "獲得するLOVEを増加する。",
	},
] as const;

export function SchoolIdolStageLearningMasteryBonusPreview() {
	const [open, setOpen] = useState(false);
	const [selectedMember, setSelectedMember] = useState("1031");
	const skills = selectedMember === "1031" ? acquiredSkills : [];

	return (
		<>
			<Stack direction="row" spacing={2} useFlexGap>
				<Button
					onClick={() => {
						setSelectedMember("1031");
						setOpen(true);
					}}
				>
					マスタリーボーナス・習得あり
				</Button>
				<Button
					onClick={() => {
						setSelectedMember("1052");
						setOpen(true);
					}}
				>
					マスタリーボーナス・習得なし
				</Button>
			</Stack>
			<Dialog onClose={() => setOpen(false)} open={open}>
				<DialogTitle>習得済み楽曲マスタリーボーナス</DialogTitle>
				<DialogContent aria-label="習得済み楽曲マスタリーボーナス">
					<Box data-learning-mastery-members>
						{members.map(([id, label]) => (
							<ButtonBase
								aria-label={label}
								data-learning-mastery-member={id}
								data-selected={selectedMember === id}
								key={id}
								onClick={() => setSelectedMember(id)}
							>
								<Avatar data-learning-mastery-avatar={id} />
							</ButtonBase>
						))}
					</Box>
					<Box data-learning-mastery-member-name={selectedMember} />
					<Box data-learning-mastery-body>
						<Box
							data-learning-mastery-cell
							sx={{ height: getLearningMasteryBonusCellHeight(skills.length) }}
						>
							<Box data-learning-mastery-section="level">合計楽曲マスタリーレベル</Box>
							<Box data-learning-mastery-level>{selectedMember === "1031" ? "26" : "6"}</Box>
							<Box data-learning-mastery-bonus-text>
								楽曲マスタリーLv.に応じたボーナスが発生します。
							</Box>
							<Box data-learning-mastery-section="skill">ボーナススキル</Box>
							{skills.length === 0 ? (
								<Box data-learning-mastery-no-skill>
									習得済みボーナススキルはありません。
								</Box>
							) : (
								<Box data-learning-mastery-skills>
									{skills.map((skill) => (
										<Box data-learning-mastery-skill key={skill.id}>
											<Box data-learning-mastery-skill-icon={skill.id} />
											<Box data-learning-mastery-skill-level>{skill.level}</Box>
											<Box data-learning-mastery-skill-name>{skill.name}</Box>
											<Box data-learning-mastery-skill-effect>{skill.effect}</Box>
										</Box>
									))}
								</Box>
							)}
						</Box>
					</Box>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpen(false)}>閉じる</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
