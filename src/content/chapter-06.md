## 1. Introduction

**Cost of capital** is the minimum acceptable rate of return that a company must earn on its investments to maintain its market value and satisfy its investors.

It is also known as:
- Required rate of return
- Hurdle rate
- Cut-off rate

A company can raise funds from debt, preference shares, equity shares, and retained earnings. Each source has a different cost of financing. The weighted average of these individual costs is called the **Weighted Average Cost of Capital (WACC)**.

### Importance of Cost of Capital

Cost of capital helps in:
- Evaluating investment decisions
- Designing the capital structure
- Making dividend decisions
- Making investment decisions regarding current assets
- Evaluating the financial performance of a firm

> **Key Principle:** For comparable-risk investments, a return greater than the cost of capital generally creates value for the firm.

## 2. Cost of Debt

Debt represents borrowed funds and includes:

| Source | Meaning |
| --- | --- |
| **Term loans** | Loans from banks and financial institutions for a specified period and interest rate. |
| **Debentures** | Debt instruments issued by companies to investors. |
| **Bonds** | Debt instruments carrying interest and repayment obligations. |

Bonds and debentures can be issued at:
- **Par:** Issue price = Face value
- **Discount:** Issue price below face value
- **Premium:** Issue price above face value

### Important Notation

| Symbol | Meaning |
| --- | --- |
| $K_b$ | Before-tax cost of debt |
| $K_d$ | After-tax cost of debt |
| $I$ | Annual interest payment |
| $t$ | Corporate tax rate |
| $M$ | Maturity / redemption value |
| $P_b$ | Net amount realised from debt issue |
| $N$ | Number of years to maturity |

> **Note:** $K_b$ denotes the before-tax debt cost and $K_d$ denotes the after-tax debt cost.

### 2.1 Before-Tax and After-Tax Cost of Debt

For simple debt issued and repaid at par:

$$
\boxed{K_b = \frac{\text{Interest}}{\text{Principal}}}
$$

Since interest payments are tax deductible, the effective after-tax cost of debt is lower:

$$
\boxed{K_d = K_b(1 - t)}
$$

### 2.2 Exact Cost of Debt

The explicit cost of debt is the discount rate that equates the present value of all future payments to the current market price of debt:

$$
P_0 = \sum_{t=1}^{n} \frac{I_t + P_t}{(1 + K_b)^t}
$$

Where $I_t$ is the interest payment and $P_t$ is the principal repayment in period $t$. For conventional redeemable bonds, this discount rate is the **Yield to Maturity (YTM)**.

### 2.3 Perpetual Debt (Irredeemable Debt)

Debt having no fixed maturity date—the company pays interest indefinitely without repayment of principal while it continues operating.

- **Before tax:**

$$
\boxed{K_b = \frac{I}{SP}}
$$

- **After tax:**

$$
\boxed{K_d = \frac{I(1 - t)}{SP}}
$$

Where $SP$ is the net sale proceeds of debt.

> **Important:** Interest is calculated on face value, while cost of debt is calculated using net proceeds.

### 2.4 Redeemable Debt

Debt issued for a specified period, after which the principal is repaid.

- **Approximate before-tax cost:**

$$
\boxed{K_b = \frac{I + \frac{M - P_b}{N}}{\frac{M + P_b}{2}}}
$$

- **Approximate after-tax cost:**

$$
\boxed{K_d = \frac{I(1 - t) + \frac{M - P_b}{N}}{\frac{M + P_b}{2}}}
$$

**Understanding the formula:**
- $I$: Annual interest cost
- $(M - P_b)/N$: Annualised difference between redemption value and proceeds
- $(M + P_b)/2$: Average amount of capital employed

## 3. Cost of Preference Shares

Preference shares are **hybrid securities** because they possess characteristics of both debt and equity.

| Characteristic | Debt | Preference Shares | Equity |
| --- | --- | --- | --- |
| **Return** | Fixed interest | Fixed dividend | Variable dividend |
| **Voting rights** | No | Generally no | Yes |
| **Liquidation priority** | First | After debt | Last |
| **Risk to investor** | Low | Moderate | High |
| **Tax-deductible payment** | Yes | No | No |

From the company's perspective, preference shares are riskier than equity but less risky than debt because debt involves compulsory interest payments.

From the investor's perspective:

