# vamshireddyvem.github.io

My portfolio: a one-page React + TypeScript site, built with Vite and deployed to GitHub Pages.

Live at **https://vamshireddyvem.github.io**

## What's in it

- Every word on the page comes from `src/data/profile.ts`, which mirrors my LinkedIn profile. Edit that file, not the components, so the site and LinkedIn stay in sync.
- Light and dark themes. The site follows the visitor's OS setting and remembers their choice.
- Responsive from 320px phones to wide desktops, with a mobile menu that closes with Escape.
- Built to WCAG 2.1 AA: semantic landmarks, a skip link, a visible focus style on every link and button, and 0 issues in an axe scan.
- Tests with Vitest and React Testing Library, run on every deploy.

## Run it locally (Windows PowerShell or WSL)

```powershell
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests
npm run lint       # oxlint
npm run build      # production build in /dist
```

You need Node.js 20.19+ or 22.12+.

## Deploy to GitHub Pages (first time)

1. On GitHub, create a **public** repo named exactly `vamshireddyvem.github.io`. Don't add a README or .gitignore.
2. From this folder:

   ```powershell
   git init
   git add .
   git commit -m "Portfolio: React + TypeScript + Vite"
   git branch -M main
   git remote add origin https://github.com/vamshireddyvem/vamshireddyvem.github.io.git
   git push -u origin main
   ```

3. In the repo, go to **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to turn green (about a minute). The site is then live at https://vamshireddyvem.github.io.

After that, every push to `main` tests, builds, and redeploys the site.

## Common edits

| To change | Edit |
| --- | --- |
| Headline, About, contact | `profile` in `src/data/profile.ts` |
| A role or its bullets | `roles` in `src/data/profile.ts` |
| Skills | `skillGroups` in `src/data/profile.ts` |
| Projects (add a repo or demo link once it's public) | `projects` in `src/data/profile.ts` |
| Add a resume button | Put the PDF in `public/`, then set `resumeUrl` to `'./Your-File-Name.pdf'` |
| Colors and type | The variables at the top of `src/index.css` |

## Design notes

The keyboard focus state is the visual signature: a yellow highlight with a dark underline, the pattern GOV.UK and other public-sector design systems use. The primary button wears it at rest. The typeface is Atkinson Hyperlegible Next, designed by the Braille Institute for readability, and it's self-hosted, so there are no calls to Google Fonts.
