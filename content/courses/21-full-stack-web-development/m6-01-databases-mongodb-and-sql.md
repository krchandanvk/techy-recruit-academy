---
title: Databases: MongoDB aur SQL
type: text
minutes: 16
free: false
---
===hi===
## S – Story: server restart, saari jobs gayab
Kabir ki Express API mein jobs ek JavaScript array mein thi. Server restart hua aur 40 jobs gayab. Usne MongoDB Atlas (free tier) joda; ab data database mein permanent hai, restart ho ya naya server. Har real app ko database chahiye: users, jobs, applications sab wahin rehte hain.

**Is lesson ke baad aap SQL vs NoSQL, MongoDB + Mongoose ke saath CRUD, PostgreSQL + basic SQL, relationships, indexes, aur safe database usage (validation, injection se bachaav) seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "MongoDB seekhun ya SQL?"},
  {"character": "guru", "mood": "explaining", "say": "Dono ka idea samjho. MERN mein MongoDB, bahut companies mein PostgreSQL / MySQL."},
  {"character": "chintu", "mood": "surprised", "say": "Fark kya hai?"},
  {"character": "guru", "mood": "happy", "say": "SQL = tables aur strict rishte; MongoDB = flexible documents."}
 ]
}
```

## A – Analogy: almari vs file folders
SQL ek almari jaisi hai jismein har drawer (table) ke fixed khaane (columns) hain. MongoDB file folders jaisa: har folder (document) mein thoda alag kaagaz bhi chal jaata hai. Dono mein saamaan permanent rehta hai.

## M – Chunk 1: SQL vs NoSQL
| Point | SQL (PostgreSQL, MySQL) | NoSQL (MongoDB) |
|---|---|---|
| Data | Tables, rows, columns | Collections, JSON-jaise documents |
| Schema | Fixed | Flexible |
| Rishte | JOINs, foreign keys | Embed ya reference |
| Kab best | Payments, orders, reports | Fast-changing data, content, MVPs |

Job portal: users, jobs, applications. SQL mein 3 tables + foreign keys; MongoDB mein 3 collections + references.

## M – Chunk 2: MongoDB + Mongoose
```js
import mongoose from "mongoose";
await mongoose.connect(process.env.MONGO_URI);

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, minlength: 3 },
    company: { type: String, required: true },
    city: { type: String, index: true },
    salaryLpa: Number,
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);
const Job = mongoose.model("Job", jobSchema);

// CRUD
await Job.create({ title: "Backend Intern", company: "Acme", city: "Pune" });
const jobs = await Job.find({ city: "Pune" }).sort({ createdAt: -1 }).limit(20);
await Job.findByIdAndUpdate(id, { salaryLpa: 5 }, { new: true, runValidators: true });
await Job.findByIdAndDelete(id);
```

## M – Chunk 3: PostgreSQL + SQL
```sql
CREATE TABLE users (id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT);
CREATE TABLE jobs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  city TEXT,
  posted_by INT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT now()
);
CREATE INDEX idx_jobs_city ON jobs(city);

