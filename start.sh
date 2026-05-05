#!/bin/bash
# FootballIQ - one-command startup

echo ""
echo "  ⚽  FootballIQ Startup"
echo "  ========================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "  ✗ Node.js not found."
  echo "    Install it from https://nodejs.org (choose LTS version)"
  exit 1
fi

NODE_VER=$(node -v)
echo "  ✓ Node.js $NODE_VER"

# Check .env
if [ ! -f "backend/.env" ]; then
  echo ""
  echo "  ✗ backend/.env not found. Creating from template..."
  cp backend/.env.example backend/.env
  echo "    Edit backend/.env and add your API keys, then run this script again."
  exit 1
fi

echo "  ✓ backend/.env found"

# Install dependencies
echo ""
echo "  Installing dependencies..."
cd backend && npm install --silent && cd ..
cd frontend && npm install --silent && cd ..
echo "  ✓ Dependencies installed"

echo ""
echo "  Starting servers..."
echo ""

# Start backend
cd backend
node server.js &
BACKEND_PID=$!
cd ..

sleep 2

# Check backend started
if ! kill -0 $BACKEND_PID 2>/dev/null; then
  echo "  ✗ Backend failed to start. Check backend/.env keys."
  exit 1
fi

echo "  ✓ Backend running  →  http://localhost:3001"

# Start frontend
cd frontend
npx vite &
FRONTEND_PID=$!
cd ..

sleep 3
echo "  ✓ Frontend running →  http://localhost:5173"
echo ""
echo "  ============================================"
echo "   Open http://localhost:5173 in your browser"
echo "  ============================================"
echo ""
echo "  Press Ctrl+C to stop both servers"
echo ""

# Keep running and kill both on Ctrl+C
trap "echo ''; echo 'Stopping...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT
wait
