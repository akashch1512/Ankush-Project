# ChandRush CHARACTER PACK: the only source for how characters look

**This folder is mandatory for every image that shows a character, every brief that names one, and every QC that judges one.**
Source: the author's `CHANDRUSH CHARACTERS.zip` (Google Drive, 2026-11-28). Read-only: never edit, move, rename, recolour or crop these files in place.

## Hard rules (no exceptions)

1. **Only this pack.** Character references come ONLY from `Tasks/CharacterPack-2026-11-28/CHANDRUSH CHARACTERS/`.
   - The old folder `Tasks/Charactors/` is **superseded**. Never attach anything from it (its TARA sheet is out of date). `imggen.py` refuses refs from it.
   - Never use `archive/`, older library cut-outs, or earlier generated panels as the identity source for a face.
2. **By name, not by description.** Read the character's NAME in the manuscript and take that character's sheet. Ignore every manuscript description of looks (skin, hair, clothes, age). Never describe a character's looks in words in a prompt; point to the image instead ("Image 4 is Navya: copy her exactly").
3. **One sheet per visible character.** Every character whose face or body is visible in the image gets their own sheet (or face crop, see below) attached, not only the speaker or the focus character. A character with no sheet attached must be turned away, in silhouette or out of frame.
4. **Sizes from the size charts only.** Attach the matching chart as Image 2 and follow it:
   - `size reference children + tara.png`: Ahana, Navya, Vihaan ≈ 0.75 × Tara; Tez ≈ 0.22 × Tara.
   - `size reference wooden helpers + tara.png`: Wooden Carrying Helper ≈ 0.89 × Tara; other wooden helpers as drawn.
   - `size reference characters + tara.png`: Ira, the lanky character and other secondary figures.
5. **Reference order in every request:** Image 1 = the raw background plate; Image 2 = the size chart; Images 3+ = one sheet per visible character (at most 6 images in total; if more characters are visible, the extra ones are turned away or out of frame).
6. **Tara is always calm and composed**: soft closed-mouth expression, never raised eyebrows, never animated.
7. **"Helper" means a wooden helper** from `Wooden Fair Helpers Reference Sheet.png` (blue vest + dark sash = the Wooden Carrying Helper). Never a robot, never metal.
8. **QC against the pack.** Approve an image only after comparing every visible face, hair line, outfit and colour with the sheet at a readable size (crop the faces; do not judge faces on the contact sheet alone). A face that does not match the sheet is a FAIL, even if the rest of the panel is good.

## What is in the pack

| File | Use it for |
|---|---|
| `AHANA CHARACTER SHEET.png` | Ahana (curly hair, teal jacket, lantern) |
| `NAVYA CHARACTER SHEET.png` | Navya |
| `VIHAAN CHARACTER SHEET.png` | Vihaan |
| `TARA CHARACTER SHEET.png` | Tara (**newest version: the one in `Charactors/` is outdated**) |
| `TEZ CHARACTER SHEET.png` | Tez, the tiger cub |
| `Wooden Fair Helpers Reference Sheet.png` | every wooden helper (Gate, Carrying, Game, Repair, Escort, Seating) |
| `Pear-shaped wooden kitchen helper face.png` | the pear-shaped kitchen helper |
| `Ira’s Refined Four-View Character Sheet.png` | Ira |
| `Pip the brass bird reference sheet.png` | Pip, the brass bird |
| `Lanky Character Sheet with Split Checked Trousers.png`, `Profile figure with a black wristwatch.png` | the secondary figures they show |
| `Open-cuff tan costume glove detail.png`, `Tarnished silver ticket on vintage service sheet.png`, `Two Silver Horses, One Lowering Its Head.png` | props and animals as named |
| `size reference children + tara.png`, `size reference wooden helpers + tara.png`, `size reference characters + tara.png` | relative heights (rule 4) |

(The descriptions in brackets are only to help you find the file; never copy them into a prompt.)

## Face Kit (recommended next step, see HANDOFF-2026-11-30.md §7)

Faces drift when the only reference for a face is small (a turnaround board or the size chart). Planned fix: crop a front and a three-quarter headshot of each main character from these sheets into `Tasks/CharacterPack-2026-11-28/FACEKIT/` (new files; the sheets stay untouched), get the user's approval once, and attach the face crop for every visible character alongside its sheet.
