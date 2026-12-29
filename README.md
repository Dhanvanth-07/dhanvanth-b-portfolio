# Dhanvanth Balaji — Personal Engineering & NCC Portfolio

- **Live Portfolio (24/7 GitHub Pages):** https://dhanvanth-07.github.io/dhanvanth-b-portfolio/
- **GitHub Repository:** https://github.com/Dhanvanth-07/dhanvanth-b-portfolio

Personal portfolio website built with **React + Vite + Tailwind CSS + Framer Motion**, featuring a futuristic black/navy glassmorphic interface with electric-blue and purple accents, custom cursor aura, interactive particle field, and live **GitHub API integration** for [`github.com/Dhanvanth-07`](https://github.com/Dhanvanth-07).

## Profile Summary

- **Name:** Dhanvanth Balaji
- **Education:** First-year B.E. Electronics and Communication Engineering (ECE) at KPR Institute of Engineering and Technology (KPRIET)
- **NCC:** Active NCC Cadet — Firing Camp & Pre-IGC Selection Camp
- **GitHub:** https://github.com/Dhanvanth-07
- **LinkedIn:** https://www.linkedin.com/in/dhanvanth-balaji-a6ab0b438/
- **Personal Email:** dhanvanthbalaji23@gmail.com
- **College Email:** 26ec053@kpriet.ac.in

## Local Development

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Permanent 24/7 Free Public Deployment

### Option 1: GitHub Pages (`https://dhanvanth-07.github.io/dhanvanth-b-portfolio/`)

1. Create a public GitHub repository under `Dhanvanth-07` named `dhanvanth-b-portfolio` (or `Dhanvanth-07.github.io` for a root user page).
2. Push this project to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio for Dhanvanth Balaji"
   git remote add origin https://github.com/Dhanvanth-07/dhanvanth-b-portfolio.git
   git push -u origin main
   ```
3. In GitHub repository **Settings → Pages**, choose **Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy-pages.yml` automatically sets `VITE_BASE_PATH`, builds `dist/`, prepares `.nojekyll` and `404.html`, and publishes your live site 24/7.

### Option 2: Free Vercel Hosting (`https://<project>.vercel.app`)

1. Push the project to GitHub (`Dhanvanth-07`).
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Import your portfolio repository (`vercel.json` is already preconfigured with Framework Vite, Build Command `npm run build`, and Output Directory `dist`).
4. Click **Deploy** to obtain your permanent public Vercel URL (auto-redeployed on every push to `main`).
