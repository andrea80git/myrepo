---
name: "Held Accountable Prototype"
overview: "Build a private-beta-quality Next.js prototype of Held Accountable: a calm, mobile-first financial intelligence app backed by one richly modeled synthetic household, deterministic calculations, and a proactive insight engine that demonstrates every scenario in the brief."
todos:
  - id: "scaffold"
    content: "Scaffold Next.js, TypeScript, Tailwind, and the design tokens, type, and app shell."
    status: in_progress
  - id: "model"
    content: "Build the synthetic household, deterministic calc and projection engine, events, and ranked opportunity catalog."
    status: cancelled
  - id: "onboarding-home"
    content: "Implement onboarding, persisted profile, and the home dashboard driven by the engine."
    status: cancelled
  - id: "twin-insights"
    content: "Implement the digital twin, insight feed, and full six-part insight detail with working actions."
    status: cancelled
  - id: "simulate-forecast"
    content: "Implement the decision simulator and net worth / cash-flow forecast with shared scenario math."
    status: cancelled
  - id: "assistant-alerts-accounts"
    content: "Implement the assistant, notification center, and connected-account management."
    status: cancelled
  - id: "verify"
    content: "Run the app and verify the flagship flows in the browser at mobile and desktop widths."
    status: pending
isProject: false
---

# Held Accountable Prototype

A client-side Next.js app in the empty workspace. No backend, no live bank connections, and no external LLM. Numbers come from a deterministic financial model. Explanations, rankings, and the assistant are composed from that model so every figure can be traced to an assumption.

The product is honest that the household is synthetic and that outputs are planning estimates, not tax, lending, or investment advice.

## The household the product thinks about

One household, lightly personalized in onboarding (name, city, goal emphasis). The financial life is fixed and interconnected so every example in the brief is true of the same person.

**Maya Ellison**, Austin. Partner Jordan. Children 6 and 9. Currently renting is not the story: they live in a modest primary home and own three additional rentals (four properties total) and want a larger primary residence while keeping all four.

- Salary **$100,000**. Family health premium **$1,500/month** ($18,000/year). A comparable role at Northstar pays **$90,000** with employer-paid family medical. Economic compensation improves by **$8,000/year** before taxes: `(100,000 − 18,000)` versus `90,000`. The model also shows 401(k) match, schedule, and tax-adjustment trade-offs beside that headline.
- Jordan’s variable income **$42,000**.
- Cash: checking, a high-yield savings account, and **significant physical cash** sitting against a **7%+ primary mortgage**.
- Investments: taxable brokerage, 401(k), a small crypto sleeve.
- Four properties with distinct equity, rates, and rents, plus a target larger primary home (~$780k).
- Insurance renewals, a high-APR card, an auto loan, a watch and a piece of art, and an upcoming school decision.

External world, dated as current conditions:

- A recent 25 bp rate move (HELOC pricing, refinance math, savings yield).
- County appraisal notices, about +6.5% taxable value across the four properties.
- A homeowner-insurance rate filing, about +11%.
- Employer health-premium trend that makes the job comparison more valuable over two years.

## Four-layer engine

```mermaid
flowchart LR
  events[ExternalEvents] --> decision[DecisionIntelligence]
  markets[MarketData] --> decision
  twin[PersonalTwin] --> decision
  decision --> insights[RankedInsights]
  decision --> simulator[ScenarioSimulator]
  calc[DeterministicMath] --> twin
  calc --> decision
```

Pure TypeScript modules, no hidden state inside the math:

- [lib/model/types.ts](lib/model/types.ts) — twin, scenario, insight, and assumption types.
- [lib/model/household.ts](lib/model/household.ts) — the synthetic twin and market snapshot.
- [lib/model/calc.ts](lib/model/calc.ts) — net worth, amortization, cash flow, LTV, HELOC capacity, cash-out proceeds, opportunity cost, effective compensation, illustrative tax drag.
- [lib/model/project.ts](lib/model/project.ts) — 12-month cash flow and 5- and 10-year net worth under a named scenario. Same engine for “do nothing” and every alternative.
- [lib/model/opportunities.ts](lib/model/opportunities.ts) — evaluates the scenario catalog against the twin and returns ranked insights.
- [lib/model/events.ts](lib/model/events.ts) — maps each external event to the specific assets and liabilities it touches, with a dollar impact.
- [lib/model/assistant.ts](lib/model/assistant.ts) — intent routing over the same functions. Answers are written from calculated results, never from invented figures.

Every insight carries the six answers: what happened, why it matters, how much, options, what doing nothing costs, and when to revisit. Each number has assumptions, a source label (`your accounts`, `market snapshot`, `planning estimate`), a confidence level, and an uncertainty note.

