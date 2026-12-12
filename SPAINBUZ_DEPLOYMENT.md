# Spainbuz: Deployment Instructions

**Project:** Spainbuz (`spainbuzz`) — Spanish-Language News Portal & Editorial CMS  
**Purpose:** Production build, database seeding, and live server deployment handoff  
**Target Environment:** Linux / Ubuntu VPS or Cloud VM (Node.js 20+ / PM2 + Nginx reverse proxy, or Docker)

---

## 1. Architecture & Access Overview

Spainbuz is a full-stack **Next.js 16 (App Router + Turbopack)** application with built-in API routes, **NextAuth.js** JWT authentication, and **MongoDB** (via Mongoose + GridFS) for articles, categories, portal settings, users, ad snippets, and uploaded media. There is no separate backend microservice; all SSR pages, static routes, and `/api/*` endpoints run inside a single Next.js server process.

| Component | Default Binding | Access / Routing |
|---|---|---|
| **Next.js Web App & API** | `127.0.0.1:3000` (or `0.0.0.0:3000`) | Public traffic via Nginx reverse proxy on `http://<SERVER_IP>:80` → `http://127.0.0.1:3000` |
| **Editorial Dashboard** | `/dashboard` (on port `3000`) | Protected by `src/proxy.ts` JWT middleware; unauthenticated requests redirect to `/auth/signin` |
| **Media & Image Proxy** | `/api/media/*` & `/assets/*`, `/images/*` | `src/proxy.ts` rewrites image requests to `/api/media/path/[...path]` backed by MongoDB GridFS (`darpanMedia` bucket) with `public/` fallback |
| **MongoDB Database** | External Atlas cluster (`mongodb+srv://...` / `27017`) or local `127.0.0.1:27017` | Accessed internally by the Next.js server and seed scripts over TLS/TCP |

---

## 2. Prerequisites & Client Action Items

| Item | Details |
|---|---|
| **Client Git Repository** | The client will provide their own Git repository URL for Spainbuz and **must add `beetrix360-projects` as a collaborator** with push/read access before deployment. |
| **Server Runtime** | Node.js `>= 20.x` (tested on Node `v20+` / `v26.x`), `npm >= 10.x`, Git, and a process manager (`pm2`) or Docker Engine. |
| **Server Folder** | Dedicated application directory on the server, e.g. `/var/www/spainbuzz` or `/opt/spainbuzz`. |
| **MongoDB Database** | A provisioned MongoDB instance (MongoDB Atlas or self-hosted MongoDB 6+/7+) with a dedicated database (e.g., `spainbuzz_prod`) and network/IP allowlist access from the server's public IP. |
| **Environment File** | One `.env.local` (or `.env.production`) file at the repo root (Section 4). Never commit this file to Git. |
| **Reverse Proxy** | Nginx configured to forward `http://<SERVER_IP>:80` → `http://127.0.0.1:3000` (no domain/DNS or SSL required yet). |

---

## 3. Tech Stack & Infrastructure

### Application Stack (`package.json`)

| Layer | Technology / Package | Version | Role |
|---|---|---|---|
| **Framework** | `next` (App Router, Turbopack, Cache Components, Partial Prefetching) | `16.4.6` | SSR, static prerendering, and `/api/*` route handlers |
| **UI Runtime** | `react`, `react-dom` | `19.3.0` | Client and server React components |
| **Language** | `typescript`, `tsx` | `^5`, `^4.23.15` | Type safety (`strict: true`) and CLI script execution (`seed*`) |
| **Styling** | `tailwindcss`, `@tailwindcss/turbopack`, `clsx`, `tailwind-merge` | `4.3.3` | Tailwind CSS v4 with custom dark-theme CSS variables |
| **Database & Storage** | `mongoose` + MongoDB GridFS (`darpanMedia`) | `^9.13.2` | Articles, categories, users, ads, settings, and binary media storage |
| **Authentication** | `next-auth`, `bcryptjs` | `^4.24.15`, `^3.0.3` | Credentials login with JWT sessions (`strategy: "jwt"`) |
| **Validation & UI** | `zod`, `lucide-react`, `@tanstack/react-table`, `recharts`, `sonner` | `^4.6.7` / latest | Env/API schema validation, icons, dashboard tables, charts, toasts |

### Infrastructure & Process Configuration

- **Port Mapping:** Next.js listens on port `3000` by default (`next start` / `PORT=3000`). Bind Nginx on port `80` (`<SERVER_IP>:80`) and proxy to `127.0.0.1:3000`.
- **Next.js Config (`next.config.ts`):**
  - `cacheComponents: true`
  - `partialPrefetching: true`
  - `turbopack.rules` for `*.css` via `@tailwindcss/turbopack`
