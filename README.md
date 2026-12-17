# WINGS

**A one stop shop for all things related to learning and mastering calisthenics.**

[![Live App](https://img.shields.io/badge/live-wings-db7dd5?style=flat-square)](https://wingssw.com)
[![Made with React](https://img.shields.io/badge/React-Vite-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Deployed on Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?style=flat-square&logo=cloudflare)](https://pages.cloudflare.com)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com)

<!-- Swap these for real screenshots or a GIF of the app in use -->
<p align="center">
  <img src="./wings/public/ex1.png" width="30%" />
  <img src="./wings/public/ex2.png" width="30%" />
  <img src="./wings/public/ex3.png" width="30%" />
</p>

<p align="center">
  <img src="./wings/public/ex6.png" width="30%" />
  <img src="./wings/public/ex4.png" width="30%" />
  <img src="./wings/public/ex5.png" width="30%" />
</p>

---

## What it is

WINGS is a Progressive Web App for tracking and progressing calisthenics skills — think planches, front levers, and muscle-ups — without needing equipment beyond a bar and your own bodyweight. It grew out of my own training and knowledge, and is now used by a real community: **1,200+ monthly active users** and a **peak of 1,400 daily active users**, backed by a **30k-follower Instagram audience**.

Most fitness apps are built around gym equipment and generic programming. WINGS is built specifically around bodyweight skill progressions, specifically, calisthenics. The information you'll learn here is the kind of structured, prerequisite-based training that elite calisthenics athletes actually follow. What seperates this calisthenics app from others is that here, athletes will actually learn how to train and create their own workout, not just follow other's workout plans. This is self-learning optimized for calisthenics. Enjoy!

## Features

- Skill-based personalized progression tracking (prerequisite chains, grouped by muscle and skill structure)
- Installable PWA — mobile responsive, intuitive UI
- Real-time sync via Firebase (progress persists across devices)
- Daily streak system to encourage daily progress and user engagement
- Competitive ranked system based on streak length and learned skill difficulty
- Squads — an invite-only group of up to 10, with a shared week, a squad tier, and a link or code to join
- Clean, minimal, aesthetic UI, designed for the user
- Dashboard with your streak, rank progress, and the skills you're in the middle of
- Workout log — filters, time ranges, stats, and copy, edit, share, or delete. The play button copies a log and starts it
- Live sessions — a plan, sets with rest, a "last time" hint, drafts you can resume, a 4-hour auto-end, and a 240-minute cap if you type the duration yourself
- Skill tree as a map or a list, plus tutorials with progressions and creator videos
- Learn hub and training guides, including Gym vs Calisthenics, Full-body vs Split, Rest & Recovery, and General Nutrition
- Unique usernames, account settings, and account deletion
- Preset skill profile pictures, with initials until you pick one
- Phone layout with bottom tabs, offline use, and an update toast when a new version is ready

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | HTML/CSS, React, Vite |
| Backend / Data | Firebase (Auth, Firestore) |
| Hosting | Cloudflare Pages |
| Add'l Libraries | React Select, React Flow |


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

You'll need your own Firebase project credentials in a `.env.local` file .

## License

All rights reserved. This code is publicly viewable for portfolio purposes, but is not licensed for reuse, modification, or redistribution without permission.

## Contact

Built by [Ethan Tay](https://github.com/1prcntethan) — [ethantay1prcnt@gmail.com](mailto:ethantay1prcnt@gmail.com) · [LinkedIn](https://linkedin.com/in/ethanjtay)
