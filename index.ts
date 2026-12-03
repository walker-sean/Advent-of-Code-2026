import { stdin, stdout } from "node:process";
import * as readline from "node:readline/promises";
import day1 from "./day1";
import day2 from "./day2";
import day3 from "./day3";

const DAYS = {
  1: day1,
  2: day2,
  3: day3,
};

type Day = keyof typeof DAYS;
type Part = keyof (typeof DAYS)[Day];

async function main(): Promise<void> {
  const rl = readline.createInterface({ input: stdin, output: stdout });

  const dayAnswer = await rl.question("Which day would you like to check? ");
  const dayNumber = Number(dayAnswer);

  const day = DAYS[dayNumber as Day];

  const partAnswer = await rl.question("Which part would you like to check? ");
  const partNumber = Number(partAnswer);

  const part = day[partNumber as Part];

  const result = await part();

  console.log(result);

  rl.close();
}

if (require.main === module) {
  void main();
}
