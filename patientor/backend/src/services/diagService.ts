import diags from "../../data/diagnoses.ts";
import type { Diagnosis } from "../types.ts";

export const getDiags = (): Diagnosis[] => diags;
