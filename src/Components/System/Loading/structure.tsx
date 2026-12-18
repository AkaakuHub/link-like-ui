import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../../utils";
import { LoadingContentBase, LoadingRootBase } from "./primitives";

const loadingTextOutlineWidthPx = 6;
const loadingTextOutlineColorVar = "--color-ll-loading-border";

export function LoadingRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof LoadingRootBase>) {
	return (
		<LoadingRootBase
			className={cn(
				"pointer-events-none fixed inset-0 z-2147483647 grid place-items-center",
				className,
			)}
			{...props}
		/>
	);
}

export function LoadingContent({
	className,
	...props
}: ComponentPropsWithoutRef<typeof LoadingContentBase>) {
	return (
		<LoadingContentBase
			className={cn("ll-loading-content relative size-0", className)}
			{...props}
		/>
	);
}

export function LoadingText({
	className,
	style,
	...props
}: ComponentPropsWithoutRef<"p">) {
	return (
		<svg
			aria-label={props.children as string}
			role="img"
			className={cn(
				"absolute left-[-300px] top-[48px] h-[80px] w-[600px] overflow-visible",
				className,
			)}
			style={style}
		>
			<text
				x="50%"
				y="50%"
				textAnchor="middle"
				dominantBaseline="central"
				fill="var(--color-ll-true-white)"
				stroke={`var(${loadingTextOutlineColorVar})`}
				strokeWidth={loadingTextOutlineWidthPx}
				strokeLinejoin="round"
				paintOrder="stroke fill"
				fontFamily="Poppins, Segoe UI, sans-serif"
				fontWeight="400"
				fontSize="48"
			>
				{props.children}
			</text>
		</svg>
	);
}

const dotPositions = Array.from({ length: 8 }, (_, index) => {
	const angle = Math.fround(Math.fround(index * Math.fround(-2 * Math.PI)) / 8);
	return {
		x: Math.fround(Math.fround(Math.cos(angle)) * 80),
		y: Math.fround(-Math.fround(Math.sin(angle)) * 80),
		delay: index / 8,
	};
});

export function LoadingSpinner({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"absolute left-[-124px] top-[-212px] size-[248px]",
				className,
			)}
			{...props}
		>
			<svg
				aria-hidden="true"
				width="248"
				height="248"
				viewBox="-124 -124 248 248"
				fill="var(--color-ll-true-white)"
				stroke={`var(${loadingTextOutlineColorVar})`}
				strokeWidth="4"
				strokeLinejoin="round"
			>
				<svg
					aria-hidden="true"
					x="-32"
					y="-32"
					width="64"
					height="64"
					viewBox="0 0 64 64"
				>
					<path d="M28 10.5Q32 5.5 36 10.5L42 22L54 24Q58 26 54 30L45.5 39L48 51Q47 56.5 42 54L32 48.5L21 54Q15 56.5 15.5 50L18 39L9.5 30Q5.5 25 11 23.5L22 22Z" />
				</svg>
				{dotPositions.map(({ x, y, delay }) => (
					<svg
						aria-hidden="true"
						key={delay}
						x={x - 29}
						y={y - 29}
						width="58"
						height="58"
						viewBox="-29 -29 58 58"
						className="ll-loading-dot"
						style={{ animationDelay: `${delay}s` }}
					>
						<circle
							r="29"
							fill="var(--color-ll-button-label)"
							stroke="none"
							opacity=".02"
						/>
						<circle r="16" />
					</svg>
				))}
			</svg>
		</div>
	);
}
