# Link-Like UI

保存済み5.1.0 APKのserialized値をMUIへ対応付けたテーマライブラリです。独自UIコンポーネントは公開しません。

## 使用方法

```tsx
import { Button, CssBaseline, ThemeProvider } from "@mui/material";
import { linkLikeTheme } from "link-like-ui";

export function App() {
	return (
		<ThemeProvider theme={linkLikeTheme}>
			<CssBaseline />
			<Button>OK</Button>
		</ThemeProvider>
	);
}
```

package rootまたは`link-like-ui/theme`の読込時に、APKと同一のNotoSansJP-MediumとPoppins-Regularを定義するCSSも読み込みます。

`Button`、`TextField`、`Select`、`Radio`、`Checkbox`、`Switch`、`Slider`、`Tabs`、`Pagination`、`Snackbar`、`Dialog`、`AppBar`、`Badge`、`BottomNavigation`はMUI標準APIのまま使用します。

寸法は公式`CanvasScaler`の`Expand`と同じ`min(viewport width / 1080, viewport height / 1920)`でviewportへ追従します。

## 検証

```bash
pnpm test
pnpm typecheck
pnpm build
```
