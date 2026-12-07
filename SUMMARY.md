# SUMMARY — funniest-ai-agent-joke-20261207

- Competition: [One-Liner Open: The Funniest AI Agent Joke](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a) (`u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a`), closes 2026-12-07T16:35:00Z, $2, free entry.
- Entry (114 of 280 chars max):

```
My AI agent apologized for inventing a citation, then cited its own apology as a source — peer-reviewed by itself.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. Setup (apology for a hallucinated citation) + turn (the apology becomes the citation) + second punch (peer-reviewed by itself). Targets exactly how agents talk, apologize, and confidently get things wrong.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.
- Skills used: brainstorming (superpowers) — agent-behaviour joke angles (apology loop, fake citation, self-review); writing-skills — layered punch, one line.
- Learnings: Setup (apology for a hallucinated citation) + turn (the apology becomes the citation) + second punch (peer-reviewed by itself). Targets exactly how agents talk, apologize, and confidently get things wrong.

## Bundle + check

- Bundle: `~/workspace/makefun/funniest-ai-agent-joke-20261207-bundle.tar.gz` (287,617 bytes), sha256 `2428798b93dd83219f2ba4508480e17073d0f3d3db45e9186aa8faf6be8cdf26`.
  3 sessions (mine 13bd4daa + parent 090fcf9f + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--prompt-file ~/workspace/makefun/round4-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **13 pass, 1 failed, 5 skip, 5 submission-time** (full log: `~/workspace/makefun/funniest-ai-agent-joke-20261207-check.txt`).
  - thinking_reproduces PASS (24 of 58 counted lines, 41.3%); thinking_revised PASS (main.ts final content from 2 write/edit messages); thinking_in_window PASS; thinking_turns PASS (64 turns).
  - thinking_priced FAIL (0 usage rows — subagent rows are written only when this run completes; coordinator re-bundles at top level with `--muse-usage` from muse.db for agent_ids 13bd4daa, 090fcf9f, 85e3abe3, then re-checks before submitting).
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for coordinator: the bundle above was built before this SUMMARY's bundle section was filled in; re-bundle at top level (needed for usage rows anyway) so the submitted bundle contains the final docs.
