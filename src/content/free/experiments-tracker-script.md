# Experiments Tracker: a free Google Ads script that lists every experiment, its result against the original campaign, and the ones nobody decided on

Google Ads experiments end quietly. The end date passes, the treatment stops serving, and the experiment sits in Campaigns > Experiments waiting for someone to click "Apply" or "End". Nobody gets told. This script lists every experiment in the account in one Google Sheet, adds up the results of the control and the treatment campaign over the experiment's own dates, and emails you when an experiment ended, changed status, or needs a decision.

- **What it shows:** per experiment: name, type, status, promote status, start and end date, traffic split, control and treatment campaign. Per arm: impressions, clicks, cost, conversions, conversion value, CTR, conversion rate, average CPC, cost per conversion and ROAS. The treatment's difference against the control in %, with clicks, cost, conversions and value scaled to the traffic split so a 70/30 split compares fairly.
- **Is the difference real:** Google's own p-values for conversions and cost per conversion, read from the API where it returns them, and one simple test of our own (a z-test on conversion rate, the same as in our Ad Performance script). Labelled "Likely real" or "Could be chance", never more than that.
- **What it flags:** experiments that ended and were not applied yet, treatment campaigns that still spend after the end date, experiments stopped early (HALTED), running experiments with too little data to judge (under 28 days or under 30 conversions in either campaign), and failed promotions.
- **What it changes:** nothing. It reads experiments and stats, writes to a spreadsheet and, if you want, sends one short email. It never applies, ends or removes an experiment.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

How it differs from our other scripts: [Change History Alert](/free/change-history-alert-script) emails who changed budgets, statuses and targets, and [Auto-applied Recommendations](/free/auto-applied-recommendations-script) what Google changed by itself. Neither reads experiments or compares a treatment with its control. This script does only that.

Example lines from the email:

```
Since the last run:
  Max conv value test: ended on 2026-12-21
  New landing page: status SETUP -> ENABLED

Experiments to look at:

Max conv value test (ENABLED, 2026-11-01 to 2026-12-21)
  Ended on 2026-12-21 (10 days ago), not applied yet: apply it or end it
  Treatment campaign Shopping DE [trial] still spent 225 after the end date

New landing page (ENABLED, 2026-12-20 to 2027-02-20)
  Too little data so far: 11 days of data, conversions control 7.7 / treatment 3.3 (rule of thumb: 28 days and 30 per campaign)
```

(Test data, not a real account.)

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Experiments Tracker" and paste the code below.
3. Put your email in `EMAIL` at the top if you want a short summary by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many experiments were found (or "OK: no experiments found") and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL` and save: the next runs update the same sheet and can tell you what changed since the last run.
5. On the Scripts page, set Frequency to **Daily** (or **Weekly**).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `experiments-tracker.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the summary goes; several addresses separated by commas; empty = sheet and Logs only |
| EMAIL_FLAGS_EVERY_RUN | true | true = email every run while an experiment is flagged; false = email only when an experiment ended, is new or changed status |
| MIN_DAYS | 28 | a running experiment with fewer days of data is marked "too little data" |
| MIN_CONVERSIONS | 30 | ... and so is one where the control or the treatment campaign has fewer conversions |
| INCLUDE_REMOVED | false | true = also list experiments you removed |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only experiments whose control campaign name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip experiments whose control campaign name contains this text, for example "Brand" |

`MIN_DAYS` and `MIN_CONVERSIONS` are a **rule of thumb**, not a Google number. Smart Bidding needs time to learn in the treatment campaign, and a handful of conversions per side swings by chance more than most changes move results. Google's scorecard shows "--" while it has too little data; it does not publish a fixed minimum.

**How "Likely real" is decided.** Two sources, shown side by side:

- **Google's p-values** (columns "Google p-value: conversions" and "Google p-value: cost / conv."). The Google Ads API returns, per experiment, the p-value for "the experiment has no effect" on several metrics. A p-value of 0.03 means: if the treatment changed nothing, data like this would show up 3 times in 100. The script marks values under 0.05. Google computes them with jackknife resampling on bucketed data and a two-tailed test. In the Google Ads interface the same comes as a range and a blue asterisk on the scorecard, at the confidence level you pick (80% by default). If the API returns nothing for an experiment, the column says "not returned".
- **Our test** (column "Our test: conversion rate"): a two-proportion z-test on conversion rate (conversions / clicks) of the treatment against the control. A z of 1.96 or more means a gap this big would come by chance less than 5 times in 100: "Likely real". Below that: "Could be chance". It needs at least 10 conversions in both campaigns together (rule of thumb, not a Google number). Conversions can be fractions (data-driven attribution), so it is an approximation. When the two disagree, trust Google's: it is computed on the experiment's own split of traffic.

