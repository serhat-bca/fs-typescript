import express, { type Response } from "express";
import type { NonSensitivePatient } from "../types.ts";
import {
  addPatient,
  getNonSensitivePatients,
} from "../services/patientService.ts";
import { newPatientParser } from "../utils.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  const patients = getNonSensitivePatients();
  res.json(patients);
});

router.post("/", (req, res) => {
  const newPatient = newPatientParser(req.body);
  const addedPatient = addPatient(newPatient);
  res.json(addedPatient);
});

export default router;
