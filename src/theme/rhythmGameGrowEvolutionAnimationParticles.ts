type EvolutionParticleShape = "circle" | "sphere";

type GradientColorKey = {
	time: number;
	color: readonly [number, number, number];
};

type GradientAlphaKey = {
	time: number;
	alpha: number;
};

type ParticleGradient = {
	colors: readonly GradientColorKey[];
	alpha: readonly GradientAlphaKey[];
};

type EvolutionParticleSystem = {
	count: number;
	lifetime: number;
	phaseStart: number;
	loop: boolean;
	shape: EvolutionParticleShape;
	radius: number;
	radiusThickness: number;
	speed: number;
	size: readonly [number, number];
	transformScale: number;
	atlasColumn: number;
	gradient: ParticleGradient;
};

type EvolutionParticle = {
	startX: number;
	startY: number;
	endX: number;
	endY: number;
	size: number;
};

const cyanPinkGradient: ParticleGradient = {
	colors: [
		{ time: 0, color: [0.37254905700683594, 0.9743825793266296, 1] },
		{
			time: 17297 / 65535,
			color: [1, 0.37264150381088257, 0.9581761360168457],
		},
		{ time: 29981 / 65535, color: [1, 0.8630934357643127, 0.7122641801834106] },
		{ time: 1, color: [1, 1, 1] },
	],
	alpha: [
		{ time: 8840 / 65535, alpha: 1 },
		{ time: 22293 / 65535, alpha: 0 },
		{ time: 37476 / 65535, alpha: 1 },
		{ time: 52428 / 65535, alpha: 0 },
	],
};

const cyanPinkTransparentGradient: ParticleGradient = {
	...cyanPinkGradient,
	alpha: [
		{ time: 8840 / 65535, alpha: 1 },
		{ time: 39206 / 65535, alpha: 0 },
	],
};

const resultGradient: ParticleGradient = {
	...cyanPinkGradient,
	alpha: [
		{ time: 6150 / 65535, alpha: 1 },
		{ time: 52428 / 65535, alpha: 0 },
	],
};

const loopGradient: ParticleGradient = {
	...cyanPinkGradient,
	alpha: [
		{ time: 6150 / 65535, alpha: 1 },
		{ time: 39321 / 65535, alpha: 0 },
	],
};

const starGradient: ParticleGradient = {
	colors: [
		{ time: 0, color: [1, 0, 0.9331703186035156] },
		{ time: 26906 / 65535, color: [1, 0.8630934357643127, 0.7122641801834106] },
		{ time: 1, color: [1, 1, 1] },
	],
	alpha: [
		{ time: 0, alpha: 0.7450980544090271 },
		{ time: 31710 / 65535, alpha: 1 },
		{ time: 59001 / 65535, alpha: 0 },
	],
};

export const evolutionParticleSystems = {
	starOne: {
		count: 15,
		lifetime: 1.5,
		phaseStart: 191 / 60,
		loop: false,
		shape: "circle",
		radius: 12,
		radiusThickness: 1,
		speed: 50,
		size: [0, 8],
		transformScale: 0.15000000596046448,
		atlasColumn: 2,
		gradient: starGradient,
	},
	starTwo: {
		count: 15,
		lifetime: 1.5,
		phaseStart: 191 / 60,
		loop: false,
		shape: "circle",
		radius: 30,
		radiusThickness: 1,
		speed: 50,
		size: [0, 15],
		transformScale: 0.15000000596046448,
		atlasColumn: 2,
		gradient: starGradient,
	},
	introOne: {
		count: 20,
		lifetime: 0.800000011920929,
		phaseStart: 31 / 60,
		loop: false,
		shape: "circle",
		radius: 30,
		radiusThickness: 0,
		speed: 50,
		size: [4, 4],
		transformScale: 0.15000000596046448,
		atlasColumn: 1,
		gradient: cyanPinkGradient,
	},
	introTwo: {
		count: 20,
		lifetime: 0.800000011920929,
		phaseStart: 31 / 60,
		loop: false,
		shape: "circle",
		radius: 20,
		radiusThickness: 0,
		speed: 20,
		size: [4, 4],
		transformScale: 0.15000000596046448,
		atlasColumn: 1,
		gradient: cyanPinkTransparentGradient,
	},
	result: {
		count: 30,
		lifetime: 1.2000000476837158,
		phaseStart: 240 / 60,
		loop: false,
		shape: "sphere",
		radius: 30.799999237060547,
		radiusThickness: 1,
		speed: 100,
		size: [8, 8],
		transformScale: 0.15000000596046448,
		atlasColumn: 1,
		gradient: resultGradient,
	},
	resultLoop: {
		count: 30,
		lifetime: 2,
		phaseStart: 5.166666507720947,
		loop: true,
		shape: "sphere",
		radius: 3,
		radiusThickness: 0,
		speed: 0,
		size: [8, 8],
		transformScale: 0.15000000596046448,
		atlasColumn: 1,
		gradient: loopGradient,
	},
} as const satisfies Record<string, EvolutionParticleSystem>;

