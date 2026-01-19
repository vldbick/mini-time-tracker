import express from "express";
import cors from "cors";
import prisma from "./prisma";

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Проверка сервера
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// GET записи
app.get("/entries", async (req, res) => {
  try {
    const entries = await prisma.timeEntry.findMany({
      orderBy: { date: "desc" },
    });

    res.json(entries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch entries" });
  }
});

// POST запись
app.post("/entries", async (req, res) => {
  try {
    const { date, project, minutes, description } = req.body;

    if (!date || !project || !minutes || !description) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const entry = await prisma.timeEntry.create({
      data: {
        date: new Date(date),
        project,
        minutes: Number(minutes),
        description,
      },
    });

    res.json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create entry" });
  }
});

// PUT редактирование записи
app.put("/entries/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { date, project, minutes, description } = req.body;

    const entry = await prisma.timeEntry.update({
      where: { id: Number(id) },
      data: { date, project, minutes, description },
    });

    res.json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update entry" });
  }
});

// DELETE запись
app.delete("/entries/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.timeEntry.delete({ where: { id: Number(id) } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete entry" });
  }
});

export default app;
