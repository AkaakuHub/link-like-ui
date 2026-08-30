import { createTheme } from "@mui/material/styles";
import { questLiveMenuOverrides } from "./componentOverrides/questLiveMenu";
import { schoolIdolStageTheme } from "./createSchoolIdolStageTheme";

export const questLiveMenuTheme = createTheme(schoolIdolStageTheme, {
	components: questLiveMenuOverrides,
});
