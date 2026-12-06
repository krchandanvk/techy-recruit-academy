---
title: Forecasting basics: aage ka andaza
type: text
minutes: 14
free: false
---
===hi===
## S – Story: Diwali ka stock khatam
Ek D2C brand ne Diwali ke liye pichhle mahine ki sales × 1.2 ka stock rakha. Festival mein demand pichhle Diwali jaisi 2.5 guna aayi; 4 din mein stock khatam aur lakhon ki sales chhooti. Seasonality ko samajh ke forecast karte to yeh nuksaan bach jaata.

**Is lesson ke baad aap time series ke hisse (trend, seasonality, noise), naive aur moving average forecast, Excel / Sheets ke FORECAST tools, accuracy (MAPE) aur scenario planning seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Pichhle mahine jitna hi agle mahine bikega."},
  {"character": "guru", "mood": "explaining", "say": "Festival, season aur growth trend ka kya? Pattern dekho."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab future pakka pata chal jaayega?"},
  {"character": "guru", "mood": "happy", "say": "Pakka nahi. Ek range aur scenarios, taaki taiyari ho."}
 ]
}
```

## A – Analogy: mausam ka andaza
Weather forecast 100% sahi nahi hota, par "70% baarish ki sambhavna" se aap chhata le jaate ho. Business forecast bhi yahi hai: pakka nahi, par behtar taiyari.

## M – Chunk 1: Time series ke hisse
```mindmap
{
 "center": "Sales = ?",
 "branches": [
  {"label": "Trend", "children": ["Lambe samay ki disha", "Har saal +20%"]},
  {"label": "Seasonality", "children": ["Har saal / hafte repeat", "Diwali, weekend"]},
  {"label": "Events", "children": ["Sale, campaign", "Stock-out"]},
  {"label": "Noise", "children": ["Random utaar-chadhaav"]}
 ]
}
```
Pehla kadam hamesha: data ka **line chart** banao aur pattern dekho.

## M – Chunk 2: Simple forecasting methods
| Method | Kaise | Kab theek |
|---|---|---|
| Naive | Agla = pichhla | Stable data, baseline |
| Seasonal naive | Agla Diwali = pichhla Diwali (× growth) | Strong seasonality |
| Moving average | Pichhle 3 / 6 mahine ka average | Noise smooth karna |
| Linear trend | Seedhi line fit (Excel TREND / FORECAST.LINEAR) | Steady growth |
| Exponential smoothing | Haal ke data ko zyada weight (Excel FORECAST.ETS) | Trend + seasonality |

Excel / Google Sheets: data select → **Forecast Sheet** (Excel) ya `FORECAST.ETS(target_date, values, dates)`. Python mein `statsmodels` (ExponentialSmoothing) ya Prophet.

## M – Chunk 3: Accuracy aur backtesting
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Data ko do hisson mein: train (pehle 18 mahine) + test (aakhri 6)", "kind": "start"},
  {"id": "b", "label": "Train se forecast banao"},
  {"id": "c", "label": "Test ke asli numbers se tulna"},
  {"id": "d", "label": "MAPE / MAE nikaalo, methods compare karo", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```
**MAPE** = |asli − forecast| / asli ka average, % mein. 10% MAPE = forecast average 10% door. Hamesha naive baseline se tulna karo: fancy method naive se behtar nahi to kaam ka nahi.

## M – Chunk 4: Scenario planning
| Scenario | Assumption | Diwali forecast |
|---|---|---|
| Conservative | Growth 10%, ad budget same | ₹1.8 Cr |
| Base | Growth 25%, pichhle saal jaisa season | ₹2.2 Cr |
| Optimistic | Growth 40%, naya influencer campaign | ₹2.7 Cr |

Stock base pe, aur optimistic ke liye supplier ke saath backup plan. Forecast ke saath **assumptions** hamesha likho.

```callout
{
 "kind": "remember",
 "title": "Forecast ek number nahi, range hai",
 "body": "Management ko 'agle mahine ₹50 L' ki jagah 'base ₹50 L, range ₹44-56 L' batao, aur kis assumption pe tika hai. Har mahine asli vs forecast check karo aur model update karo."
}
```

## H – Haath se karo
**Worked example.** 24 mahine ki sales Sheets mein. Column C: 3-month moving average. Column D: `=FORECAST.ETS(A26, B2:B25, A2:A25)` agle mahine ke liye. Aakhri 6 mahine ko test rakh ke MAPE nikaala: naive 18%, moving average 14%, ETS 9% → ETS chuna.

**Aapki baari.**
1. Kaggle / data.gov.in se ek monthly time series lo (sales, rainfall, footfall).
2. Line chart banao aur trend aur seasonality pehchano.
3. Naive, moving average aur FORECAST.ETS se agle 3 mahine ka forecast banao.
4. Backtest karke MAPE compare karo aur 3 scenarios ki table banao.

## J – Summary
- Time series = trend + seasonality + events + noise; pehle line chart.
- Methods: naive, seasonal naive, moving average, linear trend, exponential smoothing (ETS).
- Backtest + MAPE; naive baseline se tulna.
- Forecast = range + assumptions + scenarios; har mahine update.
## O – Aage kya
Agla module: **Case studies**.
===en===
## S – Story: out of stock at Diwali
A D2C brand stocked up for Diwali at last month's sales × 1.2. During the festival, demand came in at 2.5 times, like the previous Diwali; stock ran out in 4 days and lakhs in sales were lost. A forecast that understood seasonality would have prevented this.

