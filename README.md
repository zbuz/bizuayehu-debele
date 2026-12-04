# Bizuayehu Debele — Resume Website

A personal resume site built with **React 19 + TypeScript + Vite**.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for production

```bash
npm run build      # output in dist/
npm run preview    # serve the built site locally
```

`dist/` is a static site. Upload it to any static host (GitHub Pages, Netlify, Vercel, S3/CloudFront, Azure Static Web Apps). `vite.config.ts` sets `base: './'`, so it works from a sub-path like `https://<user>.github.io/<repo>/` without changes.

## Project layout

```
public/
  Bizuayehu_Debele_Resume.pdf   # the downloadable resume
src/
  data/resume.ts                # ALL site content lives here
  components/
    Header.tsx                  # sticky nav + Resume PDF button
    Hero.tsx                    # name, title, summary, call-to-action buttons
    CareerTimeline.tsx          # "career at a glance" chart (built from data)
    Metrics.tsx                 # impact numbers strip
    Experience.tsx              # roles and achievements
    Skills.tsx                  # grouped skill chips
    Credentials.tsx             # education, certifications, awards
    Contact.tsx                 # footer with email / LinkedIn / copy-email
  App.tsx                       # page composition
  main.tsx                      # React entry point
  styles.css                    # one stylesheet, light + dark themes
```

## Updating content

Edit `src/data/resume.ts` only. Think of it like a Spring `application.yml`: the components are the "service layer" that renders whatever the data file says. Adding a new job means adding one object to the `experience` array, and the timeline updates automatically.

To replace the PDF, drop a new file into `public/` with the same name (or change `profile.resumePdf`).

## Notes

- Phone number and street-level location were intentionally left off the public site; contact is via email and LinkedIn.
- Colours and fonts are CSS variables at the top of `styles.css`. Change `--accent` to rebrand.
- Dark mode follows the visitor's system setting.
