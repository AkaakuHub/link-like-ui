const smileUrl = new URL(
	"../assets/rhythmGameGrowStyleLevel/ui_sukusute_icon_smile.png",
	import.meta.url,
).href;
const pureUrl = new URL(
	"../assets/rhythmGameGrowStyleLevel/ui_sukusute_icon_pure.png",
	import.meta.url,
).href;
const coolUrl = new URL(
	"../assets/rhythmGameGrowStyleLevel/ui_sukusute_icon_cool.png",
	import.meta.url,
).href;
const mentalUrl = new URL(
	"../assets/rhythmGameGrowStyleLevel/icon_mental.png",
	import.meta.url,
).href;

export const rhythmGameGrowStyleLevelSmileImage = `url("${smileUrl}")`;
export const rhythmGameGrowStyleLevelPureImage = `url("${pureUrl}")`;
export const rhythmGameGrowStyleLevelCoolImage = `url("${coolUrl}")`;
export const rhythmGameGrowStyleLevelMentalImage = `url("${mentalUrl}")`;
