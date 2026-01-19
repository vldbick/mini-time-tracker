import express from "express";
import prisma from "./prisma";

const app = express();


app.use(express.json());

// ----------------------
// Создать новую запись
// POST /time-entries
// Body: { date, project, hours, description }
// ----------------------
app.post("/time-entries", async (req, res) => {
  const { date, project, hours, description } = req.body;

  // Проверка данных
  if (!date || !project || !hours || !description) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (hours <= 0 || hours > 24) {
    return res.status(400).json({ error: "Hours must be between 0 and 24" });
  }

  try {
    const entry = await prisma.timeEntry.create({
      data: {
        date: new Date(date),
        project,
        hours,
        description,
      },
    });
    res.json(entry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// ----------------------
// Получить все записи
// GET /time-entries
// ----------------------
app.get("/time-entries", async (req, res) => {
  try {
    // Сортировка по дате
    const entries = await prisma.timeEntry.findMany({
      orderBy: { date: "desc" },
    });
    res.json(entries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default app;
