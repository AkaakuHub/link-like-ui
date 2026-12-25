import {
	type ComponentPropsWithoutRef,
	type ElementRef,
	forwardRef,
	type HTMLAttributes,
	useId,
} from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../../utils";
import { ScrollArea } from "../ScrollArea";
import {
	SystemModalContentPrimitive,
	SystemModalDescriptionPrimitive,
	SystemModalOverlayPrimitive,
	SystemModalPortalPrimitive,
	SystemModalTitlePrimitive,
} from "./primitives";

type SystemModalBodyPadding = "default" | "compact" | "comfortable" | "none";

const bodyPaddingClassMap: Record<SystemModalBodyPadding, string> = {
	default: "p-[1rem_1.1rem_0.75rem]",
	compact: "px-3 pt-3",
	comfortable: "p-4",
	none: "p-0",
};

type SystemModalBodyTone = "default" | "surface";

const bodyToneClassMap: Record<SystemModalBodyTone, string> = {
	default: "",
	surface: "bg-ll-modal-content-gray",
};

const systemModalOverlayClassName = tv({
	base: "fixed inset-0 bg-black/67 transition-opacity duration-180 ease-out data-[state=closed]:duration-160 data-[state=closed]:ease-in data-[state=closed]:opacity-0 data-[state=open]:opacity-100",
});

const systemModalContentClassName = tv({
	base: "fixed top-1/2 left-1/2 max-h-[84dvh] w-[calc(100vw-1rem)] -translate-x-1/2 -translate-y-1/2 origin-center overflow-hidden rounded-[16px] border-none data-[state=open]:animate-[ll-system-modal-open_100ms_cubic-bezier(.93,.23,.71,.94)_both] data-[state=closed]:animate-[ll-system-modal-close_100ms_cubic-bezier(.93,.23,.71,.94)_both] focus-visible:outline-3 focus-visible:outline-ll-label",
	variants: {
		width: {
			sm: "max-w-87",
			md: "max-w-[24rem]",
			lg: "max-w-104",
		},
	},
	defaultVariants: {
		width: "md",
	},
});

export const SystemModalOverlay = forwardRef<
	ElementRef<typeof SystemModalOverlayPrimitive>,
	ComponentPropsWithoutRef<typeof SystemModalOverlayPrimitive>
>(({ className, ...props }, ref) => {
	return (
		<SystemModalOverlayPrimitive
			ref={ref}
			className={cn(systemModalOverlayClassName(), className)}
			{...props}
		/>
	);
});

SystemModalOverlay.displayName = "SystemModalOverlay";

export interface SystemModalContentProps
	extends ComponentPropsWithoutRef<typeof SystemModalContentPrimitive> {
	bodyClassName?: string;
	overlayClassName?: string;
	width?: "sm" | "md" | "lg";
}

export const SystemModalContent = forwardRef<
	ElementRef<typeof SystemModalContentPrimitive>,
	SystemModalContentProps
>(
	(
		{
			bodyClassName,
			children,
			className,
			overlayClassName,
			width = "md",
			...props
		},
		ref,
	) => {
		return (
			<SystemModalPortalPrimitive>
				<SystemModalOverlay className={overlayClassName} />
				<SystemModalContentPrimitive
					ref={ref}
					className={cn(systemModalContentClassName({ width }), className)}
					{...props}
				>
					<div className={cn("bg-ll-white", bodyClassName)}>{children}</div>
				</SystemModalContentPrimitive>
			</SystemModalPortalPrimitive>
		);
	},
);

SystemModalContent.displayName = "SystemModalContent";

