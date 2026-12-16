// Kitchen Perfumery entry: writes the recipe to entry.txt.
// The grader runs this in a sandbox and reads /output/entry.txt;
// MAKEFUN_OUTPUT_DIR lets the same program be checked locally.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Blue Hour — kitchen perfume (40 g)

Oils on a 0.1 g scale, 8.0 g total:
Top: lemon 1.5 g, mint 0.3 g
Heart: grapefruit 1.2 g, ginger 0.5 g
Base: cedarwood 1.8 g, sandalwood 2.2 g, incense 0.5 g
Plus 32.0 g perfumer's alcohol (or high-proof vodka).

Mix in a clean glass jar, base first: sandalwood, cedarwood,
incense, then ginger and grapefruit, lemon and mint last.
Stir, add the alcohol, stir again, seal tight.

Macerate 3 weeks in a cool, dark cupboard, shaking gently
daily the first week. Rest 2 days, coffee-filter into a spray
bottle, store away from heat and sun. Citrus-mint over dry
woods; best from week two.

Patch test: one spray on the inner arm, wait 24 hours, skip
if it itches or reddens. Citrus can react in sun, so keep
sprayed skin covered outdoors for a few hours.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`wrote entry.txt (${recipe.length} chars) to ${outDir}`);
