const canGrowMarkerUrl = new URL(
	"../assets/rhythmGameGrowEvolution/ui_sc2_can_grow_marker.png",
	import.meta.url,
).href;
const smartphoneUrl = new URL(
	"../assets/rhythmGameGrowEvolution/ui_sc2_smartphone.png",
	import.meta.url,
).href;

export const rhythmGameGrowEvolutionCanGrowMarkerImage = `url("${canGrowMarkerUrl}")`;
export const rhythmGameGrowEvolutionSmartphoneImage = `url("${smartphoneUrl}")`;
