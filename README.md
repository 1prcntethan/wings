# WINGS

**A one stop shop for all things related to learning and mastering calisthenics.**

[![Live App](https://img.shields.io/badge/live-wings-db7dd5?style=flat-square)](https://wingssw.com)
[![Made with React](https://img.shields.io/badge/React-Vite-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Deployed on Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?style=flat-square&logo=cloudflare)](https://pages.cloudflare.com)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com)

<p align="center">
  <img src="./wings/public/ex1.png" width="32%" />
  <img src="./wings/public/ex2.png" width="32%" />
  <img src="./wings/public/ex3.png" width="32%" />
</p>

<p align="center">
  <img src="./docs/media/skill-tree-demo.gif" width="23%" />
  <img src="./docs/media/squads-demo.gif" width="23%" />
  <img src="./docs/media/ex4-dashboard.png" width="23%" />
  <img src="./docs/media/ex5-workout-log.png" width="23%" />
</p>

---

## What it is

WINGS is a Progressive Web App for tracking and progressing calisthenics skills — think planches, front levers, and muscle-ups — without needing equipment beyond a bar and your own bodyweight. It grew out of my own training and knowledge, and is now used by a real community: **1,200+ monthly active users** and a **peak of 1,400 daily active users**, backed by a **30k-follower Instagram audience**.

Most fitness apps are built around gym equipment and generic programming. WINGS is built specifically around bodyweight skill progressions, specifically, calisthenics. The information you'll learn here is the kind of structured, prerequisite-based training that elite calisthenics athletes actually follow. What separates this calisthenics app from others is that here, athletes will actually learn how to train and create their own workout, not just follow other's workout plans. This is self-learning optimized for calisthenics. Enjoy!

## Features

- Interactive prerequisite skill tree (`@xyflow/react`) grouped by muscle and skill structure
- Installable offline-capable PWA — mobile responsive, minimal UI
- Real-time sync via Firebase Auth & Firestore (progress persists across devices)
- Daily streak system and competitive ranked system based on streak length and learned skill difficulty
- Squads — train with up to 10 friends with invite links/codes, weekly & 14-day group stats, leaderboards, and privacy-first group ranks
- Preset SVG calisthenics skill avatars synced across dashboard and squads

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite, PWA (`vite-plugin-pwa`) |
| Backend / Data | Firebase (Auth, Firestore, Cloud Functions) |
| Hosting | Cloudflare Pages |
| Add'l Libraries | React Flow (`@xyflow/react`), React Select |


## Training and workout tracking

- Browse training guides in the Learn hub, including Rest & Recovery, Bulking vs Cutting, and Setting Realistic Goals.
- Follow your daily streak, rank, and skills in progress on the dashboard. Your rank reflects your streak and the difficulty of the skills you’ve learned.
- Filter workout history by date, review stats, and copy, edit, share, or delete logs. Start a live session from a previous workout with the play button.
- Plan live sessions, record sets, time rests, and see what you did last time. Resume saved drafts or let sessions end automatically after four hours. Manual durations are capped at 240 minutes.

## Traction & Audience

| Audience | Count |
|---|---|
| Instagram community | 33k+ followers |
| Total view count | 3.5M+ views |
| Monthly active users | 1,200+ users |
| Peak daily active users | 1,400 users |

## Local development

Clone and run locally if you want to explore the codebase:

```bash
git clone https://github.com/1prcntethan/wings.git
cd wings
npm install
npm run dev
```

You'll need your own Firebase project credentials in a `.env.local` file.

## License

All rights reserved. This code is publicly viewable for portfolio purposes, but is not licensed for reuse, modification, or redistribution without permission.

## Contact

Built by [Ethan Tay](https://github.com/1prcntethan) — [ethantay1prcnt@gmail.com](mailto:ethantay1prcnt@gmail.com) · [LinkedIn](https://linkedin.com/in/ethanjtay)
