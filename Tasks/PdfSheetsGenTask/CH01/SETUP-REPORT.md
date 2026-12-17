# CH01 setup: 2026-12-17 (CH01-PANELIZED-MANUSCRIPT-V13.docx, CH01-LOCATION-IMAGE-REGISTER-V10.docx)
Pages: 144 (123 story, 15 teaching, 6 text-heavy) · Records: 32 (plates 32/32) · Cast: Ahana, Navya, Tara, Tez, Vihaan, Lanky, Ira + Wooden Helper · Maths scan: 420 hold, 37 flagged (6 deliberate, 31 artefact, 0 errors)
## Needs the author
Nothing. (Brief V03 is the author's workflow instruction, not a manuscript; noted in chapter.json.)
## Needs new art
None. All 32 plates exist.
## Changed pages (V12 -> V13)
Setup's CHANGES.md lists 116 pages whose text hash changed, but that includes non-printing production notes (PN/PG/CRMeta lines). Pages whose PRINTED text changed (46):
P003 P004 P005 P010 P014 P016 P019 P020 P025 P026 P028 P039 P040 P043 P044 P048 P050 P051 P052 P065 P067 P071 P083 P084 P086 P088 P090 P091 P097 P102 P103 P104 P109 P113 P115 P116 P122 P125 P126 P132 P135 P137 P142 P144
- Teaching header "Draft 12" -> "Draft 13": P005 P020 P028 P044 P051 P067 P091 P103 P116.
- Printed wording changes on the first 25 pages: P003 (CRTalk "Someone changed the lift instructions, too"), P004 (caption: children send the empty lift down to the store), P005 (Tip), P010 (ticks -> marks), P014 (two speech lines, "Add -3 to -5 and we get -8"), P016 (two captions), P019 (+2 card line), P025 (speech line, "-5 ... -3"), P026 (lift floor line).
- Stage-direction (CRStage) only changes: P014, P039, P043, P083, P086 also have edited stage directions.
- P006-P013, P015, P017, P018, P021-P024: changed only in non-printing production notes; printed text identical to V12.
- Built pages affected: P001-P015 were rebuilt from V12; of those only P003, P004, P005, P010, P014 differ in print. P016-P025 are old builds anyway.
- pages.json still names V12: master must set sources.manuscript to V13 and run textcheck plan.
## Decisions
- Masters/plates: unchanged, all approved.
- Locations (re-recorded after prep): scenes 01A-03G (P001-P026) mapped to S01/S02/M01 records (01A,01B M01-D01; 01C,01E S01-B01; 01D S02-B01+S01-B01; 02A,02B S01-D02+S01-B01; 02C S01-D02+S01-D01; 02D,02E S02-B01+S02-D01; 03A,03B,03E S01-D01+S01-D02; 03C,03D,03F S01-D02; 03G S01-D02+S01-D05). Scenes from 04A (P027+) not mapped yet: the master does it when planning.
- Characters: Wooden Helper = pack Wooden Fair Helpers sheet; Sam and Sarah (P005 Fig.01, P144) painted from wording, no sheet.
- Maths: deliberate P098 x2, P110, P111, P144 x2; artefact (leading sign cut or chained statements) the other 31; no manuscript errors.
## Next
/comic-master plan CH01 pages 1-25 against V13 (update pages.json sources, re-plan P003 P004 P005 P010 P014 P016 P019 P025 P026 text; fix the P001/P002 cart continuity; add panel numbers per Brief V03).
