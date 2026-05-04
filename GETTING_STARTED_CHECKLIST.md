# 📋 Getting Started Checklist

## Pre-Start Verification
- [ ] Node.js installed (`node --version` should show v16+)
- [ ] Python installed (`python --version` should show v3.9+)
- [ ] All project files downloaded
- [ ] You are in the `d:\financial portfolio` directory

## Installation (One-time)
- [ ] Backend dependencies: `cd backend && npm install`
- [ ] Frontend dependencies: `cd frontend && npm install`
- [ ] ML venv created: `cd ml-service && python -m venv venv`
- [ ] ML dependencies: `pip install -r requirements.txt`

## Configuration (One-time)
- [ ] Backend `.env` file exists with MongoDB URI
- [ ] Frontend `.env` file has `VITE_API_BASE_URL=http://localhost:5000`
- [ ] ML Service `.env` file configured
- [ ] MongoDB running locally OR Atlas connection string updated

## Startup (Every time you use the app)
- [ ] Run: `start-all.bat` (Windows) or `bash start-all.sh` (Mac/Linux)
- [ ] Wait 5-10 seconds for all services to start
- [ ] You'll see 3 terminal windows open

## Verification (Every time after startup)
- [ ] Run in a new terminal: `node test-api.js`
- [ ] All 10 tests should pass ✅
- [ ] If any fail, check error messages

## Usage
- [ ] Open browser: **http://localhost:3000**
- [ ] Register a new account
- [ ] Create a portfolio
- [ ] Add some transactions (or API will)
- [ ] Click "Generate Predictions"
- [ ] See risk predictions with color coding

## Testing
- [ ] Test API: `node test-api.js` (should see 10 passes)
- [ ] Test frontend: Register and login
- [ ] Test ML: Check predictions generate correctly
- [ ] Test backend: Check terminal for errors

## Troubleshooting
- [ ] If services won't start: Check ports 3000, 5000, 8000 are free
- [ ] If tests fail: Check MongoDB connection
- [ ] If frontend won't connect: Check VITE_API_BASE_URL
- [ ] If ML errors: Check Python dependencies installed

## Learning
- [ ] Read `START_HERE.md` - 5 min overview
- [ ] Read `QUICKSTART.md` - 10 min setup guide
- [ ] Explore frontend at http://localhost:3000
- [ ] Check backend API responses
- [ ] Review code in `/frontend/src`, `/backend/src`, `/ml-service`

## Customization (Optional)
- [ ] Change colors in `frontend/src/styles/`
- [ ] Add more API endpoints in `backend/src/routes/`
- [ ] Enhance ML predictions in `ml-service/main.py`
- [ ] Add more test cases in `test-api.js`

## Deployment (When ready)
- [ ] Set up MongoDB Atlas (or local database)
- [ ] Configure production environment variables
- [ ] Build frontend: `cd frontend && npm run build`
- [ ] Deploy to Heroku, AWS, Google Cloud, or your server

## Support
- [ ] Check `COMPLETE_GUIDE.md` for detailed docs
- [ ] Run `node test-api.js` to verify setup
- [ ] Check terminal output for error messages
- [ ] Review code comments and documentation

---

## Quick Reference

**Start the app:** `start-all.bat`
**Test everything:** `node test-api.js`
**Open dashboard:** http://localhost:3000
**Stop services:** Press Ctrl+C in each terminal
**Restart:** Rerun `start-all.bat`

---

## Success Indicators

✅ All 3 terminals open with running services
✅ test-api.js shows 10 Passed, 0 Failed
✅ Frontend loads at http://localhost:3000
✅ Can create account and login
✅ Can create portfolio and see predictions

---

## Done! 🎉

Once all checkboxes are complete, your application is fully operational.

Check `COMPLETE_GUIDE.md` for next steps and advanced features.
