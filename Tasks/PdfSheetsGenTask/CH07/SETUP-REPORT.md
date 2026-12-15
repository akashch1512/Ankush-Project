# CH07 setup: 2026-12-15 (CH07-PANELIZED-MANUSCRIPT-V03.docx, CH07-LOCATION-IMAGE-REGISTER-V03.docx)
Pages: 82 (44 story, 30 teaching, 8 text-heavy) · Records: 21 (plates 0/21 approved; 4 covered by supplied images) · Cast: Tara, Ahana, Tez, Vihaan, Navya (all have sheets; Ira, Lanky 0 pages) · Maths scan: 86 hold, 2 flagged (both artefacts)

## Needs the author
- Confirm R4: the register names "Tall trolley alcove beside store.webp" (R4, enclosed Pavilion, to be shown with the obstruction state changed). The supplied image is "Grand Pavilion hall with the store accessible.png" (store accessible, no flats). It is mapped to R4; S14, S15 and S17 are derived from it and S14/S15 need the blocked-aisle state painted in. Tell us if that is not the intended R4.
- Maths: no manuscript errors. P037 FAIL lines (26 ÷ 191 × 100 ≈ 13.6%, 30 ÷ 200 × 100 = 15%) are scan artefacts; both are true.
- Nothing else blocks.

## Needs new art (bg-artist; 17 of 21 records)
Supplied (covered, no generation): MAP01 = ch07-spatial-map.png (read-only schematic), M01 = Games Lane shared counter.png, M02 = Games Lane below the hatch.png, S02 = Games Lane service platform.png.
Master images (R1 Moon Square, R2 Covered Return Walk, R3 Report Court Arcade, R4 Grand Pavilion) are references, not register plates (the register has no record for them).

| id | view | derives from (register) | refs set in jobs.json | status |
|---|---|---|---|---|
| MAP01 | Games Lane and its approaches (map) | CH04/CH05 maps, R1-R4 | ch07-spatial-map.png | supplied |
| M01 | Games Lane · shared counter | R1 + MAP01 | shared counter.png | supplied |
| M02 | Games Lane · below the hatch | M01 + MAP01 | below the hatch.png | supplied |
| S01 | Covered Return Walk · Moon Square end (001.01 only, conditional) | R1+R2+R3+MAP01 | R1, R3, CH06 plates S28, S09 | NEW (conditional) |
| S02 | Games Lane · service platform | M01 + MAP01 | service platform.png | supplied |
| S03 | first opening (lid raised) | M01+M02 | M01, M02 | NEW |
| S04 | two lights (False_Signal) | M01 | M01 | NEW |
| S05 | bolt seated | M01+M02 | M01, M02 | NEW |
| S06 | power locked off | M01+M02 | M01, M02 | NEW |
| S07 | test book ledge | M01 | M01 | NEW |
| S08 | open recess (taut loop) | M01+M02 | M01, M02 | NEW |
| S09 | loop clear, bolt seated | M01+M02 | M01, M02 | NEW |
| S10 | empty keeper | M01+M02 | M01, M02 | NEW |
| S11 | rescue opening | M01+M02 | M01, M02 | NEW |
| S12 | cord on drawer | M01+M02 | M01, M02 | NEW |
| S13 | one light | M01 | M01 | NEW |
| S14 | Grand Pavilion · blocked left aisle | R4 | R4 | NEW |
| S15 | Grand Pavilion · apparent opening | R4 | R4 | NEW |
| S16 | Moon Square · approach from Games Lane | R1+R4+M01 | R1, R4, M01 | NEW |
| S17 | Grand Pavilion · looking back to Games Lane | R1+R4+M01 | R1, R4, M01 | NEW |
| S18 | looking up through the grille | M01+M02 | M01, M02 | NEW |
Notes: the schematic map is not attached to derived views (setup rule: maps are never sent to the image model); the register lists MAP01 in each row, so the bg-artist/master may add it back as a ref. Briefs are scaffolded in BagroundGenTask/ch07/briefs; prompts still missing (bg-artist). M01, M02, S02 and MAP01 still need importing as approved plates if downstream agents use item:<ID> refs.
Reuse from CH06: the CH07 Moon Square, Report Court and Covered Return Walk images are visually the same scenes as CH06's masters (re-exported with callouts, different file hashes), so CH06's approved plates are consistent with them. CH06 S28 (walk towards Moon Square) and S09 (Moon Square return-walk junction) are used only as direction refs for S01, per the register's reuse check; they are not final CH07 plates. No CH07 register record is a Report Court or Walkway view other than S01, so nothing else is reused.
Suggested sample pair: S03 (first opening) and S14 (blocked left aisle), the two hardest states.

## Changed pages
n/a (new chapter)

## Decisions
- Masters: R1=Moon Square master view, R2=Covered Return Walk towards Entry Court, R3=Report Court Arcade, R4=Grand Pavilion hall (store accessible), M01/M02/S02 as supplied; ch07-spatial-map.png = MAP01 reference only.
- Locations: the manuscript has no location groups; plates map by the register's "Panel use" lines (master assigns per panel).
- Characters: all speakers have sheets in CharacterPack-2026-11-28/CHANDRUSH CHARACTERS/.
- Maths: 0 deliberate, 2 artefact, 0 errors.

## Next
bg-artist: write prompts for S03 and S14 first (sample pair), then S01, S04-S13, S15-S18; then /comic-master plan CH07.
