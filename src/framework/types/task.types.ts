import { TASK_PRIORITY, TASK_STATUS } from "../config/task.constants";

export type Priority =
    typeof TASK_PRIORITY[keyof typeof TASK_PRIORITY];

export type Status =
    typeof TASK_STATUS[keyof typeof TASK_STATUS];

export interface TaskInput {
    title: string
    description?: string
    priority: Priority
    status: Status
}

export interface TaskResponse {
    id: string
    title: string
}