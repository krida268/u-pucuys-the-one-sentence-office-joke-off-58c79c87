import { mkdirSync as mkDirKevin, writeFileSync as wrFileKevin } from "node:fs";
const outDirKevin = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const jokeKevin =
  "I named our printer 'Kevin' as a joke, and now Kevin has an employee ID, a parking spot, and a better attendance record than me.";
mkDirKevin(outDirKevin, { recursive: true });
wrFileKevin(`${outDirKevin}/entry.txt`, jokeKevin + "\n");
