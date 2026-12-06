---
title: A/B testing: andaze ki jagah experiment
type: text
minutes: 14
free: false
---
===hi===
## S – Story: HiPPO ka faisla
Ek meeting mein sabse senior insaan (HiPPO: Highest Paid Person's Opinion) ne kaha: "Checkout button laal karo, zyada click honge." Analyst ne kaha: "2 hafte A/B test kar lein?" Test mein laal button pe conversion thoda kam nikla. Bina test ke company ek galat faisla puri website pe laga deti.

**Is lesson ke baad aap A/B test ka design (hypothesis, metric, randomisation), sample size aur duration, results padhna (significance, confidence interval), aur common galtiyan (peeking, multiple metrics) seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Boss ko laal button pasand hai, laga dete hain."},
  {"character": "guru", "mood": "explaining", "say": "Pasand vs data. Aadhe users ko purana, aadhon ko naya dikhao."},
  {"character": "chintu", "mood": "surprised", "say": "Aur 2 din mein result dekh lein?"},
  {"character": "guru", "mood": "happy", "say": "Nahi! Pehle se tay sample aur din tak ruko, warna jhootha winner."}
 ]
}
```

## A – Analogy: do khet, do khaad
Kisaan ek khet ke do barabar hisse karta hai: ek mein purani khaad, ek mein nayi. Mitti, paani, mausam same. Fasal mein farak aaya to khaad ki wajah se. A/B test yahi hai: sirf ek cheez badlo, baaki same.

## M – Chunk 1: Test design
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Hypothesis: 'Free delivery badge se conversion badhegi'", "kind": "start"},
  {"id": "b", "label": "Primary metric: checkout conversion %"},
  {"id": "c", "label": "Guardrail metrics: AOV, returns, page speed"},
  {"id": "d", "label": "Randomly users ko A (control) / B (variant) mein baanto"},
  {"id": "e", "label": "Sample size aur duration pehle tay karo"},
  {"id": "f", "label": "Test chalao → analyse → decide", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Sample size aur duration
- Chhota farak pakadne ke liye zyada users chahiye. 3% conversion pe 10% relative uplift (3.0% → 3.3%) pakadne ke liye har group mein lagbhag 50,000 visitors lag sakte hain.
- Online sample size calculator use karo: baseline rate, minimum detectable effect, 95% confidence, 80% power daalo.
- Kam se kam **1-2 poore hafte** chalao (weekday / weekend ka farak cover ho).
- Traffic kam ho to bade badlav test karo (chhote button colour nahi).

## M – Chunk 3: Result padhna
| Group | Visitors | Purchases | Conversion |
|---|---|---|---|
| A (control) | 50,000 | 1,500 | 3.00% |
| B (variant) | 50,000 | 1,650 | 3.30% |

- **Relative uplift:** (3.30 − 3.00) / 3.00 = **+10%**.
- **p-value < 0.05** → farak kismat ki wajah se hone ki sambhavna kam (statistically significant).
- **Confidence interval** (jaise uplift +3% se +17%): sach kahan tak ho sakta hai. Interval 0 ko cross kare to pakka nahi.
- **Practical significance:** +0.3% conversion se kitna revenue aayega, aur badlav ka kharcha kitna?

```python
from statsmodels.stats.proportion import proportions_ztest
stat, p = proportions_ztest([1650, 1500], [50000, 50000])
print(round(p, 4))
```

## M – Chunk 4: Common galtiyan
```mindmap
{
 "center": "A/B test ki galtiyan",
 "branches": [
  {"label": "Peeking", "children": ["Roz dekh ke jaldi rokna", "Jhootha winner"]},
  {"label": "Bahut metrics", "children": ["20 metrics mein 1 kismat se 'significant'", "Ek primary metric"]},
  {"label": "Galat split", "children": ["Random nahi", "Ek user dono version dekhe"]},
  {"label": "Context", "children": ["Sale / festival ka week", "Novelty effect"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Ethics aur trust",
 "body": "Users ko nuksaan pahunchane wale test (jaise chhupi fees, galat jaankari) mat karo. Price testing mein legal aur brand team se poochho. Har test ka result, 'nahi chala' wale bhi, documentation mein likho: haare hue test bhi seekh hain."
}
```

## H – Haath se karo
**Worked example.** Email subject test: A "New arrivals" vs B "Aapke liye 3 naye picks, Priya". 20,000 users each, open rate A 18.0%, B 21.0% (+16.7% relative), p < 0.001. Decision: B jeeta; agla test personalised content pe.

**Aapki baari.**
1. Kisi app / website ke liye 3 A/B test ideas likho: hypothesis, primary aur guardrail metric.
2. Online calculator se ek test ka sample size nikaalo (baseline 5%, MDE 10%).
3. Upar ki table jaisa dummy result banao aur z-test (Python ya online) se p-value nikaalo.
4. Ek page ka test plan likho.

## J – Summary
- Hypothesis, primary + guardrail metrics, random split, ek cheez badlo.
- Sample size pehle tay; 1-2 poore hafte.
- Uplift, p-value, confidence interval, practical significance.
- Peeking, bahut metrics, galat split, festival weeks se bacho; ethics.
## O – Aage kya
Agla module: **Forecasting basics**.
===en===
## S – Story: the HiPPO's decision
In a meeting the most senior person (the HiPPO: Highest Paid Person's Opinion) said: "Make the checkout button red; it'll get more clicks." The analyst said: "Shall we run a 2-week A/B test?" In the test the red button converted slightly worse. Without the test, the company would have rolled a wrong decision out across the whole website.

**After this lesson you'll be able to design an A/B test (hypothesis, metric, randomisation), set sample size and duration, read results (significance, confidence intervals), and avoid common mistakes (peeking, multiple metrics).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The boss likes the red button, let's just use it."},
  {"character": "guru", "mood": "explaining", "say": "Preference vs data. Show half the users the old one and half the new."},
  {"character": "chintu", "mood": "surprised", "say": "And check the result after 2 days?"},
  {"character": "guru", "mood": "happy", "say": "No! Wait for the sample and days you fixed upfront, or you'll get a false winner."}
 ]
}
```

## A – Analogy: two plots, two fertilisers
A farmer splits a field into two equal halves: old fertiliser in one, new in the other. Same soil, water and weather. If the crop differs, it's down to the fertiliser. An A/B test is just that: change one thing, keep the rest the same.

## M – Chunk 1: Test design
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Hypothesis: 'A free delivery badge will raise conversion'", "kind": "start"},
  {"id": "b", "label": "Primary metric: checkout conversion %"},
  {"id": "c", "label": "Guardrail metrics: AOV, returns, page speed"},
  {"id": "d", "label": "Randomly split users into A (control) / B (variant)"},
  {"id": "e", "label": "Fix the sample size and duration upfront"},
  {"id": "f", "label": "Run the test → analyse → decide", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Sample size and duration
- Detecting a small difference needs more users. To detect a 10% relative uplift at 3% conversion (3.0% → 3.3%) you may need roughly 50,000 visitors per group.
- Use an online sample-size calculator: enter the baseline rate, minimum detectable effect, 95% confidence and 80% power.
- Run for at least **1-2 full weeks** (to cover weekday / weekend differences).
- With low traffic, test bigger changes (not small button colours).

## M – Chunk 3: Reading the result
| Group | Visitors | Purchases | Conversion |
|---|---|---|---|
| A (control) | 50,000 | 1,500 | 3.00% |
| B (variant) | 50,000 | 1,650 | 3.30% |

- **Relative uplift:** (3.30 − 3.00) / 3.00 = **+10%**.
- **p-value < 0.05** → the difference is unlikely to be due to luck (statistically significant).
- **Confidence interval** (say, an uplift of +3% to +17%): the range where the truth likely lies. If the interval crosses 0, it's not conclusive.
- **Practical significance:** how much revenue does +0.3% conversion bring, and what does the change cost?

```python
from statsmodels.stats.proportion import proportions_ztest
stat, p = proportions_ztest([1650, 1500], [50000, 50000])
print(round(p, 4))
```

## M – Chunk 4: Common mistakes
```mindmap
{
 "center": "A/B test mistakes",
 "branches": [
  {"label": "Peeking", "children": ["Checking daily and stopping early", "A false winner"]},
  {"label": "Too many metrics", "children": ["1 in 20 'significant' by luck", "One primary metric"]},
  {"label": "Bad split", "children": ["Not random", "One user sees both versions"]},
  {"label": "Context", "children": ["A sale / festival week", "Novelty effect"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Ethics and trust",
 "body": "Don't run tests that harm users (like hidden fees or false information). Check with legal and brand teams before price testing. Document every test result, including the ones that 'didn't work': lost tests are lessons too."
}
```

## H – Hands-on
**Worked example.** An email subject test: A "New arrivals" vs B "3 new picks for you, Priya". 20,000 users each; open rate A 18.0%, B 21.0% (+16.7% relative), p < 0.001. Decision: B wins; the next test is on personalised content.

**Your turn.**
1. Write 3 A/B test ideas for an app / website: hypothesis, primary and guardrail metric.
2. Use an online calculator to find a test's sample size (baseline 5%, MDE 10%).
3. Make a dummy result like the table above and get the p-value with a z-test (Python or online).
4. Write a one-page test plan.

## J – Summary
- Hypothesis, primary + guardrail metrics, random split, change one thing.
- Fix the sample size upfront; 1-2 full weeks.
- Uplift, p-value, confidence interval, practical significance.
- Avoid peeking, too many metrics, bad splits and festival weeks; ethics.
## O – What's next
Next module: **Forecasting basics**.
===cheat-hi===
**A/B testing**

- Hypothesis → primary metric + guardrails → random split
- Sample size pehle · 1-2 poore hafte
- Uplift % · p < 0.05 · confidence interval
- No peeking · ek primary metric
- Practical impact bhi dekho
===cheat-en===
**A/B testing**

- Hypothesis → primary metric + guardrails → random split
- Sample size upfront · 1-2 full weeks
- Uplift % · p < 0.05 · confidence interval
- No peeking · one primary metric
- Check practical impact too
===questions===
Q: A: 4.0%, B: 4.4% conversion. Relative uplift? || A: 4.0%, B: 4.4% conversion. Relative uplift?
- 0.4% || 0.4%
* 10% || 10%
- 44% || 44%
> (4.4 − 4.0) / 4.0 = 0.10 = 10%. || (4.4 − 4.0) / 4.0 = 0.10 = 10%.

Q: Test ke teesre din B aage dikha. Rok dein? || On day 3 of the test, B looks ahead. Should you stop?
* Nahi, pehle se tay sample / duration tak chalao || No, run until the sample / duration fixed upfront
- Haan, B jeet gaya || Yes, B has won
- A ko band kar do || Switch A off
> Jaldi rokna (peeking) jhootha winner deta hai. || Stopping early (peeking) gives false winners.

Q: Guardrail metric kya hai? || What is a guardrail metric?
- Sirf ek sundar chart || Just a pretty chart
* Woh metric jo bigadna nahi chahiye (jaise returns, AOV) || A metric that must not get worse (like returns, AOV)
- Test ka naam || The test's name
> Primary metric badhe par guardrail bigde to badlav sahi nahi. || If the primary metric rises but a guardrail worsens, the change isn't right.
