# Build notes

- Fresh-authored in this session for bounty
  `u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135`
  ($2 pot, top 3, deadline 2026-12-21T18:00Z). Plain files only;
  no git init, no repo, not submitted.
- Recipe design: 30.00 g batch (grams verified to sum exactly).
  Coffee absolute is very potent, so it is used at a 5% dilution and
  kept below vanilla (10% dilution, the dominant note) to mirror the
  sweet coffee-vanilla core without bitterness taking over.
  Jasmine/orange blossom form the floral heart; pear and pink pepper
  are small top-note accents; patchouli/cedarwood are kept small so
  the base stays warm rather than earthy.
- Safety framing: pre-diluted absolutes/oils, modest total load,
  24 h inner-elbow patch test, avoid eyes/broken skin/flame, label
  and date the bottle, check supplier IFRA limits per ingredient.
- `main.ts` embeds the recipe, self-checks non-blank and 1–1000
  chars, writes `$OUTPUT_DIR/entry.txt` (default `/output`), and
  prints the text with its character count. Node 22, no dependencies.
- Verified locally with `OUTPUT_DIR=/tmp/kitchen-perfumery-out node main.ts`.