- **Build Requirements:** `npm run build` compiles the Next.js production bundle (`.next/`) and statically prerenders routes. Internet access is required during `npm install` to download platform-specific native bindings (e.g., `@tailwindcss/oxide-linux-x64-gnu` on Linux, `@next/swc-*`).
- **Database Initialization:** Mongoose schemas create collections automatically on demand, and `npm run seed` + `npm run seed:media` populate initial categories, articles, portal settings, admin user, and GridFS media assets.

---

## 4. Environment Variables

Create `.env.local` at the repository root (also read by `dotenv` in `scripts/seed.ts`, `scripts/seed-media.ts`, and `scripts/migrate-public-images.ts`). Validated at runtime by `src/lib/env.ts`:

| Variable | Required | Description | Example / Format |
|---|---|---|---|
| `USE_DATABASE` | Yes | Enables (`true`) or disables (`false`) MongoDB queries; must be `true` for live CMS/auth/media | `true` |
| `MONGO_URI` | Yes (if `USE_DATABASE=true`) | MongoDB connection string; must include a valid database name | `mongodb+srv://<db_user>:<db_password>@<cluster_host>/spainbuzz_prod?retryWrites=true&w=majority` |
| `NEXTAUTH_SECRET` | Yes | Secret used by NextAuth.js and `src/proxy.ts` to sign/verify JWT session tokens | `<generate_with_openssl_rand_base64_32>` |
| `NEXTAUTH_URL` | Yes | Base URL where the app is accessed (use server IP while no domain is assigned) | `http://<SERVER_IP>` or `http://<SERVER_IP>:3000` |
| `SEED_ADMIN_EMAIL` | Optional | Initial admin email created by `npm run seed` (defaults to `admin@darpan.local`) | `<admin_email>` |
| `SEED_ADMIN_PASSWORD` | Optional | Initial admin password created by `npm run seed` (change immediately after first login) | `<strong_admin_password>` |

> **Security Note:** Never commit `.env.local` or expose real database credentials or `NEXTAUTH_SECRET` values in Git. `.gitignore` already excludes `.env*`.

---

## 5. External Integrations & Internal API Connections

Spainbuz does **not** require paid third-party AI or search API keys to run.

### External Services
- **MongoDB (Atlas or Self-Hosted):** Primary persistence for articles, categories, users, ad placements, portal settings, and GridFS binary media (`darpanMedia`).
- **YouTube Embeds (`youtube.com/embed/...`):** Embedded video playback in `VideoSection.tsx` and article video posts (client-side iframe; no API key required).
- **Programmatic Ad Networks (Optional):** Ad slots in `/dashboard/ads` support custom HTML/JS snippets (e.g., Google AdSense / DoubleClick) if configured by the editorial team.

### Internal Next.js API Endpoints

| Endpoint | Methods | Auth Required | Purpose |
|---|---|---|---|
| `/api/auth/[...nextauth]` | `GET`, `POST` | Public | NextAuth.js credentials sign-in and JWT session handling |
| `/api/auth/signup` | `POST` | Public | User registration |
| `/api/articles` | `GET`, `POST` | `GET` public / `POST` protected | List and create news articles |
| `/api/articles/[slug]` | `GET`, `PUT`, `DELETE` | `PUT`/`DELETE` protected | Fetch, update, or delete an article by slug |
| `/api/articles/[slug]/view` | `POST` | Public | Atomically increments and returns live article view count |
| `/api/categories` | `GET`, `POST` | `GET` public / `POST` protected | List and create categories |
| `/api/categories/[slug]` | `GET`, `PUT`, `DELETE` | `PUT`/`DELETE` protected | Fetch, update, or delete a category |
| `/api/ads`, `/api/ads/[id]`, `/api/ads/bulk` | `GET`, `POST`, `PUT`, `DELETE` | `GET` public / mutations protected | Manage live ad slots (`top-leaderboard`, `in-feed-1`, `in-feed-2`, `between-sections-banner`, `sticky-footer`, etc.) |
| `/api/ads/[id]/track` | `POST` | Public | Atomically increments ad `impressions`, `clicks`, and `closes` |
| `/api/media`, `/api/media/[id]` | `GET`, `POST`, `DELETE` | `GET`/`POST`/`DELETE` protected | Upload (up to 100 MB) and manage images/videos in MongoDB GridFS |
| `/api/media/path/[...path]` | `GET` | Public | Serves GridFS/public images rewritten by `src/proxy.ts` |
| `/api/settings` | `GET`, `PUT` | `GET` public / `PUT` protected | Portal title, description, ticker, comments, and pagination settings |

---

## 6. Step-by-Step Live Server Deployment