$$
\text{Risk of debt} < \text{Preference} < \text{Equity}
$$

### 3.1 Irredeemable Preference Shares

Preference shares having no fixed maturity date:

$$
\boxed{K_p = \frac{D_p}{P_p}}
$$

Where $D_p$ is the annual preference dividend, $P_p$ is the market/selling price, and $K_p$ is the cost of preference capital.

**When flotation costs are involved:**

$$
\boxed{K_p = \frac{D_p}{P_p - f}} \qquad \text{or (as a proportion):} \qquad \boxed{K_p = \frac{D_p}{P_p(1 - f)}}
$$

Flotation costs are expenses incurred by the company while issuing securities.

### 3.2 Redeemable Preference Shares

Preference shares having a fixed maturity period and redemption value:

$$
\boxed{K_p = \frac{D_p + \frac{M - P_b}{N}}{\frac{M + P_b}{2}}}
$$

Where $M$ is redemption value, $P_b$ is net realised amount, and $N$ is the number of years.

> **Important:** Do not apply the tax adjustment $(1 - t)$ to preference dividends because dividends are not tax deductible.

## 4. Cost of Equity

Cost of equity is the minimum rate of return expected by equity shareholders for investing in a company. It is the most difficult component to estimate because equity dividends and future share prices are uncertain.

Unlike interest and preference dividends, equity dividends are not fixed and may grow over time. Higher uncertainty and risk result in a higher required rate of return.

Two major approaches:
1. **Dividend Valuation Approach (DVM)**
2. **Capital Asset Pricing Model (CAPM)**

### 4.1 Dividend Valuation Approach

The return received by an equity shareholder consists of dividend income and capital gains (selling price − purchase price). For a single holding period:

$$
P_0 = \frac{D_1 + P_1}{1 + K_e} \implies \boxed{K_e = \frac{D_1 + P_1 - P_0}{P_0}}
$$

| Symbol | Meaning |
| --- | --- |
| $P_0$ | Current market price |
| $P_1$ | Expected price after one year |
| $D_1$ | Dividend expected after one year |
| $K_e$ | Cost of equity |

- **Case 1 — Constant dividend (zero growth):**

$$
\boxed{K_e = \frac{D}{P_0}}
$$

- **Case 2 — Constant dividend growth (Gordon Growth Model):**

$$
P_0 = \frac{D_1}{K_e - g} \implies \boxed{K_e = \frac{D_1}{P_0} + g}
$$

Where $g$ is the annual dividend growth rate. If the current dividend $D_0$ is given, $D_1 = D_0(1 + g)$, so:

$$
\boxed{K_e = \frac{D_0(1 + g)}{P_0} + g}
$$

This model assumes perpetual dividend growth and $K_e > g$.

> **Exam Trap:** Always distinguish between $D_0$ (current dividend) and $D_1$ (expected next-year dividend).

### 4.2 Cost of New Equity

When a company issues fresh equity shares, flotation costs reduce the net amount received:

$$
\boxed{K_e = \frac{D_1}{P_0 - f} + g} \qquad \text{or (percentage):} \qquad \boxed{K_e = \frac{D_1}{P_0(1 - f)} + g}
$$

Therefore, issuing new equity is generally more expensive than using existing equity or retained earnings.

**Calculating dividend growth rate:**

$$
\boxed{g = \left(\frac{D_{\text{last}}}{D_{\text{first}}}\right)^{1/n} - 1}
$$

Where $n$ is the number of elapsed growth periods.

### 4.3 Capital Asset Pricing Model (CAPM)

CAPM calculates the cost of equity using the risk-free rate and the compensation required for systematic risk (Security Market Line — expected return increases linearly with beta):

$$
\boxed{K_e = R_f + \beta(R_m - R_f)}
$$

| Symbol | Meaning |
| --- | --- |
| $K_e$ | Expected return or cost of equity |
| $R_f$ | Risk-free rate of return |
| $R_m$ | Expected market return |
| $\beta$ | Sensitivity to market risk |
| $R_m - R_f$ | Market risk premium |
| $\beta(R_m - R_f)$ | Security's risk premium |

**Understanding Beta ($\beta$):**

| Beta | Interpretation |
| --- | --- |
| $\beta = 0$ | No sensitivity to market movements |
| $\beta = 1$ | Same systematic risk as the market |
| $0 < \beta < 1$ | Lower sensitivity than the market |
| $\beta > 1$ | Higher sensitivity than the market |
| $\beta < 0$ | Tends to move opposite to the market |

