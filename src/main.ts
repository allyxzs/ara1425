// CLI: demo | reentry <file.json> | grafico [path] | serve | --version [--lang en|pt|es]
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, chartSvg, demo } from "./reentry.ts";
import type { ReentryInput, ReentryResult } from "./reentry.ts";
import { serve } from "./servidor.ts";

const HEAD: Record<string, string> = {
  en: "Reentry Planner — demo capsule",
  pt: "Planejador de Reentrada — cápsula demo",
  es: "Planificador de Reentrada — cápsula demo",
};

function printResult(r: ReentryResult): void {
  for (const [k, v] of Object.entries(r)) console.log(k + ": " + v);
}

function main(): number {
  const args = process.argv.slice(2);
  let lang = "en";
  const li = args.indexOf("--lang");
  if (li >= 0) {
    lang = args[li + 1] || "";
    args.splice(li, 2);
  }
  if (!HEAD[lang]) {
    console.error("usage: --lang en|pt|es");
    return 2;
  }
  const cmd = args[0];
  try {
    if (!cmd || cmd === "-h" || cmd === "--help") {
      console.log("usage: ara1425 demo|reentry <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
    } else if (cmd === "--version") {
      console.log("ara1425 1.0.0");
    } else if (cmd === "demo") {
      console.log(HEAD[lang]);
      printResult(demo().result);
    } else if (cmd === "reentry") {
      const input = JSON.parse(readFileSync(args[1], "utf-8")) as ReentryInput;
      printResult(analyze(input));
    } else if (cmd === "grafico") {
      const path = args[1] || "assets/grafico.svg";
      writeFileSync(path, chartSvg());
      console.log(path);
    } else if (cmd === "serve") {
      serve();
      return 0;
    } else {
      console.error("unknown command");
      return 2;
    }
  } catch (err) {
    console.error("error: " + (err instanceof Error ? err.message : String(err)));
    return 1;
  }
  return 0;
}

process.exitCode = main();
