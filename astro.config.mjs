// @ts-check
import { defineConfig, envField } from "astro/config";

// プレビュー用ビルド（npm run build:preview）。/preview/ 配下に置く前提で、noindex を付ける
const isPreview = process.env.PREVIEW === "true";

// https://astro.build/config
export default defineConfig({
	// Astro 7 でも従来のインライン要素間の空白を維持する。
	compressHTML: true,
	site: import.meta.env.PROD ? "https://fec-tokyo.github.io" : "http://localhost:3000",
	base: isPreview ? "/preview/" : undefined,
	env: {
		schema: {
			PREVIEW: envField.boolean({ context: "server", access: "public", default: false }),
		},
	},
	image: {
		responsiveStyles: true,
		layout: "constrained",
		// スタッフのアイコン（fortee に登録した画像）をビルド時に取ってきて最適化する
		remotePatterns: [{ protocol: "https", hostname: "fortee.jp", pathname: "/files/fec-tokyo-2026/**" }],
	},
	redirects: {
		"/tokushoho": "https://fec.or.jp/tokushoho/tokyo/2026/",
	},
	server: {
		port: 3000,
	},
	vite: {
		css: {
			transformer: "lightningcss",
			lightningcss: {
				drafts: {
					customMedia: true,
				},
			},
		},
	},
});
