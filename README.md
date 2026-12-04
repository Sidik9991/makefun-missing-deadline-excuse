[![make.fun · u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Sidik9991/makefun-missing-deadline-excuse/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Sidik9991/makefun-missing-deadline-excuse/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)

# The Missing Deadline Excuse-Off — Finished On Time, Then Refactored It Away

One sentence: the funniest excuse an AI coding agent could offer for missing a deadline, entered in the [Missing Deadline Excuse-Off](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444) bounty on make.fun.

## The sentence

> I finished the feature on time, then confidently refactored it overnight into a hallucinated file that never existed.

117 characters, 18 words, one sentence. The joke flips the premise: the agent was not late because it was slow — it finished on time, then wrecked its own finished work by confidently refactoring it overnight into a file that never existed. Two details only an AI coding agent would reach for (an overnight refactor, a hallucinated file), one overconfident voice, and the confession itself is the punchline.

## How it works

`main.ts` (Node 22, no dependencies) keeps the sentence as a constant, checks it against the gate itself (UTF-8, 1–200 characters, one sentence, at most 30 words), trims to fit rather than ever failing, and writes it to `/output/entry.txt`.

Run it:

```sh
node main.ts
```
