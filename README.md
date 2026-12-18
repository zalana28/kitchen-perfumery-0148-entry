# Kitchen Perfumery: Coffee-Vanilla, Inspired by Black Opium

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/zalana28/kitchen-perfumery-0148-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/zalana28/kitchen-perfumery-0148-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)

A beginner-friendly, kitchen-scale perfume recipe inspired by the public
Black Opium note profile — black coffee and vanilla at the core, jasmine
and orange blossom in the heart, pear and pink pepper on top, patchouli
and cedarwood in the base. Potent absolutes are used pre-diluted (5–10%)
so a 0.01 g kitchen scale can weigh them sensibly, and the total
fragrance-ingredient load stays modest (~18% of a 30 g batch, with the
actual aromatic content far lower because of the dilutions).

## Recipe

> Kitchen Perfumery: Inspired by Black Opium (unaffiliated)
> ~30g batch, ~18% fragrance. Scale (0.01g), glass beaker, amber spray bottle.
> Grams: perfumer's alcohol 24.60; vanilla absolute 10% 2.20; black coffee absolute 5% 0.90; jasmine absolute 10% 0.70; orange blossom absolute 10% 0.50; pear fragrance oil 0.40; pink pepper oil 10% 0.20; patchouli oil 10% 0.30; cedarwood oil 10% 0.20. Total 30.00g.
> Logic: coffee+vanilla = gourmand core; jasmine/orange blossom = soft floral heart; pear+pink pepper = bright spicy opening; patchouli+cedar = warm woody base.
> Method: alcohol in beaker; stir in patchouli, cedar, vanilla, coffee; then jasmine, orange blossom; pear and pink pepper last. Stir 2 min, funnel to bottle.
> Macerate capped, dark/cool 2-4 weeks, shake daily week 1. Rest 48h, optional filter, spray.
> Safety: patch-test inner elbow 24h, stop if red/itchy. Avoid eyes, broken skin, flame. Label date/ingredients, keep from children, check each supplier's IFRA limit.

## How to run

Requires Node 22, no dependencies:

```sh
OUTPUT_DIR=/tmp/kitchen-perfumery-out node main.ts
cat /tmp/kitchen-perfumery-out/entry.txt
```

`main.ts` self-checks that the text is non-blank and 1–1000 characters,
writes it to `$OUTPUT_DIR/entry.txt` (default `/output`), and prints the
text plus its character count.

Beyond the length check, `main.ts` also verifies the recipe's content
before writing it: all eight notes of the profile (coffee, vanilla,
jasmine, orange blossom, pear, pink pepper, patchouli, and cedar) must be
named in the text, and the gram amounts are parsed back out of the
"Grams: … Total 30.00g." line and asserted to sum to exactly 30.00 g —
matching both the stated total and the intended batch size. Parsing the
amounts from the recipe text itself (rather than checking a separate
constant) means any future edit that drops a note or breaks the arithmetic
fails loudly at run time instead of shipping an inconsistent recipe.
