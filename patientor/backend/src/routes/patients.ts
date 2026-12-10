import express, { type Response } from "express";
import type { NonSensitivePatient } from "../types.ts";
import { getNonSensitivePatients } from "../services/patientService.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  const patients = getNonSensitivePatients();
  res.json(patients);
});

export default router;
