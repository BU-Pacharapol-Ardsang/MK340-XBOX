# MK340-NextPlay

NextPlay UX workshop prototype website built with Next.js (App Router), based on the feature list in `detail.txt`.

## Stack

- Next.js 16 + React 19 + TypeScript
- App Router (static pages + dynamic game detail route)
- ESLint (flat config)

## Features from workshop scope

1. Search + Smart Filters  
   - Search with auto-suggest (title/genre/tag)  
   - Filters: Genre, Co-op/Multiplayer, New/Leaving Soon, Controller, Difficulty, Play time  
   - Sort: Popular / Recently Added / Highest Rated
2. Browse All Games (Catalog)  
   - Grid catalog with pagination  
   - Quick filter chips (All, Co-op, New, Story, Chill)
3. Game Detail Page  
   - Trailer, short description, tags, minimum requirements  
   - "Why you will like this" bullets  
   - CTA: Play in NextPlay App / Get NextPlay Plus
4. Collections / Curated Lists  
   - Recently Added, Leaving Soon, Editor Picks, Co-op Weekend  
   - Similar games section
5. Personalization: Pin Genre  
   - Save preferred genres in localStorage  
   - Re-rank catalog based on pinned genres
6. Play Later (Wishlist)  
   - Add/remove from cards and detail page  
   - Stored in localStorage
7. Plans & Benefits  
   - Compare NextPlay Basic vs NextPlay Plus  
   - Benefits summary  
   - Sticky CTA button

Nice-to-have included:
- Quiz Recommender (3 quick questions -> recommended games)
- Notification subscribe UI mock

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```
