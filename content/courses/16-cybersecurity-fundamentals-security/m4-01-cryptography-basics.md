---
title: Cryptography basics: encryption, hashing, certificates
type: text
minutes: 15
free: false
---
===hi===
## S – Story: chori hua laptop, safe data
Ek sales manager ka laptop train mein chori ho gaya. Usmein 2,000 clients ki details thi. Company ghabrai, par IT ne bataya: laptop pe **full-disk encryption** (BitLocker) on tha. Chor laptop bech sakta tha, par data padh nahi sakta tha. Ek doosri company ka laptop bina encryption ke chori hua, aur unhe data leak ki report karni padi.

**Is lesson ke baad aap symmetric aur asymmetric encryption, hashing, digital signature aur certificates (PKI) ka farq samjha paoge, aur bata paoge HTTPS kaise kaam karta hai.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Encryption aur hashing ek hi cheez hai na?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Encryption ka taala chaabi se khulta hai. Hashing ek-tarfa hai, wapas nahi khulta."},
  {"character": "priya", "mood": "surprised", "say": "Toh hashing ka kya fayda?"},
  {"character": "guru", "mood": "happy", "say": "Check karna ki data badla toh nahi, aur passwords safe rakhna."}
 ]
}
```

## A – Analogy: taala, post box aur fingerprint
- **Symmetric:** ek hi chaabi se taala band aur khulta hai. Dost ko chaabi kaise bhejein, yahi mushkil.
- **Asymmetric:** post box: koi bhi chitthi daal sakta hai (public key), par sirf maalik ki chaabi se khulta hai (private key).
- **Hashing:** fingerprint: insaan se fingerprint banta hai, fingerprint se insaan nahi banta.

## M – Chunk 1: Encryption
| | Symmetric | Asymmetric |
|---|---|---|
| Keys | Ek shared key | Public + private key pair |
| Speed | Tez | Dheema |
| Example | AES | RSA, ECC |
| Kaam | Bada data, disks, files | Key exchange, digital signature |

**Data ki 3 avasthaayein:**
- **At rest:** disk/database pe (BitLocker, database encryption)
- **In transit:** network pe (TLS/HTTPS, VPN)
- **In use:** memory mein process hote waqt (secure enclaves)

## M – Chunk 2: Hashing, salting, digital signature
- **Hashing (SHA-256):** kisi bhi data ka fixed-length "fingerprint". Ek akshar badla toh hash poora badal jaata hai. **Integrity** check ke liye.
- **Password storage:** password ka hash (salt ke saath, bcrypt/Argon2 jaise slow algorithms) save karo, asli password nahi.
- **Salt:** har password ke saath random value, taaki do same passwords ka hash alag ho.
- **MD5, SHA-1:** purane, kamzor; naye kaam mein use mat karo.

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Document ka hash banao", "kind": "start"},
  {"id": "b", "label": "Hash ko sender ki PRIVATE key se sign karo"},
  {"id": "c", "label": "Receiver sender ki PUBLIC key se verify kare"},
  {"id": "d", "label": "Hash match → document sahi + sender asli (non-repudiation)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 3: PKI aur HTTPS
```mindmap
{
 "center": "PKI",
 "branches": [
  {"label": "Certificate", "children": ["Website ki public key + identity", "CA ka signature", "Expiry date"]},
  {"label": "CA (Certificate Authority)", "children": ["Bharosemand issuer", "Root → intermediate → site"]},
  {"label": "HTTPS (TLS)", "children": ["Certificate verify", "Asymmetric se session key", "Phir symmetric se tez data"]},
  {"label": "Revocation", "children": ["CRL", "OCSP"]}
 ]
}
```

Browser ka taala (padlock) matlab: connection encrypted hai aur certificate us domain ka hai. Iska matlab yeh **nahi** ki website imaandaar hai; phishing sites bhi HTTPS rakhti hain.

```callout
{
 "kind": "remember",
 "title": "Kaunsi key kab",
 "body": "Gupt message bhejna → receiver ki PUBLIC key se encrypt. Sign karna → apni PRIVATE key se. Private key kabhi share nahi hoti."
}
```

## H – Hands-on
**Worked example.** Linux/Mac terminal (ya Git Bash) mein:
```
echo "hello" | sha256sum
echo "Hello" | sha256sum
```
Ek capital H se hash poora badal gaya: integrity ka saboot.

**Aapki baari.**
1. Upar ki commands chalao aur dono hash compare karo.
2. Kisi bhi HTTPS website pe padlock click karke certificate dekho: issuer (CA), domain aur expiry date likho.
3. Apne laptop pe disk encryption (Windows: BitLocker/Device encryption, Mac: FileVault) on hai? Check karo.

## J – Summary
- Symmetric (AES, ek key, tez) vs asymmetric (RSA/ECC, public+private, key exchange/signature).
- At rest, in transit, in use: teeno ko bachao.
- Hashing ek-tarfa (SHA-256); passwords: salt + slow hash; MD5/SHA-1 avoid.
- Digital signature = integrity + non-repudiation; PKI: certificates, CA; HTTPS = TLS.
## O – Aage kya
Agla module: **Vulnerability management aur hardening**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: a stolen laptop, safe data
A sales manager's laptop was stolen on a train. It held 2,000 clients' details. The company panicked, but IT explained: **full-disk encryption** (BitLocker) was on. The thief could sell the laptop but couldn't read the data. Another company's unencrypted laptop was stolen, and they had to report a data breach.

**After this lesson you'll be able to explain symmetric vs asymmetric encryption, hashing, digital signatures and certificates (PKI), and how HTTPS works.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Encryption and hashing are the same thing, right?"},
  {"character": "guru", "mood": "explaining", "say": "No. An encryption lock opens with a key. Hashing is one-way; it doesn't open back."},
  {"character": "priya", "mood": "surprised", "say": "Then what's hashing for?"},
  {"character": "guru", "mood": "happy", "say": "Checking that data wasn't changed, and storing passwords safely."}
 ]
}
```

