import { Router } from 'express';
import { createTaskController, deleteTaskController, getTaskByIdController, getTasksController, updateTaskController } from './tasks.controller.ts';

export const tasksRouter = Router();

tasksRouter.get('/', getTasksController);
tasksRouter.post('/', createTaskController);
tasksRouter.get('/:taskId', getTaskByIdController);
tasksRouter.patch('/:taskId', updateTaskController);
tasksRouter.delete('/:taskId', deleteTaskController);
