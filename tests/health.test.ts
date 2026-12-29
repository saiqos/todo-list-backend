import request from "supertest";
import { app } from "../src/app.ts";

test("GET /health returns 200 and ok status", async () => {
    await request(app).get("/health").expect(200, { status: "ok" });
});