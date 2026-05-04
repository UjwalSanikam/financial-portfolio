@echo off
REM Start all services for development on Windows

echo.
echo ====================================================
echo   Financial Portfolio Application - Start All
echo ====================================================
echo.

REM Check if ml-service venv exists
if not exist "ml-service\venv" (
    echo [1/4] Creating Python virtual environment...
    cd ml-service
    python -m venv venv
    cd ..
    echo [✓] Virtual environment created
    echo.
)

REM Check if dependencies are installed
if not exist "backend\node_modules" (
    echo [2/4] Installing backend dependencies...
    cd backend
    call npm install
    cd ..
    echo [✓] Backend dependencies installed
    echo.
)

if not exist "frontend\node_modules" (
    echo [3/4] Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
    echo [✓] Frontend dependencies installed
    echo.
)

REM Activate ML venv and install Python deps if needed
echo [4/4] Setting up ML service...
cd ml-service
call venv\Scripts\activate.bat
pip install -q -r requirements.txt >nul 2>&1
cd ..
echo [✓] ML service ready
echo.

REM Start services
echo ====================================================
echo   Starting Services...
echo ====================================================
echo.

echo [Starting ML Service on port 8000...]
cd ml-service
start "ML Service" cmd /k "venv\Scripts\activate.bat && python -m uvicorn main:app --reload --port 8000"
cd ..
timeout /t 2 /nobreak >nul

echo [Starting Backend on port 5000...]
cd backend
start "Backend" cmd /k "npm run dev"
cd ..
timeout /t 2 /nobreak >nul

echo [Starting Frontend on port 3000...]
cd frontend
start "Frontend" cmd /k "npm run dev"
cd ..

echo.
echo ====================================================
echo   ✓ All Services Started!
echo ====================================================
echo.
echo   Frontend:   http://localhost:3000
echo   Backend:    http://localhost:5000
echo   ML Service: http://localhost:8000
echo.
echo   New command windows have been opened for each service.
echo.
echo   When ready, run this command to test all APIs:
echo   $ node test-api.js
echo.
echo ====================================================
pause
