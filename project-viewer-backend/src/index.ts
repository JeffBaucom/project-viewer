import cors from 'cors';
import express from "express";
import dotenv from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { readFile, readdir } from 'node:fs/promises';
import * as schema from "./db/schema"; // assuming schema.ts exports your tables
import untildify from 'untildify';

dotenv.config();

const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

const port = process.env.PORT || 8080;

// DB setup
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema });

// Middleware
app.use(express.json());

// Routes (placeholder)
app.get("/", (req, res) => {
    res.send("Hello from Express + Drizzle!");
});

app.get("/api/projects", async (req, res) => {
    const projects = await db.select().from(schema.projectFiles);
    res.json(projects);
});

app.post("/api/scan", async (req, res) => {
    const { path } = req.body;
    console.log(`Scanning path: ${path}`);

    const files = await readdir(untildify(path), { withFileTypes: true });
    // console.log(`Found files: ${files}`);
    // const newProject = await db.insert(schema.projectFiles).values({
    //     folderId,
    //     name,
    //     path,
    //     program,
    //     status,
    //     notes,
    // }).returning();
    res.status(201).json(files);
});
// Start server
app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});
