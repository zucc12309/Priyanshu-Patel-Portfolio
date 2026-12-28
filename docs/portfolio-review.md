# Portfolio review: field notes

These are prompts for future sessions, not findings. Record participant codes, not names, contact details, screenshots of receipts or travel locations.

## RideCompare: 5 to 10 riders

Invite: "Could you spend ten minutes trying my ride comparison app? I want to see what makes sense without my help. You won't need to pay for a ride or share an address."

Use a test account, a sample route and the same build for each participant. Let riders work unaided before asking why. Do not save simulated fares to the real report dataset.

1. You have ten minutes to get to a meeting. Which ride would you choose, and why?
2. Now you have a bag of groceries and time to spare. Find the option you'd take instead.
3. What do you expect to pay? What happens when you select that ride? Stop before booking.
4. Pretend the ride cost INR 20 more than expected. Show where you would report the difference.

| Rider code | Build and date | Task | Completed unaided? | Time | First point of confusion | Change to test | Retest |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

Summarise observed behaviour with counts, not inferred preferences. Publish the change and retest separately: "X of N riders did __. I changed __. On a fresh test, Y of M __."

## Fare validation

The historical comparison used 29 reports from 25 requests, not necessarily 29 people. Compare each stored estimate with the reported fare, using the absolute difference. The app's match threshold is the larger of INR 5 and 5% of the estimate. A separate sensitivity check uses 10% of the reported fare.

For the next release, freeze the build and measurement dates. Compare new completed trips against the quote saved before booking. Exclude tests, duplicates, changed routes and switched providers or vehicle classes from the primary analysis. Count exclusions separately. Report sample size, median and mean absolute error, match rate, and range coverage by vehicle type. Do not tune and validate on the same trips.

## Two independent product managers

Invite: "Could you open https://priyanshu-patel-portfolio.vercel.app/ for 60 seconds, then close it? Please tell me what you recall before reopening it. No preparation needed."

Ask separately. Don't mention a target role or project first.

1. What role would you shortlist me for?
2. What problem or decision do you remember?
3. Which result do you believe, and what would you want to verify?
4. What would you ask me in an interview?

| Reviewer | Role recalled | Decision recalled | Evidence recalled | Doubt | Change |
| --- | --- | --- | --- | --- | --- |
| PM1 | | | | | |
| PM2 | | | | | |

## Digit: internal evidence check

For each percentage confirm the metric definition, numerator, denominator, before and after windows, scope of affected policies, relative change vs percentage points, and permission to publish. For triage, compare median time to verified cause on similar incidents with and without the agent. Record sample sizes, severity mix and reopening rate. Publish approved aggregates only; no tickets, customer data or internal screenshots.
