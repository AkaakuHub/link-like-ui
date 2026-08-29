export const LINK_LIKE_LOADING_CIRCLE_COUNT = 8;
export const LINK_LIKE_LOADING_RADIUS = 80;
export const LINK_LIKE_LOADING_CIRCLE_DIAMETER = 58;
export const LINK_LIKE_LOADING_DURATION_SECONDS = 1;

export interface LoadingCircle {
	x: number;
	y: number;
	delaySeconds: number;
}

export function createLoadingCircles(): LoadingCircle[] {
	return Array.from({ length: LINK_LIKE_LOADING_CIRCLE_COUNT }, (_, index) => {
		const angle = (-2 * Math.PI * index) / LINK_LIKE_LOADING_CIRCLE_COUNT;

		return {
			x: Math.sin(angle) * LINK_LIKE_LOADING_RADIUS,
			y: Math.cos(angle) * LINK_LIKE_LOADING_RADIUS,
			delaySeconds: index / LINK_LIKE_LOADING_CIRCLE_COUNT,
		};
	});
}

export function createLoadingIndicatorSvg(): string {
	const extent =
		(LINK_LIKE_LOADING_RADIUS + LINK_LIKE_LOADING_CIRCLE_DIAMETER / 2) * 2;
	const center = extent / 2;
	const circleRadius = LINK_LIKE_LOADING_CIRCLE_DIAMETER / 2;
	const fullFadeDuration = LINK_LIKE_LOADING_DURATION_SECONDS * 2;
	const circles = createLoadingCircles()
		.map(
			(circle) =>
				`<circle cx="${center + circle.x}" cy="${center - circle.y}" r="${circleRadius}" fill="url(#circle)"><animate attributeName="opacity" values="1;0;1" dur="${fullFadeDuration}s" begin="${circle.delaySeconds}s" repeatCount="indefinite"/></circle>`,
		)
		.join("");

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${extent} ${extent}"><defs><radialGradient id="circle"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#abc2cc"/><stop offset="1" stop-color="#abc2cc" stop-opacity="0"/></radialGradient></defs>${circles}</svg>`;
}
