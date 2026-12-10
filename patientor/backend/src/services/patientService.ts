import type { Patient, NonSensitivePatient } from "../types.ts";
import patients from "../../data/patients.ts";

export const getPatients = (): Patient[] => patients;

export const getNonSensitivePatients = (): NonSensitivePatient[] => {
  const nonsensitivePatientList = patients.map((p) => ({
    id: p.id,
    name: p.name,
    dateOfBirth: p.dateOfBirth,
    gender: p.gender,
    occupation: p.occupation,
  }));
  return nonsensitivePatientList;
};
