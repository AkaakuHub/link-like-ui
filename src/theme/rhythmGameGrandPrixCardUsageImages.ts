const cardNoneUrl = new URL(
	"../assets/rhythmGameGrandPrixCardUsage/ui_sc2_card_none.png",
	import.meta.url,
).href;
const cardNonePlusUrl = new URL(
	"../assets/rhythmGameGrandPrixCardUsage/ui_sc2_card_none_plus.png",
	import.meta.url,
).href;

export const rhythmGameGrandPrixCardNoneImage = `url("${cardNoneUrl}")`;
export const rhythmGameGrandPrixCardNonePlusImage = `url("${cardNonePlusUrl}")`;
