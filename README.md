# Juniper Supply demo

**Want Codex to check, change and retest the app?** [Start the repeatable live demo](LIVE-DEMO.md). Copy one message into Codex. No GitHub experience needed.

**Want to type your own prompts?** [Lead the demo yourself](LIVE-DEMO.md#lead-the-demo-yourself). Let Codex set up the store, then start the security scan, ask for an explanation, request changes and verify the result in separate turns.

**Presenting to a nontechnical audience?** Pick **Reviews**, **Orders** or **Receipts** on the assessment page. Each lesson explains the problem, the evidence, the fix and a simple check. The live guide shows when Codex Security runs and which steps use local demo tools.

## [Download the full walkthrough](https://github.com/drdeemangi/simpletestapp/raw/refs/heads/main/Juniper-Walkthrough.zip)

1. Open **Downloads**. On Windows, right-click **Juniper-Walkthrough.zip** and choose **Extract All → Extract**. On a Mac, double-click the ZIP.
2. Keep the three files together. Double-click **Assessment.html** (it may appear as **Assessment**).
3. Click **Open original**. Choose **Write a review** and try the [practice greeting](receipt-demo/PRESENT.md). Return to the report tab and click **Open rebuilt store**. Post the same review again. This time the text should appear without an alert.

This is a saved rehearsal with diagrams and test results. The original scan reported zero official findings. The three examples illustrate security concepts in a fictional store. Use the [live demo guide](LIVE-DEMO.md) to run a new assessment in Codex.

**Only want the original practice store?** Use the smaller download below.

## [⬇ Download Juniper.zip](https://github.com/drdeemangi/simpletestapp/raw/refs/heads/main/Juniper.zip)

Click the download link above on a Windows PC or Mac. **That’s the only download you need.** No account, installation or setup. Once downloaded, the demo works without internet.

## Open the demo

**Windows**

1. Open **Downloads**. Right-click **Juniper.zip** and choose **Extract All**.
2. Click **Extract**. Open the new **Juniper** folder if it doesn’t open automatically.
3. Double-click **Start Juniper**.

**Mac**

1. Open **Downloads** in Finder.
2. Double-click **Juniper.zip**. If you already see **Start Juniper**, skip this step.
3. Double-click **Start Juniper**.

Your computer might show **Start Juniper.html**. That’s the same file. When you see the **Juniper Supply** store and a green canvas bag, you’re ready.

## Try it

1. Click **Track My Order** to see Maya’s order.
2. Click **Presenter** at the top right, then **Replay exposure**. Three fictional customers’ orders appear.
3. Click **Presenter** again, then **Show fixed version**. The extra orders disappear.
4. Choose **Presenter → Check my order** to see Maya’s order again.

**Start over** by choosing **Presenter → Restart demo**. To finish, close the browser tab. Next time, just double-click **Start Juniper** again.

## Need help?

- **Can’t find the file?** Look in Downloads for **Juniper** or **Start Juniper**. If you see a folder named **Juniper**, open it.
- **Seeing code instead of a store?** Right-click **Start Juniper**, choose **Open with**, then choose Chrome, Edge, Firefox or Safari.
- **Downloaded the whole project by mistake?** Use the **Download Juniper.zip** link at the top of this page.

This is a practice store. Use only fictional information and your own trusted examples. The order exposure is a simulation. No purchases or payments are made.

[Read the presenter guide](receipt-demo/PRESENT.md) · [Download the full presenter package](https://github.com/drdeemangi/simpletestapp/raw/refs/heads/main/receipt-demo.zip) · [Test results](receipt-demo/EVIDENCE.md) · [Developer notes](receipt-demo/README.md)

## Repeat the live demo with Codex

1. Open the [live demo guide](LIVE-DEMO.md) and copy the message in step 1 into Codex.
2. Follow the prompts. Say **Next** to move through the assessment, change and verification.
3. Say **New demo** to start fresh. Codex makes a separate copy each time. It keeps all earlier work.

You never have to create a branch or undo a change. The website’s **Restart demo** button only resets the screen.

<details>
<summary>Optional · Keep your own project on GitHub (skip this for the demo)</summary>

**Just running the demo? You’re done.** Follow these steps only if you want to change the demo and keep your version on GitHub.

1. Sign in to GitHub and [make a copy in your account](https://github.com/drdeemangi/simpletestapp/fork). Choose your account under **Owner**, then click **Create fork**. A fork is your own GitHub copy. This one is public, so keep the data fictional.
2. Check that your name appears before the project name. Copy that page’s web address.
3. Open Codex or another coding agent with access to your copy. Paste the address into the chat, then copy and paste the instructions below. If you already have your own copy on your computer, open that folder in the agent first.

### Copy this message

```text
Help me maintain my own copy of Juniper Supply. Use the GitHub address
I provided. Make routine decisions for me. I don't want to run commands.

1. Check that the destination belongs to my account. Clone my fork
   (download a working copy) if needed. If I already cloned the original,
   keep my local work and use my fork for uploads. Never push changes
   or open a pull request against drdeemangi/simpletestapp.

2. Read README.md and receipt-demo/README.md. Work on a new branch
   in my fork. Update both ZIP download links in the main README to
   use my fork and its default branch. Keep the one-click download first.

3. Keep the demo offline and use only fictional data. Make any edits
   I requested in the source files. Keep the review sandbox, simulated
   order exposure and original receipt example separate from the fixes.

4. Follow the developer notes. From receipt-demo, run node build.mjs,
   node guide.mjs and node --test tests/*.test.mjs. Arrange any required
   developer tools for me. People opening the demo need only a browser.

5. Rebuild both ZIP files at the top of the repository. Juniper.zip
   must contain only index.html renamed to Start Juniper.html, with no
   enclosing folder. In receipt-demo.zip keep the receipt-demo folder
   containing index.html, PRESENT.html, PRESENT.md and EVIDENCE.md.

6. Extract the new Juniper.zip and open Start Juniper.html offline.
   Follow the README walkthrough and verify the order count goes
   from 1 to 3 to 0 and back to 1. Check reset and the receipt tests.
   Report any checks you couldn't run. Never claim an untested result.

7. Save the changes to my fork and open a pull request there for me
   to review. Verify the destination before publishing. Do not merge
   or deploy. Give me the review link, a direct download link for the
   tested branch, and simple instructions for opening my version.
```

**Next time**, open the same project in your agent, paste the message again and add the change you want. For example, “Rename the store to Pine Street Goods and update the presenter notes to match.”

[GitHub’s guide to making your own copy](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo)

</details>