export function createEvolutionParticles(
	system: EvolutionParticleSystem,
	random: () => number = Math.random,
): EvolutionParticle[] {
	return Array.from({ length: system.count }, () => {
		const direction = createDirection(
			system.shape,
			system.radiusThickness,
			random,
		);
		const radius = system.radius * direction.radius;
		const travel = system.speed * system.lifetime;
		return {
			startX: direction.x * radius * system.transformScale,
			startY: direction.y * radius * system.transformScale,
			endX: direction.x * (radius + travel) * system.transformScale,
			endY: direction.y * (radius + travel) * system.transformScale,
			size:
				(system.size[0] + random() * (system.size[1] - system.size[0])) *
				system.transformScale,
		};
	});
}

export function evaluateParticleGradient(
	gradient: ParticleGradient,
	normalizedTime: number,
): readonly [number, number, number, number] {
	const time = Math.min(Math.max(normalizedTime, 0), 1);
	const color = interpolateColor(gradient.colors, time);
	const alpha = interpolateAlpha(gradient.alpha, time);
	return [...color, alpha];
}

export function createParticleColorKeyframes(system: EvolutionParticleSystem) {
	const frameCount = Math.round(system.lifetime * 60);
	const keyframes: Record<
		string,
		{ backgroundColor: string; opacity: number }
	> = {};
	for (let frame = 0; frame <= frameCount; frame += 1) {
		const normalizedTime = frame / frameCount;
		const [red, green, blue, alpha] = evaluateParticleGradient(
			system.gradient,
			normalizedTime,
		);
		keyframes[`${normalizedTime * 100}%`] = {
			backgroundColor: `rgb(${red * 255} ${green * 255} ${blue * 255})`,
			opacity: alpha,
		};
	}
	return keyframes;
}

function createDirection(
	shape: EvolutionParticleShape,
	radiusThickness: number,
	random: () => number,
) {
	const innerRadius = 1 - radiusThickness;
	const radialRandom = random();
	const radius =
		shape === "sphere"
			? Math.cbrt(innerRadius ** 3 + radialRandom * (1 - innerRadius ** 3))
			: Math.sqrt(innerRadius ** 2 + radialRandom * (1 - innerRadius ** 2));
	const angle = random() * Math.PI * 2;
	if (shape === "circle")
		return { x: Math.cos(angle), y: Math.sin(angle), radius };
	const z = 1 - random() * 2;
	const projectedRadius = Math.sqrt(1 - z ** 2);
	return {
		x: projectedRadius * Math.cos(angle),
		y: projectedRadius * Math.sin(angle),
		radius,
	};
}

function interpolateColor(
	keys: readonly GradientColorKey[],
	time: number,
): readonly [number, number, number] {
	const { previous, current, ratio } = findInterpolationPair(keys, time);
	return [
		previous.color[0] + (current.color[0] - previous.color[0]) * ratio,
		previous.color[1] + (current.color[1] - previous.color[1]) * ratio,
		previous.color[2] + (current.color[2] - previous.color[2]) * ratio,
	];
}

function interpolateAlpha(keys: readonly GradientAlphaKey[], time: number) {
	const { previous, current, ratio } = findInterpolationPair(keys, time);
	return previous.alpha + (current.alpha - previous.alpha) * ratio;
}

function findInterpolationPair<K extends { time: number }>(
	keys: readonly K[],
	time: number,
) {
	const first = keys[0];
	if (first === undefined) throw new Error("Particle gradient keyがありません");
	if (time <= first.time) return { previous: first, current: first, ratio: 0 };
	for (let index = 1; index < keys.length; index += 1) {
		const current = keys[index];
		const previous = keys[index - 1];
		if (current === undefined || previous === undefined) continue;
		if (time <= current.time) {
			return {
				previous,
				current,
				ratio: (time - previous.time) / (current.time - previous.time),
			};
		}
	}
	const last = keys[keys.length - 1] ?? first;
	return { previous: last, current: last, ratio: 0 };
}
