import express from "express";
import cors from "cors";

import SubjectsRouter from "./routes/subjects";

const app = express();
const PORT = 8000;

app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}))

app.use(express.json());

app.use('/api/subjects', SubjectsRouter);

app.get("/", (req, res) => {
  res.send("Hello, Welcome to the Classroom API.");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
