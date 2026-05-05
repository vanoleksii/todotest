import { request } from "@playwright/test"
import { config } from "../config/app.config"

export async function loginAndSaveState(path: string) {
    const api = await request.newContext()

    // register
    const reg = await api.post(`${config.baseURL}${config.api.register}`, {
        data: {
            email: config.user.email,
            password: config.user.password,
            confirmPassword: config.user.password
        }
    })

    if (![201, 409].includes(reg.status())) {
        throw new Error("Register failed");
    }

    // get csrf
    const csrfRes = await api.get(`${config.baseURL}${config.api.csrf}`);
    const csrf = await csrfRes.json();

    // login
    const loginRes = await api.post(
        `${config.baseURL}${config.api.login}`,
        {
            form: {
                csrfToken: csrf.csrfToken,
                email: config.user.email,
                password: config.user.password,
                json: "true"
            }
        }
    )

    const cookies = loginRes.headers()["set-cookie"];

    if (!cookies) {
        throw new Error("Login failed: no cookie");
    }

    await api.storageState({ path });
}