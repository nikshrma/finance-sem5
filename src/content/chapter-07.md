## 1. Capital Structure and Financial Structure

- **Capital structure:** Proportionate relationship between debt and equity used for long-term financing.
- **Financial structure:** All sources of financing used by a firm, including short-term liabilities.

| Capital Structure | Financial Structure |
| --- | --- |
| Debt and equity used for long-term financing | All sources of financing |
| Traditionally excludes short-term borrowings | Includes short-term borrowings |
| Part of financial structure | Broader concept |

> **Decision Process:** When making financing decisions, a company evaluates how financing affects shareholders' risk, return, and value, whether an optimum financing mix exists, and how it can be determined practically.

## 2. Financial Leverage

Financial leverage refers to the use of **fixed-charge sources of funds** (such as debt and preference capital) alongside equity in the capital structure. It is also known as **gearing** or **trading on equity**.

- **Objective:** Earn a higher return on borrowed funds than their cost, magnifying shareholders' returns (note: it magnifies both profits and losses).

| Situation | Effect on Shareholders |
| --- | --- |
| $ROI > \text{Cost of debt}$ | Favourable financial leverage |
| $ROI = \text{Cost of debt}$ | Neutral financial leverage |
| $ROI < \text{Cost of debt}$ | Unfavourable financial leverage |

### 2.1 Measures of Financial Leverage

| Measure | Formula |
| --- | --- |
| **Debt ratio** | $D / (D + E)$ |
| **Debt-equity ratio** | $D / E$ |
| **Interest coverage ratio** | $EBIT / INT$ |
| **Income gearing** | $INT / EBIT$ |

*(Where $D$ is debt, $E$ is equity, and $INT$ is interest.)*

- **Capital gearing:** Debt ratio and debt-equity ratio (can use book values or market values).
- **Income gearing:** Reciprocal of interest coverage ratio. A higher interest coverage ratio indicates a greater ability to meet interest obligations.

## 3. EPS, ROE and ROI

### Profit Calculation Sequence

| Particular | Formula |
| --- | --- |
| Sales | $Q \times s$ |
| Less: Variable costs | $Q \times v$ |
| **Contribution** | $Q(s - v)$ |
| Less: Fixed operating costs | $F$ |
| **EBIT** | $Q(s - v) - F$ |
| Less: Interest | $INT$ |
| **Profit before tax (PBT / EBT)** | $EBIT - INT$ |
| Less: Tax | $PBT \times T$ |
| **Profit after tax (PAT)** | $PBT(1 - T)$ |
| Less: Preference dividend (if any) | $PDIV$ |
| **Earnings available to equity** | $PAT - PDIV$ |

### 3.1 Earnings Per Share (EPS)

Profit available to equity shareholders per outstanding ordinary share ($N$):

- **Without preference dividends:**

$$
EPS = \frac{(EBIT - INT)(1 - T)}{N}
$$

- **With preference dividends:**

$$
EPS = \frac{(EBIT - INT)(1 - T) - PDIV}{N}
$$

> **Remember:** Interest is deducted **before tax**, whereas preference dividends are deducted **after tax**.

### 3.2 Return on Equity (ROE)

Return earned on shareholders' equity (book value or market value):

$$
ROE = \frac{PAT}{E} \times 100 = \frac{(EBIT - INT)(1 - T)}{E} \times 100
$$

### 3.3 Return on Investment (ROI)

Operating return earned on total invested capital (before financing effects):

$$
ROI = \frac{EBIT}{D + E} \times 100
$$

## 4. EBIT-EPS Analysis and Indifference Point

The **indifference point** is the level of EBIT at which two alternative financing plans yield the **same EPS**:

$$
EPS_1 = EPS_2
$$

- **Below the indifference EBIT:** Lower-debt (or all-equity) plan gives higher EPS.
- **Above the indifference EBIT:** Higher-debt plan gives higher EPS (its EBIT-EPS line is steeper because fewer equity shares are outstanding).

### 4.1 All-Equity Plan vs Debt-Equity Plan

$$
\frac{EBIT(1 - T)}{N_1} = \frac{(EBIT - INT)(1 - T)}{N_2} \implies EBIT = \frac{N_1 \times INT}{N_1 - N_2}
$$

### 4.2 Comparing Two Different Debt Plans

$$
\frac{(EBIT - INT_1)(1 - T)}{N_1} = \frac{(EBIT - INT_2)(1 - T)}{N_2} \implies EBIT = \frac{N_1 INT_2 - N_2 INT_1}{N_1 - N_2}
$$

### 4.3 All-Equity Plan vs Preference-Equity Plan

$$
\frac{EBIT(1 - T)}{N_1} = \frac{EBIT(1 - T) - PDIV}{N_2}
$$

