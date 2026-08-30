const cardNoneUrl = new URL(
	"../assets/rhythmGameDeckDetail/ui_sc2_card_none.png",
	import.meta.url,
).href;
const cardNonePlusUrl = new URL(
	"../assets/rhythmGameDeckDetail/ui_sc2_card_none_plus.png",
	import.meta.url,
).href;
const smileUrl = new URL(
	"../assets/rhythmGameDeckDetail/ui_sukusute_icon_smile.png",
	import.meta.url,
).href;
const pureUrl = new URL(
	"../assets/rhythmGameDeckDetail/ui_sukusute_icon_pure.png",
	import.meta.url,
).href;
const coolUrl = new URL(
	"../assets/rhythmGameDeckDetail/ui_sukusute_icon_cool.png",
	import.meta.url,
).href;
const mentalUrl = new URL(
	"../assets/rhythmGameDeckDetail/icon_mental.png",
	import.meta.url,
).href;

export const rhythmGameDeckDetailCardNoneImage = `url("${cardNoneUrl}")`;
export const rhythmGameDeckDetailCardNonePlusImage = `url("${cardNonePlusUrl}")`;
export const rhythmGameDeckDetailParamImages = {
	smile: `url("${smileUrl}")`,
	pure: `url("${pureUrl}")`,
	cool: `url("${coolUrl}")`,
	mental: `url("${mentalUrl}")`,
} as const;
