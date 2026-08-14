# MLF — 1 Million Women. Countless Futures.
Case-competition prototype website for MicroLoan Foundation (MLF), Task 2: *"Better Website — What MLF Should Actually Build."*

This is a **fully static, no-build, dependency-free** site — plain HTML/CSS/JS. No npm install, no server, no API keys. It works by just opening the files, and is ready to host on **GitHub Pages**.

## Pages
| Page | File | What it shows |
|---|---|---|
| Home | `index.html` | Hero, headline stats, capital-journey teaser, choose-your-impact, stories preview |
| What We Do | `what-we-do.html` | The branch-based lending model |
| Our Impact | `impact.html` | KPI toggle, country profiles (Malawi/Zambia/Zimbabwe/South Africa), Impact Explorer |
| Capital Journey | `capital-journey.html` | 7-step "see where your money goes" flow + live impact calculator |
| Get Involved | `get-involved.html` | Give Once/Monthly/Fundraise/Partner, One Million Women Circle, 2035 campaign progress |
| Stories | `stories.html` | Filterable stories of change + a longitudinal (before → today) story |
| Who We Are | `who-we-are.html` | Last-mile operator advantage, MLF-vs-Kiva comparison table |
| For Partners | `partners.html` | Kiva field-partnership, corporate/foundation/major-donor tracks, Evidence Room |
| Donate | `donate.html` | One-time/monthly toggle, £11/£58/£156 giving levels, live impact note, testimonial |
| Dashboard | `dashboard.html` | Sample "Follow Your Impact" donor account with tabs (Donations / Impact / Stories / Settings) |

Every button and link on every page goes somewhere real inside the site — there are no dead ends. A few "Evidence Room" document cards are intentionally inert (`onclick="return false"`) since this prototype ships without real PDFs to link to; everything else is live.

## Design notes
- All "photography" is original SVG illustration (see `/assets`) — this avoids using anyone's real photograph or likeness and keeps the whole site self-contained (nothing to break if an image host goes down).
- Figures (2.54M+ women, 95.5% repayment, $871M+ disbursed, etc.) are **illustrative**, built from the numbers in the case brief and the reference mockups, for demonstration purposes — flagged as such in a few places, per the brief's own instruction not to invent impact multipliers.
- Typefaces: Fraunces (display) + Sora (body), loaded from Google Fonts via CDN — swap for local font files if you need a fully offline build.

## Run it locally
Just open `index.html` in a browser — or, for a local server:
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Host it on GitHub Pages (2 minutes)
1. Create a new repo on GitHub, e.g. `mlf-website`.
2. Upload the **contents of this folder** (not the folder itself) to the repo root — `index.html`, `css/`, `js/`, `assets/` should all sit at the top level.
   - Via the web UI: "Add file → Upload files", drag everything in, commit.
   - Or via git:
     ```bash
     git init
     git add .
     git commit -m "MLF website prototype"
     git branch -M main
     git remote add origin https://github.com/<your-username>/mlf-website.git
     git push -u origin main
     ```
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)** → Save.
5. GitHub will publish it at `https://<your-username>.github.io/mlf-website/` within a minute or two.

No further configuration is needed — there's no build step, framework, or backend.
