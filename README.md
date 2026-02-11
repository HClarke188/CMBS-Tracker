# CMBS Deal Execution Tracker

Interactive dashboard for tracking all tasks in a CMBS conduit transaction — from loan origination through post-closing surveillance.

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Deploy to Vercel (Free)

### Option A: Via GitHub (recommended)

1. Create a GitHub repo and push this project:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   gh repo create cmbs-tracker --private --push
   ```

2. Go to [vercel.com](https://vercel.com) and sign in with GitHub

3. Click "Add New Project" → Import your `cmbs-tracker` repo

4. Click "Deploy" — Vercel auto-detects Vite and configures everything

5. You'll get a live URL like `cmbs-tracker.vercel.app`

### Option B: Via CLI

```bash
npm install -g vercel
npm run build
vercel
```

Follow the prompts. Done.

## Features

- **Phases View**: Navigate 5 execution phases with expandable task details
- **Timeline View**: Gantt-style chart across 24 weeks
- **Task Tracking**: Status (Not Started / In Progress / Blocked / Complete), Priority (Normal / High / Critical), and free-text Notes
- **Auto-Save**: All state persists to localStorage — survives page refreshes
- **Reset**: Clear everything with confirmation dialog

## Data Persistence

Task states save to `localStorage` automatically. This means:
- ✅ Data survives page refreshes and browser restarts
- ✅ No account or backend needed
- ⚠️ Data is per-device (your laptop and phone have separate states)
- ⚠️ Clearing browser data will erase your progress

## Project Structure

```
cmbs-tracker/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    └── App.jsx        # All dashboard code lives here
```