*(Preference dividends are deducted after tax, so the tax factor cannot be cancelled.)*

### 4.4 Universal Indifference Point Equation

Use this single equation for any combination (set unused interest or preference dividends to zero):

$$
\frac{(EBIT - I_1)(1 - T) - PD_1}{N_1} = \frac{(EBIT - I_2)(1 - T) - PD_2}{N_2}
$$

## 5. Operating Leverage (DOL)

Operating leverage arises from **fixed operating costs** (e.g., rent, depreciation, fixed salaries) and measures how changes in sales affect operating profit ($EBIT$).

### Degree of Operating Leverage (DOL)

$$
DOL = \frac{\%\text{ Change in } EBIT}{\%\text{ Change in Sales}} = \frac{\Delta EBIT / EBIT}{\Delta Sales / Sales}
$$

**Direct formula:**

$$
DOL = \frac{\text{Contribution}}{EBIT} = \frac{Q(s - v)}{Q(s - v) - F}
$$

| Symbol | Meaning |
| --- | --- |
| $Q$ | Quantity sold |
| $s$ | Selling price per unit |
| $v$ | Variable cost per unit |
| $F$ | Total fixed operating costs |

- **Interpretation:** If $DOL = 3$, a $10\%$ change in sales causes a $30\%$ change in $EBIT$.
- Higher fixed operating costs lead to higher operating leverage and greater operating risk.
- If there are no fixed operating costs, $DOL = 1$.

## 6. Financial Leverage (DFL)

Financial leverage arises from **fixed financial charges** (such as interest) and measures how changes in $EBIT$ affect $EPS$.

### Degree of Financial Leverage (DFL)

$$
DFL = \frac{\%\text{ Change in } EPS}{\%\text{ Change in } EBIT} = \frac{\Delta EPS / EPS}{\Delta EBIT / EBIT}
$$

**Direct formula (without preference dividends):**

$$
DFL = \frac{EBIT}{EBIT - INT} = \frac{EBIT}{EBT}
$$

**With preference dividends (supplementary):**

$$
DFL = \frac{EBIT}{EBIT - INT - \frac{PDIV}{1 - T}}
$$

- **Interpretation:** If $DFL = 2$, a $10\%$ change in $EBIT$ causes a $20\%$ change in $EPS$.
- If no fixed financial charges exist, $DFL = 1$.

## 7. Combined Leverage (DCL)

Combined leverage measures the combined effect of operating and financial leverage on $EPS$ due to changes in sales:

$$
DCL = DOL \times DFL = \frac{\%\text{ Change in } EPS}{\%\text{ Change in Sales}}
$$

**Direct formula (without preference dividends):**

$$
DCL = \frac{\text{Contribution}}{EBIT} \times \frac{EBIT}{EBT} = \frac{\text{Contribution}}{EBT} = \frac{Q(s - v)}{Q(s - v) - F - INT}
$$

- **Interpretation:** If $DOL = 3$ and $DFL = 2$, then $DCL = 6$ (a $10\%$ change in sales causes a $60\%$ change in $EPS$).

## 8. Operating Risk and Financial Risk

- **Operating Risk (Business Risk):** Variability in $EBIT$ or return on assets due to the internal/external business environment (variability of sales and expenses). Exists even without debt.
- **Financial Risk:** Additional variability in $EPS$ caused by fixed financial charges. Avoidable if the firm uses no debt.

| Basis | Operating Risk | Financial Risk |
| --- | --- | --- |
| **Cause** | Business operations | Financing decisions |
| **Fixed costs** | Fixed operating expenses | Fixed financial charges |
| **Affects** | $EBIT$ | $EPS$ |
| **Measured using** | $DOL$ | $DFL$ |
| **Exists without debt** | Yes | No debt-related risk |
| **Nature** | Inherent in business | Depends on financing policy |

## 9. Risk-Return Trade-off

Financial leverage can raise $EPS$ and $ROE$ in favourable conditions, but simultaneously increases financial risk and insolvency probability.

| Low Financial Leverage | High Financial Leverage |
| --- | --- |
| Lower interest obligations | Higher interest obligations |
| Lower financial risk | Higher financial risk |
| Lower amplification of returns | Higher amplification of returns |
| Lower insolvency probability | Higher insolvency probability |

Risk measures (supplementary):
- **Standard deviation** (absolute variability): $\sigma = \sqrt{\sum p_i(R_i - \bar{R})^2}$
- **Coefficient of variation** (risk per unit of expected return): $CV = \sigma / \bar{R}$

> **Conclusion:** A firm should not maximise $EPS$ alone; it must balance shareholder returns against financial risk and insolvency probability.

## 10. Comparison of All Three Leverages