**Why volumes are scaled.** With a 70/30 split the control gets more than twice the traffic, so raw clicks or cost are not comparable. The script divides clicks, cost, conversions and value by each arm's split before comparing. Rates (CTR, conversion rate, cost per conversion, ROAS) are compared as they are.

## What the sheet shows

- **Summary:** account, date and currency; how many experiments are listed, running, ended and not applied, applied or removed, flagged; how many changes since the last run.
- **Experiments:** one line per treatment against its control, newest first: name, ID, type (for example SEARCH_CUSTOM, SEARCH_AUTOMATED_BIDDING_STRATEGY, ADOPT_BROAD_MATCH_KEYWORDS), status, promote status, start, end, days with data, control and treatment campaign, split, the treatment's difference in clicks, cost, conversions, value, CTR, conversion rate, cost per conversion and ROAS, our test, Google's two p-values and the flags. Flagged lines are red.
- **Arms:** one line per arm (control and treatment) with the raw numbers over the experiment's dates, the period used, and the cost of that campaign after the end date.
- **State:** experiment ID, status and whether it had ended, as of the last run. The script compares against it to find what changed. Do not edit it; delete the tab to start over.

The numbers are read from the arm campaigns from the start date to the end date, or to yesterday if the experiment is still running. A status means: SETUP (being built), INITIATED (campaigns being created), ENABLED (running, or ended and waiting for you if the end date has passed), HALTED (stopped early), PROMOTED (applied to the original campaign), GRADUATED (turned into its own campaign), REMOVED.

## What the email shows

Sent when `EMAIL` is set and something is flagged or changed. "Since the last run" lists experiments that ended, are new or changed status. "Experiments to look at" lists each flagged experiment with its flags. With `EMAIL_FLAGS_EVERY_RUN = false` the email goes out only when something changed. The first run only saves the state, so it never reports changes. No email when nothing is flagged and nothing changed; the Logs still show "OK".

## When an experiment is flagged

1. **Ended, not applied yet:** open Campaigns > Experiments, look at the scorecard, and decide. If the treatment won, click **Apply** (to the original campaign, or as a new campaign). If it lost or showed nothing, click **End**. Leaving it open helps nobody: the result goes stale while the account moves on.
2. **Treatment still spends after the end date:** the treatment campaign kept running. Check its status in the Campaigns list; an experiment that has ended should not keep spending. If it does, end the experiment or pause the treatment campaign by hand.
3. **Too little data so far:** do nothing. Wait until both campaigns pass the thresholds. Ending a test early on a lucky week is the most common way to apply a change that does not work.
4. **Ended early (HALTED):** someone stopped it. If the result was clear, apply it; if it was stopped because results looked bad, that is a decision too: note why and leave it.
5. **Promotion FAILED:** the changes were not copied to the original campaign. Check the original campaign's settings against the treatment and try Apply again, or copy the change by hand.
6. **"Likely real" or Google p-value under 0.05, and the experiment ended:** that is the case for Apply, as long as the difference goes the way you want on the metric you care about (cost per conversion or ROAS, not only clicks).

## Limits

