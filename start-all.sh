#!/bin/bash
# Start all services for development

echo "🚀 Starting Financial Portfolio Application..."
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if ml-service venv exists
if [ ! -d "ml-service/venv" ]; then
    echo -e "${YELLOW}📦 Creating Python virtual environment...${NC}"
    cd ml-service
    python -m venv venv
    cd ..
    echo -e "${GREEN}✅ Virtual environment created${NC}"
fi

# Start ML Service
echo -e "${YELLOW}Starting ML Service on port 8000...${NC}"
cd ml-service
source venv/bin/activate 2>/dev/null || . venv/Scripts/activate
python -m uvicorn main:app --reload --port 8000 &
ML_PID=$!
cd ..
echo -e "${GREEN}✅ ML Service started (PID: $ML_PID)${NC}"
echo ""

# Start Backend
echo -e "${YELLOW}Starting Backend on port 5000...${NC}"
cd backend
npm run dev &
BACKEND_PID=$!
cd ..
echo -e "${GREEN}✅ Backend started (PID: $BACKEND_PID)${NC}"
echo ""

# Start Frontend
echo -e "${YELLOW}Starting Frontend on port 3000...${NC}"
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..
echo -e "${GREEN}✅ Frontend started (PID: $FRONTEND_PID)${NC}"
echo ""

echo -e "${GREEN}════════════════════════════════════════${NC}"
echo "🎉 All services are starting!"
echo ""
echo "📍 Frontend:   http://localhost:3000"
echo "📍 Backend:    http://localhost:5000"
echo "📍 ML Service: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop all services"
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo ""

# Wait for all processes
wait
