const closeUrl = new URL(
	"../assets/rhythmGameConsumePoint/close.png",
	import.meta.url,
).href;
const closeButtonUrl = new URL(
	"../assets/rhythmGameConsumePoint/closeButton.png",
	import.meta.url,
).href;
const maxUrl = new URL(
	"../assets/rhythmGameConsumePoint/max.png",
	import.meta.url,
).href;
const minUrl = new URL(
	"../assets/rhythmGameConsumePoint/min.png",
	import.meta.url,
).href;

export const rhythmGameConsumePointCloseImage = `url("${closeUrl}")`;
export const rhythmGameConsumePointCloseButtonImage = `url("${closeButtonUrl}")`;
export const rhythmGameConsumePointMinImage = `url("${minUrl}")`;
export const rhythmGameConsumePointMaxImage = `url("${maxUrl}")`;
