---
title: Docker: app ko container mein pack karna
type: text
minutes: 16
free: false
---
===hi===
## S – Story: naye developer ka pehla din
Naya developer Sameer join hua. App chalane ke liye usne 2 din lagaye: Node ka sahi version, database, environment variables, ek library jo Windows pe nahi chalti. Team ne Docker apnaya: ab naya insaan `docker compose up` chalata hai aur 5 minute mein poora app chal jaata hai. Same container laptop, testing aur production pe.

**Is lesson ke baad aap container vs VM, image aur container, Dockerfile likhna, build / run / logs, ports aur volumes, Docker Compose aur image registry seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Container matlab chhota virtual machine?"},
  {"character": "guru", "mood": "explaining", "say": "Lagbhag, par halka: OS ka kernel share karta hai, seconds mein chalta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Aur 'mere laptop pe chal raha tha' khatam?"},
  {"character": "guru", "mood": "happy", "say": "Haan. App aur uski saari zaroorat ek image mein pack."}
 ]
}
```

## A – Analogy: shipping container
Pehle har jahaaz pe saamaan alag-alag tareeke se lada jaata tha. Phir standard container aaya: andar kuch bhi ho, bahar se same size, har jahaaz, train aur truck pe fit. Docker container software ka standard dabba hai.

## M – Chunk 1: Container vs VM
| Point | Virtual Machine | Container |
|---|---|---|
| Kya chalata hai | Poora OS | Sirf app + libraries (host ka kernel share) |
| Size | GBs | MBs |
| Start time | Minutes | Seconds |
| Use | Alag OS chahiye | Microservices, CI, consistent environments |

**Image** = recipe / template (read-only). **Container** = image ka chalta hua instance. **Registry** = images ki dukaan (Docker Hub, AWS ECR, GHCR).

## M – Chunk 2: Dockerfile
```dockerfile
# Node.js app ke liye
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
USER node
CMD ["node", "server.js"]
```

```bash
docker build -t myapp:1.0 .
docker images
docker run -d --name myapp -p 8080:3000 -e NODE_ENV=production myapp:1.0
docker ps
docker logs -f myapp
docker exec -it myapp sh
docker stop myapp && docker rm myapp
```
`-p 8080:3000` = laptop ka port 8080 → container ka 3000.

## M – Chunk 3: Volumes aur Compose
- Container band hone pe andar ka data chala jaata hai. Database ke liye **volume**: `-v pgdata:/var/lib/postgresql/data`.
- Kai containers (app + database + cache) ke liye **Docker Compose**:

```yaml
services:
  web:
    build: .
    ports:
      - "8080:3000"
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/app
    depends_on:
      - db
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```
`docker compose up -d`, `docker compose logs -f`, `docker compose down`. (Asli project mein password `.env` file se lo, compose file mein hardcode nahi.)

## M – Chunk 4: Achhi images
```mindmap
{
 "center": "Docker best practices",
 "branches": [
  {"label": "Chhoti image", "children": ["alpine / slim base", "Multi-stage build"]},
  {"label": "Cache", "children": ["package.json pehle COPY", "Phir code"]},
  {"label": "Security", "children": ["USER non-root", "Secrets image mein nahi", "Image scan"]},
  {"label": "Tags", "children": ["myapp:1.0 / git sha", "latest pe bharosa nahi"]}
 ]
}
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Dockerfile", "kind": "start"},
  {"id": "b", "label": "docker build → image"},
  {"id": "c", "label": "docker push → registry"},
  {"id": "d", "label": "Server / K8s pe docker run", "kind": "end"}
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
 "title": "Image mein secrets nahi",
 "body": "Dockerfile mein ENV PASSWORD=... ya .env file COPY mat karo: image jisko bhi mile, password usko mil jaata hai. Secrets run time pe environment variables ya secret manager se do. .dockerignore mein .env, .git, node_modules daalo."
}
```

## H – Haath se karo
**Worked example.** Ek chhota Flask / Express "Hello" app → Dockerfile → `docker build -t hello:1.0 .` → `docker run -p 8080:3000 hello:1.0` → browser mein localhost:8080.

**Aapki baari.**
1. Docker Desktop install karo (ya Play with Docker browser lab).
2. Apne chhote app ka Dockerfile likho, build aur run karo.
3. App + Postgres ka docker-compose.yml banao, volume ke saath.
4. Image ko Docker Hub pe push karo (tag: 1.0).

## J – Summary
- Container = app + dependencies, halka aur fast; image → container; registry.
- Dockerfile: FROM, WORKDIR, COPY, RUN, EXPOSE, USER, CMD.
- build, run (-p, -e, -d), ps, logs, exec, stop; volumes data ke liye.
- Compose se multi-container; chhoti image, non-root, secrets bahar, proper tags.
## O – Aage kya
Agla lesson: **Mini project**: ek app ko Dockerize karo.
===en===
## S – Story: a new developer's first day
New developer Sameer joined. Getting the app running took him 2 days: the right Node version, the database, environment variables, a library that doesn't run on Windows. The team adopted Docker: now a new person runs `docker compose up` and the whole app is running in 5 minutes. The same container on a laptop, in testing and in production.

**After this lesson you'll understand containers vs VMs, images and containers, writing a Dockerfile, build / run / logs, ports and volumes, Docker Compose and image registries.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "A container means a small virtual machine?"},
  {"character": "guru", "mood": "explaining", "say": "Roughly, but lighter: it shares the OS kernel and starts in seconds."},
  {"character": "chintu", "mood": "surprised", "say": "And no more 'it was working on my laptop'?"},
  {"character": "guru", "mood": "happy", "say": "Right. The app and everything it needs, packed into one image."}
 ]
}
```

