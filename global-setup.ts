import { loginAndSaveState } from "./src/framework/helpers/auth"
import { config } from "./src/framework/config/app.config";

export default async () => {
    await loginAndSaveState(config.storageStateFile);
}