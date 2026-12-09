# Awais Faraz — Portfolio (React + Vite)

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview
```

## Edit your content
Everything (name, projects, skills, email, LinkedIn, links) is in **`src/data/siteData.js`**.

- Email: change `profile.email`
- LinkedIn: paste your URL in `profile.linkedin` (until then a "coming soon" button shows)
- CV: replace `public/Awais_Faraz_CV.pdf` with your real CV (same file name)
- Photo: replace `public/awais.jpg`
- Project links: add `github:` / `demo:` URLs — buttons appear automatically only when a link exists

## Deploy
Upload the `dist/` folder to GitHub Pages, Netlify or Vercel (`base: './'` is already set).
