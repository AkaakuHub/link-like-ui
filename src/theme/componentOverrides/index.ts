import type { Components, Theme } from "@mui/material/styles";
import deepmerge from "@mui/utils/deepmerge";
import { flowStyles } from "../songFlow/common";
import { show } from "../songFlow/show";
import { stage } from "../songFlow/stage";
import { actionOverrides } from "./actions";
import { dialogOverrides } from "./dialogs";
import { feedbackOverrides } from "./feedback";
import { formOverrides } from "./forms";
import { foundationOverrides } from "./foundation";
import { musicSelectCampaignOverrides } from "./musicSelectCampaign";
import { musicSelectEventListOverrides } from "./musicSelectEventList";
import { musicSelectFilterOverrides } from "./musicSelectFilter";
import { musicSelectLearningMusicOverrides } from "./musicSelectLearningMusic";
import { musicSelectMasteryDescriptionOverrides } from "./musicSelectMasteryDescription";
import { musicSelectMissionOverrides } from "./musicSelectMission";
import { musicSelectMissionRewardListOverrides } from "./musicSelectMissionRewardList";
import { navigationOverrides } from "./navigation";
import { questLiveMenuOverrides } from "./questLiveMenu";
import { rhythmGameAutoConfigOverrides } from "./rhythmGameAutoConfig";
import { rhythmGameCommonItemIconOverrides } from "./rhythmGameCommonItemIcon";
import { rhythmGameConsumePointOverrides } from "./rhythmGameConsumePoint";
import { rhythmGameDeckDetailOverrides } from "./rhythmGameDeckDetail";
import { rhythmGameGrandPrixCardUsageOverrides } from "./rhythmGameGrandPrixCardUsage";
import { rhythmGameGrandPrixRankingOverrides } from "./rhythmGameGrandPrixRanking";
import { rhythmGameGrandPrixRankingListOverrides } from "./rhythmGameGrandPrixRankingList";
import { rhythmGameGrandPrixResetOverrides } from "./rhythmGameGrandPrixReset";
import { rhythmGameGrandPrixSafetyOverrides } from "./rhythmGameGrandPrixSafety";
import { rhythmGameGrowEvolutionOverrides } from "./rhythmGameGrowEvolution";
import { rhythmGameGrowEvolutionAnimationOverrides } from "./rhythmGameGrowEvolutionAnimation";
import { rhythmGameGrowEvolutionResultOverrides } from "./rhythmGameGrowEvolutionResult";
import { rhythmGameGrowLimitBreakOverrides } from "./rhythmGameGrowLimitBreak";
import { rhythmGameGrowSkillLevelOverrides } from "./rhythmGameGrowSkillLevel";
import { rhythmGameGrowSkipConfirmOverrides } from "./rhythmGameGrowSkipConfirm";
import { rhythmGameGrowStyleLevelOverrides } from "./rhythmGameGrowStyleLevel";
import { rhythmGameHintOverrides } from "./rhythmGameHint";
import { rhythmGameItemDescriptionOverrides } from "./rhythmGameItemDescription";
import { rhythmGameOptionComponentOverrides } from "./rhythmGameOption";
import { rhythmGamePauseOverrides } from "./rhythmGamePause";
import { rhythmGamePlayerRateOverrides } from "./rhythmGamePlayerRate";
import { rhythmGameReceiveItemOverrides } from "./rhythmGameReceiveItem";
import { rhythmGameStaminaListOverrides } from "./rhythmGameStaminaList";
import { rhythmGameStaminaSiscaOverrides } from "./rhythmGameStaminaSisca";
import { rhythmGameTextPopupOverrides } from "./rhythmGameTextPopup";
import { rhythmGameTimeSliderOverrides } from "./rhythmGameTimeSlider";
import { rhythmGameWebViewOverrides } from "./rhythmGameWebView";
import { schoolIdolStageLearningFilterOverrides } from "./schoolIdolStageLearningFilter";
import { schoolIdolStageLearningMasteryBonusOverrides } from "./schoolIdolStageLearningMasteryBonus";
import { schoolIdolStageLearningSortOverrides } from "./schoolIdolStageLearningSort";
import { schoolIdolStageLearningUnreleasedOverrides } from "./schoolIdolStageLearningUnreleased";
import { soundSettingsOverrides } from "./soundSettings";

