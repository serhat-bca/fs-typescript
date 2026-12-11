import { z } from "zod";

export const Gender = {
  Male: "male",
  Female: "female",
  Other: "other",
} as const;

export type Gender = (typeof Gender)[keyof typeof Gender];

export const DiagnosisSchema = z.object({
  code: z.string(),
  name: z.string(),
  latin: z.string().optional(),
});

export type Diagnosis = z.infer<typeof DiagnosisSchema>;

export const NewPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.iso.date(),
  ssn: z.string(),
  gender: z.enum(Gender),
  occupation: z.string(),
});

export const PatientSchema = NewPatientSchema.extend({
  id: z.string(),
});

export const NonSensitivePatientSchema = PatientSchema.omit({
  ssn: true,
});

export type NewPatient = z.infer<typeof NewPatientSchema>;
export type Patient = z.infer<typeof PatientSchema>;
export type NonSensitivePatient = z.infer<typeof NonSensitivePatientSchema>;
