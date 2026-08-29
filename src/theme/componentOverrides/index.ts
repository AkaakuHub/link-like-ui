import type { Components, Theme } from "@mui/material/styles";
import { actionOverrides } from "./actions";
import { dialogOverrides } from "./dialogs";
import { feedbackOverrides } from "./feedback";
import { formOverrides } from "./forms";
import { foundationOverrides } from "./foundation";
import { navigationOverrides } from "./navigation";

export const linkLikeComponentOverrides = {
	...foundationOverrides,
	...actionOverrides,
	...dialogOverrides,
	...formOverrides,
	...navigationOverrides,
	...feedbackOverrides,
} satisfies Components<Theme>;