const commonComponentOverrides = {
	...foundationOverrides,
	...actionOverrides,
	...dialogOverrides,
	...formOverrides,
	...navigationOverrides,
	...feedbackOverrides,
} satisfies Components<Theme>;

const mergedComponentOverrides = deepmerge(
	deepmerge(
		deepmerge(
			deepmerge(
				deepmerge(commonComponentOverrides, soundSettingsOverrides),
				deepmerge(
					rhythmGameAutoConfigOverrides,
					rhythmGameCommonItemIconOverrides,
				),
			),
			deepmerge(
				deepmerge(
					rhythmGameStaminaSiscaOverrides,
					rhythmGameStaminaListOverrides,
				),
				deepmerge(
					rhythmGameItemDescriptionOverrides,
					rhythmGameConsumePointOverrides,
				),
			),
		),
		deepmerge(
			deepmerge(
				deepmerge(rhythmGameOptionComponentOverrides, rhythmGamePauseOverrides),
				rhythmGameDeckDetailOverrides,
			),
			deepmerge(
				musicSelectCampaignOverrides,
				deepmerge(
					musicSelectEventListOverrides,
					deepmerge(
						musicSelectFilterOverrides,
						deepmerge(
							musicSelectLearningMusicOverrides,
							deepmerge(
								musicSelectMasteryDescriptionOverrides,
								deepmerge(
									musicSelectMissionOverrides,
									musicSelectMissionRewardListOverrides,
								),
							),
						),
					),
				),
			),
		),
	),
	deepmerge(
		deepmerge(
			deepmerge(
				deepmerge(
					questLiveMenuOverrides,
					rhythmGameGrandPrixCardUsageOverrides,
				),
				rhythmGameGrandPrixResetOverrides,
			),
			deepmerge(
				rhythmGameGrandPrixSafetyOverrides,
				deepmerge(
					rhythmGameGrandPrixRankingOverrides,
					rhythmGameGrandPrixRankingListOverrides,
				),
			),
		),
		deepmerge(
			deepmerge(
				deepmerge(rhythmGamePlayerRateOverrides, rhythmGameHintOverrides),
				rhythmGameTextPopupOverrides,
			),
			deepmerge(
				deepmerge(rhythmGameWebViewOverrides, rhythmGameReceiveItemOverrides),
				deepmerge(
					deepmerge(
						rhythmGameGrowSkipConfirmOverrides,
						deepmerge(
							rhythmGameGrowSkillLevelOverrides,
							deepmerge(
								deepmerge(
									rhythmGameGrowLimitBreakOverrides,
									rhythmGameGrowStyleLevelOverrides,
								),
								deepmerge(
									deepmerge(
										rhythmGameGrowEvolutionOverrides,
										rhythmGameGrowEvolutionResultOverrides,
									),
									rhythmGameGrowEvolutionAnimationOverrides,
								),
							),
						),
					),
					deepmerge(
						rhythmGameTimeSliderOverrides,
						deepmerge(
							deepmerge(
								schoolIdolStageLearningUnreleasedOverrides,
								schoolIdolStageLearningSortOverrides,
							),
							deepmerge(
								schoolIdolStageLearningFilterOverrides,
								schoolIdolStageLearningMasteryBonusOverrides,
							),
						),
					),
				),
			),
		),
	),
) satisfies Components<Theme>;

const baseDialogPaperOverride =
	dialogOverrides.MuiDialog?.styleOverrides?.paper;
const mergedDialogPaperOverride =
	mergedComponentOverrides.MuiDialog?.styleOverrides?.paper;

export const linkLikeComponentOverrides: Components<Theme> = {
	...mergedComponentOverrides,
	MuiCssBaseline: {
		styleOverrides: {
			...foundationOverrides.MuiCssBaseline.styleOverrides,
			...flowStyles,
			...show,
			...stage,
		},
	},
	MuiDialog: {
		...mergedComponentOverrides.MuiDialog,
		styleOverrides: {
			...mergedComponentOverrides.MuiDialog?.styleOverrides,
			paper: [baseDialogPaperOverride, mergedDialogPaperOverride],
		},
	},
} satisfies Components<Theme>;
