import { Page, Locator } from '@playwright/test';
import { toRegexFromValues } from "../helpers/regex";
import { TASK_PRIORITY, TASK_STATUS } from "../config/task.constants";
import { taskData } from "../../framework/data/task.data"
import { TaskInput } from "../types/task.types"

export class DashboardPage {

    // #region Constants & Config & Constructor

    private readonly PRIORITY_REGEX =
        toRegexFromValues(TASK_PRIORITY);

    private readonly STATUS_REGEX =
        toRegexFromValues(TASK_STATUS);

    constructor(private page: Page) { }

    // #endregion


    // #region Navigation & Locators

    async open() {
        await this.page.goto('/dashboard');
        await this.page.waitForLoadState('domcontentloaded');
    }

    getCreateButton(): Locator {
        return this.page.getByRole('button', { name: 'Add New Task' });
    }

    getTaskCardById(id: string): Locator {
        return this.page.locator(
            `[data-rfd-draggable-id="${id}"]`
        );
    }

    // #endregion


    // #region Form Actions

    private async fillTitle(title: string) {
        await this.page.getByPlaceholder("e.g. Finish the report").fill(title);
    }

    private async fillDescription(desc?: string) {
        await this.page.getByPlaceholder("Add more details about the task...").fill(desc ?? "");
    }

    private async setCombobox(regExpLbl: RegExp, value: string) {
        const combobox = this.page
            .locator('[data-slot="form-control"]')
            .filter({ hasText: regExpLbl });

        await combobox.click();

        await this.page
            .getByRole('option', { name: value })
            .click();
    }

    private async setPriority(value: string) {
        await this.setCombobox(this.PRIORITY_REGEX, value);
    }

    private async setStatus(value: string) {
        await this.setCombobox(this.STATUS_REGEX, value);
    }

    async fillTaskForm(data: TaskInput, isEdit: boolean) {
        await this.fillTitle(data.title);
        await this.fillDescription(data.description);
        await this.setPriority(data.priority);

        if (isEdit) {
            await this.setStatus(data.status);
        }
    }

    // #endregion


    // #region Create Task Flow

    async openCreateForm() {
        await this.getCreateButton().click();

        await this.page
            .getByPlaceholder('e.g. Finish the report')
            .fill(taskData.create.title);
    }

    async submitCreate() {
        await this.page.getByRole('button', { name: 'Create Task' }).click();
    }

    // #endregion


    // #region Edit Task Flow

    async openEditById(id: string) {
        const card = this.getTaskCardById(id);

        await card.waitFor();

        await card.locator('[data-slot="dropdown-menu-trigger"]').click();

        await this.page.getByRole('menuitem', { name: 'Edit' }).click();
    }

    async submitEdit() {
        await this.page.getByRole("button", { name: "Save" }).click()
    }

    // #endregion
}