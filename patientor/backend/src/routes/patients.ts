import express, { type Response, type Request } from "express";
import type { NewPatient, NonSensitivePatient, Patient } from "../types.ts";
import {
  addPatient,
  getNonSensitivePatients,
} from "../services/patientService.ts";
import { patientParser, errorMiddleware } from "../middleware.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  const patients = getNonSensitivePatients();
  res.json(patients);
});

router.post(
  "/",
  patientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const addedPatient = addPatient(req.body);
    res.json(addedPatient);
  },
);

router.use(errorMiddleware);

export default router;
