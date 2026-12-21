# NSS Unit SD-68 — Multilingual Health Awareness & Disease Information Portal

A lightweight, mobile-first, multilingual web portal built for **NSS Unit SD-68 (National Service Scheme)** social awareness activities. Patients scan **one permanent QR code** printed on paper to open the portal directly in **English** with instant language switching to **हिंदी (Hindi)** and **मराठी (Marathi)** — with **no login, no app install, and no payment**.

---

## 1. Diseases Covered

Every disease page follows the exact 6-section sequence: **1. Causes & Risk Factors → 2. Symptoms → 3. Diagnosis Tests → 4. Prevention → 5. Vaccination → 6. Treatment**

1. **Type 2 Diabetes Mellitus** (`/disease/diabetes`)
2. **Cholera** (`/disease/cholera`)
3. **Tuberculosis (TB)** (`/disease/tuberculosis`)
4. **Hypertension (High Blood Pressure)** (`/disease/hypertension`)
5. **Malaria** (`/disease/malaria`)

### Medical Verification & Flagged Updates

Content was extracted from the five supplied NSS reference PDFs (plus the pharmacology TB regimen table photo) and verified against **WHO**, **MoHFW (India)**, **ICMR**, **NTEP**, and **NCVBDC** guidance. Discrepancies found in the reference documents are transparently flagged on the respective disease pages:

- **Tuberculosis (`Tuberculosis.pdf` & Table 11.16):** Replaced outdated **RNTCP**, thrice-weekly intermittent regimens (`H3R3Z3E3`), and 8-month **Category II streptomycin** retreatment with India's current **NTEP** daily FDC regimen (`2HRZE / 4HRE`, 16-week continuation phase) and upfront rapid DST (CBNAAT/Truenat).
- **Hypertension (`Hypertension.pdf`):** Corrected two Page 1 typos (Elevated diastolic `< 80 mmHg`, Stage 2 diastolic `≥ 90 mmHg`) and spelling (`Chlorthalidone`); displayed **WHO / India MoHFW / IGH threshold (`≥ 140/90 mmHg`)** alongside the PDF's US ACC/AHA threshold (`≥ 130/80 mmHg`).
- **Cholera (`cholera.pdf`):** Noted **Shanchol** discontinuation (2023) and **Euvichol-S** WHO prequalification (April 2024); clarified that antibiotics are reserved for severe/moderate cases (not mass prevention) and zinc is specifically for children with ORS.
- **Type 2 Diabetes (`Diabetes.pdf`):** Updated HbA1c cutoff to `≥ 6.5%`, added missing **2-hour OGTT cutoff (`≥ 200 mg/dL`)**, noted **WHO (110–125 mg/dL)** vs **ICMR/ADA (100–125 mg/dL)** fasting prediabetes range, and clarified random blood sugar `≥ 200 mg/dL` applies with classic symptoms.
- **Malaria (`Malaria_Disease_Information_Final.pdf`):** Added **India NCVBDC** context — RTS,S and R21 vaccines are not currently in India's routine UIP, and first-line ACT is `AS-SP` in most Indian states vs `Artemether–lumefantrine (ACT-AL)` in North-Eastern states.

---

## 2. Hosting Evaluation: Netlify vs Vercel

| Criteria | **Netlify (Selected)** | Vercel |
|---|---|---|
| **Static Vite + React SPA** | Excellent (`netlify.toml` + `_redirects`) | Excellent (`vercel.json`) |
| **Free tier suitability** | Generous free tier; well-suited for non-commercial/educational community portals | Great free tier, though Hobby terms are stricter for organizational projects |
| **HTTPS & Custom Domain** | Automatic free SSL | Automatic free SSL |
| **Ease of GitHub Deploy** | Connect repo → auto-deploy on push | Connect repo → auto-deploy on push |
| **Offline / Drag-and-Drop Fallback** | Supports manual drag-and-drop of `dist/` if ever needed | CLI/Git only |

**Selected Platform:** **Netlify** (pre-configured via `netlify.toml` and `public/_redirects`). You can also deploy identically on Vercel by importing the same GitHub repository and adding a single SPA rewrite to `/index.html`.

