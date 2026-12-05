---
title: Publish aur share: Power BI Service, refresh aur safe sharing
type: text
minutes: 13
free: false
---
===hi===
## S – Story: galat link, galat logon tak
Ek company mein ek analyst ne report "Publish to web" se share kar di taaki manager phone pe dekh sake. Woh link internet pe kisi ke bhi haath lag sakta tha, aur report mein customers ke naam the. IT team ne link turant band kiya. Sahi tareeka tha: workspace mein share karna, sirf sahi logon ke saath.

**Is lesson ke baad aap report Power BI Service pe publish karoge, refresh ka tareeka samjhoge, aur jaanoge ki kis data ko kaise share karna safe hai.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "happy", "say": "Report ban gayi! Ab sabko link bhej deti hoon."},
  {"character": "guru", "mood": "explaining", "say": "Ruko. Pehle socho: data kiska hai, aur kise dikhna chahiye?"},
  {"character": "priya", "mood": "surprised", "say": "Link toh link hai na?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Ek link sirf team ke liye, ek poori duniya ke liye. Farak samjho."}
 ]
}
```

## A – Analogy: ghar ki chaabi
Ghar ki chaabi parivaar ko dete ho, sadak pe nahi latkaate. "Share with people" parivaar ko chaabi dena hai; "Publish to web" chaabi sadak pe latkaana.

## M – Chunk 1: Desktop se Service tak
```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "d", "label": "Power BI Desktop (.pbix)", "kind": "start"},
  {"id": "p", "label": "Home → Publish"},
  {"id": "w", "label": "Workspace (Power BI Service)"},
  {"id": "s", "label": "Report + semantic model"},
  {"id": "v", "label": "Browser / phone app pe dekho", "kind": "end"}
 ],
 "edges": [
  {"from": "d", "to": "p"},
  {"from": "p", "to": "w"},
  {"from": "w", "to": "s"},
  {"from": "s", "to": "v"}
 ]
}
```

- Power BI Service (app.powerbi.com) mein sign-in ke liye aam taur pe **work ya school email** chahiye; personal Gmail jaise accounts se sign-up nahi hota.
- Publish karne pe do cheezein jaati hain: **report** (visuals) aur **semantic model** (data + measures).
- Doosron ke saath share karne ke liye license chahiye hota hai (company ka plan). Apne organisation ke IT/admin se poocho ki aapke paas kya hai.

## M – Chunk 2: Refresh
| Data kahan hai | Refresh kaise |
|---|---|
| Excel/CSV OneDrive ya SharePoint pe | Service khud file se sync kar sakti hai |
| Aapke laptop ya office server pe | **On-premises data gateway** chahiye scheduled refresh ke liye |
| Cloud database / online source | Credentials daal ke scheduled refresh |

Semantic model → Settings → **Scheduled refresh** mein time set karo (jaise roz subah 7 baje). Refresh fail ho toh email aata hai; wahi pehle check karo.

## M – Chunk 3: Safe sharing
| Tareeka | Kaun dekh sakta hai | Kab use karein |
|---|---|---|
| Workspace access / Share | Sirf jinhe aap add karo | Company ka asli data |
| App | Ek group ke liye taiyaar package | Badi team ko poori report set |
| Export PDF / PowerPoint | Jinko file bhejo | Meeting, email summary |
| **Publish to web** | **Internet pe koi bhi** | Sirf public ya sample data (portfolio) |

```callout
{
 "kind": "warning",
 "title": "Publish to web = public",
 "body": "Publish to web ka link koi bhi khol sakta hai, search mein bhi aa sakta hai. Company ya customers ka data kabhi isse share mat karo. Kai companies mein admin ise band rakhte hain. Portfolio ke liye sirf public/sample data use karo."
}
```

**Row-level security (RLS):** ek hi report mein North manager sirf North ka data dekhe. Modeling → Manage roles → filter jaise `[Region] = "North"`. Bade setup mein kaam aata hai; abhi naam yaad rakho.

## H – Haath se karo
**Worked example (portfolio).** Public sample sales data se dashboard banaya → My workspace mein publish → Publish to web (kyunki data public sample hai) → link LinkedIn aur resume pe. Saath mein .pbix file aur PDF export bhi rakhi, agar interviewer ke paas link na khule.

**Aapki baari.**
1. Apni report ka PDF export banao (File → Export → PDF).
2. Agar work/school account hai toh My workspace mein publish karo aur phone app pe kholo.
3. Ek "sharing plan" likho: is report ka data public hai ya private, aur kaise share karoge.

## J – Summary
- Publish = report + semantic model Service mein jaate hain.
- Local files ke scheduled refresh ke liye gateway; OneDrive/SharePoint files aasaan.
- Company data: workspace/app sharing. Publish to web sirf public data.
- RLS se ek report, alag log, alag data.
## O – Aage kya
Agla: **Capstone project**, ek poora dashboard jo aap interview mein dikha sako. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: the wrong link to the wrong people
At one company an analyst shared a report using "Publish to web" so the manager could see it on his phone. Anyone on the internet could have found that link, and the report had customer names. IT shut the link down immediately. The right way was to share inside a workspace, only with the right people.

**After this lesson you'll publish a report to Power BI Service, understand how refresh works, and know how to share different kinds of data safely.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "happy", "say": "The report's done! I'll send everyone the link."},
  {"character": "guru", "mood": "explaining", "say": "Wait. First think: whose data is this, and who should see it?"},
  {"character": "priya", "mood": "surprised", "say": "A link is just a link, isn't it?"},
  {"character": "guru", "mood": "explaining", "say": "No. One link is for your team, another is for the whole world. Know the difference."}
 ]
}
```

