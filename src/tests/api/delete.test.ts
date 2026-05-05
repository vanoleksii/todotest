import { test, expect } from "@playwright/test"
import { createTask } from "../../framework/helpers/api"
import { taskData } from "../../framework/data/task.data"

test("API delete task", async ({ request }) => {
    const created = await createTask(request, taskData.create);

    expect(created.id).toBeTruthy();

    const res = await request.delete(`/api/tasks/${created.id}`);

    expect(res.status()).toBe(204);
})