# TrailMate Dashboard (Debug Lab)

A small hiking dashboard with demo data. It has 2 bugs. Your job: reproduce each bug, find the code issue, and fix it.

## Setup

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in Chrome.

## Bug 1: Typing in Trip notes is slow

### How to reproduce
1. Open http://localhost:5173
2. Click the Trip notes box
3. Type the word hello, one letter at a time

### Expected result
Each letter shows up straight away.

### Actual result
Each letter shows up late and the box feels stuck.

## Bug 2: Run trip check turns the page blank

### How to reproduce
1. Open http://localhost:5173
2. Click Run trip check

### Expected result
The rest of the page stays. If the trip check log fails, only the log area shows a message.

### Actual result
The whole page turns white.
