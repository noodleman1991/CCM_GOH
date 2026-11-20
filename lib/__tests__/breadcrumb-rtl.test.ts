import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/** Every .tsx file under a folder. */
function tsxFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? tsxFiles(path) : path.endsWith(".tsx") ? [path] : [];
  });
}

describe("breadcrumb arrows in right-to-left languages", () => {
  it("are turned round once, by the shared separator — a page flipping it again points them back the wrong way", () => {
    const offenders = [...tsxFiles("app"), ...tsxFiles("components")]
      .filter((f) => !f.endsWith(join("components", "ui", "breadcrumb.tsx")))
      .filter((f) => /<BreadcrumbSeparator[^>]*className="[^"]*rtl:-scale-x-100/.test(readFileSync(f, "utf8")));
    expect(offenders).toEqual([]);
  });
});
