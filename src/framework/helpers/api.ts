import { APIRequestContext } from "@playwright/test"
import { config } from "../config/app.config"
import { TaskInput, TaskResponse } from "../types/task.types"

export async function createTask(
    api: APIRequestContext,
    data: TaskInput
): Promise<TaskResponse> {
    const res = await api.post(`${config.baseURL}${config.api.tasks}`, {
        data
    });

    if (res.status() !== 201) {
        throw new Error(`Create failed: ${res.status()}`)
    };

    return res.json();
}

export async function deleteTask(api: APIRequestContext, id: string) {
    const res = await api.delete(`${config.baseURL}${config.api.tasks}/${id}`);

    if (res.status() !== 204) {
        throw new Error(`Delete failed: ${res.status()}`);
    }
}