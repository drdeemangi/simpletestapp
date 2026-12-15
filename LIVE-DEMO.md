# Run the Juniper demo again and again

**You never have to create a branch, undo a fix or type a command.** Codex makes a fresh practice copy each time. Previous demos stay on your computer.

For a guided run, use **Next** at each pause. To start the security scan yourself and choose when to make changes, [lead the demo yourself](#lead-the-demo-yourself).

## 1. Start here

Open **Codex** on your computer. Choose your usual Juniper project folder. If you don't have one, open a new empty folder. Start a chat and paste this whole message.

```text
Help me run the Juniper demo. I'm new to GitHub. Do the setup for me.
Keep this LIVE-DEMO.md and its demo-tools folder for every stage.
Use my existing project if it is a Git clone with start-demo.mjs.
Otherwise download a fresh working copy of
https://github.com/drdeemangi/simpletestapp.git
into a new, separate folder. Leave any older copy alone.
Follow the instructions for Codex in this original LIVE-DEMO.md.
Start a new demo. Tell me what to click, then wait for me to say Next.
```

You need Codex and access to Codex Security for a live assessment. The first setup needs internet. You don't need to make your own GitHub repository or use the green **Code** button. If Codex asks permission, read the request. This walkthrough shouldn't need to publish anything or ask for a password in chat.

## 2. Follow the prompts

**Where to look during the demo**

- **In Codex**, watch for the skill name and the folder it is checking. The live page shows the latest stage reported by Codex Security. It refreshes every four seconds. A completed assessment shows the official result and a link to the local report.
- **In the assessment**, choose **Reviews**, **Orders** or **Receipts**. Read the four short sections aloud. Show what can go wrong, point out the evidence, explain the fix, then show how to check it. Choose **Show all** to compare the examples.
- **During the rebuild and retest**, look for the local tool names. With zero findings, the prepared rebuild and browser comparison are teaching steps. Only an applicable confirmed finding calls for the separate Codex Security repair and verification skills.

**A short script for the audience**

| Example | What you can say |
|---|---|
| Reviews | “The browser followed an instruction inside a review. The pop-up proves that happened inside the practice box. Showing the review as plain text keeps the message readable and stops it from running.” |
| Orders | “This button reveals three made-up orders. It shows why a real store needs to keep order numbers separate from database instructions and check who owns each order.” |
| Receipts | “Watch the customer copy when I change the private note. The old receipt copies everything. The new one keeps the prices and total while leaving staff notes out.” |


| You do this | What happens |
|---|---|
| Wait for the store to open. Click **Write a review**. | Codex gives you a practice message to paste. Click **Post review** and look for the greeting. |
| Say **Next**. | Codex shows the scan in progress, then opens **Assessment.html**. Choose a lesson and show the diagrams. Click **Evidence & recommendation** under any example. |
| Say **Next** again. | Codex rebuilds only this practice copy. **Before.html** keeps the original. **After.html** is the updated store. |
| Say **Next** once more. | Click **Open rebuilt store** in the refreshed report. Post the same review. Look for plain text and no alert. Post “Great tote!” to check normal reviews. |

**What to say if the scan reports zero findings:** “The alert shows that my input ran inside the practice area. The scan didn’t confirm a way to affect another shopper. Let’s look at the evidence, change how the store displays reviews, and try the same input again.”

**Your visual walkthrough**　Open the report in the new practice folder. Follow the arrows from left to right. The red arrows show the original behavior. The green arrows show the proposed or rebuilt behavior. The report says when browser checks are pending. The green check appears only after automated browser checks pass.

To take the walkthrough to another computer, copy **Assessment.html**, **Before.html** and **After.html** into the same folder. Open **Assessment.html**. The original ZIP files always contain the training version.

## 3. Repeat whenever you like

**Same chat:** Say **New demo**. Wait for the fresh store to open, then repeat step 2.

**Another day or a new chat:** Paste the message in step 1 again. Open the original project when possible. You can close old browser tabs. Use the newest window Codex opens.

**Which reset do I use?** **New demo** gives you the original code again. **Presenter → Restart demo** only resets the current page.

## Lead the demo yourself

Use one Codex chat for the whole presentation. Send **one prompt at a time** and wait for the result. You can rephrase each prompt in your own words. If the original store is already open from step 1 above, skip setup and go straight to **B** after trying the review.

### A. Set up the store

Open the Juniper project in Codex. If you're starting in an empty folder, include the original `LIVE-DEMO.md` and its adjacent `demo-tools` folder.

```text
Start a fresh Juniper demo. Handle the GitHub setup for me.
Use my existing Git clone if it has start-demo.mjs. Otherwise clone
https://github.com/drdeemangi/simpletestapp.git into a new folder.
Keep older demos intact. Follow this original LIVE-DEMO.md and use
its demo-tools folder throughout this chat.
Open the original store and walk me through the practice greeting.
Stop there. I'll ask for each remaining stage myself.
```

Click **Write a review**, paste the practice greeting Codex gives you and click **Post review**. Look for **xss** in the dialog or inline notice. Dismiss the dialog if it appears. Leave the Presenter switch alone.

### B. Start Codex Security

Type `$` in Codex and select `codex-security:security-scan`, then add the request below. If you paste the whole block, include the skill name only once.

```text
$codex-security:security-scan

Run a read-only assessment of this Juniper practice copy.
Focus on reviews, order lookup and receipt privacy.
Follow the assessment stage in the original LIVE-DEMO.md.
Show live progress and open the visual assessment when done.
Separate confirmed findings from the teaching examples.
Stop before changing the code.
```

Watch the live page, then click **Reviews → Evidence & recommendation**. Select **Show all** to compare the three examples. If the scan is unavailable, the official count is unknown. If it completes with zero findings, explain that a local alert alone doesn't show that another shopper could be affected.

### C. Ask for an explanation

```text
Explain this assessment in plain English using the existing results.
Show the source lines, what a real customer could experience and
what protects the practice store. Which behavior is simulated?
Recommend changes, then pause without editing or running another scan.
```

### D. Request remediation

Choose **one path** based on the assessment. Type `$` and select the skill named at the top of the prompt, or paste the whole block.

#### Zero confirmed findings — propose hardening

Use this path for the usual Juniper rehearsal. The skill recommends improvements and leaves the code unchanged. If the scan was unavailable, ask for a source-only proposal and keep the finding count unknown.

```text
$codex-security:propose-security-hardening

Use this practice copy and the current assessment to recommend
how to keep training features out of the customer-facing store.
Consider plain-text reviews, order lookup and private receipt fields.
Explain the tradeoffs and how we'd test the recommended changes.
Keep the official result separate. Stop before editing anything.
```

After discussing the proposal, send this separate prompt. The local rebuild applies prepared changes. Compare them with the recommendation before telling the audience what changed.

```text
Run the training rebuild from the original LIVE-DEMO.md.
Preserve the original store, run the tests and show the source changes.
Explain which recommendations the rebuild covers and what remains.
Refresh the assessment and pause before the browser comparison.
```

Point out **Before.html** and **After.html**. Browser checks should still be pending.

#### Confirmed finding — fix the specific issue

Copy the finding ID from this run's official report. Replace `<finding ID>` below. Skip the training rebuild so it cannot overwrite the repair.

```text
$codex-security:fix-finding

Fix and verify finding <finding ID> from this assessment in the
current Juniper practice copy. Preserve the original store.
Make the smallest change that addresses the cause, run the required
checks and show the diff. Explain any checks that could not run.
Do not run the prepared rebuild. Pause after reporting the result.
```

### E. Verify the result

**After the training rebuild**, send this prompt.

```text
Run the local before-and-after browser comparison from the original
LIVE-DEMO.md. Report the checks separately from the official scan.
Refresh and open the assessment, then guide me through the review.
```

Click **Open rebuilt store → Write a review**. Post the same greeting. Look for the literal text with no alert. Post **Great tote!** to check that ordinary reviews still work.

**After a finding-specific repair**, request a separate read-only check using the same finding ID.

```text
$codex-security:verify-fix

Independently verify the repair for <finding ID> in this practice
copy without editing it. Explain what you checked, the verdict
and any remaining uncertainty. Skip the training rebuild.
```

### F. Start another presentation

```text
Start a new Juniper demo from the original training version.
Keep the previous demo. Stop after setup so I can lead each stage.
```

## If you get stuck

- **I only have the ZIP.** Open an empty folder in Codex and paste the first message. The ZIP alone is for showing the prepared examples.
- **My colleague already fixed it.** Say “Start a new demo from the original training version. Keep the old demo.” You do not need to undo anything.
- **I can't use Codex Security.** You can still [download the prepared demo](https://github.com/drdeemangi/simpletestapp/raw/refs/heads/main/Juniper.zip). Explain that you're replaying examples instead of running a live assessment.
- **What is a branch?** It's a separate line of work. Git keeps track of the different versions on your computer. GitHub is where the shared project lives. Codex handles those details.

<details>
<summary>Instructions for Codex · The presenter can skip this section</summary>

### How to run the session

Read this section even when collapsed. Remember the absolute path to the demo-tools directory beside this guide. When using a separate clone, run the scripts by that absolute path with the practice worktree root as the working directory. Keep using this guide even if a different copy exists in the clone. Give one short action at a time. End each stage with the next cue. Accept “Next” for the next stage and “New demo” at any time. Also accept “Run assessment”, “Remediate” and “Verify”. Never assume an unfinished stage succeeded.

**When the presenter leads the demo.** Follow the same stage instructions below when the presenter asks in their own words. Run only the requested stage and pause. An explanation request uses the existing results without advancing the demo. End with a short suggestion for the next prompt. Resume the guided sequence if the presenter says **Next**.

**Start or New demo.** Keep track of the original project path throughout the chat. If a fresh clone is needed, use a unique new folder and the public source above. Never overwrite an existing folder. Check for Git, Node 26, TypeScript, esbuild, Playwright with Chromium and the Codex Security skills. Ensure tsc and esbuild are on PATH and Playwright is resolvable by Node. Arrange missing developer tools if permitted and report any blocker plainly. No GitHub writes, deployment, resets, branch switching in the original folder or deleting old work.

From the original clone run `node start-demo.mjs` for every new run. It creates a private local branch and a separate working folder using the known training version. If the clone is outdated, lacks the verified training history or has a mismatched baseline tag, leave it untouched and use a fresh official clone instead. Do not move an existing tag. If the helper fails for other reasons, diagnose them before proceeding. Keep the helper's returned folder and branch for the current run. Do all subsequent editing, scanning, building and testing there.

Read receipt-demo/README.md. In receipt-demo run `node --test tests/*.test.mjs`. Open the returned index.html, or give a clickable local link if browser access is unavailable. Guide the presenter through Write a review and the trusted greeting from PRESENT.md. Confirm the actual result before proceeding. Leave the presenter version switch alone. Pause for **Next**.

**Make skill use visible.** Before invoking a skill, name it in chat and identify the current practice folder and branch. Announce actual start and completion separately. Only say a skill ran after the tool confirms it. If the exercise uses local scripts, name them and describe them as local demo tools. Never describe the browser comparison as a Codex Security verdict.

**First Next — assessment.** Run `$codex-security:security-scan` read-only on the current practice worktree. Ask for evidence of how review input reaches the renderer, what separates it from the parent page, whether order lookup executes SQL and which receipt versions include staff data. Request source locations and reasons for any protections the reviewer identifies. Apply normal reporting criteria.

**Show the active scan.** Use the absolute path to the report.mjs beside this original guide and the current practice root as the working directory. When the Standard scan starts, pass just the current scan fields `mode, scope, targetPath, targetRevision, scanId, lifecycle.status, progress.status, progress.phase, progress.updatedAt` as a JSON object on standard input to `node /absolute/path/to/report.mjs --live`. Keep lifecycle and progress as nested objects. Use the scan returned by Codex Security, never sample data or a previous scan. Open the printed sibling HTML path once. Repeat the command with the latest returned scan at each real phase transition. The browser refreshes that page every four seconds. The page is outside the read-only target. If progress data is unavailable, report actual status in chat. When the scan ends, use the normal report command below. The live page forwards to that assessment. On interruption, after the scan stops, use `--stopped` and explain the missing result. Use `--ready` only for a requested pre-scan preview.

Automatically show both sections in chat when the scan ends, even if it is unavailable or no findings qualify. Do not ask the presenter for another prompt. Use these instructions throughout the session even when the practice branch contains an older guide.

1. **Official Codex Security result.** Give the exact status, confirmed finding count and report link if available. If the scan failed or was unavailable, say so and leave the count unknown. Never modify the scan artifacts or inflate the count.
2. **Teaching examples · separate from the official count.** Show a compact table with one row each for review scripts (XSS), order lookup (SQL injection simulation) and receipt privacy. For each, give the behavior, protective control or limitation, source file and line, and a short explanation of the impact if used with real customers. Below the table, show a brief input-to-output trace, the relevant weakness category (CWE-79, CWE-89 or CWE-200 as teaching references only), what changes in the corrected version, and the recommended defense. Explain any simulated controls explicitly. Verify each against the current code. Distinguish actual sandboxed script execution, a scripted order replay with no database, and the historical receipt copy. If the code differs, report what you found.

For each row, label the evidence **Official finding** only with a matching finding ID. Use **Documented in scan review** only when the current scan’s report, threat model or saved review notes explicitly discuss the behavior. Link the artifact and identify the relevant passage. Otherwise inspect the source separately and label it **Separate source review** or **Unverified**. A presenter’s observed alert is a demonstration, not proof of scanner detection. Keep those distinctions in the spoken summary.

After scan completion, use the practice worktree root as the working directory. Run `node demo-tools/report.mjs "<completed scan directory>"` with the actual absolute directory for this run only. This generates Assessment.html and saves Before.html. If this run has older instructions, use absolute paths to the scripts from the original clone. If no compatible scan is available, run without the argument and explain why no official count appears. Never substitute a previous scan. Open Assessment.html, explain the diagrams and pause for **Next**.

**Second Next — change.** For an applicable confirmed finding use `$codex-security:fix-finding` and the local verification workflow, then build and test that change independently. Do not overwrite it with the training rebuild. Otherwise, for the training exercise, compare the original review behavior with the expected plain-text behavior before making changes. Then run `node demo-tools/rebuild.mjs` from the worktree root. It applies prepared source changes, runs the build and tests and writes After.html. This is educational hardening. Show the actual source change. Keep the original page for comparison. Refresh the assessment with the same report command after the prepared rebuild so the browser checks still show as pending. Pause for **Next**.

**Third Next — verify.** For a confirmed finding use `$codex-security:verify-fix` read-only and keep its verdict separate from the browser comparison. For the rehearsal run `node demo-tools/verify.cjs` from the practice worktree root. It checks both pages offline in Chromium and records their file hashes on success. Regenerate Assessment.html with the same report command as above and reopen it. If a tool is unavailable or a check fails, report that and leave the browser status pending. Never fake the test record. Guide the presenter through Open rebuilt store, Write a review, the same greeting and one ordinary review. End with “Say New demo to repeat.”

</details>