**Reverse CAPM formulas** (when solving for a missing variable):

$$
\boxed{R_m = R_f + \frac{K_e - R_f}{\beta}} \qquad \boxed{\beta = \frac{K_e - R_f}{R_m - R_f}} \qquad \boxed{R_f = \frac{K_e - \beta R_m}{1 - \beta}}
$$

### Dividend Valuation Approach vs CAPM

| Dividend Valuation | CAPM |
| --- | --- |
| Based on expected dividends and growth | Based on systematic risk |
| Requires dividend and share price information | Requires beta and market return |
| Suitable for firms with predictable dividends | Does not require dividend payments |
| $K_e = D_1/P_0 + g$ | $K_e = R_f + \beta(R_m - R_f)$ |

## 5. Cost of Retained Earnings

Retained earnings are profits kept for reinvestment instead of being distributed as dividends. Although there is no explicit cash payment, they carry an **opportunity cost**—shareholders could have received those earnings as dividends and invested them elsewhere.

$$
\boxed{K_r = K_e}
$$

When flotation costs are involved, external equity is more expensive than retained earnings. Using the simplified flotation-cost adjustment:

$$
\boxed{K_{\text{external}} = \frac{K_r}{1 - f}} \qquad \text{or} \qquad \boxed{K_r = K_{\text{external}}(1 - f)}
$$

> **Conclusion:** Retained earnings are not free, but they avoid the flotation costs of issuing new equity.

## 6. Weighted Average Cost of Capital (WACC)

WACC represents the overall cost of financing a company from different sources of capital, weighted by each source's proportion in total capital:

$$
\boxed{WACC = \sum_{i=1}^{n} w_i K_i}
$$

For a company financed through debt, equity, preference shares, and retained earnings:

$$
\boxed{WACC = w_d K_d + w_e K_e + w_p K_p + w_r K_r}
$$

*Note: $K_d$ is the **after-tax** cost of debt.*

### Steps to Calculate WACC

1. Calculate the individual cost of each source of capital.
2. Calculate total capital.
3. Calculate the weight of each source: $w_i = \frac{\text{Value of individual source}}{\text{Total capital}}$ (weights sum to 1 or 100%).
4. Multiply each cost by its respective weight.
5. Sum all weighted costs.

### 6.1 Methods of Assigning Weights

| Method | Basis |
| --- | --- |
| **Book value weights** | Values recorded in the company's balance sheet. |
| **Market value weights** | Current market values of the different sources of finance. |
| **Proportion-based weights** | Proportion of financing from each source relative to total capital employed. |

Market value weights generally better reflect current financing costs, while book value weights are easier to determine from accounting statements.

## 7. Factors Affecting Cost of Capital

| Factor | Explanation |
| --- | --- |
| **Risk-free rate of interest** | Higher risk-free rates increase required returns and cost of funds across the economy (influenced by government and monetary policies). |
| **Business risk** | Greater uncertainty in operating earnings increases required return. |
| **Financial risk** | Greater debt increases fixed obligations, insolvency risk, and shareholders' required return. |
| **Financing mix** | Proportions of expensive and inexpensive sources affect overall WACC. |
| **Attitude of management** | Aggressive management keeps lower liquidity (lower cost); conservative management keeps larger liquid reserves (higher cost). |
| **Requirements of the firm** | Large financing needs may require additional external borrowing at higher costs. |
| **Nature of business** | Heavy fixed-asset businesses require more long-term financing, associated with higher financing costs. |

### Business Risk vs Financial Risk

| Business Risk | Financial Risk |
| --- | --- |
| Arises from business operations | Arises from debt financing |
| Depends on sales, competition, and operating costs | Depends on debt and interest obligations |
| Exists even without debt | Increases with financial leverage |
| Affects operating income | Affects income available to shareholders |

## 8. Complete Numerical Formula Sheet

> **Most important section for last-minute revision.**

