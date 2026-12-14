# Run a fresh Juniper demo every time

**Open your cloned project folder in Codex.** For a live assessment you need the full project and Codex Security. The ZIP is for presenting the prepared examples. No terminal commands are needed from you.

Copy this one line into Codex, or say it aloud.

> Read LIVE-DEMO.md in this project and follow its presenter prompt. Start a new demo and pause after each phase.

| Say this next | What you should see |
|---|---|
| **Run assessment** | A read-only scan and a plain-English explanation. |
| **Remediate** | A change on a fresh branch and a rebuilt copy of the app. |
| **Verify** | The same checks repeated, plus a live browser comparison. |
| **New demo** | Another clean starting point. Your earlier work stays intact. |

**Important for your talk:** The last scan reported zero confirmed vulnerabilities. The review sandbox, fictional order replay and historical receipt example are intentional. A live code change can demonstrate hardening even if the scan finds nothing. Say which happened.

## Presenter prompt for Codex

Act as my demonstration assistant. Handle Git, setup and testing. Give me one short instruction at a time. Treat the spoken commands below as separate stages. Wait for my cue after each one.

### Start a new demo

1. Confirm the local project is Juniper Supply. Read receipt-demo/README.md and check the available tools. Keep everything local. Never push, deploy, merge, delete work or change the original repository on GitHub.
2. Reuse the local Git tag `demo-baseline`. If missing, identify the original training commit on the default branch, confirm that it contains the training examples and passes the baseline tests, then tag that commit once. Never tag a previous remediation branch or move an existing tag. If the baseline is unclear, ask before choosing.
3. Create a fresh branch named `demo-YYYY-MM-DD-HHMMSS` from that tag in a separate Git worktree. Use a unique suffix if needed. Keep existing files and previous branches intact. Work only in the new folder.
4. Run the tests and open that folder’s receipt-demo/index.html. Show me its path and branch. For a simple comparison, click Write a review, post a normal comment and try the trusted greeting example in receipt-demo/PRESENT.md. Record what happens. Use fictional data only. Pause for **Run assessment**.

### Run assessment

Use `$codex-security:security-scan` on this worktree only. Keep the assessment offline and read-only. Explain confirmed findings separately from teaching examples. A single quote produces a simulated error. Presenter → Replay exposure selects fictional records. Neither demonstrates a real database exploit. Report zero findings or a blocked scan honestly. Pause for **Remediate**.

### Remediate

For an applicable confirmed finding, use `$codex-security:fix-finding` and its local verification workflow. Capture the original failure before editing. If there is no applicable finding, demonstrate hardening by making plain-text review rendering the default on this branch. Label it as an educational change. Keep the isolated training example available for replay and preserve reset behavior consistently. Never weaken protections to generate a finding.

Add a regression check for the change. From receipt-demo run `node build.mjs` and `node --test tests/*.test.mjs`. Resolve build problems and report remaining gaps. Show me the change and pause for **Verify**.

### Verify

For a confirmed finding, use `$codex-security:verify-fix` in read-only mode. Keep its verdict separate from local tests. For educational hardening, verify the behavior directly. Open the rebuilt index.html from the new worktree in a fresh tab. Avoid the ZIP and any stale tabs.

Repeat the same original input and ordinary-use checks. For review hardening, show the greeting source displayed literally without an alert, then post a normal comment. Do this before touching the version switch. If browser control is unavailable, give me the exact file to open and buttons to click. Mark anything you could not verify. Summarize the before and after results in plain English.

### New demo

Repeat the first stage from the unchanged tag in another worktree. Leave the previous demonstration intact. Restart demo inside the website resets the screen only.

## Already have an older copy?

If you cannot find this file, open the [latest guide on GitHub](https://github.com/drdeemangi/simpletestapp/blob/main/LIVE-DEMO.md) and copy the presenter prompt into Codex. To get the guide into your local copy, ask Codex to bring over only LIVE-DEMO.md from the original project’s main branch without overwriting your edits or moving your baseline.
