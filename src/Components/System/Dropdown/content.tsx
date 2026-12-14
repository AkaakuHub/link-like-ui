import { Root } from "@radix-ui/react-select";
import type { ReactNode } from "react";
import {
	DropdownItem,
	DropdownMenu,
	type DropdownOption,
	DropdownTrigger,
} from "./structure";

export interface DropdownProps {
	label: string;
	icon?: ReactNode;
	value: string;
	onValueChange: (value: string) => void;
	options: readonly DropdownOption[];
}

export function Dropdown({
	label,
	icon,
	value,
	onValueChange,
	options,
}: DropdownProps) {
	return (
		<Root value={value} onValueChange={onValueChange}>
			<DropdownTrigger label={label} icon={icon} />
			<DropdownMenu>
				{options.map((option) => (
					<DropdownItem key={option.value} {...option} />
				))}
			</DropdownMenu>
		</Root>
	);
}
