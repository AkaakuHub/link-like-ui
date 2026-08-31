import { schoolIdolStageLearningFilterTokens as filterTokens } from "./schoolIdolStageLearningFilterTokens";
import { getLearningMasteryBonusGeometry } from "./schoolIdolStageLearningMasteryBonusGeometry";
import { schoolIdolStageLearningMasteryBonusImages as images } from "./schoolIdolStageLearningMasteryBonusImages";

const geometry = getLearningMasteryBonusGeometry(11);

export const schoolIdolStageLearningMasteryBonusTokens = {
	popup: {
		width: 1058,
		height: 1538,
		borderWidth: 190,
		borderSlice: "190 fill",
		image: images.window,
	},
	title: { left: 45, top: 69, width: 968, height: 56, fontSize: 52 },
	line: {
		left: 79,
		top: [143, 1311],
		width: 900,
		height: 6,
		image: images.line,
	},
	members: {
		left: 79,
		top: 170,
		width: 940,
		columns: 9,
		cellSize: 80,
		gap: 20,
		selectSize: 96,
		selectImage: images.memberSelect,
		images: images.members,
		colors: filterTokens.grid.memberColors,
	},
	memberName: {
		left: 38,
		top: geometry.memberNameTop,
		width: 360,
		height: 64,
		images: images.memberNames,
	},
	body: {
		left: 79,
		top: geometry.bodyTop,
		width: 900,
		height: geometry.bodyHeight,
	},
	cell: {
		left: 0,
		width: 890,
		masteryTitle: { left: 4, top: 0, width: 360, height: 40 },
		masteryLevel: { left: 370, top: 0, width: 400, height: 40 },
		bonusText: { left: 26, top: 50, width: 864, height: 64.1500015258789 },
		bonusTitle: { left: 4, top: 150, width: 240, height: 40 },
		sectionImage: images.section,
		sectionBorder: "0 23px",
		noSkill: {
			left: 27.735000610351562,
			top: 210,
			width: 744.5303955078125,
			height: 80,
		},
		skillsTop: 210,
		skill: {
			width: 880,
			height: 155,
			icon: { left: 0, top: 20, size: 80 },
			level: { left: -20, top: 100, width: 120, height: 40 },
			name: { left: 131, top: 12, width: 675, height: 48 },
			effect: { left: 131, top: 60, width: 675, height: 75 },
			lineImage: images.skillLine,
		},
		skillImages: images.skills,
	},
	button: {
		left: 386,
		top: 1353,
		width: 286,
		height: 108,
		fontSize: 40,
		labelHeight: 92,
		image: images.button,
		borderWidth: "28px 28px 40px",
		borderSlice: "28 28 40 28 fill",
	},
	colors: {
		contentText: "#5e6d75",
		sectionText: "#ffffff",
		titleText: "#ffffff",
		titleOutline: "#629ab4",
		buttonText: "#000000",
	},
} as const;