## A – Analogy: a shipping container
Ships used to be loaded with goods packed every which way. Then the standard container arrived: whatever's inside, it's the same size outside, and fits every ship, train and truck. A Docker container is software's standard box.

## M – Chunk 1: Containers vs VMs
| Point | Virtual machine | Container |
|---|---|---|
| What it runs | A full OS | Just the app + libraries (sharing the host's kernel) |
| Size | GBs | MBs |
| Start time | Minutes | Seconds |
| Use | When you need a different OS | Microservices, CI, consistent environments |

**Image** = a recipe / template (read-only). **Container** = a running instance of an image. **Registry** = a store for images (Docker Hub, AWS ECR, GHCR).

## M – Chunk 2: The Dockerfile
```dockerfile
# For a Node.js app
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
USER node
CMD ["node", "server.js"]
```

```bash
docker build -t myapp:1.0 .
docker images
docker run -d --name myapp -p 8080:3000 -e NODE_ENV=production myapp:1.0
docker ps
docker logs -f myapp
docker exec -it myapp sh
docker stop myapp && docker rm myapp
```
`-p 8080:3000` = laptop port 8080 → container port 3000.

## M – Chunk 3: Volumes and Compose
- When a container is removed, the data inside goes with it. For databases, use a **volume**: `-v pgdata:/var/lib/postgresql/data`.
- For several containers (app + database + cache), use **Docker Compose**:

```yaml
services:
  web:
    build: .
    ports:
      - "8080:3000"
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/app
    depends_on:
      - db
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```
`docker compose up -d`, `docker compose logs -f`, `docker compose down`. (In a real project, take the password from a `.env` file, not hardcoded in the compose file.)

## M – Chunk 4: Good images
```mindmap
{
 "center": "Docker best practices",
 "branches": [
  {"label": "Small images", "children": ["alpine / slim base", "Multi-stage builds"]},
  {"label": "Cache", "children": ["COPY package.json first", "Then the code"]},
  {"label": "Security", "children": ["A non-root USER", "No secrets in the image", "Image scanning"]},
  {"label": "Tags", "children": ["myapp:1.0 / git sha", "Don't rely on latest"]}
 ]
}
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Dockerfile", "kind": "start"},
  {"id": "b", "label": "docker build → image"},
  {"id": "c", "label": "docker push → registry"},
  {"id": "d", "label": "docker run on a server / K8s", "kind": "end"}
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
 "title": "No secrets in images",
 "body": "Don't put ENV PASSWORD=... in a Dockerfile or COPY a .env file: whoever gets the image gets the password. Supply secrets at run time through environment variables or a secret manager. Put .env, .git and node_modules in .dockerignore."
}
```

## H – Hands-on
**Worked example.** A small Flask / Express "Hello" app → a Dockerfile → `docker build -t hello:1.0 .` → `docker run -p 8080:3000 hello:1.0` → localhost:8080 in the browser.

**Your turn.**
1. Install Docker Desktop (or use the Play with Docker browser lab).
2. Write a Dockerfile for your small app, build it and run it.
3. Create a docker-compose.yml for the app + Postgres, with a volume.
4. Push the image to Docker Hub (tag: 1.0).

## J – Summary
- Container = app + dependencies, light and fast; image → container; registry.
- Dockerfile: FROM, WORKDIR, COPY, RUN, EXPOSE, USER, CMD.
- build, run (-p, -e, -d), ps, logs, exec, stop; volumes for data.
- Compose for multiple containers; small images, non-root, secrets outside, proper tags.
## O – What's next
Next lesson: **Mini project**: Dockerize an app.
===cheat-hi===
**Docker**

- Image (recipe) → Container (chalta hua) → Registry
- FROM · WORKDIR · COPY · RUN · EXPOSE · USER · CMD
- docker build -t app:1.0 . · run -d -p 8080:3000
- ps · logs -f · exec -it · stop
- Volume = data · Compose = multi-container · secrets image mein nahi
===cheat-en===
**Docker**

- Image (recipe) → Container (running) → Registry
- FROM · WORKDIR · COPY · RUN · EXPOSE · USER · CMD
- docker build -t app:1.0 . · run -d -p 8080:3000
- ps · logs -f · exec -it · stop
- Volume = data · Compose = multi-container · no secrets in images
===questions===
Q: Image aur container ka fark? || The difference between an image and a container?
* Image template hai, container uska chalta hua instance || An image is a template; a container is a running instance of it
- Dono same hain || They're the same
- Container template hai || A container is a template
> Ek image se kai containers chal sakte hain. || Many containers can run from one image.

Q: -p 8080:3000 ka matlab? || What does -p 8080:3000 mean?
- Container ka port 8080 || The container's port 8080
* Host ka port 8080 → container ka port 3000 || Host port 8080 → container port 3000
- 8080 MB memory || 8080 MB of memory
> Pehla host, doosra container port. || The first is the host port, the second the container port.

Q: Database container ka data bachane ke liye? || To keep a database container's data?
- docker stop || docker stop
* Volume use karo || Use a volume
- Image ka naam badlo || Rename the image
> Volume container hatne ke baad bhi data rakhta hai. || A volume keeps data even after the container is removed.
