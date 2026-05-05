import { TaskInput } from "../types/task.types"
import { TASK_PRIORITY, TASK_STATUS } from "../config/task.constants";

export const taskData: {
    create: TaskInput
    edit: TaskInput
} = {
    create: {
        title: "Test playwright Task",
        description: "Created by autotest",
        priority: TASK_PRIORITY.MEDIUM,
        status: TASK_STATUS.BACKLOG
    },

    edit: {
        title: "Playwright Edited Task",
        description: "Updated by autotest",
        priority: TASK_PRIORITY.HIGH,
        status: TASK_STATUS.IN_PROGRESS
    }
}