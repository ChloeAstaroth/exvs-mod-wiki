---
title: "Zaku II Julio Melee Motion Naming Reference"
lang: "en"
---
# Zaku II Julio Melee Motion Naming Reference

Unit `001gundam_007zaku2j_001`, motion archive `0x2F9524C8`. This page maps the resource names found so far to their in-game moves, for use when editing or porting.

> Scope: research on older revisions that are no longer officially operated, plus offline read-back verification. See the disclaimer on the home page.

## Common abbreviations

| Abbrev. | Meaning | Move |
|---|---|---|
| `kak` | Romanised short form of Japanese「格闘」 | Melee |
| `kakn` | N melee | Normal melee |
| `kakf` | Forward melee | Flying kick |
| `kaky` | Romanised short form of Japanese「横」 | Side melee: hook into knockback kick |
| `kakb` | Back melee | Uppercut |
| `kakbd` | Boost-dash melee | Shoulder charge |
| `tkk` | Short form of Japanese「特殊格闘」 | Special melee |
| `tks` | Short form of Japanese「特殊射撃」 | Special shot |
| `main` | Main shot | Primary shooting |
| `sub` | Sub shot | Secondary shooting |
| `subatk` | Sub shot attack | This unit's armour-piercing charge |
| `exatk` | EX Attack | Awakening move "Daan Straight Punch" |

## Motion names and moves

All names below omit the shared prefix `001hito_001gundam_007zaku2j_001_` and the `.nuanmb` extension.

| Motion name | Move |
|---|---|
| `kakn10a_sht_air_fr` | N melee opener, approach |
| `kakn11a_sht_air_fr` | N melee hit 1, diagonal sword arm slash |
| `kakn21a_sht_air_fr` | N melee hit 2, elbow strike |
| `kakn31a_sht_air_fr` | N melee hit 3, punch |
| `50kakn50a_sht_air_fr` | Contains a left straight punch; call conditions unverified |
| `50kakn51a_sht_air_fr` | Contains a left straight punch; call conditions unverified |
| `kakf10a_sht_air_fr` | Forward melee opener |
| `kakf11a_sht_air_fr` | Flying kick |
| `kaky10a_sht_air_fr` | Side melee opener |
| `kaky11a_sht_air_fr` | Hook |
| `kaky21a_sht_air_fr` | Knockback kick |
| `kakb10a_sht_air_fr` | Back melee opener |
| `kakb11a_sht_air_fr` | Uppercut |
| `kakbd10a_sht_air_fr` | BD melee opener |
| `kakbd11a_sht_air_fr` | Charge |
| `50subatk11a_sht_air_fr` | Sub-shot armoured charge |
| `tkk11a_sht_air_lf`, `tkk11a_sht_air_rt` | Airborne left / right special-melee movement |
| `tkk11a_sht_gnd_lf`, `tkk11a_sht_gnd_rt` | Grounded left / right special-melee movement |
| `exatk10a_sht_air_fr`, `exatk11a_sht_air_fr`, `exatk12a_sht_air_fr` | Awakening move segments |

## Suffixes and numbers

`air` = airborne, `gnd` = grounded, `fr` = front, `bk` = back, `lf` = left, `rt` = right. `bgn`, `loop` and `end` mark start, loop and end respectively.

`10a` usually denotes an opener or follow-up; `11a`, `21a`, `31a` generally indicate successive attack hits. These are naming patterns inferred from the motion archive and are not a substitute for checking script calls. The exact meaning of `sht` has not been confirmed.

## Sources

- Local motion directory: `E:\Gundam Extreme Vs 2 Over Boost\NEW\003motion\001hito_001gundam_007zaku2j_001`
- [VS2 Wiki move list for Zaku II Julio](https://w.atwiki.jp/exvs2ob/pages/282.html)

Move names were matched between the Wiki and the resource names. The left straight punch in `50kakn50a` and `50kakn51a` was confirmed from skeleton data, but the exact triggers for each are still unverified.