SELECT j.title, u.name FROM jobs j JOIN users u ON u.id = j.posted_by WHERE j.city = 'Pune';
```
Node se: `pg` library ya ORM (Prisma, Drizzle). **Hamesha parameterised query:**
```js
await pool.query("SELECT * FROM jobs WHERE city = $1", [city]);   // safe
// galat: "SELECT * FROM jobs WHERE city = '" + city + "'"  → SQL injection
```

## M – Chunk 4: Design aur safety
```mindmap
{
 "center": "Database best practices",
 "branches": [
  {"label": "Schema", "children": ["Required fields", "Unique email"]},
  {"label": "Performance", "children": ["Index on search fields", "Pagination (limit)"]},
  {"label": "Security", "children": ["Parameterised queries", "DB user kam permission", "URI .env mein"]},
  {"label": "Safety", "children": ["Backups", "Passwords hash (bcrypt)"]}
 ]
}
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "React form", "kind": "start"},
  {"id": "b", "label": "POST /api/jobs (Express)"},
  {"id": "c", "label": "Validate + Model.create / INSERT"},
  {"id": "d", "label": "Database (permanent)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Connection string secret hai",
 "body": "MONGO_URI / DATABASE_URL mein password hota hai: .env mein rakho, GitHub pe kabhi nahi. Atlas mein 'allow from anywhere (0.0.0.0/0)' sirf practice ke liye; production mein IP restrict karo. Users ke password kabhi plain text mein save mat karo (agle module mein bcrypt)."
}
```

## H – Haath se karo
**Worked example.** MongoDB Atlas free cluster → database user + network access → `MONGO_URI` .env mein → Express API ki array hata ke Job model → Thunder Client se POST / GET → Atlas mein data dekho → server restart, data abhi bhi hai.

**Aapki baari.**
1. MongoDB Atlas (ya local PostgreSQL / Supabase / Neon free tier) setup karo.
2. Jobs API ko database se jodo: poora CRUD.
3. City pe index aur list pe pagination (`?page=2&limit=10`) jodo.
4. User model banao (email unique) aur Job mein `postedBy` reference.

## J – Summary
- SQL (tables, JOINs, strict) vs MongoDB (documents, flexible).
- Mongoose: schema, validation, create / find / update / delete, ref.
- PostgreSQL: CREATE TABLE, foreign key, index, JOIN; parameterised queries.
- Indexes, pagination, kam-permission DB user, URI .env mein, backups.
## O – Aage kya
Agla module: **Authentication**: signup, login aur protected routes.
===en===
## S – Story: the server restarted and all the jobs vanished
Kabir's Express API kept jobs in a JavaScript array. The server restarted and 40 jobs vanished. He connected MongoDB Atlas (free tier); now the data is permanent in a database, whether the server restarts or moves. Every real app needs a database: users, jobs and applications all live there.

**After this lesson you'll understand SQL vs NoSQL, CRUD with MongoDB + Mongoose, PostgreSQL + basic SQL, relationships, indexes, and safe database use (validation, preventing injection).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Should I learn MongoDB or SQL?"},
  {"character": "guru", "mood": "explaining", "say": "Understand the idea of both. MERN uses MongoDB; lots of companies use PostgreSQL / MySQL."},
  {"character": "chintu", "mood": "surprised", "say": "What's the difference?"},
  {"character": "guru", "mood": "happy", "say": "SQL = tables and strict relationships; MongoDB = flexible documents."}
 ]
}
```

## A – Analogy: a cupboard vs file folders
SQL is like a cupboard where each drawer (table) has fixed compartments (columns). MongoDB is like file folders: each folder (document) can hold slightly different papers. In both, things stay put permanently.

## M – Chunk 1: SQL vs NoSQL
| Point | SQL (PostgreSQL, MySQL) | NoSQL (MongoDB) |
|---|---|---|
| Data | Tables, rows, columns | Collections, JSON-like documents |
| Schema | Fixed | Flexible |
| Relationships | JOINs, foreign keys | Embedding or references |
| Best for | Payments, orders, reports | Fast-changing data, content, MVPs |

A job portal: users, jobs, applications. In SQL, 3 tables + foreign keys; in MongoDB, 3 collections + references.

## M – Chunk 2: MongoDB + Mongoose
```js
import mongoose from "mongoose";
await mongoose.connect(process.env.MONGO_URI);

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, minlength: 3 },
    company: { type: String, required: true },
    city: { type: String, index: true },
    salaryLpa: Number,
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);
const Job = mongoose.model("Job", jobSchema);

// CRUD
await Job.create({ title: "Backend Intern", company: "Acme", city: "Pune" });
const jobs = await Job.find({ city: "Pune" }).sort({ createdAt: -1 }).limit(20);
await Job.findByIdAndUpdate(id, { salaryLpa: 5 }, { new: true, runValidators: true });
await Job.findByIdAndDelete(id);
```

