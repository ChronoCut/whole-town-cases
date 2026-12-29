# Cases for The Whole Town Was Listening

This folder is how new cases and chapters reach players. Each case is one file. `cases.json` is the signed list. Every copy of the game looks here about once a day when it has internet, downloads anything new once, and keeps it on the device. After that the case plays with no signal.

No server, no database, no AI, no monthly cost. The game sends nothing here. It only asks for files. If this page ever went away, everyone could still play every case they have.

**Nothing in this folder is secret, except the endings.** Anyone who finds this page can read a case file. The game refuses any case your private key didn't sign for.

## Set it up once
1. On github.com, signed in as ChronoCut, make a new **public** repository called `whole-town-cases`. Public is what makes the hosting free.
2. Upload everything from this folder, including `.github`.
3. Open **Settings, Pages** and set Source to **GitHub Actions**.
4. The phone app already has this address built in. If the page ever moves, change it before a store release:

       node tools/setup.mjs com.yourcompany 1.0.0 help@yourcompany.com RULES_ADDRESS https://chronocut.github.io/whole-town-cases/cases.json

The page goes live straight away and says there are no new cases yet. The game says the same.
5. Do the short rehearsal in `practice/README.md` before the first store release.

## Send out a new case
1. Get the finished case file, such as `case-02.json`. Claude makes and checks it (`node tools/pack-case.mjs my-case.js case-02.json`).
2. On your private App Updates page, open **The Whole Town Was Listening**, choose the file, type your password and save `cases.json`.
3. Upload both files here. A check runs by itself. Anything unsigned, changed or broken stays out.

## Add chapters to a case people already have
Add the new act and its exhibits, raise `rev` by one, and send it out the same way under the same `id`. Players keep their progress. Anyone who had finished carries on at the new chapter.

## What needs an app update instead
A case is words, drawings, pictures, sounds, exhibits, questions, hints and endings. A new *kind* of play, such as a new minigame, is program code, and that goes out as a normal store update.
