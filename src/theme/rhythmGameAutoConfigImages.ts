const closeUrl = new URL(
	"../assets/rhythmGameAutoConfig/close.png",
	import.meta.url,
).href;
const sectionUrl = new URL(
	"../assets/rhythmGameAutoConfig/section.png",
	import.meta.url,
).href;
const checkUrl = new URL(
	"../assets/rhythmGameAutoConfig/check.png",
	import.meta.url,
).href;

export const rhythmGameAutoConfigCloseImage = `url("${closeUrl}")`;
export const rhythmGameAutoConfigSectionImage = `url("${sectionUrl}")`;
export const rhythmGameAutoConfigCheckImage = `url("${checkUrl}")`;
