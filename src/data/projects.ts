export type ProjectGroup = "deals" | "credit" | "builds" | "craft";

export interface Project {
  slug: string;
  title: string;
  group: ProjectGroup;
  period?: string;
  /** One-line reflective epigraph. Edit freely. */
  epigraph: string;
  problem: string;
  built: string;
  details: string[];
  stack: string[];
  /** Omit for work that has no hosted app. */
  liveUrl?: string;
  /** Optional line shown under the title, e.g. the programme a project belongs to. */
  tag?: string;
  /** Extra buttons, e.g. a PDF of the work. Files live in /public. */
  links?: { label: string; href: string }[];
  /** GitHub repo name under Poet-Philosopher. Verify these match your real repo names. */
  repo?: string;
  /** Streamlit free-tier apps sleep; shows the wake-up note. */
  sleeps?: boolean;
}

export const groups: { id: ProjectGroup; title: string; blurb: string }[] = [
  { id: "deals", title: "Deals & Valuation", blurb: "Companies valued several ways, with the assumptions kept in one place." },
  { id: "credit", title: "Credit & Derivatives", blurb: "Models that score risk and price it, with tests behind them." },
  { id: "builds", title: "Markets & Fintech Builds", blurb: "Earlier projects on loans, currencies and portfolios." },
  { id: "craft", title: "Craft & Letters", blurb: "Small tools for people who care about sentences." },
];

