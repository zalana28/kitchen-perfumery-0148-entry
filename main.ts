// Kitchen Perfumery: Coffee-Vanilla, Inspired by Black Opium
// make.fun program/v1 entry: writes one text (1-1000 chars) to $OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Kitchen Perfumery: Inspired by Black Opium (unaffiliated)
~30g batch, ~18% fragrance. Scale (0.01g), glass beaker, amber spray bottle.
Grams: perfumer's alcohol 24.60; vanilla absolute 10% 2.20; black coffee absolute 5% 0.90; jasmine absolute 10% 0.70; orange blossom absolute 10% 0.50; pear fragrance oil 0.40; pink pepper oil 10% 0.20; patchouli oil 10% 0.30; cedarwood oil 10% 0.20. Total 30.00g.
Logic: coffee+vanilla = gourmand core; jasmine/orange blossom = soft floral heart; pear+pink pepper = bright spicy opening; patchouli+cedar = warm woody base.
Method: alcohol in beaker; stir in patchouli, cedar, vanilla, coffee; then jasmine, orange blossom; pear and pink pepper last. Stir 2 min, funnel to bottle.
Macerate capped, dark/cool 2-4 weeks, shake daily week 1. Rest 48h, optional filter, spray.
Safety: patch-test inner elbow 24h, stop if red/itchy. Avoid eyes, broken skin, flame. Label date/ingredients, keep from children, check each supplier's IFRA limit.`;

// Self-checks
if (text.trim().length === 0) throw new Error("entry text is blank");
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry text length ${text.length} outside 1..1000`);
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");

console.log(text);
console.log(`\n---\nCharacters: ${text.length}`);
