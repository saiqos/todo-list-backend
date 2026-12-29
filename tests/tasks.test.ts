import request from 'supertest';
import { app } from '../src/app.ts';
import { CREATE_TASK_ERROR_MSG } from "../src/constants.ts";
import { prisma } from '../src/db/client.ts';

test('POST /tasks creates a task if input is valid', async () => {
    const title = 'Hello world';

    const response = await request(app)
        .post('/tasks')
        .send({ title: title, description: null })
        .expect(201);

    expect(response.body.title).toBe(title);
});

test('POST /tasks returns 400 and message error if input is invalid', async () => {
    const response = await request(app)
        .post('/tasks')
        .send({ title: ' ', description: null })
        .expect(400);

    expect(response.body.message).toBe(CREATE_TASK_ERROR_MSG);
});

afterAll(async () => {
    await prisma.$disconnect();
});