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
			<span
				aria-hidden="true"
				className="ll-loading-star absolute top-1/2 left-1/2 size-[64px] -translate-x-1/2 -translate-y-1/2"
			/>
			{dotPositions.map((position) => (
				<span
					key={`loading-dot-${position.x}-${position.y}`}
					className="absolute top-1/2 left-1/2 size-[58px] ll-loading-dot"
					style={{
						animationDelay: `${position.delay}s`,
						transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
					}}
				/>
			))}
		</div>
	);
}