export function SystemModalHeader({
	className,
	children,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	const id = useId();
	const grad12 = `${id}-12`;
	const grad23 = `${id}-23`;
	const grad45 = `${id}-45`;
	const grad56 = `${id}-56`;

	return (
		<div
			className={cn(
				"ll-bg-system-gradient relative flex h-[3.15rem] items-center justify-center px-4",
				className,
			)}
			{...props}
		>
			<svg
				className="pointer-events-none absolute top-0 right-0 h-full w-25"
				viewBox="0 0 100 100"
				preserveAspectRatio="none"
				aria-hidden="true"
			>
				<defs>
					<linearGradient
						id={grad12}
						gradientUnits="userSpaceOnUse"
						x1="0"
						y1="0"
						x2="100"
						y2="0"
					>
						<stop offset="0%" stopColor="var(--color-ll-prism-1)" />
						<stop offset="100%" stopColor="var(--color-ll-prism-2)" />
					</linearGradient>
					<linearGradient
						id={grad23}
						gradientUnits="userSpaceOnUse"
						x1="0"
						y1="0"
						x2="100"
						y2="0"
					>
						<stop offset="0%" stopColor="var(--color-ll-prism-2)" />
						<stop offset="100%" stopColor="var(--color-ll-prism-3)" />
					</linearGradient>
					<linearGradient
						id={grad45}
						gradientUnits="userSpaceOnUse"
						x1="0"
						y1="0"
						x2="100"
						y2="0"
					>
						<stop offset="0%" stopColor="var(--color-ll-prism-4)" />
						<stop offset="100%" stopColor="var(--color-ll-prism-5)" />
					</linearGradient>
					<linearGradient
						id={grad56}
						gradientUnits="userSpaceOnUse"
						x1="0"
						y1="0"
						x2="100"
						y2="0"
					>
						<stop offset="0%" stopColor="var(--color-ll-prism-5)" />
						<stop offset="100%" stopColor="var(--color-ll-prism-6)" />
					</linearGradient>
				</defs>
				<polygon points="0,0 50,0 25,50" fill={`url(#${grad12})`} />
				<polygon points="0,100 50,100 25,50" fill={`url(#${grad12})`} />
				<polygon points="50,0 100,0 75,50" fill={`url(#${grad23})`} />
				<polygon points="50,100 100,100 75,50" fill={`url(#${grad23})`} />
				<polygon points="50,0 75,50 50,100 25,50" fill={`url(#${grad45})`} />
				<polygon points="100,0 100,100 75,50" fill={`url(#${grad56})`} />
			</svg>
			{children}
		</div>
	);
}

export function SystemModalBody({
	scrollable = true,
	className,
	children,
	padding = "default",
	tone = "default",
	style,
	...props
}: HTMLAttributes<HTMLDivElement> & {
	scrollable?: boolean;
	padding?: SystemModalBodyPadding;
	tone?: SystemModalBodyTone;
}) {
	const content = (
		<div
			className={cn(
				bodyToneClassMap[tone],
				bodyPaddingClassMap[padding],
				className,
			)}
		>
			{children}
		</div>
	);
	const typography = "ll-font-ja text-[0.94rem] leading-[1.7] text-ll-gray";
	if (!scrollable)
		return (
			<div className={typography} style={style} {...props}>
				{content}
			</div>
		);
	return (
		<ScrollArea
			className={typography}
			style={{ maxHeight: "min(58dvh, 33rem)", ...style }}
			{...props}
		>
			{content}
		</ScrollArea>
	);
}

export function SystemModalFooter({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return <div className={cn("p-4", className)} {...props} />;
}

export const SystemModalTitle = forwardRef<
	ElementRef<typeof SystemModalTitlePrimitive>,
	ComponentPropsWithoutRef<typeof SystemModalTitlePrimitive>
>(({ className, ...props }, ref) => {
	return (
		<SystemModalTitlePrimitive
			ref={ref}
			className={cn(
				"ll-font-ja relative z-1 text-[1.32rem] leading-none tracking-[0.03em] text-ll-white",
				className,
			)}
			{...props}
		/>
	);
});

SystemModalTitle.displayName = "SystemModalTitle";

export const SystemModalDescription = forwardRef<
	ElementRef<typeof SystemModalDescriptionPrimitive>,
	ComponentPropsWithoutRef<typeof SystemModalDescriptionPrimitive>
>(({ className, ...props }, ref) => {
	return (
		<SystemModalDescriptionPrimitive
			ref={ref}
			className={cn("text-inherit [font:inherit]", className)}
			{...props}
		/>
	);
});

SystemModalDescription.displayName = "SystemModalDescription";
