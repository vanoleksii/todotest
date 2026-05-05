import { defineConfig } from "@playwright/test"
import { config } from "./src/framework/config/app.config";

export default defineConfig({
    testDir: "./src/tests",

    retries: 2,

    reporter: [
        ["html"],
        ["junit", { outputFile: "results.xml" }]
    ],

    use: {
        baseURL: config.baseURL,
        storageState: config.storageStateFile,
        headless: true
    },

    globalSetup: "./global-setup.ts"
})