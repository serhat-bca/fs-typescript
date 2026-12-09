import express from "express";
const app = express();
import { calculateBmi } from "./bmiCalculator.ts";
import { calculateExercises } from "./exerciseCalculator.ts";

app.use(express.json());

app.get("/ping", (_req, res) => {
  res.send("pong");
});

app.get("/hello", (_req, res) => {
  res.send("Hello Full Stack!");
});

app.get("/bmi", (req, res) => {
  const height = Number(req.query.height);
  const weight = Number(req.query.weight);
  if (!height || !weight)
    return res.status(400).json({ error: "malformatted parameters" });
  if (isNaN(height) || isNaN(weight))
    return res.status(400).json({ error: "malformatted parameters" });
  return res.json({
    height: height,
    weight: weight,
    bmi: calculateBmi(height, weight),
  });
});

interface ExerciseRequest {
  daily_exercises: number[];
  target: number;
}

app.post("/exercises", (req, res) => {
  const { daily_exercises, target } = req.body as ExerciseRequest;
  if (!target || !daily_exercises)
    return res.status(400).json({ error: "parameters missing" });
  if (isNaN(target)) return res.json({ error: "malformatted parameters" });
  if (
    !Array.isArray(daily_exercises) ||
    !daily_exercises.every((v) => typeof v === "number") ||
    daily_exercises.length < 1
  )
    return res.status(400).json({ error: "malformatted parameters" });
  return res.json(calculateExercises(daily_exercises, target));
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