| Basis | Operating Leverage | Financial Leverage | Combined Leverage |
| --- | --- | --- | --- |
| **Abbreviation** | $DOL$ | $DFL$ | $DCL$ |
| **Cause** | Fixed operating costs | Fixed financial charges | Both |
| **Input** | Sales | $EBIT$ | Sales |
| **Output** | $EBIT$ | $EPS$ | $EPS$ |
| **Formula** | $\text{Contribution} / EBIT$ | $EBIT / EBT$ | $\text{Contribution} / EBT$ |
| **Risk** | Operating risk | Financial risk | Total leverage risk |
| **No fixed charges** | $1$ | $1$ | $1$ |

*(Direct formulas assume no preference dividends.)*

## 11. Complete Numerical Formula Sheet

| Requirement | Formula |
| --- | --- |
| Sales | $Q \times s$ |
| Variable cost | $Q \times v$ |
| Contribution | $\text{Sales} - \text{Variable cost} = Q(s - v)$ |
| $EBIT$ | $\text{Contribution} - F$ |
| Interest ($INT$) | $\text{Debt} \times \text{Interest rate}$ |
| $EBT$ ($PBT$) | $EBIT - INT$ |
| $PAT$ | $EBT(1 - T)$ |
| $EPS$ | $\displaystyle \frac{PAT - PDIV}{N}$ |
| $ROE$ (no pref. div.) | $PAT / E$ |
| $ROI$ | $EBIT / (D + E)$ |
| Debt ratio | $D / (D + E)$ |
| Debt-equity ratio | $D / E$ |
| Interest coverage | $EBIT / INT$ |
| Income gearing | $INT / EBIT$ |
| $DOL$ | $\text{Contribution} / EBIT$ |
| $DFL$ | $EBIT / EBT$ |
| $DCL$ | $\text{Contribution} / EBT = DOL \times DFL$ |
| $\% \Delta EBIT$ | $DOL \times \% \Delta \text{Sales}$ |
| $\% \Delta EPS$ | $DFL \times \% \Delta EBIT = DCL \times \% \Delta \text{Sales}$ |
| Indifference point | $EPS_1 = EPS_2$ |

## 12. Common Exam Traps

| Situation | Remember |
| --- | --- |
| Calculating contribution | Subtract variable costs only. |
| Calculating $EBIT$ | Subtract fixed operating costs from contribution. |
| Calculating $EBT$ | Subtract interest from $EBIT$. |
| Calculating $EPS$ | Divide earnings by **number of shares**, not equity amount. |
| Calculating $ROE$ | Divide earnings by **equity amount**, not number of shares. |
| Preference dividends | Deduct **after tax**. |
| Interest | Deduct **before tax**. |
| Indifference point | Equate **$EPS$**, not $PAT$ or $EBIT$. |
| No fixed operating costs | $DOL = 1$, not $0$. |
| No fixed financial charges | $DFL = 1$, not $0$. |
| Combined leverage | **Multiply** $DOL$ and $DFL$, do not add. |
| High $EPS$ | Does not necessarily mean maximum firm value. |
| Zero denominator | Relevant leverage measure becomes undefined. |

## 13. Important Expected Exam Questions

### Exam Preparation Checklist

- [ ] Differentiate between capital structure and financial structure.
- [ ] Define financial leverage and explain trading on equity.
- [ ] Explain the different measures of financial leverage.
- [ ] Calculate $EPS$, $ROE$, and $ROI$ under alternative financial plans.
- [ ] Explain favourable and unfavourable financial leverage.
- [ ] Calculate the $EBIT$-$EPS$ indifference point between two financing plans.
- [ ] Draw and explain the $EBIT$-$EPS$ indifference graph.
- [ ] Calculate operating, financial, and combined leverage.
- [ ] Calculate the change in $EBIT$ and $EPS$ given a change in sales.
- [ ] Differentiate between operating leverage and financial leverage.
- [ ] Differentiate between operating risk and financial risk.
- [ ] Explain the risk-return trade-off associated with financial leverage.

### Last-Minute Memorisation

| Concept | Remember This |
| --- | --- |
| **Financial leverage** | Trading on equity using fixed-charge funds |
| **Favourable leverage** | $ROI > \text{Interest rate}$ |
| **Indifference point** | Same $EPS$ under different financing plans |
| **Operating leverage** | $\text{Sales} \rightarrow EBIT$ |
| **Financial leverage** | $EBIT \rightarrow EPS$ |
| **Combined leverage** | $\text{Sales} \rightarrow EPS$ |
| **$DOL$** | $\text{Contribution} / EBIT$ |
| **$DFL$** | $EBIT / EBT$ |
| **$DCL$** | $\text{Contribution} / EBT$ |
| **Operating risk** | Variability of $EBIT$ |
| **Financial risk** | Additional variability of $EPS$ due to financing |
| **Risk-return trade-off** | Higher potential returns come with greater risk |
