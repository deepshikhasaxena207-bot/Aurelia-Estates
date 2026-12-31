# Aurelia Estates

Public real estate showcase website for **Aurelia Estates**.

## Publishing on GitHub Pages (Fixes Blank Page)

Because this project uses Vite + React + TypeScript, GitHub Pages cannot serve the raw `index.html` directly from the `main` branch. A GitHub Actions workflow is included at `.github/workflows/deploy.yml` to automatically build and deploy the compiled site.

1. Push/sync this repository to GitHub.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab (or push a commit to `main`) and wait for **Deploy to GitHub Pages** to complete.

Once done, your site will load cleanly at your GitHub Pages URL with all styles and bundled property images working.

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

## Production Build

```bash
npm run build
```
