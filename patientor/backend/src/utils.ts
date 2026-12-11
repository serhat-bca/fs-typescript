import type { NewPatient } from "./types.ts";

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
      gender: parseString(object.gender),
      dateOfBirth: parseString(object.dateOfBirth),
    };
    return newPatient;
  } else throw new Error("malformed patient data");
};

const parseString = (entry: unknown): string => {
  if (entry && isString(entry)) return entry;
  throw new Error("malformed data.");
};

const isString = (str: unknown): str is string => {
  return typeof str === "string" || str instanceof String;
};
