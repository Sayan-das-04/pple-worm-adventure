# 🪱 Apple Worm Adventure 🍎

A browser-based puzzle adventure game where players control a worm, collect apples, solve challenging puzzles, avoid obstacles, and reach the destination portal.

Our goal is to create an engaging gaming experience with exciting levels, smooth gameplay, player progression, and a reward-based economy.

## 🎮 Project Overview

**Apple Worm Adventure** is a puzzle-based web game inspired by classic worm and snake puzzle mechanics. Players must think strategically, navigate through different environments, collect apples, grow their worm, and complete level objectives.

The project aims to combine entertaining gameplay with modern full-stack web technologies.

## ✨ Planned Features

- 🪱 Interactive worm movement and controls
- 🍎 Apple collection and worm growth
- 🧩 Challenging puzzle-based levels
- 🚧 Obstacles and collision detection
- 🌀 Portal-based level completion
- 🏆 Score and star-based progression
- 💡 Hint system
- 🪙 Coin and reward system
- 👤 User registration and authentication
- 📊 Player dashboard and progress tracking
- 🥇 Leaderboard and achievements
- 💰 Wallet and reward transaction history
- 📱 Responsive desktop and mobile interface

## 🛠️ Technology Stack

| Technology         | Purpose                      |
| ------------------ | ---------------------------- |
| React.js           | Frontend development         |
| Vite               | Frontend build tool          |
| JavaScript         | Game logic and functionality |
| CSS / Tailwind CSS | Styling and responsive UI    |
| HTML5 Canvas       | Game rendering               |
| Node.js            | Backend runtime              |
| Express.js         | REST API development         |
| MongoDB            | Database                     |
| JWT                | Authentication               |
| Git & GitHub       | Version control              |

## 📁 Project Structure

```text
APPLE-WORM-ADVENTURE/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── game/
│       ├── services/
│       ├── config/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
├── PROJECT-RESEARCH.md
├── README.md
└── .gitignore
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- VS Code

### 1. Clone the repository

```bash
git clone https://github.com/Sayan-das-04/pple-worm-adventure.git
```

### 2. Navigate to the project directory

```bash
cd pple-worm-adventure
```

### 3. Setup the frontend

```bash
cd client
npm install
npm run dev
```

Frontend will run at:

`http://localhost:5173`

### 4. Setup the backend

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GAME_NAME=APPLE WORM ADVENTURE
```

Start the backend:

```bash
npm run dev
```

## 🕹️ Gameplay Concept

The core gameplay loop:

1. Start a level.
2. Control the worm across the puzzle grid.
3. Collect the required apples.
4. Grow the worm.
5. Avoid obstacles and self-collision.
6. Reach the destination portal.
7. Complete the level and earn rewards.

## 🪙 Reward System

The planned reward economy may include:

- Coins for completing levels.
- Hints to help solve difficult puzzles.
- Revive opportunities after failure.
- Extra moves for challenging levels.
- Bonus coins and scores through rewarded advertisements.

Reward transactions will be validated on the backend to prevent duplicate or unauthorized rewards.

## 🚧 Development Status

**Current stage:** Initial Frontend Development

| Module               | Status      |
| -------------------- | ----------- |
| Project setup        | Completed   |
| Initial landing page | In progress |
| Game engine          | Planned     |
| Level management     | Planned     |
| Authentication       | Planned     |
| Database integration | Planned     |
| Reward economy       | Planned     |
| Leaderboard          | Planned     |
| Deployment           | Planned     |

## 🎯 Project Goals

- Build an engaging browser-based puzzle game.
- Develop a responsive and user-friendly interface.
- Implement reliable game mechanics.
- Integrate secure authentication and persistent player progress.
- Design a backend-controlled reward economy.
- Deploy a complete full-stack application.

## 👨‍💻 Developer

**Sayan Das**

B.Tech in Information Technology  
Kalyani Government Engineering College

GitHub: [@Sayan-das-04](https://github.com/Sayan-das-04)

## 📌 Project Repository

[Apple Worm Adventure – GitHub](https://github.com/Sayan-das-04/pple-worm-adventure)

---

_This project is currently under development. Features and implementation details may evolve as development progresses._

**Built with ❤️ and JavaScript.**
