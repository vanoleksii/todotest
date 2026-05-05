import { test, expect } from '@playwright/test';
import { DashboardPage } from '../../framework/pages/dashboard.page';
import { taskData } from "../../framework/data/task.data"

test.describe('Create task (UI)', () => {
    let taskId: string | undefined;

    test.afterEach(async ({ request }) => {
        if (taskId) {
            //await request.delete(`/api/tasks/${taskId}`);
            taskId = undefined;
        }
    });

    test('should create new task and display it on board', async ({ page }) => {
        const dashboard = new DashboardPage(page);

        await dashboard.open();

        await dashboard.openCreateForm();

        await dashboard.fillTaskForm(taskData.create, false);

        const [request, response] = await Promise.all([
            page.waitForRequest((req) =>
                req.url().includes('/api/tasks') &&
                req.method() === 'POST'
            ),
            page.waitForResponse((res) =>
                res.url().includes('/api/tasks') &&
                res.request().method() === 'POST'
            ),

            dashboard.submitCreate(),
        ]);

        const payload = JSON.parse(request.postData() || '{}');

        /*expect(payload).toEqual({
            title: taskData.create.title,
            description: taskData.create.description,
            priority: 'High',
            status: 'Backlog',
        });*/

        expect(response.status()).toBe(201);

        const body = await response.json();
        taskId = body.id;

        const card = page.locator(
            `[data-rfd-draggable-id="${taskId}"]`
        );

        await expect(card).toBeVisible();
        await expect(card).toContainText(taskData.create.title);
    });
});