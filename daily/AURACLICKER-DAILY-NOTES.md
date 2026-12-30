# AuraClicker Daily conversion notes

This is a branded fork of OpenKrillion, an independent reconstruction of the seven-round rare-answer game. The MIT licence and upstream attribution are retained.

## Preserved in this pass
- Seven prompts, 25-second answer windows, server-authoritative scoring and answer validation.
- Rarity tiers, score/depth calculation, correction flow, practice mode, result review, share and browser logbook.
- Existing Worker API and D1 schema.

## Changed in this pass
- AuraClicker Daily branding and mine-themed wording.
- Replaced the underwater canvas scene with a pixel-art mine shaft, timber supports, ore seams and glowing crystals.
- Replaced the mascot/buddy sprites with crystal variants and shifted the UI palette to violet, lime and amethyst.

## Not yet integrated
- AuraClicker Supabase authentication, account linking, profile rewards and signup incentives.
- Production domain/deployment configuration. Review `wrangler.jsonc`, canonical URLs, analytics and reference sync before deploying.

## Important upstream note
OpenKrillion is not the original Krillion source code. It is an independently implemented reconstruction. Retain the MIT licence and `THIRD_PARTY_NOTICES.md` when redistributing this fork.
