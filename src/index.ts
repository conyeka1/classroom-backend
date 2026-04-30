import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, Welcome to the Classroom API.");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
