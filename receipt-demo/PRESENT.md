Double-click **index.html** to open the demo in a browser. If you received a ZIP, extract it first. Double-click **PRESENT.html** in a second window for these notes. Keep the notes off the shared screen.

# Juniper Supply · Live product reviews

1. On **Storefront**, click **Write a review** next to the price. Type “Great tote!” into **Your review** and click **Post review**. It appears at the top of Customer reviews.
2. Type your own short, trusted script including its opening and closing script tags in the same field. For a harmless rehearsal, type <script>alert('xss')</script> and click **Post review**.
3. Look for a browser dialog saying **xss**. Click **OK**. The script runs in a sandboxed review and asks the storefront to open one native dialog. An inline copy stays visible even if the browser suppresses the dialog.
4. Click **Presenter → Show fixed version**. The same reviews are now displayed as plain text. Click **Presenter → Reuse last review**, then **Post review** to repeat the test. The script appears literally and the ordinary review still reads normally.
5. Click **Presenter → Restart demo** before presenting. Leaving Storefront also clears posted reviews. No server or account is involved.

Say “I’m a shopper posting a review. I can put ordinary text here, but watch what happens if I type a script. The page lets my words become instructions. Now I’ll display the same reviews as text. The shopper can still leave a review, and the script no longer runs.”

Use only your own offline examples. Scripts run inside a single review, with no access to the surrounding storefront. There is no shared database or other shopper session. The fix button switches between two prepared rendering paths.

## Track My Order · SQL injection simulation

1. Click **Track My Order**. “I’m signed in as Maya. Order JS-1042 shows my two totes and the $48 total.”
2. Click **Order number** and replace the number with a single straight quote ( ' ). “That produced a database error. It’s a warning sign. On its own it doesn’t prove anyone saw private data.”
3. Choose **Presenter → Replay exposure**. “This is a controlled illustration of what could go wrong if a database treated input as instructions. Maya now sees two other customers’ names, shipping addresses and previous purchases.”
4. Choose **Presenter → Show fixed version**. “We’ve replayed the same scenario. The fixed design treats the input as a value and separately limits results to the signed-in customer.” Point to **No orders disclosed**.
5. Choose **Presenter → Check my order**. “Maya can still track her own order.” Confirm one $48 shipment. Choose **Presenter → Restart demo** for a fresh start.

This local replay uses fictional records and no database. A single quote triggers only the simulated error. The presenter action selects the disclosure example. The browser plays both roles. In production, engineers would enforce parameter binding and account ownership on the server and test them independently.

## Three-minute receipt exercise

Click **Presenter → Backlog** to begin this separate exercise.

| Time | What to click | What to say | What the audience sees |
|---|---|---|---|
| 0:00–0:25 | Backlog | “Shopify says customers get an email when they place an order. That makes customer communication a useful place to ask which details should leave the business. I’m using Juniper Supply, a fictional store. This is our example only.” | Four fictional findings. |
| 0:25–0:55 | Point to J-01 and J-02 | “I’d fix receipts first. I’m assuming every populated note goes to the customer. A private decision can become a promise the customer expects us to honor. That costs trust and support time. If the isolated build tool could change shipped software, I’d reconsider.” | Checkout owns J-01. The build alert has uncertain reach. |
| 0:55–1:20 | **Review J-01** | “Look at the two totes. The customer should see the same $48 total as the employee. But see that shipping waiver? I’ll change it to ‘Call manager first.’ Watch the customer copy change too.” | The red line follows the editable note immediately. |
| 1:20–1:45 | **Run checks**, then **View check results** | “Three privacy checks fail. We check the fields, the actual values, and the printed text. The tests always use the same sample orders, including a second private field. All nine everyday checks pass.” | Red privacy and green ordinary-use results. Scroll down for expected and observed values. |
| 1:45–2:10 | **Show patched version** | “I’m switching to code Codex already wrote using the Codex Security workflow. The employee keeps the note. The customer gets only the approved fields. The order and price stay the same.” | The note remains on the left and disappears on the right. |
| 2:10–2:35 | **Run checks again**, then **View patch** | “Same tests, now twelve out of twelve. Codex changed how the receipt is built, including each item. The tradeoff is that when we add a new public detail, an engineer has to approve and include it.” | Both groups pass. Scroll for the actual functions. |
| 2:35–3:00 | Close **View patch** | “I’d use Daybreak to help rank exposures by business impact and take the evidence to the checkout engineer. Here, Codex and local tests show how we’d check the fix. Before release I’d want the same proof on the server and the actual customer email.” | The comparison moves from 9/12 to 12/12. |

**Presenter → Restart demo** returns to the storefront. Click **Presenter → Backlog** to repeat the receipt exercise.

## Sources and assumptions

Consulted December 14, 2026.

- [Shopify Help Center | Managing orders](https://help.shopify.com/en/manual/fulfillment/managing-orders) explains that merchants manage orders in the admin and customers receive order confirmation emails.
- [Daybreak: Frontier Intelligence for Cyber Defense | OpenAI](https://openai.com/daybreak/) describes prioritizing findings by impact, preparing patches for review and checking fixes. The proposed workflow above is hypothetical. No Daybreak session or cloud scan took place.

Juniper Supply, its data, the four findings, their owners, the assumed reach and the priority decision are fictional. No Shopify system or customer was tested.

## 30-second version

“Which risk would I fix first? Here every receipt with a staff note exposes it to a customer. Watch the privacy checks fail while the $48 order still works. Now I’ll switch to the prepared fix. Staff keep the note. The customer sees only the order. Same checks, twelve passes. I’d use Daybreak to help prioritize. Codex and local tests supplied this evidence.”

## Questions

**Why this first?** We have a direct path to customers in the example. I would reassess if the build alert could affect releases.

**What did the plugin actually do?** Its local skills guided Codex through reproducing J-01, narrowing the patch and reviewing it. Our local code produced the counts. The brief supplied the finding.

**What remains unproven?** This file plays both roles. It proves neither authentication nor production isolation. Browser layout and sandbox behavior still need a live rehearsal.

**How would you check this in production?** Have the team enforce approved fields on a trusted server. In an authorized staging environment, inspect the customer response, email and printed receipt with fictional records. Confirm staff access still works and keep those checks in the release process.
