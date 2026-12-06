---
title: IAM: users, groups, roles aur policies
type: text
minutes: 14
free: false
---
===hi===
## S – Story: ek leaked key, ₹3 lakh ka bill
Ek fresher developer ne apne code mein AWS access key daal ke GitHub pe public repo push kar diya. Kuch hi ghanton mein kisi ne key utha li aur crypto mining ke liye bade servers chala diye. Mahine ke end mein ₹3 lakh ka bill. Galti thi: (1) user ko "AdministratorAccess" de rakha tha, (2) access key code mein thi, (3) koi budget alert nahi tha. Sahi IAM setup in teeno ko rok deta.

**Is lesson ke baad aap IAM ke users, groups, roles aur policies ka farq samjhoge, aur least privilege ka niyam laga paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Sabko admin de do, kaam jaldi hoga na?"},
  {"character": "guru", "mood": "explaining", "say": "Jaldi bhi hoga aur nuksaan bhi. Har insaan ko utna hi do jitna uske kaam ke liye zaroori hai."},
  {"character": "chintu", "mood": "surprised", "say": "Iska bhi koi naam hai?"},
  {"character": "guru", "mood": "happy", "say": "Haan: least privilege. Security ka pehla niyam."}
 ]
}
```

## A – Analogy: office ka ID card
Office mein har employee ka ID card hai (user). HR team ke cards HR floor kholte hain (group + policy). Bahar se aaya electrician ko kuch ghante ka visitor pass milta hai (role: temporary access). Malik ke paas master key hai (root), jo roz use nahi hoti.

## M – Chunk 1: IAM ke 4 hisse
```mindmap
{
 "center": "IAM",
 "branches": [
  {"label": "User", "children": ["Ek insaan ya app", "Login password / access key", "Long-term credentials"]},
  {"label": "Group", "children": ["Users ka samooh", "Policy group pe lagao", "Jaise: Developers, Finance"]},
  {"label": "Role", "children": ["Temporary permissions", "EC2/Lambda jaisi services ke liye", "Doosre account ya SSO users ke liye"]},
  {"label": "Policy", "children": ["JSON document", "Allow / Deny", "Kya, kis resource pe"]}
 ]
}
```

- IAM **global** service hai aur iska koi extra charge nahi.
- **Root user:** account banane wala email. Iske paas sab power hai. Sirf kuch kaam (jaise support plan ya account close) ke liye; MFA zaroor.

## M – Chunk 2: Policy kaise padhein
```callout
{
 "kind": "example",
 "title": "Ek simple policy",
 "body": "Effect: Allow · Action: s3:GetObject · Resource: arn:aws:s3:::company-reports/* → Matlab: 'company-reports' bucket ki files padh sakte ho, likh ya delete nahi kar sakte."
}
```

- **Explicit Deny** hamesha jeet-ta hai: kahin bhi Deny likha hai toh Allow kaam nahi karega.
- Default mein sab **deny** hai: jab tak Allow na ho, kuch nahi kar sakte.
- **AWS managed policies** (jaise ReadOnlyAccess) shuru ke liye aasaan; production mein aksar custom, chhoti policies.

## M – Chunk 3: Best practices
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Root pe MFA, roz use nahi", "kind": "start"},
  {"id": "b", "label": "Har insaan ka alag user (ya SSO), share nahi"},
  {"id": "c", "label": "Permissions groups se, least privilege"},
  {"id": "d", "label": "Apps/EC2 ke liye roles, code mein access key nahi"},
  {"id": "e", "label": "Strong password policy, purani keys rotate/delete", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**IAM Identity Center:** kai accounts aur logon ke liye ek jagah se login (SSO). Bade organisations mein yahi recommended hai.

## H – Haath se karo
**Worked example.** Startup: 3 developers, 1 accountant, 1 EC2 app jo S3 mein files rakhta hai.
- Group "Developers": EC2 aur S3 access (sirf dev resources)
- Group "Finance": Billing read access
- EC2 app ke liye **role** jismein sirf us bucket ka read/write; koi access key code mein nahi.

**Aapki baari.**
1. Ek school ka IT setup socho (teachers, office staff, ek website app). Groups, roles aur har group ki permission likho.
2. Upar wali story ki 3 galtiyan aur har ek ka IAM solution likho.
3. "Explicit deny jeet-ta hai" ka ek example apne shabdon mein likho.

## J – Summary
- User (insaan/app), Group (users ka samooh), Role (temporary), Policy (JSON permissions).
- Default deny; explicit Deny hamesha jeete.
- Least privilege: utna hi access jitna zaroori.
- Root pe MFA; apps ke liye roles; code mein keys kabhi nahi.
## O – Aage kya
Agla lesson: **EC2**: cloud mein virtual server aur uske pricing options. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: one leaked key, a ₹3 lakh bill
A fresher developer put an AWS access key in his code and pushed it to a public GitHub repo. Within hours someone grabbed the key and ran large servers for crypto mining. At month end: a ₹3 lakh bill. The mistakes: (1) the user had "AdministratorAccess", (2) the access key was in code, (3) no budget alert. A proper IAM setup would have stopped all three.

**After this lesson you'll understand IAM users, groups, roles and policies, and be able to apply least privilege.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Give everyone admin. Work goes faster, right?"},
  {"character": "guru", "mood": "explaining", "say": "Faster, and riskier. Give each person only what their job needs."},
  {"character": "chintu", "mood": "surprised", "say": "Does that have a name?"},
  {"character": "guru", "mood": "happy", "say": "Yes: least privilege. Security's first rule."}
 ]
}
```

