# Synaptica Web

Frontend application for Synaptica — a Behavioral Analytics Platform that analyzes public technology discourse and visualizes emotional trends, discussion intensity, and cognitive complexity.

This project consumes the Synaptica API and presents insights through an interactive observatory-style dashboard.

---

## Overview

Synaptica transforms public discussions into behavioral signals.

The platform ingests discussions from Hacker News, analyzes posts and comments, and visualizes:

* Emotional trends
* Discussion intensity
* Cognitive load
* Trending topics
* Behavioral signals

The frontend provides a research-oriented interface for exploring these insights.

---

## Features

### Dashboard Overview

* Global emotional summary
* Trending keywords
* Hot topics detection
* Recent analyzed posts
* Recent analyzed comments

### Post Insight

Explore individual discussions:

* Emotion summary
* Emotional timeline
* Discussion metadata
* Most significant comments

### Analytics Visualization

* Emotion distribution charts
* Emotional drift timeline
* Discussion intensity indicators

---

## Architecture

```text
Synaptica API
       ↓
REST APIs
       ↓
Next.js Frontend
       ↓
Interactive Analytics Dashboard
```

---

## Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* Recharts

### Backend

See:

synaptica-api

---

## Getting Started

Install dependencies:

```bash
npm install
```

Create environment file:

```bash
cp .env.example .env.local
```

Configure:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

Run development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Environment Variables

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

| Variable                 | Description            |
| ------------------------ | ---------------------- |
| NEXT_PUBLIC_API_BASE_URL | Synaptica API base URL |

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx
│   └── posts/[id]/page.tsx
│
├── components/
│   ├── charts/
│   └── ui/
│
├── lib/
│   ├── api.ts
│   └── text.ts
│
└── types/
```

---

## Example Screens

### Dashboard

* Emotional overview
* Trending keywords
* Hot topics
* Recent discussions

### Post Insight

* Emotion timeline
* Discussion analysis
* Behavioral signals

---

## Purpose

Most analytics platforms focus on engagement metrics.

Synaptica focuses on behavioral signals:

* What people discuss
* How emotions evolve
* Which discussions become emotionally intense
* How cognitive complexity changes over time

The project was built as a portfolio-grade demonstration of:

* Product Engineering
* Data Engineering
* Behavioral Analytics
* Applied NLP
* Full Stack Development

---

## License

MIT License
