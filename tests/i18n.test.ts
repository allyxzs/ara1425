import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

function dictKeys(lang: string): string[] {
  const marker = '"' + lang + '":{';
  const start = PAGE.indexOf(marker);
  assert.ok(start >= 0, "missing " + lang);
  const rest = PAGE.slice(start + marker.length);
  let end = rest.indexOf('},"');
  if (end < 0) end = rest.indexOf("};");
  const seg = rest.slice(0, end);
  return [...seg.matchAll(/"([^"]+)":"/g)].map((m) => m[1]).sort();
}

test("en/pt/es dictionaries share the exact same key set", () => {
  const en = dictKeys("en");
  assert.ok(en.length > 20);
  assert.deepEqual(dictKeys("pt"), en);
  assert.deepEqual(dictKeys("es"), en);
});
test("selector, saved preference, EN default", () => {
  for (const token of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1425-lang"]) {
    assert.ok(PAGE.includes(token), "missing " + token);
  }
});
test("three READMEs exist and cross-link", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) {
      assert.ok(txt.includes(link), name + " missing " + link);
    }
  }
});