## M – Chunk 3: PostgreSQL + SQL
```sql
CREATE TABLE users (id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT);
CREATE TABLE jobs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  city TEXT,
  posted_by INT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT now()
);
CREATE INDEX idx_jobs_city ON jobs(city);

SELECT j.title, u.name FROM jobs j JOIN users u ON u.id = j.posted_by WHERE j.city = 'Pune';
```
From Node: the `pg` library or an ORM (Prisma, Drizzle). **Always use parameterised queries:**
```js
await pool.query("SELECT * FROM jobs WHERE city = $1", [city]);   // safe
// wrong: "SELECT * FROM jobs WHERE city = '" + city + "'"  → SQL injection
```

## M – Chunk 4: Design and safety
```mindmap
{
 "center": "Database best practices",
 "branches": [
  {"label": "Schema", "children": ["Required fields", "Unique email"]},
  {"label": "Performance", "children": ["Index search fields", "Pagination (limit)"]},
  {"label": "Security", "children": ["Parameterised queries", "A low-permission DB user", "URI in .env"]},
  {"label": "Safety", "children": ["Backups", "Hash passwords (bcrypt)"]}
 ]
}
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "React form", "kind": "start"},
  {"id": "b", "label": "POST /api/jobs (Express)"},
  {"id": "c", "label": "Validate + Model.create / INSERT"},
  {"id": "d", "label": "Database (permanent)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "The connection string is a secret",
 "body": "MONGO_URI / DATABASE_URL contains a password: keep it in .env, never on GitHub. In Atlas, 'allow from anywhere (0.0.0.0/0)' is for practice only; restrict IPs in production. Never store users' passwords in plain text (bcrypt in the next module)."
}
```

## H – Hands-on
**Worked example.** A free MongoDB Atlas cluster → database user + network access → `MONGO_URI` in .env → replace the Express API's array with the Job model → POST / GET in Thunder Client → see the data in Atlas → restart the server, the data is still there.

**Your turn.**
1. Set up MongoDB Atlas (or local PostgreSQL / the Supabase / Neon free tier).
2. Connect the jobs API to the database: full CRUD.
3. Add an index on city and pagination on the list (`?page=2&limit=10`).
4. Create a User model (unique email) and a `postedBy` reference in Job.

## J – Summary
- SQL (tables, JOINs, strict) vs MongoDB (documents, flexible).
- Mongoose: schema, validation, create / find / update / delete, ref.
- PostgreSQL: CREATE TABLE, foreign keys, indexes, JOINs; parameterised queries.
- Indexes, pagination, a low-permission DB user, URI in .env, backups.
## O – What's next
Next module: **Authentication**: signup, login and protected routes.
===cheat-hi===
**Databases**

- SQL = tables + JOIN · MongoDB = documents
- Schema: required · unique · index · timestamps
- create · find · findByIdAndUpdate · findByIdAndDelete
- SQL: $1 parameters (injection se bachaav)
- Pagination · URI .env mein · backups
===cheat-en===
**Databases**

- SQL = tables + JOIN · MongoDB = documents
- Schema: required · unique · index · timestamps
- create · find · findByIdAndUpdate · findByIdAndDelete
- SQL: $1 parameters (prevents injection)
- Pagination · URI in .env · backups
===questions===
Q: SQL injection se bachne ka tareeka? || How do you prevent SQL injection?
* Parameterised queries ($1, ?) || Parameterised queries ($1, ?)
- User input ko string mein jodna || Concatenating user input into strings
- Database ka naam chhupana || Hiding the database name
> Parameters data ko code ki tarah chalne nahi dete. || Parameters stop data from running as code.

Q: Bahut zyada search hone wale field pe kya lagayein? || What should you add on a heavily searched field?
- Delete || Delete
* Index || An index
- Emoji || An emoji
> Index search tez karta hai. || An index makes search faster.

Q: Database connection string kahan rakhein? || Where should the database connection string go?
- README mein || In the README
* .env file mein (Git mein nahi) || In a .env file (not in Git)
- Frontend code mein || In the frontend code
> Usmein password hota hai. || It contains a password.