Confidence is high for arithmetic on known balances (cash versus mortgage rate), medium when the result depends on rent, appreciation, or job comparability, and lower when taxes are simplified.

## Scenarios the engine actually runs

Employment. Compare current total compensation with the Northstar offer. Headline is the $8,000 pretax economic gain. Detail shows match, premium trajectory, and take-home after an illustrative effective tax rate.

Primary residence, four strategies, same projection horizon:

- Cash-out refinance on the higher-equity rentals.
- HELOC on available equity, priced off the post-move rate.
- Keep the current home, convert it to a rental, buy the larger house with a defined down payment.
- Wait, and show the five- and ten-year net worth if they do not buy.

Each path reports equity used, monthly cash flow, liquidity left, downside if a rental goes vacant, illustrative tax notes (depreciation and interest are labeled estimates), and net worth at 5 and 10 years.

Idle cash. Physical cash above a user-set emergency reserve (default six months of essential spending) is compared with paying down the 7%+ mortgage, a treasury or high-yield alternative, and inflation drag. The card leads with opportunity cost and the liquidity given up.

External events. Rate move, appraisal, and insurance filing each produce an impact on the affected loans, tax escrow, and premiums, plus the options already in the catalog (refi, HELOC timing, cash deployment, job switch).

Goal emphasis chosen in onboarding reorders the feed. It does not change the math.

## Product surfaces

App Router, all interactive. State lives in a React context and `localStorage`: profile, dismissed and snoozed insights, alert reads, notification threshold, and the last simulator inputs.

- `/` onboarding, five calm steps: welcome, household, what to watch, consent and simulated account linking, then a short reveal of what the twin found. Completing it sets the profile and opens the home dashboard.
- `/home` net worth, a quiet projected path, opportunities, risks, and one decision worth opening. Each card links to its insight.
- `/twin` the digital twin by domain (income, cash, investments, property, insurance, liabilities, spending, alternatives, family, goals). Relationships are called out in place, for example the cash balance sitting against the expensive mortgage. Editing the reserve, goal weights, or holding period recomputes insights.
- `/insights` and `/insights/[id]` ranked feed and the full six-part brief, with actions: open in the simulator, snooze, dismiss, mark reviewed.
- `/simulate` the decision studio. Choosing a decision loads its levers (down payment, reserve months, vacancy, horizon, which property to refinance). The chart and comparison update immediately. “Do nothing” is always one of the columns.
- `/forecast` net worth over ten years, scenario toggle, next-twelve-month cash flow, life-event markers (school, insurance renewal, appraisal).
- `/assistant` thread UI. Suggested prompts match the three mission questions plus the four flagship cases. Replies include the figures, assumptions, and a control that opens the matching simulator setup.
- `/alerts` only items above the user’s impact threshold. Each alert states why it was raised. Snooze, review, and threshold controls work.
- `/accounts` linked institutions, balances, what each connection is used for, and connect or disconnect. Disconnecting an institution removes it from the twin and recomputes net worth, with a clear empty-state explanation. Reconnecting restores the sample connection.

Shell: bottom navigation on small screens, a quiet side rail on desktop. No dead controls and no promotional slots.

## Design

Tailwind with a small token set, custom components, no default component-library look.

- Warm paper background `#F4F1EA`, cards `#FBFAF7`, hairline borders.
- Midnight navy ink `#0C1424`, secondary ink softened, not gray-on-gray.
- Emerald `#1B7F64` only for verified positive deltas. Risks use a muted bronze, not alarm red.
- Display face for the net worth figure and a few headlines (Fraunces). Interface text in a neutral grotesque (Inter).
- One net-worth area chart and simple comparison bars via Recharts, tinted with the same ink and emerald. No rainbow series.
- Generous space, large type for the number that matters, short sentences everywhere else.
- Mobile layout first, then a wide dashboard that does not become a dense admin console.

## Stack and shape

Next.js (App Router), TypeScript, Tailwind, Recharts. Single package at the workspace root.

Key UI files under `app/` and `components/` (shell, metric, insight card, assumption list, chart, assistant transcript). Copy lives next to the model so dollar amounts are never hardcoded in JSX; screens read from the engine.

A persistent, quiet line on the home dashboard states that this is a synthetic household stored only in the browser.

## Verification

After the app runs, exercise it in the browser: finish onboarding, confirm the $8,000 employment result, open the four housing strategies and the cash-versus-mortgage case, trigger an external-event insight, move simulator levers and watch the projection change, ask the assistant the three mission questions, dismiss an alert and disconnect an account, and check a phone-width viewport plus desktop. Fix anything that fails that pass.