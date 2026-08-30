const profileDefaultUrl = new URL(
	"../assets/rhythmGameGrandPrixRankingList/ui_profile_player_icon_default.png",
	import.meta.url,
).href;
const profileFrameUrl = new URL(
	"../assets/rhythmGameGrandPrixRankingList/ui_profile_icon_frame_x160.png",
	import.meta.url,
).href;

const crownUrls = [
	new URL(
		"../assets/rhythmGameGrandPrixRankingList/ui_circle_ranking_icon_crown_01.png",
		import.meta.url,
	).href,
	new URL(
		"../assets/rhythmGameGrandPrixRankingList/ui_circle_ranking_icon_crown_02.png",
		import.meta.url,
	).href,
	new URL(
		"../assets/rhythmGameGrandPrixRankingList/ui_circle_ranking_icon_crown_03.png",
		import.meta.url,
	).href,
];

export const rhythmGameGrandPrixRankingProfileDefaultImage = `url("${profileDefaultUrl}")`;
export const rhythmGameGrandPrixRankingProfileFrameImage = `url("${profileFrameUrl}")`;
export const rhythmGameGrandPrixRankingCrownImages = crownUrls.map(
	(url) => `url("${url}")`,
);
