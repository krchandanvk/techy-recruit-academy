---
title: Inventory: stock items, units, godowns aur stock reports
type: text
minutes: 14
free: false
---
===hi===
## S – Story: register mein 50, godown mein 32
Ek electronics dealer ke Tally mein 50 LED TV dikh rahe the, godown mein gine toh 32. Wajah: kuch sales cash memo pe hui jo Tally mein "accounting invoice" se daali gayi (stock kam hi nahi hua), aur kuch maal doosre godown bheja par entry nahi hui. Inventory sahi tabhi hoti hai jab **har maal ki aawajahi item ke saath** entry ho.

**Is lesson ke baad aap stock groups, units, stock items aur godowns bana paoge, aur stock summary aur movement reports padh paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Tally mein stock kaise track hota hai?"},
  {"character": "guru", "mood": "explaining", "say": "Har cheez ka stock item banao. Kharido toh badhega, becho toh ghatega, apne aap."},
  {"character": "chintu", "mood": "surprised", "say": "Do godown ho toh?"},
  {"character": "guru", "mood": "happy", "say": "Godown feature on karo, har jagah ka stock alag dikhega."}
 ]
}
```

## A – Analogy: kirana dukaan ki copy
Har saaman ka ek page: Parle-G (packet), chawal (kg). Aaya toh plus, gaya toh minus. Do dukaanein hain toh har dukaan ka alag column. Tally ka inventory wahi copy hai, bas apne aap jodta hai.

## M – Chunk 1: Inventory masters
```mindmap
{
 "center": "Inventory masters",
 "branches": [
  {"label": "Stock Group", "children": ["Category: TVs, Fans, Mobiles"]},
  {"label": "Unit", "children": ["Nos, Kg, Box, Ltr", "Compound: Box of 12 Nos"]},
  {"label": "Stock Item", "children": ["Naam, group, unit", "HSN code + GST rate", "Opening qty, rate"]},
  {"label": "Godown", "children": ["Location: Main, Warehouse 2", "F11 se on"]}
 ]
}
```

Banana: Gateway → Create → Stock Group / Unit / Stock Item / Godown.

## M – Chunk 2: Stock ki aawajahi
| Kaam | Voucher |
|---|---|
| Maal kharida | Purchase (item invoice) |
| Maal becha | Sales (item invoice) |
| Ek godown se doosre | Stock Journal (Alt+F7) / transfer |
| Kharab/nuksaan | Physical stock ya stock journal (write-off) |
| Ginti ke baad adjust | Physical Stock voucher |

## M – Chunk 3: Reports aur valuation
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Display → Stock Summary (qty, rate, value)", "kind": "start"},
  {"id": "b", "label": "Item pe Enter → monthly movement"},
  {"id": "c", "label": "Godown Summary: location-wise stock"},
  {"id": "d", "label": "Reorder level set karo → kam stock alert", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

**Valuation methods:** Average cost (default aam), FIFO, Last purchase cost. Closing stock ki value Balance Sheet aur P&L dono pe asar daalti hai.

```callout
{
 "kind": "tip",
 "title": "Mahine mein ek baar physical count",
 "body": "Tally ka stock aur godown ki asli ginti match karo. Farq ho toh pehle wajah dhoondho (missing entry, galat unit), phir hi adjust karo."
}
```

## H – Hands-on
**Worked example.** Stock groups: TVs, Fans. Unit: Nos. Items: "LED TV 43 inch" (TVs, HSN, 18%, opening 10 @ ₹22,000), "Ceiling Fan" (Fans, 18%, opening 50 @ ₹1,500). Godowns: Main Shop, Warehouse. Purchase 20 fans, sale 5 TVs, transfer 10 fans Warehouse → Main.

**Aapki baari.**
1. 2 stock groups, 1 unit, 4 stock items aur 2 godowns banao.
2. 2 purchase, 2 sales (item invoice) aur 1 stock transfer karo.
3. Stock Summary aur Godown Summary kholke closing stock likho.

## J – Summary
- Masters: stock group, unit, stock item (HSN, GST), godown.
- Aawajahi: purchase, sales (item invoice), stock journal, physical stock.
- Reports: Stock Summary, item movement, Godown Summary, reorder level.
- Valuation (average, FIFO) closing stock pe asar; monthly physical count.
## O – Aage kya
Agla module: **GST in Tally**: setup, GST invoice aur GSTR reports. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: 50 in the books, 32 in the godown
An electronics dealer's Tally showed 50 LED TVs; the godown count was 32. The causes: some sales on cash memos were entered as "accounting invoices" (so stock never reduced), and some goods moved to another godown with no entry. Inventory is right only when **every movement of goods is entered with the item**.

**After this lesson you'll be able to create stock groups, units, stock items and godowns, and read the stock summary and movement reports.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "How does Tally track stock?"},
  {"character": "guru", "mood": "explaining", "say": "Create a stock item for each product. Buy and it goes up, sell and it goes down, automatically."},
  {"character": "chintu", "mood": "surprised", "say": "What if there are two godowns?"},
  {"character": "guru", "mood": "happy", "say": "Turn on godowns and each location's stock shows separately."}
 ]
}
```

