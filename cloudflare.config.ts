import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "renantoledo",
    compatibilityDate: "2026-12-26",
    workersDev: true,
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        headSamplingRate: 1,
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.01,
      },
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
    domains: ["renantoledoadv.com", "www.renantoledoadv.com"],
  },
});
