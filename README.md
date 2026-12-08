# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/kunala23/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/kunala23/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Entry for the [make.fun bounty "One Sentence That Fixes Coding Agents"](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).

## The sentence

> Before calling any library function, verify its exact signature against the installed source or docs; never write an API call from memory.

138 characters. It targets a real coding-agent failure mode — hallucinated APIs — and closes the loop the agent would otherwise skip: check the real library first, call second. It is written to paste unchanged into a system prompt or `CLAUDE.md`.

## How it works

`main.ts` (Node 22+) writes the sentence to `<output>/entry.txt`:

- It honours `$MAKEFUN_OUTPUT_DIR` when set, otherwise writes to `/output`.
- It validates the line first (1–200 characters, single line, not only whitespace), then writes it and re-reads the file from disk to verify byte-for-byte what was written.
- Only the file inside the output directory is chmodded (`0644`); the output directory itself is never chmodded and nothing is removed.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
