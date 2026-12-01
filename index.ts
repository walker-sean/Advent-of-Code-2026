import { stdin, stdout } from "node:process";
import * as readline from "node:readline/promises";
import day1 from "./day1";

const DAYS = {
  1: day1,
};

async function main(): Promise<void> {
  const rl = readline.createInterface({ input: stdin, output: stdout });

  const dayAnswer = await rl.question("Which day would you like to check? ");
  const dayNumber = Number(dayAnswer);

  const day = DAYS[dayNumber as 1];

  const partAnswer = await rl.question("Which part would you like to check? ");
  const partNumber = Number(partAnswer);

  const part = day[partNumber as 1];

  const result = await part();

  console.log(result);

  rl.close();
}

if (require.main === module) {
  void main();
}
