# Website Build Brief — Shikha Patel Health Blog

## What this is
A reference HTML file (`shikha-website-concept-v3.html`, attached) contains the finished
design: layout, typography, colors, spacing, and animations. Do not change the visual
design, fonts, colors, spacing, or animations. Your job is to turn this static single-page
mockup into a real, functional, multi-page website.

## Tech stack
Use **Next.js (App Router) + Tailwind CSS**, deployed on **Vercel** (free tier).
Reasons: fast to build, free hosting, easy for a non-developer to later edit content via
Markdown files or a simple CMS, and it renders fast on mobile.

If you (Antigravity) judge a simpler stack will get to a working result faster with equal
quality — e.g. plain HTML/CSS/JS with a static site generator — that's fine too. Optimize
for: free hosting, easy future content updates, fast page loads.

## Pages needed
1. **Home page** — matches the reference file exactly (hero, topic pills, article grid,
   myth/fact panel, statement banner, newsletter section, footer).
2. **Individual article pages** — one page per blog post, using a clean article template
   (title, tag, publish date, body content with headings/lists/bold as needed, a "back to
   blog" link, and a related-articles section at the bottom showing 2–3 other posts).
   Style the article template using the same fonts, colors, and card/button styles as the
   homepage so it feels like one cohesive site.
3. **About page** — a simple page introducing Shikha Patel (Pharm.D student), her mission
   for the site, and a photo placeholder. Same visual language as the rest of the site.
4. **Blog index page** (optional, or the homepage's article grid can serve this purpose) —
   all articles, filterable by the existing tags (Nutrition, Mental Health, Deficiencies,
   Myths Busted, Lifestyle).

## Content system
Store each article as a Markdown (.md or .mdx) file with frontmatter:
```
---
title: "5 Diabetes Food Myths You Should Stop Believing"
tag: "Myths Busted"
date: "2026-07-01"
excerpt: "Common advice around rice, roti, and home remedies — examined against what the research actually supports."
---
[article body here]
```
This lets Shikha add new posts later just by creating a new Markdown file — no code
changes needed. Read all files from a `/content/articles` folder and generate the article
grid and article pages automatically.

I will provide the 8 existing article texts separately — build the template first with 2–3
sample posts, then I'll paste in the rest.

## Functional requirements
- **Working navigation**: About and Blog links must go to real pages. All "Read more"
  links on article cards must go to the correct real article page.
- **Newsletter signup**: connect the existing subscribe form to a free email service —
  use **Buttondown**, **Mailchimp free tier**, or **ConvertKit free tier** (your choice,
  pick whichever is fastest to wire up with a simple API call). Validate the email
  client-side before submitting, and show a real success/error message.
- **Mobile responsive**: must work cleanly on phone-sized screens — reuse the responsive
  breakpoints already in the reference file, don't redesign them.
- **Fast load**: optimize images (use next/image or equivalent lazy loading), keep fonts
  limited to the two already used (Archivo + Inter from Google Fonts).
- **SEO basics**: proper `<title>` and meta description per page, using the article title
  and excerpt.

## What NOT to change
- Colors, fonts, spacing, layout, or the hero animation
- The overall tone/voice of existing copy
- The five topic categories or their names

## Deployment
Deploy to Vercel's free tier and give me the live URL. Also push the code to a GitHub
repository so I retain full ownership and can hand it to a developer later if needed.

## Deliverable checklist
- [ ] Home page matching the reference design
- [ ] Article template + all 8 posts published as real pages
- [ ] About page
- [ ] Working newsletter signup with real confirmation
- [ ] Fully responsive on mobile
- [ ] Deployed live URL
- [ ] GitHub repo link
