import type { RequestHandler } from "express";
import { createTaskSchema, getTasksSchema, updateTaskSchema } from "./tasks.schema.ts";
import { createTask, deleteTask, getTaskById, getTasks, updateTask } from "./tasks.service.ts";
import { CREATE_TASK_ERROR_MSG } from "../../constants.ts";
import { INVALID_TASK_ID_MESSAGE, TASK_NOT_FOUND_MESSAGE } from "../../constants.ts";

export const createTaskController: RequestHandler = async (req, res) => {
    const parseResult = createTaskSchema.safeParse(req.body);

    if (!parseResult.success) {
        res.status(400).json({ message: CREATE_TASK_ERROR_MSG });
    } else {
        const createdTask = await createTask(parseResult.data);
        res.status(201).json(createdTask);
    }
};

export const getTasksController: RequestHandler = async (req, res) => {
    const parseResult = getTasksSchema.safeParse(req.query);

    if (!parseResult.success) {
        return res.status(400).json({ message: 'Invalid pagination parameters.' });
    }

    const result = await getTasks(parseResult.data);
    res.status(200).json(result);
};

export const getTaskByIdController: RequestHandler = async (req, res) => {
    const taskId = Number(req.params.taskId);

    if (!Number.isInteger(taskId) || taskId <= 0) {
        return res.status(400).json({ message: INVALID_TASK_ID_MESSAGE });
    }

    const task = await getTaskById(taskId);
    if (!task) {
        return res.status(404).json({ message: TASK_NOT_FOUND_MESSAGE });
    }

    res.status(200).json(task);
};

export const updateTaskController: RequestHandler = async (req, res) => {
    const taskId = Number(req.params.taskId);

    if (!Number.isInteger(taskId) || taskId <= 0) {
        return res.status(400).json({ message: INVALID_TASK_ID_MESSAGE });
    }

    const parseResult = updateTaskSchema.safeParse(req.body);
    if (!parseResult.success) {
        return res.status(400).json({ message: 'Invalid task update.' });
    }

    const task = await updateTask(taskId, parseResult.data);
    if (!task) {
        return res.status(404).json({ message: TASK_NOT_FOUND_MESSAGE });
    }

    res.status(200).json(task);
};

export const deleteTaskController: RequestHandler = async (req, res) => {
    const taskId = Number(req.params.taskId);

    if (!Number.isInteger(taskId) || taskId <= 0) {
        return res.status(400).json({ message: INVALID_TASK_ID_MESSAGE });
    };

    const { count } = await deleteTask(taskId);
    if (!count) {
        return res.status(404).json({ message: TASK_NOT_FOUND_MESSAGE });
    }

    res.status(204).end();
};
