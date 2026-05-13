# TaskR — Complete Render.com Deployment Guide

## How This Works
Instead of deploying frontend and backend separately,
we deploy EVERYTHING as ONE service on Render.
The Express server builds the React app and serves it.
This means only ONE Render service = simpler + faster.

---

## STEP 1 — Push This Code to GitHub

Open terminal in this folder and run:

```bash
git init
git add .
git commit -m "ready for render"
git remote add origin https://github.com/YOURUSERNAME/taskr.git
git push -u origin main --force
```

Replace YOURUSERNAME with your GitHub username.

---

## STEP 2 — Get Free MongoDB Atlas Database

1. Go to mongodb.com/atlas → Sign up FREE with Google
2. Click "Build a Database" → Choose M0 FREE → Click "Create"
3. Create a username and password → SAVE THEM SOMEWHERE
4. Click "Network Access" (left sidebar) → "Add IP Address"
   → Click "Allow Access from Anywhere" → Confirm
5. Click "Database" (left sidebar) → Click "Connect"
   → Click "Drivers" → Copy the connection string
6. It looks like:
   mongodb+srv://yourname:yourpassword@cluster0.xxxxx.mongodb.net/
7. Add "taskr" at the end:
   mongodb+srv://yourname:yourpassword@cluster0.xxxxx.mongodb.net/taskr

SAVE THIS — you need it in Step 4.

---

## STEP 3 — Get Cloudinary Credentials (Free, for photos)

1. Go to cloudinary.com → Sign up FREE
2. After login go to Dashboard
3. You will see: Cloud Name, API Key, API Secret
4. Copy all three → SAVE THEM

---

## STEP 4 — Deploy on Render.com

1. Go to render.com → Sign up with GitHub (FREE)
2. Click "New +" → "Web Service"
3. Connect your GitHub repo → Select "taskr"
4. Fill in these settings:

   Name:          taskr (or anything you like)
   Region:        Pick closest to you
   Branch:        main
   Root Directory: (leave EMPTY)
   Runtime:       Node
   Build Command: npm run build
   Start Command: npm start
   Plan:          Free

5. Scroll down to "Environment Variables" → Click "Add Environment Variable"
   Add ALL of these one by one:

   Key                      Value
   ─────────────────────────────────────────────────────
   NODE_ENV                 production
   MONGODB_URI              (paste your Atlas URL from Step 2)
   JWT_SECRET               taskrsecretkey123456789abcxyz
   JWT_EXPIRES_IN           30d
   CLOUDINARY_CLOUD_NAME    (from Step 3)
   CLOUDINARY_API_KEY       (from Step 3)
   CLOUDINARY_API_SECRET    (from Step 3)
   CLIENT_URL               https://taskr.onrender.com
   ─────────────────────────────────────────────────────

   (EMAIL variables are optional — skip them for now,
    the app works without emails)

6. Click "Create Web Service"
7. Wait 3-5 minutes for it to build
8. Render gives you a URL like: https://taskr-xxxx.onrender.com
9. Open that URL — your app is LIVE! 🎉

---

## STEP 5 — Add Sample Data

After deploy, you need to add demo workers to your database.
Run this on your LOCAL computer (not Render):

1. Create a file called .env inside the server/ folder
2. Copy contents from server/.env.example into it
3. Fill in your MONGODB_URI (same Atlas URL)
4. Then run:

   cd server
   npm install
   node seed.js

This adds 8 workers, 3 customers, reviews etc to your database.
Login with:
  Customer: customer@taskr.com / password123
  Worker:   worker@taskr.com   / password123

---

## STEP 6 — Gmail Setup (Optional, for email notifications)

1. Go to your Google Account → Security
2. Turn on 2-Step Verification (if not already on)
3. Search for "App Passwords" → Create one → Select "Mail"
4. Google gives you a 16-character password like: abcd efgh ijkl mnop
5. Remove spaces: abcdefghijklmnop
6. Add to Render environment variables:
   EMAIL_HOST     smtp.gmail.com
   EMAIL_PORT     587
   EMAIL_USER     yourgmail@gmail.com
   EMAIL_PASS     abcdefghijklmnop
   EMAIL_FROM     TaskR <noreply@taskr.com>

---

## Common Errors & Fixes

ERROR: "Cannot find module"
FIX: Make sure Root Directory is EMPTY on Render

ERROR: "MongoDB connection failed"
FIX: Check MONGODB_URI is correct, check IP whitelist in Atlas

ERROR: Build failed
FIX: Check the build logs on Render, look for the red error line

ERROR: Page not found after refresh
FIX: Already handled — server.js has catch-all route for React

---

## Your App URLs After Deploy

Frontend + Backend: https://taskr-xxxx.onrender.com
API Health Check:   https://taskr-xxxx.onrender.com/api/health

