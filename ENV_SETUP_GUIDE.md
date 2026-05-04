# KrishiSaathi Environment Setup Guide

This guide explains how to configure all required environment variables for local development.

## Quick Summary

Your app needs **4 main API keys/credentials**:

| Service           | Status      | Priority  | Where to Get                                       |
| ----------------- | ----------- | --------- | -------------------------------------------------- |
| OpenWeather API   | ❌ Missing  | 🔴 High   | https://openweathermap.org/api                     |
| Postgres Database | ❌ Missing  | 🔴 High   | https://vercel.com/dashboard (Storage → Databases) |
| Sarvam AI API     | ❌ Missing  | 🔴 High   | https://console.sarvam.ai                          |
| Plant.ID API      | ⚠️ Optional | 🟡 Medium | https://www.plant.id                               |

---

## Step-by-Step Setup

### 1️⃣ OpenWeather API (Weather Forecasts)

**Why needed:** Displays weather data on home page, calendar, and crop doctor features.

**Steps:**

1. Go to https://openweathermap.org/api
2. Click "Sign Up" and create a free account
3. Go to your account: https://home.openweathermap.org/users/register
4. After logging in, visit: https://home.openweathermap.org/api_keys
5. Copy your **Default API Key** (looks like: `abc123def456ghi789jkl012`)
6. Open `.env.local` in your editor
7. Replace this line:
   ```
   OPENWEATHER_API_KEY="your_openweather_api_key_here"
   ```
   With your actual key:
   ```
   OPENWEATHER_API_KEY="abc123def456ghi789jkl012"
   ```
8. Save the file and restart your dev server

**Note:** Free tier allows 1,000 calls/day. Perfect for development.

---

### 2️⃣ Vercel Postgres Database (Plant Data Storage)

**Why needed:** Stores plant analysis history, crop predictions, farm insights, and other data.

**Option A: Using Vercel (Recommended for easy setup)**

1. Go to https://vercel.com/dashboard
2. Go to **Storage** tab
3. Click **Create Database** → Select **Postgres**
4. Choose a name (e.g., "krishisaathi-db")
5. Click **Create**
6. Go to the database details page
7. In the **Databases** tab, copy the connection string from "Serverless" section
8. It looks like: `postgres://user:password@host:5432/database?..._`
9. Open `.env.local` and replace:
   ```
   POSTGRES_URL="your_vercel_postgres_connection_string_here"
   ```
   With your actual connection string
10. Save the file

**Option B: Using Self-Hosted Postgres**

1. Set up a PostgreSQL database locally or on a server
2. Get your connection string (format: `postgres://user:password@localhost:5432/krishisaathi`)
3. Add to `.env.local`:
   ```
   POSTGRES_URL="postgres://user:password@localhost:5432/krishisaathi"
   ```
4. Run migrations: `npx drizzle-kit migrate`

**After adding POSTGRES_URL:**

- Restart your dev server
- Run database migrations: `npm run db:migrate` (if available in package.json)
- Check [drizzle/schema.ts](drizzle/schema.ts) for database tables

---

### 3️⃣ Sarvam AI API (Indian Language AI)

**Why needed:** Powers AI chat for government schemes, crop health advice, and multi-language support.

**Steps:**

1. Go to https://console.sarvam.ai
2. Sign up with your email
3. Create a new API key
4. Copy the API key (looks like: `xyz789abc123def456`)
5. Open `.env.local` and replace:
   ```
   SARVAM_API_KEY="your_sarvam_api_key_here"
   ```
   With:
   ```
   SARVAM_API_KEY="xyz789abc123def456"
   ```
6. Save and restart dev server

**Features enabled by this:**

- `/schemes` page (government schemes finder)
- `/crop-doctor` page (AI crop health predictions)
- Multi-language support (Hindi, Punjabi, Tamil, etc.)

---

### 4️⃣ Plant.ID API (Optional but Recommended)

**Why needed:** Plant identification from photos on the `/image` page.

**Steps:**

1. Go to https://www.plant.id
2. Sign up for a free developer account
3. Get your API key from the dashboard
4. Add to `.env.local`:
   ```
   PLANTID_API_KEY="your_plantid_api_key_here"
   ```

**Note:** Free tier includes 100 identifications/month.

---

## Verification Checklist

After setting all variables, verify by checking console:

- [ ] No more "401" weather API errors
- [ ] No more "missing_connection_string" database errors
- [ ] No more "Sarvam API key not configured" errors
- [ ] All pages load without feature-level errors
- [ ] Weather data displays on home page
- [ ] Plant analysis history shows on `/image` page
- [ ] Crop doctor page loads without errors
- [ ] Chat works on `/schemes` page

---

## Restart Dev Server

After updating `.env.local`, **restart your dev server**:

```bash
npm run dev
# or
npm start
```

The dev server watches `.env.local` changes but sometimes needs a full restart.

---

## Troubleshooting

### Still getting 401 Weather Error?

- Verify API key is correctly copied (no extra spaces)
- Wait a few minutes for OpenWeather to activate your key
- Try with a different browser/incognito window

### Still getting "missing_connection_string"?

- Check that your connection string is complete
- Verify no typos in `POSTGRES_URL=`
- Ensure `.env.local` file is saved

### Still getting "Sarvam API key not configured"?

- Check that `SARVAM_API_KEY=` is exactly on its own line
- Verify no spaces around the `=` sign
- Ensure quotes around the value

### Source Map Warnings Gone?

- [next.config.ts](next.config.ts) now includes `productionBrowserSourceMaps: false`
- These were cosmetic warnings and don't affect functionality

---

## File Locations

- Configuration file: [.env.local](.env.local)
- Next.js config: [next.config.ts](next.config.ts)
- Database schema: [drizzle/schema.ts](drizzle/schema.ts)
- Environment setup: This file (ENV_SETUP_GUIDE.md)

---

## Support Resources

- **OpenWeather API Docs:** https://openweathermap.org/api
- **Vercel Postgres Docs:** https://vercel.com/docs/storage/vercel-postgres
- **Sarvam AI Docs:** https://docs.sarvam.ai
- **Plant.ID API Docs:** https://www.plant.id/api
- **Drizzle ORM Docs:** https://orm.drizzle.team

---

**Status:** Last updated with environment template and source map suppression configuration.
