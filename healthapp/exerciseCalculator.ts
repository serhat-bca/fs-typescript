export interface ExOutput {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const parseArgs = (args: string[]): number[] => {
  if (args.length < 4) throw new Error("not enough arguments");
  args = args.slice(2, args.length);
  const returnArray = args.map((n) => {
    if (isNaN(Number(n))) throw new Error("arg is not a number");
    return Number(n);
  });
  return returnArray;
};

export const calculateExercises = (
  dailyHours: number[],
  target: number,
): ExOutput => {
  const periodLength = dailyHours.length;
  const trainingDays = dailyHours.reduce(
    (res, d) => (d != 0 ? res + 1 : res),
    0,
  );
  const totalHours = dailyHours.reduce((res, d) => res + d, 0);
  const average = totalHours / periodLength;
  const success = average >= target;
  const rating = success ? 3 : 2;
  const ratingDescription = success
    ? "great"
    : "not too bad but could be better";
  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

if (process.argv[1] === import.meta.filename) {
  try {
    const args = parseArgs(process.argv);
    console.log(calculateExercises(args.slice(1, args.length), args[0]));
  } catch (error: unknown) {
    if (error instanceof Error) console.log("Error: ", error.message);
    else console.log("Error");
  }
}

export {};
