import type { NewPatient, Patient, NonSensitivePatient } from "../types.ts";
import patients from "../../data/patients.ts";
import { v1 as uuid } from "uuid";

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

export const addPatient = (newPatient: NewPatient): Patient => {
  const id = uuid();
  const name = newPatient.name;
  const dateOfBirth = newPatient.dateOfBirth;
  const ssn = newPatient.ssn;
  const gender = newPatient.gender;
  const occupation = newPatient.occupation;
  const patient = {
    id,
    name,
    dateOfBirth,
    ssn,
    gender,
    occupation,
  };
  patients.push(patient);
  return patient;
};
