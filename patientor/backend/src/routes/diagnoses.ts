import express, { type Response } from "express";
import { getDiags } from "../services/diagService.ts";
import type { Diagnosis } from "../types.ts";

const router = express.Router();

router.get("/", (_req, res: Response<Diagnosis[]>) => {
  const diags = getDiags();
  res.json(diags);
});

export default router;