## A – Analogy: a lock, a post box and a fingerprint
- **Symmetric:** one key locks and unlocks. The hard part: how do you send your friend the key?
- **Asymmetric:** a post box: anyone can drop a letter in (public key), but only the owner's key opens it (private key).
- **Hashing:** a fingerprint: you can get a fingerprint from a person, but not a person from a fingerprint.

## M – Chunk 1: Encryption
| | Symmetric | Asymmetric |
|---|---|---|
| Keys | One shared key | Public + private key pair |
| Speed | Fast | Slow |
| Example | AES | RSA, ECC |
| Use | Bulk data, disks, files | Key exchange, digital signatures |

**Three states of data:**
- **At rest:** on disk/database (BitLocker, database encryption)
- **In transit:** over the network (TLS/HTTPS, VPN)
- **In use:** in memory while processed (secure enclaves)

## M – Chunk 2: Hashing, salting, digital signatures
- **Hashing (SHA-256):** a fixed-length "fingerprint" of any data. Change one letter and the whole hash changes. Used for **integrity** checks.
- **Password storage:** store the password's hash (salted, with slow algorithms like bcrypt/Argon2), never the password itself.
- **Salt:** a random value added to each password so two identical passwords hash differently.
- **MD5, SHA-1:** old and weak; don't use them for new work.

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Hash the document", "kind": "start"},
  {"id": "b", "label": "Sign the hash with the sender's PRIVATE key"},
  {"id": "c", "label": "The receiver verifies with the sender's PUBLIC key"},
  {"id": "d", "label": "Hashes match → document intact + sender genuine (non-repudiation)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 3: PKI and HTTPS
```mindmap
{
 "center": "PKI",
 "branches": [
  {"label": "Certificate", "children": ["The site's public key + identity", "The CA's signature", "Expiry date"]},
  {"label": "CA (Certificate Authority)", "children": ["A trusted issuer", "Root → intermediate → site"]},
  {"label": "HTTPS (TLS)", "children": ["Verify the certificate", "Session key via asymmetric", "Then fast symmetric for data"]},
  {"label": "Revocation", "children": ["CRL", "OCSP"]}
 ]
}
```

The browser padlock means the connection is encrypted and the certificate belongs to that domain. It does **not** mean the website is honest; phishing sites use HTTPS too.

```callout
{
 "kind": "remember",
 "title": "Which key when",
 "body": "Sending a secret message → encrypt with the receiver's PUBLIC key. Signing → use your own PRIVATE key. A private key is never shared."
}
```

## H – Hands-on
**Worked example.** In a Linux/Mac terminal (or Git Bash):
```
echo "hello" | sha256sum
echo "Hello" | sha256sum
```
One capital H changed the whole hash: proof of integrity checking.

**Your turn.**
1. Run the commands above and compare the two hashes.
2. Click the padlock on any HTTPS website and view the certificate: note the issuer (CA), domain and expiry date.
3. Check whether disk encryption (Windows: BitLocker/Device encryption, Mac: FileVault) is on for your laptop.

## J – Summary
- Symmetric (AES, one key, fast) vs asymmetric (RSA/ECC, public + private, key exchange/signatures).
- Protect data at rest, in transit and in use.
- Hashing is one-way (SHA-256); passwords: salt + slow hash; avoid MD5/SHA-1.
- Digital signature = integrity + non-repudiation; PKI: certificates, CAs; HTTPS = TLS.
## O – What's next
Next module: **Vulnerability management and hardening**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Crypto**

- Symmetric: AES, ek key, tez
- Asymmetric: RSA/ECC, public + private
- At rest · in transit · in use
- Hash: SHA-256, ek-tarfa · salt + bcrypt
- Sign = apni private key · Encrypt to = receiver ki public key
- HTTPS = TLS + certificate (CA)
===cheat-en===
**Crypto**

- Symmetric: AES, one key, fast
- Asymmetric: RSA/ECC, public + private
- At rest · in transit · in use
- Hash: SHA-256, one-way · salt + bcrypt
- Sign = your private key · Encrypt to = receiver's public key
- HTTPS = TLS + certificate (CA)
===questions===
Q: Kisi ko gupt message bhejna hai. Kis key se encrypt karein? || You want to send someone a secret message. Which key do you encrypt with?
- Apni private key || Your private key
* Receiver ki public key || The receiver's public key
- Receiver ki private key || The receiver's private key
> Sirf receiver ki private key use khol sakegi. || Only the receiver's private key can open it.

Q: File download ke baad check karna ki woh badli nahi. Kya use karein? || Checking that a downloaded file wasn't altered. What do you use?
* Hash (jaise SHA-256) compare karna || Compare a hash (e.g. SHA-256)
- File ka naam dekhna || Look at the file name
- Symmetric encryption || Symmetric encryption
> Hash match = integrity sahi. || A matching hash = integrity intact.

Q: Passwords ko database mein kaise rakhna chahiye? || How should passwords be stored in a database?
- Plain text mein || In plain text
- Sirf MD5 hash || As a plain MD5 hash
* Salt ke saath slow hash (bcrypt/Argon2) || As a salted slow hash (bcrypt/Argon2)
> Salt + slow hashing chori hue database se password nikalna mushkil banata hai. || Salt + slow hashing makes recovering passwords from a stolen database hard.