| Type | Formula |
| --- | --- |
| Before-tax cost of simple debt | $K_b = I / P$ |
| After-tax cost of debt | $K_d = K_b(1 - t)$ |
| Perpetual debt before tax | $K_b = I / SP$ |
| Perpetual debt after tax | $K_d = I(1 - t) / SP$ |
| Redeemable debt before tax | $\displaystyle K_b = \frac{I + (M - P_b)/N}{(M + P_b)/2}$ |
| Redeemable debt after tax | $\displaystyle K_d = \frac{I(1 - t) + (M - P_b)/N}{(M + P_b)/2}$ |
| Irredeemable preference shares | $K_p = D_p / P_p$ |
| Preference with flotation cost | $K_p = D_p / (P_p - f)$ |
| Redeemable preference shares | $\displaystyle K_p = \frac{D_p + (M - P_b)/N}{(M + P_b)/2}$ |
| Equity, single-period return | $\displaystyle K_e = \frac{D_1 + P_1 - P_0}{P_0}$ |
| Equity without growth | $K_e = D / P_0$ |
| Equity with growth | $K_e = D_1 / P_0 + g$ |
| Expected dividend | $D_1 = D_0(1 + g)$ |
| New equity | $K_e = D_1 / (P_0 - f) + g$ |
| Growth rate | $g = (D_{\text{last}} / D_{\text{first}})^{1/n} - 1$ |
| CAPM | $K_e = R_f + \beta(R_m - R_f)$ |
| Retained earnings | $K_r = K_e$ |
| External equity (simplified) | $K_{\text{external}} = K_r / (1 - f)$ |
| Weight of capital | $w_i = C_i / \sum C_i$ |
| WACC | $WACC = \sum w_i K_i$ |

## 9. Common Numerical Traps

| Situation | What to Do |
| --- | --- |
| Debt issued at discount | Reduce issue price, not face value. |
| Debt redeemed at premium | Increase redemption value. |
| Calculating interest | Multiply interest rate by face value. |
| Calculating preference dividend | Multiply dividend rate by face value. |
| Flotation cost in rupees | Subtract directly from issue price. |
| Flotation cost in percentage | Multiply issue price by $(1 - f)$. |
| Corporate tax | Adjust debt interest, not equity or preference dividends. |
| Current dividend given | Calculate $D_1 = D_0(1 + g)$. |
| Expected dividend given | Use it directly as $D_1$. |
| No maturity date | Use perpetuity formula. |
| Fixed maturity date | Use redeemable security formula. |
| Total issue amount and per-share values given | Calculate cost using per-share values. |
| WACC given before-tax debt cost | Convert it to after-tax cost first. |
| WACC given after-tax debt cost | Do not apply tax adjustment again. |
| Growth over several years | Count elapsed growth periods, not observations. |

## 10. Important Expected Exam Questions

### Exam Preparation Checklist

- [ ] Define cost of capital and explain its significance.
- [ ] Differentiate between before-tax and after-tax cost of debt.
- [ ] Calculate cost of perpetual debt.
- [ ] Calculate cost of redeemable debt issued at discount and redeemed at premium.
- [ ] Calculate YTM of a bond.
- [ ] Explain the hybrid nature of preference shares.
- [ ] Calculate cost of redeemable and irredeemable preference shares.
- [ ] Explain the dividend valuation approach.
- [ ] Calculate cost of equity with constant dividend growth.
- [ ] Calculate cost of new equity considering flotation costs.
- [ ] Calculate dividend growth using historical dividends.
- [ ] Explain CAPM and the significance of beta.
- [ ] Solve CAPM numericals for missing variables.
- [ ] Explain why retained earnings have a cost.
- [ ] Calculate WACC using multiple sources of financing.
- [ ] Explain different methods of assigning WACC weights.
- [ ] Discuss the seven factors affecting cost of capital.

## 11. Last-Minute Memorisation

| Concept | Remember This |
| --- | --- |
| **Cost of capital** | Minimum required return |
| **Debt** | Interest provides tax benefits |
| **Preference shares** | Fixed dividends, no tax benefit |
| **Equity** | Dividends + capital gains |
| **Perpetual securities** | Annual payment divided by net proceeds |
| **Redeemable securities** | Annual payment + annualised redemption difference, divided by average capital |
| **CAPM** | Risk-free return + risk premium |
| **Retained earnings** | Opportunity cost of shareholders |
| **Flotation cost** | Reduces net proceeds and increases financing cost |
| **WACC** | Sum of weighted individual financing costs |
| **Optimum capital structure** | Minimum WACC, maximum firm value |
