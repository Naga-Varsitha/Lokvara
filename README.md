# LOKVARA – Smart Rural Marketplace
**Tagline:** *Empowering Rural Communities Through Digital Innovation.*

LOKVARA is a mobile-first, bilingual (English & Telugu) Progressive Web App (PWA) connecting rural households with nearby local grocery shops, featuring **Digital Rural Credit (Khata) Management**, Voice-Assisted Search, Text-to-Speech accessibility, and Role-Based Dashboards for **Customers**, **Shopkeepers**, and **Administrators**.

---

## 1. Project Structure
```text
lokvara-smart-rural-marketplace/
├── public/
│   ├── icons/icon.svg       # Scalable PWA app icon
│   ├── manifest.json        # Web App Manifest for Add-to-Home-Screen
│   └── sw.js                # Offline shell Service Worker (excludes private data)
├── src/
│   ├── lib/supabase.ts      # Supabase client + automatic Demo Mode fallback
│   ├── App.tsx              # Full-stack interactive prototype (Customer, Shopkeeper, Admin)
│   ├── index.css            # Tailwind CSS & print statement styles
│   └── main.tsx             # React entry point
├── supabase/
│   └── schema.sql           # Complete PostgreSQL schema + RLS policies
├── .env.example             # Environment variable template
├── .gitignore               # Protects .env and build artifacts
├── netlify.toml             # Netlify build settings & SPA redirect rules
├── package.json             # Project dependencies & build scripts
└── README.md                # Setup & deployment guide
```

---

## 2. Local Development Setup
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start development server:**
   ```bash
   npm run dev
   ```
   *(Works immediately out-of-the-box in **Demo Mode** with `localStorage` persistence even before connecting Supabase!)*

---

## 3. Supabase Backend Setup (Optional for Live Cloud Sync)
1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in Supabase and run the entire script in `supabase/schema.sql`.
3. Copy `.env.example` to `.env` and add your **Project URL** and **Anon Public Key**:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

---

## 4. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: LOKVARA Smart Rural Marketplace PWA"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/lokvara-marketplace.git
git push -u origin main
```

---

## 5. Deploy to Netlify
1. Log in to [Netlify](https://app.netlify.com) and click **Add new site → Import an existing project**.
2. Select your GitHub repository `lokvara-marketplace`.
3. Netlify automatically reads `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. (Optional) Under **Site configuration → Environment variables**, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
5. Click **Deploy site**.

---

## 6. Troubleshooting
- **404 Error on Page Refresh:** Solved automatically via `[[redirects]]` in `netlify.toml`.
- **Voice Search not working on Desktop:** Chrome/Edge require HTTPS (provided automatically by Netlify) or `localhost` to access the Web Speech API microphone.
