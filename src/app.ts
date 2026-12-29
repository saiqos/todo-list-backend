import express from 'express';
import { tasksRouter } from './features/tasks/tasks.routes.ts';
import { errorHandler } from './middleware/error-handler.ts';

export const app = express();

app.use(express.json());

app.use('/tasks', tasksRouter);

app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.use(errorHandler);