## A – Analogy: the office ID card
Every employee has an ID card (user). HR team cards open the HR floor (group + policy). A visiting electrician gets a visitor pass for a few hours (role: temporary access). The owner has a master key (root) that isn't used daily.

## M – Chunk 1: The 4 parts of IAM
```mindmap
{
 "center": "IAM",
 "branches": [
  {"label": "User", "children": ["A person or app", "Password / access key", "Long-term credentials"]},
  {"label": "Group", "children": ["A set of users", "Attach policies to the group", "e.g. Developers, Finance"]},
  {"label": "Role", "children": ["Temporary permissions", "For services like EC2/Lambda", "For other accounts or SSO users"]},
  {"label": "Policy", "children": ["A JSON document", "Allow / Deny", "Which actions, on which resources"]}
 ]
}
```

- IAM is a **global** service with no extra charge.
- **Root user:** the email that created the account. It has full power. Use it only for a few tasks (like changing the support plan or closing the account); always with MFA.

## M – Chunk 2: Reading a policy
```callout
{
 "kind": "example",
 "title": "A simple policy",
 "body": "Effect: Allow · Action: s3:GetObject · Resource: arn:aws:s3:::company-reports/* → Meaning: you can read files in the 'company-reports' bucket, but not write or delete them."
}
```

- **An explicit Deny always wins**: if a Deny exists anywhere, the Allow doesn't apply.
- Everything is **denied by default**: without an Allow, you can't do anything.
- **AWS managed policies** (like ReadOnlyAccess) are easy to start with; production often uses small custom policies.

## M – Chunk 3: Best practices
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "MFA on root, not used daily", "kind": "start"},
  {"id": "b", "label": "A separate user (or SSO) per person, never shared"},
  {"id": "c", "label": "Permissions through groups, least privilege"},
  {"id": "d", "label": "Roles for apps/EC2, no access keys in code"},
  {"id": "e", "label": "Strong password policy, rotate or delete old keys", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**IAM Identity Center:** one place to sign in to many accounts for many people (SSO). Recommended for larger organisations.

## H – Hands-on
**Worked example.** A startup: 3 developers, 1 accountant, 1 EC2 app that stores files in S3.
- Group "Developers": EC2 and S3 access (dev resources only)
- Group "Finance": billing read access
- A **role** for the EC2 app with read/write to that one bucket; no access key in code.

**Your turn.**
1. Imagine a school's IT setup (teachers, office staff, a website app). Write the groups, roles and each group's permissions.
2. List the 3 mistakes in the story and the IAM fix for each.
3. Write your own example of "an explicit deny wins".

## J – Summary
- User (person/app), Group (set of users), Role (temporary), Policy (JSON permissions).
- Default deny; an explicit Deny always wins.
- Least privilege: only the access that's needed.
- MFA on root; roles for apps; never keys in code.
## O – What's next
Next lesson: **EC2**: virtual servers in the cloud and their pricing options. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**IAM**

- User · Group · Role · Policy
- Default deny, explicit Deny jeete
- Least privilege
- Root: MFA, roz nahi
- Apps → roles, code mein key nahi
- IAM global hai, free
===cheat-en===
**IAM**

- User · Group · Role · Policy
- Default deny; explicit Deny wins
- Least privilege
- Root: MFA, not daily
- Apps → roles, no keys in code
- IAM is global and free
===questions===
Q: EC2 pe chal rahe app ko S3 access dene ka sabse safe tarika kya hai? || What's the safest way to give an app on EC2 access to S3?
- Access key code mein likhna || Writing an access key in the code
* EC2 ko IAM role dena || Attaching an IAM role to the EC2 instance
- Root user ka password dena || Giving it the root password
> Role temporary credentials deta hai; code mein koi key nahi rehti. || A role provides temporary credentials; no key sits in the code.

Q: Ek policy Allow kehti hai aur doosri wahi action Deny karti hai. Kya hoga? || One policy allows an action and another explicitly denies it. What happens?
- Allow jeetega || Allow wins
* Deny jeetega || Deny wins
- Jo baad mein bani woh jeetegi || Whichever is newer wins
> AWS mein explicit Deny hamesha Allow se upar hai. || In AWS an explicit Deny always overrides an Allow.

Q: "Least privilege" ka matlab kya hai? || What does "least privilege" mean?
- Sabko kam salary || Lower pay for everyone
* Har user ko sirf utna access jitna kaam ke liye zaroori || Each user gets only the access their job needs
- Sirf root user use karna || Using only the root user
> Kam permission = galti ya hack ka nuksaan kam. || Fewer permissions = less damage from mistakes or hacks.
