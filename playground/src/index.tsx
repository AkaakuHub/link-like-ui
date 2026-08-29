import { CssBaseline, ThemeProvider } from "@mui/material";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { linkLikeTheme } from "../../src";
import "../../src/styles/index.css";
import { App } from "./App";

const app = document.querySelector("#app");

if (!app) {
	throw new Error('Root element "#app" not found.');
}

createRoot(app).render(
	<StrictMode>
		<ThemeProvider theme={linkLikeTheme}>
			<CssBaseline />
			<App />
		</ThemeProvider>
	</StrictMode>,
);
