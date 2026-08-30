const cancelButtonUrl = new URL(
	"../assets/rhythmGameOption/cancel.png",
	import.meta.url,
).href;
const okButtonUrl = new URL(
	"../assets/rhythmGameOption/ok.png",
	import.meta.url,
).href;

export const rhythmGameOptionCancelButtonImage = `url("${cancelButtonUrl}")`;
export const rhythmGameOptionOkButtonImage = `url("${okButtonUrl}")`;
