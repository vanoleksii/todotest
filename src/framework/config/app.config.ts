export const config = {
    baseURL: "https://todotest.site",

    storageStateFile: "src/tests/storageState.json",

    user: {
        email: "qa.demo.user@test.com",
        password: "Test12345!"
    },

    user2: {
        email: "qa.user2@test.com",
        password: "Test12345!"
    },

    api: {
        register: "/api/auth/register",
        login: "/api/auth/callback/credentials",
        csrf: "/api/auth/csrf",
        tasks: "/api/tasks"
    }
}