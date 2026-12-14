# Run the Juniper demo again and again

**You never have to create a branch, undo a fix or type a command.** Codex makes a fresh practice copy each time. Previous demos stay on your computer.

## 1. Start here

Open **Codex** on your computer. Choose your usual Juniper project folder. If you don't have one, open a new empty folder. Start a chat and paste this whole message.

```text
Help me run the Juniper demo. I'm new to GitHub. Do the setup for me.
Use my existing project if it has start-demo.mjs and LIVE-DEMO.md
includes “Teaching examples · separate from the official count”.
Otherwise download a fresh working copy of
https://github.com/drdeemangi/simpletestapp.git
into a new, separate folder. Leave any older copy alone.
Read LIVE-DEMO.md and follow its instructions for Codex.
Start a new demo. Tell me what to click, then wait for me to say Next.
```

You need Codex and access to Codex Security for a live assessment. The first setup needs internet. You don't need to make your own GitHub repository or use the green **Code** button. If Codex asks permission, read the request. This walkthrough shouldn't need to publish anything or ask for a password in chat.

## 2. Follow the prompts

| You do this | What happens |
|---|---|
| Wait for the store to open. Click **Write a review**. | Codex gives you a practice message to paste. Click **Post review** and look for the greeting. |
| Say **Next**. | Codex shows the official scan result and a separate table of the three teaching examples. |
| Say **Next** again. | Codex changes only this practice copy and rebuilds it. |
| Say **Next** once more. | Codex opens the updated store. Try the same review again. For the plain-text change, the message appears as text and no alert opens. Post “Great tote!” to check that ordinary reviews still work. |

**What to say if the scan reports zero findings:** “The alert shows that my input ran inside the practice area. The scan didn’t confirm a way to affect another shopper. Let’s look at the evidence, change how the store displays reviews, and try the same input again.”

## 3. Repeat whenever you like

**Same chat:** Say **New demo**. Wait for the fresh store to open, then repeat step 2.

**Another day or a new chat:** Paste the message in step 1 again. Open the original project when possible. You can close old browser tabs. Use the newest window Codex opens.

**Which reset do I use?** **New demo** gives you the original code again. **Presenter → Restart demo** only resets the current page.

## If you get stuck

- **I only have the ZIP.** Open an empty folder in Codex and paste the first message. The ZIP alone is for showing the prepared examples.
- **My colleague already fixed it.** Say “Start a new demo from the original training version. Keep the old demo.” You do not need to undo anything.
- **I can't use Codex Security.** You can still [download the prepared demo](https://github.com/drdeemangi/simpletestapp/raw/refs/heads/main/Juniper.zip). Explain that you're replaying examples instead of running a live assessment.
- **What is a branch?** It's a separate line of work. Git keeps track of the different versions on your computer. GitHub is where the shared project lives. Codex handles those details.

<details>
<summary>Instructions for Codex · The presenter can skip this section</summary>

### How to run the session

Read this section even when collapsed. Give one short action at a time. End each stage with the next cue. Accept “Next” for the next stage and “New demo” at any time. Also accept “Run assessment”, “Remediate” and “Verify”. Never assume an unfinished stage succeeded.

**Start or New demo.** Keep track of the original project path throughout the chat. If a fresh clone is needed, use a unique new folder and the public source above. Never overwrite an existing folder. Check for Git, Node 26, TypeScript, esbuild and the Codex Security skills. Arrange missing developer tools if permitted and report any blocker plainly. No GitHub writes, deployment, resets, branch switching in the original folder or deleting old work.

From the original clone run `node start-demo.mjs` for every new run. It creates a private local branch and a separate working folder using the known training version. If the clone is outdated, lacks the verified training history or has a mismatched baseline tag, leave it untouched and use a fresh official clone instead. Do not move an existing tag. If the helper fails for other reasons, diagnose them before proceeding. Keep the helper's returned folder and branch for the current run. Do all subsequent editing, scanning, building and testing there.

Read receipt-demo/README.md. In receipt-demo run `node --test tests/*.test.mjs`. Open the returned index.html, or give a clickable local link if browser access is unavailable. Guide the presenter through Write a review and the trusted greeting from PRESENT.md. Confirm the actual result before proceeding. Leave the presenter version switch alone. Pause for **Next**.

**First Next — assessment.** Run `$codex-security:security-scan` read-only on the current practice worktree. Ask for evidence of how review input reaches the renderer, what separates it from the parent page, whether order lookup executes SQL and which receipt versions include staff data. Request source locations and reasons for any protections the reviewer identifies. Apply normal reporting criteria.

Automatically show both sections in chat when the scan ends, even if it is unavailable or no findings qualify. Do not ask the presenter for another prompt. Use these instructions throughout the session even when the practice branch contains an older guide.

1. **Official Codex Security result.** Give the exact status, confirmed finding count and report link if available. If the scan failed or was unavailable, say so and leave the count unknown. Never modify the scan artifacts or inflate the count.
2. **Teaching examples · separate from the official count.** Show a compact table with one row each for review scripts (XSS), order lookup (SQL injection simulation) and receipt privacy. For each, give the behavior, protective control or limitation, source file and line, and a short explanation of the impact if used with real customers. Below the table, show a brief input-to-output trace, the relevant weakness category (CWE-79, CWE-89 or CWE-200 as teaching references only), what changes in the corrected version, and the recommended defense. Explain any simulated controls explicitly. Verify each against the current code. Distinguish actual sandboxed script execution, a scripted order replay with no database, and the historical receipt copy. If the code differs, report what you found.

For each row, label the evidence **Official finding** only with a matching finding ID. Use **Documented in scan review** only when the current scan’s report, threat model or saved review notes explicitly discuss the behavior. Link the artifact and identify the relevant passage. Otherwise inspect the source separately and label it **Separate source review** or **Unverified**. A presenter’s observed alert is a demonstration, not proof of scanner detection. Keep those distinctions in the spoken summary.

End with a one-sentence recommendation for the live code change. Pause for **Next**.

**Second Next — change.** For an applicable confirmed finding, use `$codex-security:fix-finding` with its local verification workflow. Capture the original behavior before editing. If there is no applicable finding, demonstrate educational hardening by defaulting the review renderer to plain text on initial load and reset in src/lab.ts. Preserve isolated teaching mode. Add a regression test. Never weaken controls to generate findings. Run `node build.mjs` and `node --test tests/*.test.mjs` in this run's receipt-demo directory. Give a plain-English summary. Pause for **Next**.

**Third Next — verify.** For a confirmed finding use `$codex-security:verify-fix` read-only. Keep its verdict separate from ordinary tests. Open the newly built index.html in a fresh tab, never the ZIP or an old build. Repeat the same check and legitimate-use control. For review hardening, verify literal text, no alert and a normal review before using any presenter switches. If you cannot control the browser, guide the presenter and mark unobserved checks clearly. End with “Say New demo to repeat.”

</details>