export const projects: Project[] = [
  {
    slug: "india-deal-lab",
    title: "India Deal Lab",
    group: "deals",
    period: "Nov 2026",
    epigraph: "A price is only an offer until someone shows the returns that justify it.",
    problem: "Valuing a listed Indian company usually means juggling separate spreadsheets for comps, DCF and LBO, and the assumptions get lost between them. This app puts all three methods on one set of inputs and shows where they agree and disagree.",
    built: "A Streamlit app that values NSE-listed companies using trading comparables, DCF and a leveraged buyout, compares the results on a football field, and writes an investment committee memo from the numbers.",
    details: [
      "Trading comps with peer multiples, outlier exclusion and implied valuation ranges. DCF with a WACC build, a Gordon growth terminal value and an exit-multiple terminal value, plus sensitivity tables.",
      "LBO model with senior and mezzanine debt (cash and PIK interest), a cash sweep, sponsor IRR, returns attribution, and a solver for the maximum entry price at a chosen hurdle IRR.",
      "Applied to 5 case studies (Berger Paints, Dabur, Marico, Havells, Pidilite). On Berger Paints (bundled snapshot of 30 November 2026), the DCF blended value is Rs 315 per share, 33% below the Rs 470 market price, and LBO ability-to-pay is capped at about 21x EBITDA (Rs 351) at a 20% hurdle IRR. A 25% premium returns only 6.2% IRR and 1.35x, so the IC memo says pass.",
      "Football field combining every method into one valuation range, with the IC memo generated from the same model outputs.",
      "Live yfinance data with GitHub Actions-refreshed snapshots, a Playwright keep-alive job, a formula-driven Excel export of the model, and 36 automated pytest tests covering the valuation maths and an app smoke test.",
    ],
    stack: ["Python", "Streamlit", "pandas", "NumPy", "Plotly", "openpyxl", "yfinance", "pytest", "Playwright", "GitHub Actions"],
    liveUrl: "https://india-deal-lab-r7asknhxxmfjnphcarmczv.streamlit.app/",
    repo: "india-deal-lab",
    sleeps: true,
  },
  {
    slug: "nintendo-valuation",
    title: "Nintendo Valuation & Company Profile",
    tag: "Bank of America Investment Banking Job Simulation (Forage)",
    group: "deals",
    period: "Oct 2026",
    epigraph: "A valuation is a range with a story attached; the work is defending the range.",
    problem: "A fictional client wanted to know what Nintendo might be worth as an acquisition target, and how sure anyone could be.",
    built: "A five-year unlevered DCF that values Nintendo as a hypothetical target, with an implied equity value of about $79B inside a $71 to $87B range, plus a two-page banker-style company profile.",
    details: [
      "Five-year unlevered DCF at an 8.5% WACC and a 12x terminal EBITDA multiple, with 5.0% revenue growth and EBITDA margin widening from 39.7% to 42.0%. Enterprise value of about $69.6B, plus cash less debt, gives the $78.7B equity value.",
      "WACC and terminal-multiple sensitivity tables for enterprise value and implied share price, used to frame the valuation range.",
      "Two-page company profile synthesised from the FY2021 annual report, with Revenue/EBITDA and geographic revenue charts, a SWOT and strategic alternatives.",
    ],
    stack: ["DCF valuation", "Sensitivity analysis", "Financial modelling"],
    links: [{ label: "Profile and DCF (PDF)", href: "/Nintendo_Profile_and_DCF.pdf" }],
  },
  {
    slug: "cpse-bond-credit-risk",
    title: "CPSE Bond Credit Risk Platform",
    group: "credit",
    period: "2026",
    epigraph: "Credit is trust, priced and written down.",
    problem: "Public-sector debt is often assumed safe. The platform screens that assumption issuer by issuer.",
    built: "A credit risk platform scoring 37 CPSEs and Statutory Corporations, grounded in CAG Report No. 23 of 2025. Rebuilt from a Streamlit prototype into a React front end on a FastAPI service.",
    details: [
      "Sector-aware leverage thresholds and implicit sovereign support feed a RandomForest model. It matches CRISIL and ICRA ratings on 11 of 12 rated issuers (92%); a small sample, so read it as a sanity check, not a proof.",
      "An emerging-market Altman Z-Score engine on live yfinance data, with P&L stress testing (rate shocks of +50 to +300 bps, revenue changes from -30% to +10%) showing the impact on ROA, Z-Score and risk category.",
      "Where the Z-Score and the model disagree, the issuer page says so. NTPC, for example, scores Low Risk and AAA but its Z-Score lands in the distress zone, because negative working capital carries the largest weight in the formula.",
      "A risk map of the whole universe, issuer pages, an agency calibration view, automated Credit Appraisal Memo export for IC notes, and a SQLite rating-drift audit trail.",
      "Pytest tests on ratio edge cases and schema integrity. Served as one FastAPI app on Render.",
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "Vite", "scikit-learn", "pandas", "SQLite", "yfinance", "pytest"],
    liveUrl: "https://cpse-bond-monitor.onrender.com",
    repo: "cpse-bond-monitor",
    sleeps: true,
  },
  {
    slug: "options-pricing-greeks-lab",
    title: "Options Pricing & Greeks Lab",
    group: "credit",
    period: "2026",
    epigraph: "A price is an opinion about the future, stated as a formula.",
    problem: "Option prices are easy to read off a screen and hard to understand. This lab makes the machinery visible, from the closed form to the simulation.",
    built: "A Python and Streamlit derivatives tool that prices European options under Black-Scholes-Merton and computes the five Greeks.",
    details: [
      "Black-Scholes-Merton with dividend yield and a put-call parity check, plus an implied volatility solver (Newton-Raphson with a Brent fallback) and a volatility-smile view.",
      "Monte Carlo (antithetic variates), Asian and Cox-Ross-Rubinstein binomial engines, including the American put early-exercise premium.",
      "A multi-leg strategy builder with a Nifty 50 preset.",
      "Validated by 155 pytest tests against textbook values and finite-difference Greeks. Deployed on Streamlit Community Cloud with a GitHub Actions keep-alive.",
    ],
    stack: ["Python", "Streamlit", "pytest", "GitHub Actions"],
    liveUrl: "https://options-pricing-greeks-lab-bs66px3bvtzulfgs6ecmdm.streamlit.app/",
    repo: "options-pricing-greeks-lab",
    sleeps: true,
  },
  {
    slug: "repo-rate-loan-impact",
    title: "Repo Rate & Loan Impact",
    group: "builds",
    period: "Oct 2026",
    epigraph: "A small change in the rate, compounded over years, is a large decision.",
    problem: "Borrowers hear that the repo rate moved but not what it does to their own EMI. This app turns a policy rate into a number a borrower can plan around.",
    built: "A three-tab fintech app that estimates a borrower\u2019s interest rate, EMI and total interest from CIBIL score, bank, loan type, amount and tenure.",
    details: [
      "Floating-rate pricing model: repo rate plus bank spread plus CIBIL risk premium, benchmarking 7 banks across 4 loan types and ranking them by total interest cost.",
      "Repo-rate sensitivity engine (3% to 9%) showing before and after EMI and interest, with a \u201Csame EMI\u201D mode that solves the revised tenure using the logarithmic tenure formula.",
      "EMI calculator with yearly and monthly amortization schedules, interactive Plotly charts and CSV export, handling 0% interest and non-whole-year tenures.",
      "83 automated pytest tests (EMI against known values, schedules summing to principal, zero final balance, CIBIL band boundaries) and a Playwright uptime script on a scheduled GitHub Actions workflow.",
    ],
    stack: ["Python", "Streamlit", "Plotly", "pytest", "Playwright", "GitHub Actions"],
    liveUrl: "https://repo-rate-loan-impact-jsfebchzqxbfmnduqedckk.streamlit.app/",
    repo: "repo-rate-loan-impact",
    sleeps: true,
  },
  {
    slug: "currency-fair-value-dashboard",
    title: "Currency Fair Value Dashboard",
    group: "builds",
    period: "Sep 2026",
    epigraph: "A currency is a promise; purchasing power is how far it carries.",
    problem: "Spot rates say what a currency costs today, not what it should cost. The dashboard measures the gap.",
    built: "An open-source dashboard that quantifies how far Forex rates deviate from fundamental value, built on Purchasing Power Parity.",
    details: [
      "Benchmarks live spot rates against PPP-implied fair value to flag over- and under-valued currencies.",
      "Live data pipeline combining the FRED API (macroeconomic series) and yfinance (FX spot rates), with pandas and NumPy transformations and interactive Plotly charts for reproducible analysis.",
      "Deployed as a Streamlit web app, from quantitative model to full release.",
    ],
    stack: ["Python 3", "pandas", "NumPy", "Plotly", "FRED API", "yfinance", "Streamlit"],
    liveUrl: "https://currency-fair-value-dashboard-uvjxtvxezq77xuytxxlvt5.streamlit.app/",
    repo: "currency-fair-value-dashboard",
    sleeps: true,
  },
  {
    slug: "quantitative-portfolio-engine",
    title: "Quantitative Portfolio Engine",
    group: "builds",
    period: "2025",
    epigraph: "Discipline is the position you hold when the market invites you to leave.",
    problem: "A personal portfolio spread across SIPs, debt and ETFs is hard to read as one thing. The engine keeps one honest set of books.",
    built: "An automated portfolio dashboard that tracks live NAV feeds across equity, debt and ETF allocations.",
    details: [
      "Buy / Hold / Exit signalling and an automated STCG / LTCG tax estimator.",
      "Realized P&L and Yield to Maturity calculations that resolve data conflicts across overlapping SIP cycles.",
      "An AI market-analyst module (Llama 3.3 70B) for macro insights, plus automated daily performance alerts to monitor asset-liability alignment.",
    ],
    stack: ["Python", "yfinance", "Streamlit", "Groq API (Llama 3.3 70B)"],
    liveUrl: "https://quantitative-portfolio-engine-79yyh8ysmkat9qbp3g4pkt.streamlit.app/",
    repo: "quantitative-portfolio-engine",
    sleeps: true,
  },
  {
    slug: "punctuation-quiz",
    title: "Punctuation Quiz",
    group: "craft",
    epigraph: "A comma is a breath you decide to allow.",
    problem: "Punctuation is learned by practice, not by rules read once.",
    built: "A quiz for practising punctuation, made as a tool for writers.",
    details: [],
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://punctuation-quiz.vercel.app/",
    repo: "punctuation-quiz",
  },
  {
    slug: "the-quiet-hour",
    title: "The Quiet Hour",
    group: "craft",
    epigraph: "Eight doors, one lamp, and a shelf of authors who got there first.",
    problem: "Personality quizzes sort you into a type. This one sorts you into a reading list.",
    built: "An eight-question quiz that weighs your answers against eight classic authors, then explains why that author found you and what their style and philosophy offer.",
    details: [],
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://the-quiet-hour.vercel.app/",
    repo: "the-quiet-hour-quiz",
  },
];
