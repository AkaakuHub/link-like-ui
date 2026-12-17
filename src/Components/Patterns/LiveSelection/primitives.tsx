import type { ButtonHTMLAttributes, ReactNode } from "react";

type ActionProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type">;
export function RhythmAction({ children, ...props }: ActionProps) {
	return (
		<button type="button" data-ok="" {...props}>
			<i data-shell="" />
			<i data-gloss="" />
			<span>{children}</span>
		</button>
	);
}
export function StageAction({
	next,
	children,
	...props
}: ActionProps & { next?: boolean }) {
	return (
		<button type="button" data-action={next ? "next" : ""} {...props}>
			{children}
		</button>
	);
}
export function LiveLayout({ children }: { children: ReactNode }) {
	return <main data-song-flow="">{children}</main>;
}