---

## 3. Project Structure

```text
nss-health-awareness/
├── public/
│   ├── _redirects                 # SPA fallback routing for Netlify
│   ├── manifest.webmanifest       # Basic PWA metadata
│   ├── sw.js                      # Lightweight offline cache service worker
│   └── icons/                     # Minimal crisp SVG app icons
├── src/
│   ├── components/                # Header, Footer, LanguageSwitcher, DiseaseCard, QRGenerator, etc.
│   ├── config/siteConfig.js       # Languages & strict production URL validation for QR
│   ├── context/LanguageContext.jsx
│   ├── data/
│   │   ├── diseases/              # One file per disease (en, hi, mr) + index.js
│   │   └── translations/ui.js     # Complete UI labels, buttons, warnings, disclaimers (en, hi, mr)
│   ├── pages/                     # LanguageSelection, DiseaseSelection, DiseaseDetails, QRDownload, NotFound
│   ├── utils/qrExport.js          # Lazy-loaded high-res PNG & A4 printable PDF generator
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js
```

---

## 4. Local Development

```bash
npm install
npm run dev
```

To build for production and preview locally:

```bash
npm run build
npm run preview
```

---

## 5. Deployment Steps (GitHub → Netlify)

1. Push this repository to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NSS Multilingual Health Awareness Portal"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Sign in to [Netlify](https://app.netlify.com/) with GitHub.
3. Click **Add new site → Import an existing project → GitHub** and select your repository.
4. Netlify automatically detects `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy site**. Netlify gives you a live HTTPS URL such as `https://your-site-name.netlify.app`.
6. *(Recommended)* In Netlify **Site configuration → Environment variables**, set:
   ```text
   VITE_PRODUCTION_URL=https://your-site-name.netlify.app
   ```
   and trigger a redeploy.

---

## 6. Generating & Printing the Single Permanent QR Code

To prevent accidentally printing `localhost` or placeholder QR codes, downloads on the `/qr` page stay locked until a real public `https://` URL is configured:

1. Open your **deployed** portal at `https://<your-live-domain>/qr` (or click **Open QR Code & Print Sheet** in the footer).
2. Confirm the green status banner says the production URL is configured and check the displayed URL.
3. Click **Download QR Code (PNG)** for digital sharing/posters, and **Download Printable A4 Sheet (PDF)** for pamphlet/notice-board printing.
4. Print on plain white A4 paper at **100% scale** (minimum 5 cm × 5 cm, keep the white quiet zone intact).
5. Test the printed QR code using at least **two real Android phones** (camera app / Google Lens / QR scanner) before distributing pamphlets.

> **Important:** The QR code stays valid as long as your deployed website URL remains active and unchanged. Whenever you update medical text and push to GitHub, Netlify rebuilds automatically — **you do NOT need to reprint the QR code**.

---

## 7. How to Update Health Content

- **Disease information (EN/HI/MR):** Edit the corresponding file in `src/data/diseases/` (`diabetes.js`, `cholera.js`, `tuberculosis.js`, `hypertension.js`, `malaria.js`).
- **Buttons, warnings, disclaimers, footer text:** Edit `src/data/translations/ui.js`.
- Commit and push to GitHub → Netlify automatically redeploys within a minute.

---

## 8. Accessibility & Low-Internet Optimization

- **Zero external font or API requests** (uses native OS/Android Devanagari fonts for instant loading on 2G/3G).
- **SVG icons only** (no heavy raster images or autoplay videos).
- **Lazy-loaded QR page & dynamic imports** — normal patients scanning the QR never download `qrcode` or `jsPDF`.
- **Service Worker caching (`public/sw.js`)** — previously visited pages remain readable with poor or no internet.
- **Mobile-first design** — large touch targets (44–56px+), high contrast, clear section pills, keyboard focus outlines, and reduced-motion support.

---

## 9. Medical Disclaimer

This portal provides educational health information as part of an NSS social awareness initiative. It is **not** a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional.

- **India Emergency Ambulance:** `108` / `112`
- **National Health Helpline:** `104`
