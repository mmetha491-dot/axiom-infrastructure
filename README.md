# AXIOM Infrastructure — Corporate Website

A five-page, fully responsive, animated corporate website for **AXIOM Infrastructure**, a *fictional* civil engineering and infrastructure company. *Tagline: Building Beyond Boundaries.*

Built with plain **HTML5, CSS3 and vanilla JavaScript**, progressively enhanced with **GSAP + ScrollTrigger** and **Lenis**. No frameworks, no Bootstrap, no templates.

> **Demonstration content.** AXIOM is fictional. All projects, statistics, testimonials, team members, timeline milestones, contact details and addresses are illustrative sample content and are labelled as such on the site. Nothing here describes a real company or real client work.

---

## 1. Website features

| Page | Highlights |
|---|---|
| **Home** | Cinematic hero with parallax and word-by-word reveal, animated counters, editorial About block, pinned **horizontal-scroll** services, **expanding featured-project panels**, interactive 4-step engineering approach, Why Choose Us, sustainability photo section, **testimonial slider**, expandable insight articles, final CTA |
| **About** | Hero, Who We Are, **animated story timeline** (2011 → 2026), Mission & Vision split panels, six value cards, asymmetric expertise grid, team cards with hover bios, Why Work With Us, CTA |
| **Services** | Sticky **scroll-spy service navigation**, six alternating service sections with large outlined numbers and animated capability lists, service CTAs, **6-question FAQ accordion**, enquiry band |
| **Projects** | Featured project, **8 illustrative projects**, working **category filters** (All / Infrastructure / Commercial / Residential / Industrial) with animated transitions, asymmetric gallery, **detail modal** (close button, backdrop click, Escape, arrow-key navigation, focus trap and focus return) |
| **Contact** | Contact cards, **validated form** (required fields, email and phone validation, animated floating labels, loading state, success state, reset), business hours with "today" highlight, **interactive SVG office map**, 6-question FAQ accordion |

**Global:** launch intro (architectural line-drawing, letter reveal, progress counter, shutter transition; plays once per session using `sessionStorage`; skippable), shared navigation injected from one script (transparent → solid on scroll, animated underline, active-page marker, full-screen animated mobile menu), page-transition veil, scroll-progress bar, back-to-top, custom cursor and magnetic buttons on fine pointers only.

**Accessibility & performance:** semantic landmarks, skip link, visible focus states, keyboard-operable tabs/accordions/modal/slider, `aria-*` state on every widget, `prefers-reduced-motion` respected (intro, veil, reveals, parallax and smooth scrolling are disabled), lazy-loaded below-the-fold images with explicit `width`/`height` to prevent layout shift, an inline SVG **image fallback** if any photograph fails to load, and the whole site remains fully usable if GSAP/Lenis fail to load.

## 2. Design concept

*"The blueprint made monumental."* Deep **ink navy** (`#08111f`) carries the architectural, technical tone; warm **safety-orange** (`#e8693a`) is used sparingly as the construction-site accent; **teal** (`#5cc8be`) is a cool secondary for data and sustainability moments; warm **paper/stone** neutrals keep light sections from feeling clinical.

Typography: **Archivo** (variable width, set in expanded uppercase for headlines), **Manrope** (body) and **JetBrains Mono** (labels and numerals) — an engineering-drawing feel. Layouts deliberately differ per page (horizontal pinned scroller, expanding panels, split mission/vision, staggered gallery, sticky side-navigation) so no two sections share the same card pattern.

## 3. Technologies

