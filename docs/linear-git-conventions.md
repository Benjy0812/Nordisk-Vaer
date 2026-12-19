# Linear and Git conventions

> **Not in use yet.** This is a reference for later. Do not follow it until
> `CLAUDE.md` or the `smart-commit` skill points here.

## Quick reference

| Item           | Format                        | Example                            |
| -------------- | ----------------------------- | ---------------------------------- |
| Branch         | `eng-123-short-description`   | `eng-123-fix-search-error`         |
| Commit subject | `<type>: <summary> (ENG-123)` | `fix: show search error (ENG-123)` |
| PR title       | `ENG-123: <summary>`          | `ENG-123: Show search error`       |
| Close on merge | `Fixes ENG-123`               | work is complete                   |
| Link only      | `Refs ENG-123`                | work is partial                    |

## Issue ID

Each branch, commit and PR needs a real issue ID. If you do not know it, ask.
Never make one up.

## Branches

Start the name with the ID in lowercase. Linear then links the branch and PR.

## Commits

- Write the subject as a command, under 72 characters.
- Add a body only to explain what changed and why.
- Put the magic word and ID in the footer.

## Magic words

- Close the issue: `Fixes`, `Closes`, `Resolves`, `Completes`.
- Link only: `Refs`, `Part of`, `Related to`, `Contributes to`, `Towards`.
- Put the word directly before the ID. `Fixes the bug in ENG-123` does not work.
- On a long-lived branch, put the closing word in the PR, not in a commit.

## Pull requests

Open the PR as a draft until it is ready. The description has:

- what changed and why
- one line per issue, each with its own magic word
- how you tested it
- follow-up work, with issue IDs if they exist

## Approval

Before a commit, show the branch name, commit message, PR title and PR
description. Wait for approval.
