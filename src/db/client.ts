import 'dotenv/config'
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const DB_URL = process.env.DATABASE_URL;

if (!DB_URL) {
    throw new Error('DATABASE_URL is required');
};

const adapter = new PrismaPg(DB_URL);
export const prisma = new PrismaClient({ adapter });