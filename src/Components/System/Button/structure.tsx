import { type ButtonHTMLAttributes, forwardRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../../utils";
import { ButtonBase } from "./primitives";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg" | "modal" | "popup" | "compact";
type ButtonRadius = "default" | "dialog";
type ButtonWidth = "auto" | "dialog";

export const buttonVariants = tv({
	base: "inline-flex items-center justify-center gap-[0.4rem] border border-none ll-font-ja font-medium leading-none tracking-normal transition-[filter,transform,background-color,color,border-color] duration-150 ease-out focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ll-label disabled:cursor-not-allowed disabled:bg-ll-disabled",
	variants: {
		variant: {
			primary: "ll-positive-button text-ll-true-white disabled:bg-none",
			secondary: "ll-negative-button bg-white text-ll-button-label",
		},
		size: {
			sm: "h-8 px-3 text-[0.85rem]",
			md: "h-10 px-4 text-[0.95rem]",
			lg: "h-12 px-5 text-[1rem]",
			modal: "h-11 px-4 text-[0.825rem]",
			popup: "ll-popup-button",
			compact: "ll-compact-button",
		},
		radius: {
			default: "rounded-xl",
			dialog: "rounded-[9px]",
		},
		width: {
			auto: "",
			dialog: "w-[72%]",
		},
	},
	defaultVariants: {
		variant: "primary",
		size: "md",
		radius: "default",
		width: "auto",
	},
});

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	radius?: ButtonRadius;
	width?: ButtonWidth;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			radius = "default",
			size = "md",
			variant = "primary",
			width = "auto",
			...props
		},
		ref,
	) => {
		return (
			<ButtonBase
				ref={ref}
				className={cn(
					buttonVariants({ radius, size, variant, width }),
					className,
				)}
				{...props}
			/>
		);
	},
);

Button.displayName = "Button";
