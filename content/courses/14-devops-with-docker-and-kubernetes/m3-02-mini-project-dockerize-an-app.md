---
title: Mini project: ek app ko Dockerize karo
type: task
minutes: 120
free: false
---
===hi===
## S – Project ka goal
Ek chhota web app (Node / Python) aur database ko containers mein chalao, taaki koi bhi `docker compose up` se 5 minute mein poora app chala sake. Yeh aapke DevOps portfolio ka pehla project hai.

## H – Kya karna hai
1. **App:** ek simple API (jaise "notes" ya "todo"): GET / POST endpoints, data Postgres ya MongoDB mein. Apna likho ya koi open-source sample lo (license dekho).
2. **Dockerfile:** chhoti base image (alpine / slim), dependency layer cache ke liye pehle, `USER` non-root, `.dockerignore`.
3. **Multi-stage build** (agar build step hai, jaise React / TypeScript).
4. **docker-compose.yml:** web + db + volume; secrets `.env` se (aur `.env.example` repo mein, asli `.env` nahi).
5. **Health check:** app ka `/health` endpoint aur compose mein `healthcheck`.
6. **Image push:** Docker Hub / GHCR pe version tag (1.0) ke saath.
7. **README:** prerequisites, ek command se chalana, ports, aur architecture ka chhota diagram.

## J – Submit karne se pehle check
- GitHub repo: Dockerfile, .dockerignore, docker-compose.yml, .env.example, README.
- `docker compose up` saaf machine pe chalta hai; data restart ke baad bhi rehta hai.
- Image size likho (before / after optimisation).
- Koi password / key repo ya image mein nahi.
===en===
## S – Project goal
Run a small web app (Node / Python) and a database in containers, so anyone can bring up the whole app in 5 minutes with `docker compose up`. This is the first project in your DevOps portfolio.

## H – What to do
1. **App:** a simple API (such as "notes" or "todo"): GET / POST endpoints, data in Postgres or MongoDB. Write your own or take an open-source sample (check the licence).
2. **Dockerfile:** a small base image (alpine / slim), the dependency layer first for caching, a non-root `USER`, a `.dockerignore`.
3. **Multi-stage build** (if there's a build step, like React / TypeScript).
4. **docker-compose.yml:** web + db + a volume; secrets from `.env` (with `.env.example` in the repo, not the real `.env`).
5. **Health check:** a `/health` endpoint in the app and a `healthcheck` in compose.
6. **Push the image:** to Docker Hub / GHCR with a version tag (1.0).
7. **README:** prerequisites, a one-command start, ports, and a small architecture diagram.

## J – Check before you submit
- A GitHub repo: Dockerfile, .dockerignore, docker-compose.yml, .env.example, README.
- `docker compose up` works on a clean machine; data survives a restart.
- Note the image size (before / after optimisation).
- No password / key in the repo or the image.
