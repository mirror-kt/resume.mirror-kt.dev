import { defineConfig, triggers } from "cf/config";

// 静的アセットのディレクトリは package.json の deploy スクリプトで引数として渡す
export default defineConfig({
  worker: {
    name: "resume",
    compatibilityDate: "2025-08-06",
    previewUrls: true,
    triggers: [
      triggers.fetch({
        pattern: "resume.mirror-kt.dev/*",
        zone: "mirror-kt.dev",
      }),
    ],
  },
});
