import type { ComponentPropsWithRef, HTMLAttributes } from "react";
import SimpleBar from "simplebar-react";
import { cn } from "../../../utils";

type ScrollAreaProps = HTMLAttributes<HTMLDivElement> & {
	scrollableNodeProps?: Pick<
		ComponentPropsWithRef<"div">,
		"onScroll" | "ref" | "style"
	>;
};

export function ScrollArea({
	className,
	scrollableNodeProps,
	...props
}: ScrollAreaProps) {
	return (
		<SimpleBar
			{...props}
			autoHide={false}
			scrollableNodeProps={{
				className: "overscroll-contain",
				...scrollableNodeProps,
			}}
			className={cn("ll-system-modal-scrollbar", className)}
		/>
	);
}
