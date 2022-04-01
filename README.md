# LunarWorkshop

**LunarWorkshop** is a solo project blueprint generator that simulates the experience of sketching mini web-facing or blockchain-facing side builds. Each invocation drafts an idea that blends tools, bots, educational trails, or scientific utilities so the ideas feel like a busy developer's evening playbook.

## Concept
- Mixes web2 and web3 vibes according to a simulated dice roll.
- Frames every idea as a workable mini-project, complete with motive, primary tech layers, and a sketch of next steps.
- Logs generated ideas along with the mood, resources, and optional follow-up actions to make the process feel handcrafted.

## Features
1. **Idea shards**: Pulls from curated dimensions (domains, data needs, UX flavor) to craft believable mini-project outlines.
2. **Tone journals**: Tracks each session's energy, so the backlog reads like a dev diary.
3. **Replayable randomness**: Enables seeding or refreshing ideas when the creativity well runs dry.

## File layout
- `src/` contains the generator modules and CLI helpers.
- `data/` houses topic banks that keep the mix of web2/web3 ideas balanced.
- `stories/` records generated outputs for later review, mimicking nightly journaling.

## How to contribute
1. Extend the banks in `data/` with more domains, targets, or tech pairings.
2. Improve the CLI driver in `src/cli.ts` to add flags or persistence hooks.
3. Keep the tone personal—imagine you are jotting down an after-work experiment.

LunarWorkshop is intentionally lightweight so the code stays readable and the log stays believable.
