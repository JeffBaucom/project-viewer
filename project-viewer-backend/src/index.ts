import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { drizzle } from 'drizzle-orm/node-postgres';

const db = drizzle(process.env.DATABASE_URL!);

const app = express();

app.use(cors());
app.use(express.json());


app.listen(8080, () => console.log('Server listening on port 8080'));