## A – Analogy: your house key
You give your house key to family, you don't hang it on the street. "Share with people" is giving family a key; "Publish to web" is hanging it on the street.

## M – Chunk 1: From Desktop to Service
```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "d", "label": "Power BI Desktop (.pbix)", "kind": "start"},
  {"id": "p", "label": "Home → Publish"},
  {"id": "w", "label": "Workspace (Power BI Service)"},
  {"id": "s", "label": "Report + semantic model"},
  {"id": "v", "label": "View in browser / phone app", "kind": "end"}
 ],
 "edges": [
  {"from": "d", "to": "p"},
  {"from": "p", "to": "w"},
  {"from": "w", "to": "s"},
  {"from": "s", "to": "v"}
 ]
}
```

- Signing in to Power BI Service (app.powerbi.com) usually needs a **work or school email**; personal accounts like Gmail can't sign up.
- Publishing sends two things: the **report** (visuals) and the **semantic model** (data + measures).
- Sharing with others needs a licence (your company's plan). Ask your organisation's IT/admin what you have.

## M – Chunk 2: Refresh
| Where the data is | How refresh works |
|---|---|
| Excel/CSV on OneDrive or SharePoint | The Service can sync from the file |
| On your laptop or an office server | Needs an **on-premises data gateway** for scheduled refresh |
| Cloud database / online source | Scheduled refresh with credentials |

Set a time in Semantic model → Settings → **Scheduled refresh** (e.g. every morning at 7). If a refresh fails you get an email; check that first.

## M – Chunk 3: Safe sharing
| Method | Who can see it | When to use |
|---|---|---|
| Workspace access / Share | Only people you add | Real company data |
| App | A packaged set for a group | Giving a big team a full report set |
| Export PDF / PowerPoint | Whoever gets the file | Meetings, email summaries |
| **Publish to web** | **Anyone on the internet** | Only public or sample data (portfolio) |

```callout
{
 "kind": "warning",
 "title": "Publish to web = public",
 "body": "Anyone can open a Publish to web link, and it can even show up in search. Never share company or customer data this way. Many companies have admins switch it off. For a portfolio, use only public/sample data."
}
```

**Row-level security (RLS):** in one report, the North manager sees only North's data. Modeling → Manage roles → a filter like `[Region] = "North"`. Useful in larger setups; for now, remember the name.

## H – Hands-on
**Worked example (portfolio).** Built a dashboard from public sample sales data → published to My workspace → Publish to web (because the data is a public sample) → link on LinkedIn and the resume. Also kept the .pbix file and a PDF export in case the interviewer can't open the link.

**Your turn.**
1. Export your report to PDF (File → Export → PDF).
2. If you have a work/school account, publish to My workspace and open it in the phone app.
3. Write a "sharing plan": is this report's data public or private, and how will you share it?

## J – Summary
- Publish = the report + semantic model go to the Service.
- Scheduled refresh of local files needs a gateway; OneDrive/SharePoint files are easier.
- Company data: workspace/app sharing. Publish to web for public data only.
- RLS: one report, different people, different data.
## O – What's next
Next: **Capstone project**, a full dashboard you can show in interviews. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Publish + share**

- Desktop → Publish → Workspace (report + semantic model)
- Service sign-in: aam taur pe work/school email
- Local file refresh → gateway; OneDrive/SharePoint → aasaan
- Company data: workspace / app share
- Publish to web = public, sirf sample data
- RLS: role se alag data
===cheat-en===
**Publish + share**

- Desktop → Publish → Workspace (report + semantic model)
- Service sign-in: usually a work/school email
- Local file refresh → gateway; OneDrive/SharePoint → easier
- Company data: workspace / app share
- Publish to web = public, sample data only
- RLS: different data per role
===questions===
Q: Report mein customers ke naam hain. Manager ke saath kaise share karein? || A report has customer names. How do you share it with your manager?
- Publish to web || Publish to web
* Workspace mein sirf manager ko access do || Give only the manager access in the workspace
- LinkedIn pe post karo || Post it on LinkedIn
> Private data sirf jinhe zaroorat hai unke saath, workspace/app se. || Private data goes only to those who need it, via workspace/app.

Q: Excel file aapke laptop pe hai aur roz subah auto refresh chahiye. Kya chahiye? || The Excel file is on your laptop and you want an automatic refresh each morning. What do you need?
* On-premises data gateway (ya file OneDrive/SharePoint pe rakho) || An on-premises data gateway (or keep the file on OneDrive/SharePoint)
- Naya Date table || A new Date table
- Publish to web || Publish to web
> Service aapke laptop tak gateway ke bina nahi pahunch sakti. || The Service can't reach your laptop without a gateway.

Q: Publish to web kab theek hai? || When is Publish to web okay?
- Company ke sales data ke liye || For company sales data
* Public ya sample data wale portfolio project ke liye || For a portfolio project with public or sample data
- HR salary report ke liye || For an HR salary report
> Publish to web ka link koi bhi khol sakta hai. || Anyone can open a Publish to web link.
