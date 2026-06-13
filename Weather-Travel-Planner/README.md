# 🌍 Weather Travel Planner

## Quick Start

### 1. Install & Run Server
```bash
cd server
npm install
node server.js
```
Server runs at: http://localhost:5000

### 2. Install & Run Client (new terminal)
```bash
cd client
npm install
npm start
```
App opens at: http://localhost:3000

### Prerequisites
- Node.js v16+
- MongoDB running locally (`mongod`)

### Features
- 🌤 Live weather by city or GPS
- 🗺️ 105 Famous Places with icons & categories
- 📊 5-day temperature forecast chart
- ✈️ Trip planner with budget calculator
- 🔐 Login / Sign Up (JWT auth)
- 🤖 AI Travel Chatbot (covers all 105 places)
- ❤️ Favourite cities & search history
- 🌙 Auto dark mode

### .env (server/)
```
OPENAI_API_KEY=your_key_here
JWT_SECRET=mysecret123
PORT=5000
```
