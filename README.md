# Doctor Tracker

An admin portal for managing doctors and their patients. In development.

## Local setup

Requires Node 22 and MongoDB.

```bash
# API, http://localhost:4000
cd server
cp .env.example .env
npm install
npm run dev

# Web app, http://localhost:3000 (second terminal)
cd client
cp .env.example .env.local
npm install
npm run dev
```
