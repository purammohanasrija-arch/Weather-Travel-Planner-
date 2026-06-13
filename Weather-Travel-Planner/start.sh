#!/bin/bash
echo "🚀 Starting Weather Planner..."

# Start server in background
cd server
npm install &>/dev/null
node server.js &
SERVER_PID=$!
echo "✅ Server started (PID $SERVER_PID) → http://localhost:5000"

# Start client
cd ../client
npm install &>/dev/null
echo "✅ Starting React client → http://localhost:3000"
npm start
