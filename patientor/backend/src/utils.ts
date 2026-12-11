import type { NewPatient } from "./types.ts";
import { Gender } from "./types.ts";

export const newPatientParser = (object: unknown): NewPatient => {
  if (!object || typeof object !== "object")
    throw new Error("Patient object is missing or malformed");

  if (
    "name" in object &&
    "occupation" in object &&
    "ssn" in object &&
    "gender" in object &&
    "dateOfBirth" in object
  ) {
    const newPatient: NewPatient = {
      name: parseString(object.name),
      occupation: parseString(object.occupation),
      ssn: parseString(object.ssn),
      gender: parseGender(object.gender),
      dateOfBirth: parseString(object.dateOfBirth),
    };
    return newPatient;
  } else throw new Error("malformed patient data");
};

const parseString = (entry: unknown): string => {
  if (entry && isString(entry)) return entry;
  throw new Error("malformed data.");
};

const parseGender = (entry: unknown): Gender => {
  if (!entry || !isString(entry) || !isGender(entry)) {
    throw new Error("malformed gender value");
  }
  return entry;
};

const isGender = (entry: string): entry is Gender => {
  return (Object.values(Gender) as string[]).includes(entry);
};

const isString = (str: unknown): str is string => {
  return typeof str === "string" || str instanceof String;
};
