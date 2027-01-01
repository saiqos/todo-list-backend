import { prisma } from "../../db/client.ts";
import type { Task } from "../../generated/prisma/client.ts";
import type { CreateTaskParams, GetTasksParams, UpdateTaskParams } from "./tasks.schema.ts";

export const createTask = (task: CreateTaskParams) => {
    return prisma.task.create({ data: task });
};

export const getTasks = async ({ page, limit, archived }: GetTasksParams) => {
    const skip = (page - 1) * limit;
    const where = { isArchived: archived };

    const [items, total] = await prisma.$transaction(
        [
            prisma.task.findMany({
                skip,
                where,
                take: limit,
                orderBy: [{ title: 'asc' }, { id: 'asc' }],
            }),
            prisma.task.count({ where })
        ],
        { isolationLevel: 'RepeatableRead' }
    );

    return { items, page, limit, total, totalPages: Math.ceil(total / limit) };
};

export const getTaskById = (id: number) => {
    return prisma.task.findUnique({
        where: { id }
    });
};

export const updateTask = (id: number, changes: UpdateTaskParams) => {
    return prisma.$transaction(async transaction => {
        const [current] = await transaction.$queryRaw<Pick<Task, 'title' | 'description'>[]>`
            SELECT title, description FROM tasks WHERE id = ${id} FOR UPDATE
        `;
        if (!current) return null;

        const isTextChanged =
            (changes.title !== undefined && changes.title !== current.title) ||
            (changes.description !== undefined && changes.description !== current.description);

        return transaction.task.update({
            where: { id },
            data: isTextChanged ? { ...changes, updatedAt: new Date() } : changes
        });
    });
};

export const deleteTask = (id: number) => {
    return prisma.task.deleteMany({ where: { id } })
};
