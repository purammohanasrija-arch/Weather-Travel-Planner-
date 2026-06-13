@echo off
echo Starting Weather Planner...
echo.

echo [1/2] Starting Server...
cd server
start cmd /k "npm install && node server.js"
cd ..

timeout /t 3 /nobreak > nul

echo [2/2] Starting Client...
cd client
start cmd /k "npm install && npm start"
cd ..

echo.
echo Both windows opened!
echo Server: http://localhost:5000
echo Client: http://localhost:3000