- One account. The leader's version below loops through up to 50 accounts in a manager account; this one runs in the account you paste it into.
- The numbers come from the arm campaigns' own stats over the experiment's dates, so they match the Campaigns table, not always the scorecard. Google's scorecard uses full days only and its own statistics.
- An arm without a campaign in the API (an experiment still in SETUP, or a type that tests inside one campaign) has nothing to read. It is listed with its status and dates, without numbers.
- A trial campaign that was removed after the experiment still has stats; one you can no longer read shows up as "campaign" plus its ID.
- Google's p-values are only what the API returns. Not every experiment type gets them, and the script does not ask for a date range on them; on a very new experiment they may be empty.
- Conversions are counted on the click date, so the last days of a running experiment can still grow.
- "Status changed" needs a previous run in the same spreadsheet. Changes between two runs are seen once; the script does not keep a full history.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `experiment.resource_name` (ID taken from it), `experiment.name` | [experiment fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment) | "Experiment resource names have the form: customers/{customer_id}/experiments/{experiment_id}" |
| `experiment.type` (SEARCH_CUSTOM, SEARCH_AUTOMATED_BIDDING_STRATEGY, ADOPT_BROAD_MATCH_KEYWORDS, PMAX_REPLACEMENT_SHOPPING and more) | [experiment fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment) | "Required. The product/feature that uses this experiment." |
| `experiment.status`, values ENABLED, GRADUATED, HALTED, INITIATED, PROMOTED, REMOVED, SETUP | [experiment fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment) | "The Advertiser-chosen status of this experiment." |
| What each status means | [ExperimentStatus, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/ExperimentStatusEnum.ExperimentStatus) | "HALTED The experiment has been halted."; "PROMOTED The experiment will be promoted out of experimental status." |
| `experiment.start_date`, `experiment.end_date` | [experiment fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment) | "the experiment ends at the end of the specified date in the customer's time zone. Format: YYYY-MM-DD" |
| `experiment.promote_status`, values NOT_STARTED, IN_PROGRESS, COMPLETED, COMPLETED_WITH_WARNING, FAILED | [experiment fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment) | "Output only. The status of the experiment promotion process." |
| `metrics.conversions_absolute_change_p_value`, `metrics.cost_per_conversion_p_value` on `experiment` | [experiment fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment) | "Say if the p-value is 0.03, that means the probability of observing the data, if the experiment has no effect on cost per conversion, is 3%." |
| `experiment_arm.experiment`, `experiment_arm.name`, `experiment_arm.control` | [experiment_arm fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment_arm) | "A control arm is the arm against which the other arms are compared." |
| `experiment_arm.traffic_split` | [experiment_arm fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment_arm) | "The value should be between 1 and 100 and must total 100 between the two trial arms." |
| `experiment_arm.campaigns`, `experiment_arm.in_design_campaigns` | [experiment_arm fields, v26](https://developers.google.com/google-ads/api/fields/v26/experiment_arm) | "List of campaigns in the trial arm. The max length is one."; "The in design campaigns in the treatment experiment arm." |
| `campaign.resource_name`, `campaign.name`, `campaign.id` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Campaign resource names have the form: customers/{customer_id}/campaigns/{campaign_id}" |
| `metrics.impressions`, `metrics.clicks`, `metrics.cost_micros`, `metrics.conversions`, `metrics.conversions_value`, `segments.date` on `campaign` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | cost_micros: "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| Scorecard, Apply or End, "--" when there is too little data | [Monitor your experiments](https://support.google.com/google-ads/answer/6318747?hl=en) | make an informed decision "whether to end your experiment, apply it to the original campaign, or use it to create a new campaign" |
| How Google computes significance | [The statistical methodology behind experiments](https://support.google.com/google-ads/answer/9232676?hl=en) | "Jackknife resampling is applied to bucketed data"; "Two-tailed significance testing" |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `Range.getValues`, `Range.setBackground`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Leader's version | [Keep track of campaign experiments, adsscripts.com](https://adsscripts.com/scripts/google-ads-scripts/keep-track-of-campaign-experiments) | manager-account script (based on an Optmyzr script, last update 16-10-2022): control against experiment for conversions, clicks, impressions, cost, conversion rate, CTR and CPC, with z-scores for conversion rate and CTR, in one sheet for up to 50 accounts. It uses the older `AdsApp.experiments()` interface, skips Manual CPC experiments, raw totals are not scaled to the split, and it has no flags and no email |

All queries ran read-only on one real Google Ads account through the API on 31 December 2026, with the script's filters. The account has **0 experiments**: the experiment query (without and with removed ones) returned 0 rows, the experiment_arm query 0 rows, the p-value query on `experiment` 0 rows, and all 31 campaigns that are not removed have `campaign.experiment_type` BASE. So the queries were checked for syntax only: the campaign name query by resource name returned 2 rows (Brand / DE and Brand / AT), and the stats query shape (`campaign.id IN (...)`, `segments.date BETWEEN`) returned 58 daily rows for those two campaigns from 1 to 30 December. On that account the script writes one line, "No experiments in this account", and sends no email.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node, test data in USD): a healthy running experiment (40 days, 60 and 64 conversions) and one already applied, state equal to the last run → conversions +6.7%, cost per conversion -10.9%, ROAS +19.3%, our test "Could be chance (z = 0.36)", Google p-value 0.41 shown, no email; three problem experiments with the p-value query failing → ended 10 days ago and not applied, treatment spent 225 after the end date, conversion rate +60% "Likely real (z = 2.7)", a 70/30 experiment after 11 days marked "too little data" with clicks scaled to 0%, a HALTED experiment with promotion FAILED, three changes since the last run (one ended, two status changes), p-value columns "not returned", 1 email and 3 red lines; edge cases → no experiments at all (one line, no email), an experiment in SETUP with an in-design campaign shown by ID, a removed experiment listed with `INCLUDE_REMOVED`, a Brand experiment left out by the name filter, first run saving the state without change notices, no `EMAIL`. Not yet run inside Google Ads Scripts itself.
