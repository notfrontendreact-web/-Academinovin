#!/bin/bash
# Start script for edu-platform
# Backend runs on port 3000, Frontend on port 5173

echo "🚀 Starting Edu Platform..."
echo "=================================="
echo "Backend:  http://localhost:3000"
echo "Frontend: http://localhost:5173"
echo "=================================="

# Start backend
cd "$(dirname "$0")/backend"
node index.js &
BACKEND_PID=$!

# Start frontend dev server
cd "$(dirname "$0")/frontend"
npx vite --host 0.0.0.0 &
FRONTEND_PID=$!

echo ""
echo "✅ Backend PID: $BACKEND_PID"
echo "✅ Frontend PID: $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop both servers"

# Trap SIGINT to kill both processes
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" SIGINT SIGTERM

wait
