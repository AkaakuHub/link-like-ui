import * as Select from "@radix-ui/react-select";
import type { ReactNode } from "react";
import { HiCheck, HiChevronDown } from "react-icons/hi2";

export function DropdownTrigger({
	label,
	icon,
}: {
	label: string;
	icon: ReactNode;
}) {
	return (
		<Select.Trigger
			aria-label={label}
			className="group ll-font-ja inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-3 font-semibold text-ll-gray outline-none hover:bg-ll-modal-content-gray focus-visible:bg-ll-label/20 data-[state=open]:bg-ll-modal-content-gray"
		>
			{icon}
			<Select.Value />
			<Select.Icon asChild>
				<HiChevronDown className="size-4 text-ll-label transition-transform group-data-[state=open]:rotate-180" />
			</Select.Icon>
		</Select.Trigger>
	);
}

export function DropdownMenu({ children }: { children: ReactNode }) {
	return (
		<Select.Portal>
			<Select.Content
				position="popper"
				align="end"
				sideOffset={6}
				collisionPadding={8}
				className="ll-font-ja ll-shadow-control z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-2xl bg-ll-white text-ll-gray outline-none"
			>
				<Select.Viewport className="space-y-1 p-1.5">
					{children}
				</Select.Viewport>
			</Select.Content>
		</Select.Portal>
	);
}

export interface DropdownOption {
	value: string;
	label: string;
	lang?: string;
}

export function DropdownItem({ value, label, lang }: DropdownOption) {
	return (
		<Select.Item
			value={value}
			lang={lang}
			className="flex min-h-11 cursor-pointer select-none items-center justify-between gap-6 rounded-xl px-3 font-semibold outline-none data-highlighted:bg-ll-label/15 data-[state=checked]:bg-linear-to-r data-[state=checked]:from-ll-system-left data-[state=checked]:to-ll-system-right data-[state=checked]:text-ll-white"
		>
			<Select.ItemText>{label}</Select.ItemText>
			<Select.ItemIndicator>
				<HiCheck className="size-5" />
			</Select.ItemIndicator>
		</Select.Item>
	);
}