Run the following commands on the target Linux server (Ubuntu/Debian example):

### 1. Clone the Client Repository
```bash
sudo mkdir -p /var/www/spainbuzz
sudo chown -R $USER:$USER /var/www/spainbuzz
git clone <CLIENT_REPO_URL> /var/www/spainbuzz
cd /var/www/spainbuzz
```

### 2. Create `.env.local`
```bash
cat <<'EOF' > .env.local
USE_DATABASE=true
MONGO_URI=mongodb+srv://<db_user>:<db_password>@<cluster_host>/spainbuzz_prod?retryWrites=true&w=majority
NEXTAUTH_SECRET=<replace_with_openssl_rand_base64_32_output>
NEXTAUTH_URL=http://<SERVER_IP>
SEED_ADMIN_EMAIL=<admin_email>
SEED_ADMIN_PASSWORD=<strong_admin_password>
EOF
```
Generate a secure `NEXTAUTH_SECRET` with:
```bash
openssl rand -base64 32
```

### 3. Install Dependencies
```bash
npm ci
```
*(If `npm ci` fails due to a cross-OS `package-lock.json` optional native binding mismatch, remove `node_modules` and `package-lock.json` and run `npm install`.)*

### 4. Seed Database & Media Assets
Populate initial categories, articles, settings, admin user, and GridFS media:
```bash
npm run seed
npm run seed:media
```
*(Optional: if migrating additional static files from `public/` into GridFS, run `npm run migrate:public-images`.)*

### 5. Build the Production Bundle
```bash
npx tsc --noEmit
npm run build
```

### 6. Start & Daemonize with PM2
```bash
npm install -g pm2
pm2 start npm --name "spainbuzz" -- start
pm2 save
pm2 startup
```
*(Run the `sudo env PATH=...` command output by `pm2 startup` so Spainbuz restarts automatically on server reboot.)*

### 7. Configure Nginx Reverse Proxy (IP-Based, Port 80)
Create `/etc/nginx/sites-available/spainbuzz`:
```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;

    client_max_body_size 100M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```
Enable and reload Nginx:
```bash
sudo ln -sf /etc/nginx/sites-available/spainbuzz /etc/nginx/sites-enabled/spainbuzz
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

> **Note:** `client_max_body_size 100M;` matches the `100 MB` upload limit in `src/app/api/media/route.ts`.

---

## 7. Troubleshooting & Health Checks

### Verification Commands
```bash
# 1. Check PM2 process status and logs
pm2 status
pm2 logs spainbuzz --lines 50

# 2. Verify port 3000 is listening locally
ss -tlnp | grep 3000

# 3. Verify homepage & API responses locally and via Nginx
curl -I http://127.0.0.1:3000
curl -I http://<SERVER_IP>
curl -s http://127.0.0.1:3000/api/categories | head -c 300
```

### Common Issues & Fixes
- **`Cannot find native binding` (`@tailwindcss/oxide-*` or `@next/swc-*`) on `npm run build`:**  
  Occurs when `package-lock.json` was generated on another OS (e.g., Windows/macOS). Fix with:
  ```bash
  rm -rf node_modules package-lock.json .next
  npm install
  npm run build
  ```
- **`MONGO_URI is missing` / Database connection error:**  
  Verify `.env.local` exists in `/var/www/spainbuzz`, `USE_DATABASE=true`, `MONGO_URI` includes the database name (`/<dbname>`), and the server's IP is allowlisted in MongoDB Atlas.
- **`/dashboard` redirects in a loop or rejects login:**  
  Ensure `NEXTAUTH_SECRET` is set and `NEXTAUTH_URL` matches the exact `http://<SERVER_IP>` (or `http://<SERVER_IP>:3000`) used in the browser.
- **Media upload returns `413 Request Entity Too Large`:**  
  Ensure `client_max_body_size 100M;` is set in the Nginx server block and Nginx was reloaded.

---

## 8. Done-When Checklist

- [ ] Client has provided the Git repository and added **`beetrix360-projects`** as a collaborator.
- [ ] `.env.local` is configured on the server with valid `MONGO_URI`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL=http://<SERVER_IP>`.
- [ ] `npm run seed` and `npm run seed:media` completed without errors.
- [ ] `npx tsc --noEmit` and `npm run build` exited with code `0`.
- [ ] `pm2 status` shows `spainbuzz` as `online` and listening on `127.0.0.1:3000`.
- [ ] `http://<SERVER_IP>` loads the Spanish homepage (`200 OK`) with all images, categories, and ad slots rendering.
- [ ] `http://<SERVER_IP>/auth/signin` authenticates with the seeded admin account and loads `/dashboard`.
