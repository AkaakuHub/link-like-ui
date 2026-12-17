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
`Select`のMenuは公式Dropdownと同じく開閉遷移を挟まず、項目の押下scaleだけを再現します。

公式variantはMUI標準propへ次のように対応します。

| MUI | 5.1.0の表示 |
| --- | --- |
| `<Button>` | 肯定button |
| `<Button variant="outlined">` | 否定button |
| `<Button size="small">` | 253.800003×100のCommonButtonBack |
| `<Button size="large">` | 598×158のCommonButton |
| `<Radio>` | 60×60のCommonRadioButton |
| `<Radio size="small">` | 50×50の設定画面RadioButton |
| `<Tabs>` | 120px高のCommonTabButton |
| `<Tabs variant="fullWidth">` | 82px高のcompact CommonTabButton |
| `<Slider>` | 12px track・76×64 handleのCommonSliderView |
| `<Slider size="small">` | 30px track・76×48 handleのサウンド設定Slider |
| `<Pagination>` | 20×20のHelp用CommonCarouselIndicator |
| `<Pagination size="small">` | 16×16のHome時計用CommonCarouselIndicator |

寸法は公式`CanvasScaler`の`Expand`と同じ`min(viewport width / 1080, viewport height / 1920)`でviewportへ追従します。

`CssBaseline`は縦横のscrollbarへ、5.1.0のCommonScrollBarと同じ8pxの公式spriteを適用します。

## 検証

```bash
pnpm test
pnpm typecheck
pnpm build
```

## 楽曲選択画面の比較

抽出済みの背景・アイコンをplayground/public/song-flowに配置し、`pnpm exec vite build`の後に実行します。

```sh
pnpm run compare:screen normal normal.png fit
pnpm run compare:screen hard hard.png 0,186,63,186
pnpm run compare:screen stage stage.jpg
```

スクショウのfitは、PNG全体のRGB平均絶対差が小さくなる余白を段階的に探索します。上・右・下・左の順に画像上のピクセル数を指定すると、別の難易度でも同じ余白で比較できます。推定値は比較中のページだけに適用します。exactPercentは完全一致率、similarityPercentは乗算済みRGBAの平均絶対差から算出した類似度です。モック部分も集計に含みます。
