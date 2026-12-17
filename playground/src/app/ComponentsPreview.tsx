import { SongFlowPreview } from "./songFlow";
import {
	AppBar,
	BottomNavigation,
	BottomNavigationAction,
	Box,
	Button,
	Snackbar,
	Stack,
	Toolbar,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { CommonControlsPreview } from "./CommonControlsPreview";
import { CommonDialogPreview } from "./CommonDialogPreview";
import { MusicSelectCampaignPreview } from "./MusicSelectCampaignPreview";
import { MusicSelectEventListPreview } from "./MusicSelectEventListPreview";
import { MusicSelectFilterPreview } from "./MusicSelectFilterPreview";
import { MusicSelectLearningMusicPreview } from "./MusicSelectLearningMusicPreview";
import { MusicSelectMasteryDescriptionPreview } from "./MusicSelectMasteryDescriptionPreview";
import { MusicSelectMissionPreview } from "./MusicSelectMissionPreview";
import { MusicSelectMissionRewardListPreview } from "./MusicSelectMissionRewardListPreview";
import { PreviewSection } from "./PreviewSection";
import { QuestLiveMenuPreview } from "./QuestLiveMenuPreview";
import { RhythmGameAutoConfigPreview } from "./RhythmGameAutoConfigPreview";
import { RhythmGameCommonItemIconPreview } from "./RhythmGameCommonItemIconPreview";
import { RhythmGameConsumePointPreview } from "./RhythmGameConsumePointPreview";
import { RhythmGameDeckDetailPreview } from "./RhythmGameDeckDetailPreview";
import { RhythmGameGrandPrixCardUsagePreview } from "./RhythmGameGrandPrixCardUsagePreview";
import { RhythmGameGrandPrixResetPreview } from "./RhythmGameGrandPrixResetPreview";
import { RhythmGameGrandPrixSafetyPreview } from "./RhythmGameGrandPrixSafetyPreview";
import { RhythmGameGrandPrixRankingPreview } from "./RhythmGameGrandPrixRankingPreview";
import { RhythmGameGrandPrixRankingListPreview } from "./RhythmGameGrandPrixRankingListPreview";
import { RhythmGameGrowSkipConfirmPreview } from "./RhythmGameGrowSkipConfirmPreview";
import {
	RhythmGameGrowCenterSkillLevelPreview,
	RhythmGameGrowSkillLevelPreview,
} from "./RhythmGameGrowSkillLevelPreview";
import { RhythmGameGrowLimitBreakPreview } from "./RhythmGameGrowLimitBreakPreview";
import { RhythmGameGrowEvolutionPreview } from "./RhythmGameGrowEvolutionPreview";
import { RhythmGameGrowEvolutionAnimationPreview } from "./RhythmGameGrowEvolutionAnimationPreview";
import { RhythmGameGrowEvolutionResultPreview } from "./RhythmGameGrowEvolutionResultPreview";
import { RhythmGameGrowStyleLevelPreview } from "./RhythmGameGrowStyleLevelPreview";
import { RhythmGameHintPreview } from "./RhythmGameHintPreview";
import { RhythmGameItemDescriptionPreview } from "./RhythmGameItemDescriptionPreview";
import { RhythmGameOptionPreview } from "./RhythmGameOptionPreview";
import { RhythmGamePausePreview } from "./RhythmGamePausePreview";
import { RhythmGamePlayerRatePreview } from "./RhythmGamePlayerRatePreview";
import { RhythmGameReceiveItemPreview } from "./RhythmGameReceiveItemPreview";
import { RhythmGameStaminaSiscaPreview } from "./RhythmGameStaminaSiscaPreview";
import { RhythmGameTextPopupPreview } from "./RhythmGameTextPopupPreview";
import { RhythmGameTimeSliderPreview } from "./RhythmGameTimeSliderPreview";
import { RhythmGameWebViewPreview } from "./RhythmGameWebViewPreview";
import { RhythmGameStaminaDailyPreview } from "./RhythmGameStaminaDailyPreview";
import { RhythmGameStaminaItemPreview } from "./RhythmGameStaminaItemPreview";
import { RhythmGameStaminaListPreview } from "./RhythmGameStaminaListPreview";
import { SchoolIdolStageLearningFilterPreview } from "./SchoolIdolStageLearningFilterPreview";
import { SchoolIdolStageLearningMasteryBonusPreview } from "./SchoolIdolStageLearningMasteryBonusPreview";
import { SchoolIdolStagePreview } from "./SchoolIdolStagePreview";
import { SchoolIdolStageLearningUnreleasedPreview } from "./SchoolIdolStageLearningUnreleasedPreview";
import { SchoolIdolStageLearningLiveUnopenedPreview } from "./SchoolIdolStageLearningLiveUnopenedPreview";
import { SchoolIdolStageLearningSortPreview } from "./SchoolIdolStageLearningSortPreview";
import { SoundSettingsPreview } from "./SoundSettingsPreview";
export function ComponentsPreview() {
	const [footerAction, setFooterAction] = useState(1);
	const [snackbarOpen, setSnackbarOpen] = useState(false);
	return (
		<Box
			component="main"
			sx={{
				minHeight: "100dvh",
				mx: "auto",
				pb: 24,
				px: 1.5,
				pt: 4,
				width: "min(100vw, 56.25dvh)",
			}}
		>
			<AppBar>
				<Toolbar>
					<Typography variant="h4">5.1.0 MUIテーマ</Typography>
				</Toolbar>
			</AppBar>
			<Toolbar />
			<Stack spacing={5} sx={{ alignItems: "center" }}>
				<Typography component="h1" variant="h6">
					トップデモ一覧
				</Typography>
				<SongFlowPreview />
				<CommonControlsPreview />
				<PreviewSection title="Common Popup">
					<CommonDialogPreview />
					<SoundSettingsPreview />
					<Button onClick={() => setSnackbarOpen(true)}>通知を表示</Button>
				</PreviewSection>
				<PreviewSection title="School Idol Stage">
					<QuestLiveMenuPreview />
					<SchoolIdolStageLearningFilterPreview />
					<SchoolIdolStageLearningMasteryBonusPreview />
					<SchoolIdolStageLearningLiveUnopenedPreview />
					<SchoolIdolStageLearningSortPreview />
					<SchoolIdolStageLearningUnreleasedPreview />
					<SchoolIdolStagePreview />
				</PreviewSection>
				<PreviewSection title="School Idol Show">
					<Button data-rhythm-game color="inherit">
						戻る
					</Button>
					<Button data-rhythm-game>決定</Button>
					<Button data-rhythm-game disabled>
						決定
					</Button>
					<MusicSelectCampaignPreview />
					<MusicSelectEventListPreview />
					<MusicSelectFilterPreview />
					<MusicSelectLearningMusicPreview />
					<MusicSelectMasteryDescriptionPreview />
					<MusicSelectMissionPreview />
					<MusicSelectMissionRewardListPreview />
					<RhythmGameCommonItemIconPreview />
					<RhythmGameGrowEvolutionPreview />
					<RhythmGameGrowEvolutionResultPreview />
					<RhythmGameGrowEvolutionAnimationPreview />
					<RhythmGamePlayerRatePreview />
					<RhythmGameHintPreview />
					<RhythmGameTextPopupPreview />
					<RhythmGameWebViewPreview />
					<RhythmGameReceiveItemPreview />
					<RhythmGameGrowSkipConfirmPreview />
					<RhythmGameGrowSkillLevelPreview />
					<RhythmGameGrowCenterSkillLevelPreview />
					<RhythmGameGrowLimitBreakPreview />
					<RhythmGameGrowStyleLevelPreview />
					<RhythmGameTimeSliderPreview />
					<RhythmGameGrandPrixSafetyPreview />
					<RhythmGameGrandPrixRankingPreview />
					<RhythmGameGrandPrixRankingListPreview />
					<RhythmGameDeckDetailPreview />
					<RhythmGameGrandPrixResetPreview />
					<RhythmGameGrandPrixCardUsagePreview />
					<RhythmGameAutoConfigPreview />
					<RhythmGameConsumePointPreview />
					<RhythmGameItemDescriptionPreview />
					<RhythmGameStaminaItemPreview />
					<RhythmGameStaminaListPreview />
					<RhythmGameStaminaDailyPreview />
					<RhythmGameStaminaSiscaPreview />
					<RhythmGamePausePreview />
					<RhythmGameOptionPreview />
				</PreviewSection>
			</Stack>
			<Snackbar
				message="フォロー数が上限に達しています"
				onClose={() => setSnackbarOpen(false)}
				open={snackbarOpen}
			/>
			<BottomNavigation
				onChange={(_event, value: number) => {
					setFooterAction(value);
				}}
				value={footerAction}
			>
				<BottomNavigationAction icon={<span />} label="戻る" />
				<BottomNavigationAction icon={<span />} label="メニュー" />
				<BottomNavigationAction icon={<span />} label="ホーム" />
			</BottomNavigation>
		</Box>
	);
}
