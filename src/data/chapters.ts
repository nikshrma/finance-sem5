import chapter01 from '../content/chapter-01.md?raw';
import chapter02 from '../content/chapter-02.md?raw';
import chapter03 from '../content/chapter-03.md?raw';
import chapter04 from '../content/chapter-04.md?raw';
import chapter05 from '../content/chapter-05.md?raw';
import chapter06 from '../content/chapter-06.md?raw';
import chapter07 from '../content/chapter-07.md?raw';
import chapter08 from '../content/chapter-08.md?raw';
import chapter09 from '../content/chapter-09.md?raw';
import chapter10 from '../content/chapter-10.md?raw';
import type { Chapter, HeadingItem, SearchMatch } from '../types/chapter';

export const chapters: Chapter[] = [
  {
    id: 'chapter-1',
    number: '01',
    title: 'Intro to Corporate Finance & Business Org',
    subtitle: 'Scope, Wealth Maximisation, 3 Financial Decisions, Governance, and Sole Proprietorship vs Partnership vs Corporation.',
    content: chapter01,
    symbols: [
      { symbol: '\\text{SME}', meaning: 'Small and Medium Enterprise' },
      { symbol: '\\text{NPV}', meaning: 'Net Present Value (most theoretically sound capital budgeting method)' },
      { symbol: '\\text{IRR}', meaning: 'Internal Rate of Return' },
      { symbol: '\\text{PI}', meaning: 'Profitability Index' },
      { symbol: '\\text{TVM}', meaning: 'Time Value of Money' },
      { symbol: 'PV, FV', meaning: 'Present Value and Future Value' },
      { symbol: 'r, n', meaning: 'Discount rate and number of periods' },
      { symbol: '\\beta', meaning: 'Beta (systematic / market risk measure)' },
      { symbol: '\\text{CAPM}', meaning: 'Capital Asset Pricing Model' },
      { symbol: '\\text{ESG}', meaning: 'Environmental, Social, and Governance' },
      { symbol: '\\text{FinTech}', meaning: 'Financial Technology' },
    ],
  },
  {
    id: 'chapter-2',
    number: '02',
    title: 'Financial Statements & Financial Ratios',
    subtitle: 'Balance Sheet, Income Statement, Cash Flows, Liquidity/Profitability/Leverage/Efficiency/Market Ratios, and DuPont Analysis.',
    content: chapter02,
    symbols: [
      { symbol: '\\text{COGS}', meaning: 'Cost of Goods Sold' },
      { symbol: 'EBIT', meaning: 'Earnings Before Interest and Taxes (Operating Profit)' },
      { symbol: 'EBITDA', meaning: 'Earnings Before Interest, Taxes, Depreciation & Amortisation' },
      { symbol: 'PBT, EBT', meaning: 'Profit / Earnings Before Tax' },
      { symbol: 'PAT', meaning: 'Profit After Tax (Net Profit)' },
      { symbol: 'EPS', meaning: 'Earnings Per Share' },
      { symbol: 'CFO', meaning: 'Cash Flow from Operating Activities' },
      { symbol: 'CFI', meaning: 'Cash Flow from Investing Activities' },
      { symbol: 'CFF', meaning: 'Cash Flow from Financing Activities' },
      { symbol: 'ROA', meaning: 'Return on Assets (Net Profit / Avg. Total Assets)' },
      { symbol: 'ROE', meaning: 'Return on Equity (Net Profit / Avg. Equity)' },
      { symbol: 'DSI', meaning: 'Days Sales in Inventory (365 / Inventory Turnover)' },
      { symbol: 'BVPS', meaning: 'Book Value Per Share' },
      { symbol: 'P/E', meaning: 'Price-Earnings Ratio (Share Price / EPS)' },
    ],
  },
  {
    id: 'chapter-3',
    number: '03',
    title: 'Time Value of Money',
    subtitle: 'Compounding, Discounting, Annuities (Ordinary & Due), Perpetuities, and Growing Perpetuities.',
    content: chapter03,
    symbols: [
      { symbol: 'PV', meaning: 'Present Value' },
      { symbol: 'FV', meaning: 'Future Value' },
      { symbol: 'r', meaning: 'Interest rate / discount rate per period (as decimal)' },
      { symbol: 'n', meaning: 'Number of years / periods' },
      { symbol: 'm', meaning: 'Compounding periods per year (e.g., 4 quarterly, 12 monthly)' },
      { symbol: 'e', meaning: 'Euler’s number (~2.71828) for continuous compounding' },
      { symbol: 'C, C_1', meaning: 'Periodic cash flow / payment (next-period payment for growing perpetuity)' },
      { symbol: 'FVA', meaning: 'Future Value of an Ordinary Annuity' },
      { symbol: 'FVAD', meaning: 'Future Value of an Annuity Due' },
      { symbol: 'PVA', meaning: 'Present Value of an Ordinary Annuity' },
      { symbol: 'PVAD', meaning: 'Present Value of an Annuity Due' },
      { symbol: 'g', meaning: 'Constant growth rate (growing perpetuity)' },
    ],
  },
  {
    id: 'chapter-4',
    number: '04',
    title: 'Risk and Return',
    subtitle: 'Mean, Variance, Std Dev, CV, Portfolio Risk, Diversification, Efficient Frontier, CML, CAPM/SML, and APT.',
    content: chapter04,
    symbols: [
      { symbol: '\\bar{r}', meaning: 'Sample mean (historical average) return' },
      { symbol: 's^2, s', meaning: 'Sample variance and sample standard deviation' },
      { symbol: 'CV', meaning: 'Coefficient of Variation (s / r̄ — risk per unit return)' },
      { symbol: 'E(R), \\hat{r}', meaning: 'Expected return from probability distribution' },
      { symbol: 'P_i', meaning: 'Probability of state i' },
      { symbol: '\\sigma^2, \\sigma', meaning: 'Variance and standard deviation (risk)' },
      { symbol: 'w_i', meaning: 'Portfolio weight (proportion invested) in asset i' },
      { symbol: '\\hat{r}_P, \\sigma_P', meaning: 'Expected return and standard deviation of portfolio' },
      { symbol: '\\text{Cov}(A,B), \\sigma_{ij}', meaning: 'Covariance between assets A and B' },
      { symbol: '\\rho_{A,B}', meaning: 'Correlation coefficient (−1 ≤ ρ ≤ 1)' },
      { symbol: 'R_F, r_{RF}', meaning: 'Risk-free rate of return' },
      { symbol: 'E(R_M), \\hat{r}_M', meaning: 'Expected return on the market portfolio' },
      { symbol: '\\beta_i, \\beta_P', meaning: 'Asset beta and portfolio beta (systematic risk)' },
      { symbol: '\\text{CML}', meaning: 'Capital Market Line (risk-return for efficient portfolios)' },
      { symbol: '\\text{SML}', meaning: 'Security Market Line (CAPM relation)' },
      { symbol: '\\text{APT}', meaning: 'Arbitrage Pricing Theory (multi-factor model)' },
    ],
  },
  {
    id: 'chapter-5',
    number: '05',
    title: 'Capital Structure Theory and Policy',
    subtitle: 'NI, NOI, Traditional, MM (with & without tax), Miller, Trade-off Theory, and Formula Sheet.',
    content: chapter05,
    symbols: [
      { symbol: 'D', meaning: 'Market value of debt' },
      { symbol: 'S', meaning: 'Market value of equity' },
      { symbol: 'V', meaning: 'Total value of firm (S + D)' },
      { symbol: 'V_L', meaning: 'Value of a levered firm' },
      { symbol: 'V_U', meaning: 'Value of an unlevered firm' },
      { symbol: 'K_d', meaning: 'Cost of debt' },
      { symbol: 'K_e', meaning: 'Cost of equity' },
      { symbol: 'K_o', meaning: 'Overall cost of capital (WACC)' },
      { symbol: 'K_u', meaning: 'Unlevered cost of capital' },
      { symbol: 'I', meaning: 'Annual interest on debt' },
      { symbol: 'NI', meaning: 'Net income available to equity holders' },
      { symbol: 'EBIT', meaning: 'Earnings before interest and taxes' },
      { symbol: 'T, T_c', meaning: 'Corporate tax rate' },
      { symbol: 'T_e', meaning: 'Personal tax rate on equity income' },
      { symbol: 'T_d', meaning: 'Personal tax rate on debt income' },
      { symbol: 'PV(TS)', meaning: 'Present value of interest tax shield' },
      { symbol: 'PV(FDC)', meaning: 'Present value of financial distress costs' },
      { symbol: '\\beta_L', meaning: 'Levered equity beta' },
      { symbol: '\\beta_U', meaning: 'Unlevered equity beta' },
      { symbol: 'APV', meaning: 'Adjusted Present Value' },
    ],
  },
  {
    id: 'chapter-6',
    number: '06',
    title: 'Cost of Capital',
    subtitle: 'Cost of Debt, Preference Shares, Equity (DVM & CAPM), Retained Earnings, WACC, and Formula Sheet.',
    content: chapter06,
    symbols: [
      { symbol: 'K_b', meaning: 'Before-tax cost of debt' },
      { symbol: 'K_d', meaning: 'After-tax cost of debt' },
      { symbol: 'K_p', meaning: 'Cost of preference share capital' },
      { symbol: 'K_e', meaning: 'Cost of equity' },
      { symbol: 'K_r', meaning: 'Cost of retained earnings' },
      { symbol: 'K_{\\text{external}}', meaning: 'Cost of external (new) equity' },
      { symbol: 'WACC', meaning: 'Weighted Average Cost of Capital' },
      { symbol: 'I', meaning: 'Annual interest payment' },
      { symbol: 't', meaning: 'Corporate tax rate' },
      { symbol: 'M', meaning: 'Maturity / redemption value' },
      { symbol: 'P_b', meaning: 'Net amount realised from issue' },
      { symbol: 'SP', meaning: 'Net sale proceeds of debt' },
      { symbol: 'N', meaning: 'Number of years to maturity' },
      { symbol: 'D_p', meaning: 'Annual preference dividend' },
      { symbol: 'P_p', meaning: 'Market / selling price of preference share' },
      { symbol: 'f', meaning: 'Flotation cost (in ₹ or %)' },
      { symbol: 'P_0', meaning: 'Current market price of equity share' },
      { symbol: 'P_1', meaning: 'Expected share price after one year' },
      { symbol: 'D_0', meaning: 'Current equity dividend per share' },
      { symbol: 'D_1', meaning: 'Expected dividend after one year' },
      { symbol: 'g', meaning: 'Annual dividend growth rate' },
      { symbol: 'R_f', meaning: 'Risk-free rate of return' },
      { symbol: 'R_m', meaning: 'Expected market return' },
      { symbol: '\\beta', meaning: 'Beta (sensitivity to market risk)' },
      { symbol: 'w_i', meaning: 'Weight (proportion) of capital source i' },
    ],
  },
  {
    id: 'chapter-7',
    number: '07',
    title: 'Financial and Operating Leverage',
    subtitle: 'DOL, DFL, DCL, EBIT-EPS Indifference Point, EPS/ROE/ROI, and Risk-Return Trade-off.',
    content: chapter07,
    symbols: [
      { symbol: 'D', meaning: 'Debt capital' },
      { symbol: 'E', meaning: 'Equity capital' },
      { symbol: 'INT', meaning: 'Annual interest payment' },
      { symbol: 'Q', meaning: 'Quantity sold (units)' },
      { symbol: 's', meaning: 'Selling price per unit' },
      { symbol: 'v', meaning: 'Variable cost per unit' },
      { symbol: 'F', meaning: 'Total fixed operating costs' },
      { symbol: 'EBIT', meaning: 'Earnings before interest and taxes' },
      { symbol: 'PBT, EBT', meaning: 'Profit / Earnings before tax (EBIT − INT)' },
      { symbol: 'T', meaning: 'Corporate tax rate' },
      { symbol: 'PAT', meaning: 'Profit after tax' },
      { symbol: 'PDIV', meaning: 'Preference dividend' },
      { symbol: 'N', meaning: 'Number of ordinary equity shares' },
      { symbol: 'EPS', meaning: 'Earnings per share' },
      { symbol: 'ROE', meaning: 'Return on equity' },
      { symbol: 'ROI', meaning: 'Return on investment (EBIT / (D + E))' },
      { symbol: 'DOL', meaning: 'Degree of operating leverage' },
      { symbol: 'DFL', meaning: 'Degree of financial leverage' },
      { symbol: 'DCL', meaning: 'Degree of combined leverage (DOL × DFL)' },
      { symbol: '\\sigma', meaning: 'Standard deviation (absolute risk)' },
      { symbol: 'CV', meaning: 'Coefficient of variation (risk per unit return)' },
    ],
  },
  {
    id: 'chapter-8',
    number: '08',
    title: 'Capital Budgeting',
    subtitle: 'NPV, IRR, MIRR, Payback Period, Discounted Payback, and Formula Sheet.',
    content: chapter08,
    symbols: [
      { symbol: 'NPV', meaning: 'Net Present Value' },
      { symbol: 'IRR', meaning: 'Internal Rate of Return' },
      { symbol: 'MIRR', meaning: 'Modified Internal Rate of Return' },
      { symbol: 'PBP', meaning: 'Payback Period' },
      { symbol: 'DPP', meaning: 'Discounted Payback Period' },
      { symbol: 'C_t', meaning: 'Net cash inflow in year t' },
      { symbol: 'C_0', meaning: 'Initial investment (year 0)' },
      { symbol: 'r', meaning: 'Discount rate or cost of capital' },
      { symbol: 't', meaning: 'Year of cash flow' },
      { symbol: 'n', meaning: 'Project life (number of periods)' },
      { symbol: 'PVF', meaning: 'Present Value Factor = 1 / (1 + r)^t' },
      { symbol: 'PVIFA', meaning: 'Present Value Interest Factor of Annuity' },
      { symbol: 'SV', meaning: 'Salvage value at end of project life' },
      { symbol: 'L, U', meaning: 'Lower and upper discount rates for IRR interpolation' },
      { symbol: 'NPV_L, NPV_U', meaning: 'Positive NPV at L and negative NPV at U' },
      { symbol: 'FVCF', meaning: 'Future value of positive cash flows (at reinvestment rate)' },
      { symbol: 'PVCF', meaning: 'Absolute PV of negative cash flows (at financing rate)' },
      { symbol: 'A', meaning: 'Complete years before investment recovery' },
      { symbol: 'B', meaning: 'Unrecovered investment at start of recovery year' },
      { symbol: 'C', meaning: 'Cash inflow during the recovery year' },
    ],
  },
  {
    id: 'chapter-9',
    number: '09',
    title: 'Capital Market Basics',
    subtitle: 'Primary & Secondary Markets, Money Market, Derivatives, Commodities, Exchanges, and SEBI.',
    content: chapter09,
    symbols: [
      { symbol: '\\text{NIM}', meaning: 'New Issue Market (Primary Market)' },
      { symbol: '\\text{IPO}', meaning: 'Initial Public Offering (unlisted company)' },
      { symbol: '\\text{FPO}', meaning: 'Further Public Offering (listed company)' },
      { symbol: '\\text{OFS}', meaning: 'Offer for Sale (existing shares sold)' },
      { symbol: '\\text{T-Bills}', meaning: 'Treasury Bills (short-term govt. borrowing)' },
      { symbol: '\\text{CD}', meaning: 'Certificate of Deposit' },
      { symbol: '\\text{CP}', meaning: 'Commercial Paper' },
      { symbol: '\\text{RBI}', meaning: 'Reserve Bank of India' },
      { symbol: '\\text{ESOP}', meaning: 'Employee Stock Option Plan' },
      { symbol: '\\text{LIBOR}', meaning: 'London Interbank Offered Rate (historical)' },
      { symbol: '\\text{MIBOR}', meaning: 'Mumbai Interbank Offered Rate' },
      { symbol: '\\text{FMC}', meaning: 'Forward Markets Commission (merged into SEBI)' },
      { symbol: '\\text{MCX}', meaning: 'Multi Commodity Exchange' },
      { symbol: '\\text{NCDEX}', meaning: 'National Commodity and Derivatives Exchange' },
      { symbol: '\\text{NMCE}', meaning: 'National Multi-Commodity Exchange' },
      { symbol: '\\text{NBOT}', meaning: 'National Board of Trade' },
      { symbol: '\\text{BSE}', meaning: 'Bombay Stock Exchange' },
      { symbol: '\\text{NSE}', meaning: 'National Stock Exchange' },
      { symbol: '\\text{RSE}', meaning: 'Regional Stock Exchange' },
      { symbol: '\\text{SEBI}', meaning: 'Securities and Exchange Board of India' },
      { symbol: '\\text{ICDR}', meaning: 'Issue of Capital and Disclosure Requirements' },
    ],
  },
  {
    id: 'chapter-10',
    number: '10',
    title: 'Dividend Policy',
    subtitle: 'Walter, Gordon, MM Irrelevance, Bonus Shares, Stock Splits, Buybacks, and Formula Sheet.',
    content: chapter10,
    symbols: [
      { symbol: 'DPS', meaning: 'Dividend per share' },
      { symbol: 'EPS', meaning: 'Earnings per share' },
      { symbol: 'b', meaning: 'Retention ratio (1 − Payout ratio)' },
      { symbol: '1 - b', meaning: 'Dividend payout ratio' },
      { symbol: 'g', meaning: 'Growth rate (b × r)' },
      { symbol: 'r', meaning: 'Internal rate of return on retained investments' },
      { symbol: 'K_e', meaning: 'Cost of equity' },
      { symbol: 'P, P_0, P_1', meaning: 'Market price per share (current / end of period)' },
      { symbol: 'D, D_1', meaning: 'Dividend per share (current / end of period)' },
      { symbol: 'E', meaning: 'EPS (Walter/Gordon) or Total earnings (MM model)' },
      { symbol: 'N', meaning: 'Number of existing equity shares' },
      { symbol: 'm', meaning: 'Number of additional shares issued (MM model)' },
      { symbol: 'I', meaning: 'Total investment budget required (MM model)' },
      { symbol: 'FV', meaning: 'Face value per share (stock split)' },
    ],
  },
];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractHeadings(markdown: string): HeadingItem[] {
  const lines = markdown.split('\n');
  const headings: HeadingItem[] = [];
  const seen = new Map<string, number>();
  let inCodeBlock = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const text = match[2].replace(/[`*_]/g, '').trim();
    const baseSlug = slugify(text) || 'section';
    const count = seen.get(baseSlug) ?? 0;
    seen.set(baseSlug, count + 1);
    const id = count === 0 ? baseSlug : `${baseSlug}-${count}`;

    headings.push({ id, text, level });
  }

  return headings;
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]+\$/g, ' ')
    .replace(/[#>*_`|]/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchChapters(query: string): SearchMatch[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchMatch[] = [];

  for (const chapter of chapters) {
    const headings = extractHeadings(chapter.content);
    const titleLower = chapter.title.toLowerCase();
    const subtitleLower = (chapter.subtitle ?? '').toLowerCase();

    if (titleLower.includes(q) || subtitleLower.includes(q) || `chapter ${chapter.number}`.includes(q)) {
      results.push({
        chapter,
        snippet: chapter.subtitle || stripMarkdown(chapter.content).slice(0, 140),
        score: 100,
      });
    }

    for (const heading of headings) {
      if (heading.text.toLowerCase().includes(q)) {
        results.push({
          chapter,
          heading,
          snippet: `Section in Chapter ${chapter.number}: ${chapter.title}`,
          score: 80,
        });
      }
    }

    const plain = stripMarkdown(chapter.content);
    const plainLower = plain.toLowerCase();
    const idx = plainLower.indexOf(q);
    if (idx !== -1) {
      const start = Math.max(0, idx - 50);
      const end = Math.min(plain.length, idx + q.length + 90);
      const prefix = start > 0 ? '…' : '';
      const suffix = end < plain.length ? '…' : '';
      results.push({
        chapter,
        snippet: `${prefix}${plain.slice(start, end)}${suffix}`,
        score: 50,
      });
    }
  }

  // Deduplicate same chapter+heading keeping highest score
  const seen = new Set<string>();
  return results
    .sort((a, b) => b.score - a.score)
    .filter((item) => {
      const key = `${item.chapter.id}::${item.heading?.id ?? 'body'}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 15);
}
