import { test, expect } from "@playwright/test"
import { DashboardPage } from "../../framework/pages/dashboard.page"
import { taskData } from "../../framework/data/task.data"
import { createTask, deleteTask } from "../../framework/helpers/api"

let taskId: string

test.beforeEach(async ({ request }) => {
    const task = await createTask(request, taskData.create);
    taskId = task.id;
})

test.afterEach(async ({ request }) => {
    if (taskId) {
        //await deleteTask(request, taskId);
    }
})

test("UI edit task", async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.open();

    await dashboard.openEditById(taskId);

    await dashboard.fillTaskForm(taskData.edit, true);

    await Promise.all([
        page.waitForResponse(r =>
            r.url().includes("/api/tasks") &&
            r.request().method() === "PUT"
        ),
        dashboard.submitEdit()
    ])

    const card = dashboard.getTaskCardById(taskId);

    await expect(card.getByText(taskData.edit.title)).toBeVisible();

    //TODO: add extended assertions for modified task fields
})