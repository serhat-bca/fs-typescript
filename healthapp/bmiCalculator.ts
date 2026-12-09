interface WeightHeight {
  height: number;
  weight: number;
}

const parseArgs = (args: string[]): WeightHeight => {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
  if (args.length! == 5) throw new Error("Wrong number of arguments");
  if (!isNaN(Number(args[2])) && !isNaN(Number(args[3])))
    return { height: Number(args[2]), weight: Number(args[3]) };
  throw new Error("Nonnumber argument error");
};

export const calculateBmi = (height: number, weight: number): string => {
  const bmi: number = weight / (height / 100) ** 2;
  if (bmi < 16.0) {
    return "Underweight (Severe thinness)";
  } else if (bmi < 17.0) {
    return "Underweight (Moderate thinness)";
  } else if (bmi < 18.5) {
    return "Underweight (Mild thinness)";
  } else if (bmi < 25.0) {
    return "Normal range";
  } else if (bmi < 30.0) {
    return "Overweight (Pre-obese)";
  } else if (bmi < 35.0) {
    return "Obese (Class I)";
  } else if (bmi < 40.0) {
    return "Obese (Class II)";
  } else {
    return "Obese (Class III)";
  }
};
if (process.argv[1] === import.meta.filename) {
  try {
    const { height, weight } = parseArgs(process.argv);
    console.log(calculateBmi(height, weight));
  } catch (error: unknown) {
    let errorMessage = "Error: ";
    if (error instanceof Error) errorMessage += error.message;
    console.log(errorMessage);
  }
}
export {};