## A – Analogy: a kirana shop notebook
One page per item: Parle-G (packets), rice (kg). In = plus, out = minus. Two shops means a column for each. Tally's inventory is that notebook, adding up by itself.

## M – Chunk 1: Inventory masters
```mindmap
{
 "center": "Inventory masters",
 "branches": [
  {"label": "Stock Group", "children": ["Category: TVs, Fans, Mobiles"]},
  {"label": "Unit", "children": ["Nos, Kg, Box, Ltr", "Compound: Box of 12 Nos"]},
  {"label": "Stock Item", "children": ["Name, group, unit", "HSN code + GST rate", "Opening qty, rate"]},
  {"label": "Godown", "children": ["Location: Main, Warehouse 2", "Turned on with F11"]}
 ]
}
```

To create: Gateway → Create → Stock Group / Unit / Stock Item / Godown.

## M – Chunk 2: Moving stock
| Task | Voucher |
|---|---|
| Goods bought | Purchase (item invoice) |
| Goods sold | Sales (item invoice) |
| One godown to another | Stock Journal (Alt+F7) / transfer |
| Damaged/lost | Physical stock or stock journal (write-off) |
| Adjust after a count | Physical Stock voucher |

## M – Chunk 3: Reports and valuation
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Display → Stock Summary (qty, rate, value)", "kind": "start"},
  {"id": "b", "label": "Enter on an item → monthly movement"},
  {"id": "c", "label": "Godown Summary: stock by location"},
  {"id": "d", "label": "Set reorder levels → low-stock alerts", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

**Valuation methods:** average cost (common default), FIFO, last purchase cost. Closing stock value affects both the Balance Sheet and the P&L.

```callout
{
 "kind": "tip",
 "title": "A physical count once a month",
 "body": "Match Tally's stock with the actual godown count. If they differ, find the cause first (a missing entry, a wrong unit), then adjust."
}
```

## H – Hands-on
**Worked example.** Stock groups: TVs, Fans. Unit: Nos. Items: "LED TV 43 inch" (TVs, HSN, 18%, opening 10 @ ₹22,000), "Ceiling Fan" (Fans, 18%, opening 50 @ ₹1,500). Godowns: Main Shop, Warehouse. Buy 20 fans, sell 5 TVs, transfer 10 fans Warehouse → Main.

**Your turn.**
1. Create 2 stock groups, 1 unit, 4 stock items and 2 godowns.
2. Enter 2 purchases, 2 sales (item invoices) and 1 stock transfer.
3. Open the Stock Summary and Godown Summary and note the closing stock.

## J – Summary
- Masters: stock group, unit, stock item (HSN, GST), godown.
- Movements: purchase, sales (item invoice), stock journal, physical stock.
- Reports: Stock Summary, item movement, Godown Summary, reorder levels.
- Valuation (average, FIFO) affects closing stock; count physically each month.
## O – What's next
Next module: **GST in Tally**: setup, GST invoices and GSTR reports. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Inventory**

- Stock Group · Unit · Stock Item (HSN, GST) · Godown
- Purchase/Sales item invoice = stock update
- Transfer: Stock Journal (Alt+F7)
- Stock Summary · Godown Summary · reorder level
- Valuation: average · FIFO
===cheat-en===
**Inventory**

- Stock Group · Unit · Stock Item (HSN, GST) · Godown
- Purchase/Sales item invoice = stock update
- Transfer: Stock Journal (Alt+F7)
- Stock Summary · Godown Summary · reorder level
- Valuation: average · FIFO
===questions===
Q: Ek godown se doosre godown maal bhejne ki entry? || Which entry records moving goods from one godown to another?
* Stock Journal (transfer) || Stock Journal (transfer)
- Payment voucher || Payment voucher
- Credit note || Credit note
> Transfer mein bikri nahi hoti, sirf location badalti hai. || A transfer isn't a sale; only the location changes.

Q: Sale accounting invoice mode mein daali gayi. Stock pe kya asar? || A sale was entered in accounting invoice mode. What happens to stock?
- Stock kam hoga || Stock decreases
* Stock kam nahi hoga || Stock doesn't decrease
- Stock double hoga || Stock doubles
> Stock tabhi badalta hai jab item ke saath (item invoice) entry ho. || Stock changes only when entered with items (item invoice).

Q: Item-wise qty aur value ek jagah kahan dikhti hai? || Where do you see item-wise quantity and value together?
- Day Book || Day Book
* Stock Summary || Stock Summary
- Cash Book || Cash Book
> Stock Summary closing qty, rate aur value dikhata hai. || The Stock Summary shows closing qty, rate and value.