**After this lesson you'll understand the parts of a time series (trend, seasonality, noise), naive and moving-average forecasts, Excel / Sheets forecasting tools, accuracy (MAPE) and scenario planning.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Next month will sell the same as last month."},
  {"character": "guru", "mood": "explaining", "say": "What about festivals, seasons and the growth trend? Look at the pattern."},
  {"character": "chintu", "mood": "surprised", "say": "So we'll know the future for sure?"},
  {"character": "guru", "mood": "happy", "say": "Not for sure. A range and scenarios, so we're prepared."}
 ]
}
```

## A – Analogy: a weather forecast
A weather forecast isn't 100% right, but "70% chance of rain" makes you carry an umbrella. A business forecast is the same: not certain, but better preparation.

## M – Chunk 1: The parts of a time series
```mindmap
{
 "center": "Sales = ?",
 "branches": [
  {"label": "Trend", "children": ["The long-term direction", "+20% a year"]},
  {"label": "Seasonality", "children": ["Repeats every year / week", "Diwali, weekends"]},
  {"label": "Events", "children": ["Sales, campaigns", "Stock-outs"]},
  {"label": "Noise", "children": ["Random ups and downs"]}
 ]
}
```
The first step, always: make a **line chart** of the data and look at the pattern.

## M – Chunk 2: Simple forecasting methods
| Method | How | When it's fine |
|---|---|---|
| Naive | Next = last | Stable data, a baseline |
| Seasonal naive | Next Diwali = last Diwali (× growth) | Strong seasonality |
| Moving average | The average of the last 3 / 6 months | Smoothing noise |
| Linear trend | Fit a straight line (Excel TREND / FORECAST.LINEAR) | Steady growth |
| Exponential smoothing | More weight on recent data (Excel FORECAST.ETS) | Trend + seasonality |

Excel / Google Sheets: select the data → **Forecast Sheet** (Excel) or `FORECAST.ETS(target_date, values, dates)`. In Python, `statsmodels` (ExponentialSmoothing) or Prophet.

## M – Chunk 3: Accuracy and backtesting
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Split the data: train (first 18 months) + test (last 6)", "kind": "start"},
  {"id": "b", "label": "Forecast from the training part"},
  {"id": "c", "label": "Compare with the actual test numbers"},
  {"id": "d", "label": "Compute MAPE / MAE, compare methods", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```
**MAPE** = the average of |actual − forecast| / actual, as a %. 10% MAPE = the forecast is off by 10% on average. Always compare against a naive baseline: a fancy method that doesn't beat naive isn't useful.

## M – Chunk 4: Scenario planning
| Scenario | Assumption | Diwali forecast |
|---|---|---|
| Conservative | 10% growth, same ad budget | ₹1.8 Cr |
| Base | 25% growth, a season like last year's | ₹2.2 Cr |
| Optimistic | 40% growth, a new influencer campaign | ₹2.7 Cr |

Stock for the base case, with a backup plan with suppliers for the optimistic one. Always write down the **assumptions** behind a forecast.

```callout
{
 "kind": "remember",
 "title": "A forecast is a range, not a number",
 "body": "Tell management 'base ₹50 L, range ₹44-56 L' instead of 'next month ₹50 L', and which assumptions it rests on. Every month, check actual vs forecast and update the model."
}
```

## H – Hands-on
**Worked example.** 24 months of sales in Sheets. Column C: a 3-month moving average. Column D: `=FORECAST.ETS(A26, B2:B25, A2:A25)` for next month. Holding out the last 6 months as a test, the MAPEs were: naive 18%, moving average 14%, ETS 9% → ETS chosen.

**Your turn.**
1. Take a monthly time series from Kaggle / data.gov.in (sales, rainfall, footfall).
2. Make a line chart and identify the trend and seasonality.
3. Forecast the next 3 months with naive, moving average and FORECAST.ETS.
4. Backtest and compare MAPEs, and build a 3-scenario table.

## J – Summary
- Time series = trend + seasonality + events + noise; start with a line chart.
- Methods: naive, seasonal naive, moving average, linear trend, exponential smoothing (ETS).
- Backtest + MAPE; compare against a naive baseline.
- Forecast = range + assumptions + scenarios; update monthly.
## O – What's next
Next module: **Case studies**.
===cheat-hi===
**Forecasting**

- Trend + Seasonality + Events + Noise
- Naive · Seasonal naive · Moving avg · Trend · ETS
- Sheets: FORECAST.ETS · Excel: Forecast Sheet
- Backtest → MAPE · naive baseline se tulna
- Range + assumptions + 3 scenarios
===cheat-en===
**Forecasting**

- Trend + Seasonality + Events + Noise
- Naive · Seasonal naive · Moving avg · Trend · ETS
- Sheets: FORECAST.ETS · Excel: Forecast Sheet
- Backtest → MAPE · compare with a naive baseline
- Range + assumptions + 3 scenarios
===questions===
Q: Har saal Diwali pe sales ka uchaal kya hai? || The sales spike at every Diwali is what?
- Trend || Trend
* Seasonality || Seasonality
- Noise || Noise
> Har saal repeat hone wala pattern seasonality hai. || A pattern that repeats every year is seasonality.

Q: Forecast accuracy check karne ka sahi tareeka? || The right way to check forecast accuracy?
* Aakhri kuch mahine test mein rakho, forecast se tulna (MAPE) || Hold out the last few months as a test and compare with the forecast (MAPE)
- Jo forecast sundar lage use chuno || Choose the forecast that looks nicest
- Sirf training data pe check || Check only on the training data
> Backtesting unseen period pe accuracy batata hai. || Backtesting shows accuracy on an unseen period.

Q: Management ko forecast kaise dena chahiye? || How should a forecast be given to management?
- Ek pakka number || One certain number
* Range + assumptions + scenarios || A range + assumptions + scenarios
- Bina assumptions || Without assumptions
> Future pakka nahi; range aur scenarios se taiyari hoti hai. || The future isn't certain; ranges and scenarios enable preparation.
