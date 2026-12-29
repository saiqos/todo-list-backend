import * as z from 'zod';

export const createTaskSchema = z.object({
    title: z.string().trim().min(1).max(255),
    description: z.string().trim().max(1000).nullish()
        .transform(value => value || null)
});

export type CreateTaskParams = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = z.object({
    title: createTaskSchema.shape.title.optional(),
    description: z.string().trim().max(1000).nullable()
        .transform(value => value || null).optional(),
    isCompleted: z.boolean().optional(),
    isArchived: z.boolean().optional()
}).refine(data => Object.keys(data).length > 0, {
    error: 'Provide at least one task field to update.'
});

export type UpdateTaskParams = z.infer<typeof updateTaskSchema>;