- HTML5, CSS3 (custom properties, grid, `clip-path`, `aspect-ratio`, `dvh/svh`)
- Vanilla JavaScript (ES5-compatible IIFEs; no build step)
- [GSAP 3.12.5](https://gsap.com/) + ScrollTrigger — loaded from cdnjs
- [Lenis 1.1.13](https://lenis.darkroot.services/) — loaded from jsDelivr
- Inline SVG icon set (no icon-font dependency)
- Google Fonts (Archivo, Manrope, JetBrains Mono)

## 4. Folder structure

```
axiom-infrastructure/
├── index.html
├── about.html
├── services.html
├── projects.html
├── contact.html
├── assets/
│   ├── icons/favicon.svg
│   ├── images/          (optional: place self-hosted photos here)
│   └── fonts/           (optional: self-hosted fonts)
├── css/
│   ├── style.css        tokens, reset, typography, buttons, nav, footer, intro, modal, FAQ
│   ├── pages.css        page-specific sections
│   ├── animations.css   reveal system, keyframes, reduced-motion rules
│   └── responsive.css   breakpoints: 1280 / 1024 / 900 / 768 / 600 / 430 / 360
├── js/
│   ├── main.js          icons, header/footer, Lenis, intro, transitions, reveals, counters, FAQ, slider, tabs, cursor
│   ├── animations.js    GSAP/ScrollTrigger (hero, parallax, pinned scroller, timeline)
│   ├── projects.js      project data, filtering, modal
│   └── contact.js       form validation, demo submit, map interactions
└── README.md
```

## 5. Run locally

No installation or build step is required, but because pages load scripts and use `sessionStorage`, serve them over HTTP rather than double-clicking the files:

```bash
cd axiom-infrastructure

# Option A – Python (pre-installed on most systems)
python3 -m http.server 8000

# Option B – Node
npx serve .
# or
npx http-server -p 8000
```

Open <http://localhost:8000>. An internet connection is needed for the photographs, fonts, GSAP and Lenis (all loaded from CDNs).

## 6. Upload to GitHub

```bash
cd axiom-infrastructure
git init
git add .
git commit -m "Initial commit: AXIOM Infrastructure website"
git branch -M main
git remote add origin https://github.com/<your-username>/axiom-infrastructure.git
git push -u origin main
```

Create the empty `axiom-infrastructure` repository on github.com first (no README/licence, to avoid a merge conflict). Optional: enable **Settings → Pages → Deploy from branch → main / root** for free hosting.

## 7. Deploy with Netlify

**Drag-and-drop:** log in at <https://app.netlify.com/drop> and drop the project folder.

**From GitHub (recommended):**
1. *Add new site → Import an existing project* → choose the repository.
2. Build command: *(leave empty)* · Publish directory: `/` (project root).
3. *Deploy site*. Every push to `main` redeploys automatically.

CLI alternative: `npm i -g netlify-cli && netlify deploy --prod --dir=.`

## 8. Deploy with Vercel

1. Sign in at <https://vercel.com> and click **Add New → Project**.
2. Import the GitHub repository.
3. Framework preset: **Other**. Leave build command and output directory empty (root is served as-is).
4. Click **Deploy**.

CLI alternative: `npm i -g vercel && vercel --prod`

## 9. Custom domain

Both hosts: **Domains** (Netlify) / **Settings → Domains** (Vercel) → add `yourdomain.com` and `www.yourdomain.com`, then create the DNS records the dashboard shows. Typical records:

| Type | Host / Name | Value | Purpose |
|---|---|---|---|
| `A` | `@` | Netlify: `75.2.60.5` · Vercel: `76.76.21.21` | Points the bare (apex) domain to the host's edge |
| `CNAME` | `www` | Netlify: `<your-site>.netlify.app` · Vercel: `cname.vercel-dns.com` | Points `www` to the host and lets the host manage IPs |
| `TXT` | varies | provided by host | Optional domain-ownership verification |
| `NS` | — | Netlify/Vercel name servers | Only if you delegate the whole domain to the host's DNS |

> The IP addresses above are the hosts' commonly published values — **always copy the exact values shown in your own dashboard**, as they can change. DNS changes can take from minutes up to 48 hours to propagate. HTTPS certificates (Let's Encrypt) are issued automatically once DNS resolves.

## 10. Connecting the contact form to a real backend

The form in `contact.html` is a **front-end demonstration**: it validates input, shows a loading state and then a success message, but **no email is sent and no data leaves the browser**. To make it real:

1. Open `js/contact.js` and locate the simulated submit (the `setTimeout` that resolves the demo "send").
2. Replace it with a real request, for example:
   ```js
   const res = await fetch('https://formspree.io/f/<your-id>', {   // or your own API endpoint
     method: 'POST',
     headers: { 'Accept': 'application/json' },
     body: new FormData(form)
   });
   if (!res.ok) throw new Error('Request failed');
   ```
3. Options: a hosted form service (Formspree, Getform, Web3Forms), **Netlify Forms** (add `data-netlify="true"` and a hidden `form-name` input), or your own endpoint (Node/Express + Nodemailer, a serverless function, etc.).
4. Add server-side validation, spam protection (honeypot/CAPTCHA) and rate limiting. Update the success copy and remove the "demonstration" notices.

## 11. Image credits

Photographs are hot-linked from **[Unsplash](https://unsplash.com)** under the [Unsplash License](https://unsplash.com/license) (free to use; attribution appreciated but not required). Images are used for illustrative purposes only and do **not** depict AXIOM projects or people — the "team" portraits are stock photographs standing in for fictional staff.

Unsplash photo IDs used (32): see `src="https://images.unsplash.com/photo-…"` in the HTML files and the `PROJECTS` array in `js/projects.js`. Before a real launch, either self-host the images in `assets/images/` and credit each photographer by name, or replace them with your own photography. Fonts: Google Fonts (SIL Open Font License). Icons: custom inline SVG.

## 12. Browser support

Current Chrome, Edge, Firefox and Safari (including iOS). Uses modern CSS (`clip-path`, `aspect-ratio`, `translate` property, `dvh`); older browsers fall back to simpler, fully readable layouts.
