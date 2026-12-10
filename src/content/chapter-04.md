## 1. Investment Objectives & Primary Assumptions

### Investment Objectives

1. **Maximise expected return** for a given level of risk.
2. **Minimise risk** for a given level of expected return.

### Primary Assumptions

- **Risk Aversion:** Investors prefer a certain outcome over a gamble with the same (or higher) expected value. They require higher expected return to take on additional risk.
- **Normal Distribution:** Returns are assumed to follow a normal distribution, allowing investments to be evaluated using just two parameters:
  - **Mean** (to measure expected return)
  - **Variance or Standard Deviation** (to measure risk)

## 2. Single Investment: Historical Data

When analysing historical returns ($r_1, r_2, \dots, r_n$) over $n$ periods:

- **Sample Mean Return ($\bar{r}$):**

$$
\bar{r} = \frac{\sum r_i}{n} = \frac{r_1 + r_2 + \dots + r_n}{n}
$$

- **Sample Variance ($s^2$):**

$$
s^2 = \frac{\sum (r_i - \bar{r})^2}{n - 1}
$$

- **Sample Standard Deviation ($s$):**

$$
s = \sqrt{s^2}
$$

- **Coefficient of Variation ($CV$):** Measures **risk per unit of return** (useful when comparing investments with different average returns):

$$
CV = \frac{s}{\bar{r}}
$$

## 3. Single Investment: Probability Distribution

When future returns ($r_i$) have assigned probabilities ($P_i$, where $\sum P_i = 1$):

- **Expected Return ($E(R)$ or $\hat{r}$):**

$$
E(R_i) = \hat{r}_i = \sum r_i P_i
$$

- **Variance ($\sigma^2$):**

$$
\sigma^2 = \sum (r_i - \hat{r})^2 P_i
$$

- **Standard Deviation ($\sigma$):**

$$
\sigma = \sqrt{\sigma^2}
$$

## 4. Portfolio Analysis & Diversification

### Expected Portfolio Return ($\hat{r}_P$)

Weighted average of the expected returns of individual assets in the portfolio (where $\sum w_i = 1$):

$$
\hat{r}_P = \sum_{i=1}^{N} w_i \hat{r}_i = w_1 \hat{r}_1 + w_2 \hat{r}_2 + \dots + w_N \hat{r}_N
$$

### Factors Affecting Portfolio Risk

Portfolio risk ($\sigma_P^2$ or $\sigma_P$) depends on three factors:
1. **Individual security risk** ($\sigma_i^2$)
2. **Investment proportions / weights** ($w_i$)
3. **Degree of diversification**, measured by **Covariance ($\sigma_{ij}$)** or **Correlation Coefficient ($\rho_{ij}$)**

### Covariance & Correlation

$$
\rho_{A,B} = \frac{\text{Cov}(A, B)}{\sigma_A \sigma_B} \qquad \iff \qquad \text{Cov}(A, B) = \rho_{A,B} \sigma_A \sigma_B
$$

- Correlation always lies in **$-1 \le \rho \le 1$**.
- **Diversification Principle:** When individual securities are less than perfectly positively correlated ($\rho < 1$), combining them reduces portfolio risk below the weighted average risk of the individual securities:

$$
\text{Correlation } (\rho) \downarrow \;\implies\; \text{Portfolio Diversification } \uparrow \;\implies\; \text{Portfolio Risk } (\sigma_P) \downarrow
$$

## 5. Portfolio Variance Formulas

- **N-Asset Portfolio:**

$$
\sigma_P^2 = \sum_{i=1}^{N} w_i^2 \sigma_i^2 + \sum_{i=1}^{N} \sum_{\substack{j=1 \\ i \neq j}}^{N} w_i w_j \sigma_{ij}
$$

- **2-Asset Portfolio:**

$$
\sigma_P^2 = w_A^2 \sigma_A^2 + w_B^2 \sigma_B^2 + 2 w_A w_B \text{Cov}(A, B)
$$

$$
\sigma_P = \sqrt{w_A^2 \sigma_A^2 + w_B^2 \sigma_B^2 + 2 w_A w_B \rho_{A,B} \sigma_A \sigma_B}
$$

- **3-Asset Portfolio:**

$$
\sigma_P^2 = w_A^2 \sigma_A^2 + w_B^2 \sigma_B^2 + w_C^2 \sigma_C^2 + 2 w_A w_B \text{Cov}_{A,B} + 2 w_A w_C \text{Cov}_{A,C} + 2 w_B w_C \text{Cov}_{B,C}
$$

## 6. Efficient Frontier & Capital Market Line (CML)

- **Minimum Variance Portfolio:** The portfolio on the risk-return curve with the lowest possible standard deviation.
- **Efficient Frontier:** The upper curve of portfolios offering the **highest expected return for a given risk** (or lowest risk for a given return). No investment dominates a point on the efficient frontier.
- **Market Portfolio ($M$):** A well-diversified portfolio of all risky assets held in proportion to their market values (proxied by broad indices like S&P 500 or Nifty).

### Efficient Frontier with a Risk-Free Asset (CML)

When a risk-free asset ($F$, where $\sigma_F = 0$, proxied by Treasury securities) is combined with risky portfolios, the efficient frontier becomes a **straight line** tangent to the risky efficient frontier at the Market Portfolio $M$—called the **Capital Market Line (CML)**:

$$
\hat{r}_P = r_{RF} + \left(\frac{\hat{r}_M - r_{RF}}{\sigma_M}\right)\sigma_P
$$

## 7. Types of Risk

Total risk of a stock is split into two components:

| Type | Also Known As | Nature & Examples |
| --- | --- | --- |
| **Diversifiable Risk** | **Unsystematic Risk** | Firm-specific; can be eliminated by diversifying across many stocks (e.g., labour strikes, product recalls). |
| **Undiversifiable Risk** | **Systematic / Market Risk** | Market-wide; cannot be eliminated regardless of portfolio size (e.g., oil price shocks, inflation, recessions, geopolitical risk). |

## 8. Beta ($\beta$) & the Market Model

According to CAPM, **investors are rewarded only for systematic (market) risk**, because unsystematic risk can be diversified away. Systematic risk is measured by **Beta ($\beta$)**.

### Market Model (Regression)

$$
r_{it} = \alpha + \beta r_{Mt} + \varepsilon_t
$$

Where $r_{it}$ is the stock return, $r_{Mt}$ is the market portfolio return, and $\beta_i$ is the slope of the regression line.

### Beta Formulas

- **Individual Asset Beta:**

$$
\beta_i = \frac{\text{Cov}(r_i, r_M)}{\text{Var}(r_M)} = \frac{\sigma_{i,M}}{\sigma_M^2}
$$

- **Portfolio Beta ($\beta_P$):** Weighted average of individual stock betas:

$$
\beta_P = \sum_{i=1}^{N} w_i \beta_i = w_1 \beta_1 + w_2 \beta_2 + \dots + w_N \beta_N
$$

### Interpreting Beta

| Beta | Meaning |
| --- | --- |
| $\beta = 1$ | Same systematic risk / volatility as the market |
| $\beta = 2$ | Twice as volatile as the market |
| $\beta = -2$ | Twice as volatile as the market, moving in the opposite direction |
| $\beta = 0$ | No systematic risk; expected return equals $R_F$ |

## 9. Capital Asset Pricing Model (CAPM) & SML

Developed in the 1960s by **Sharpe, Treynor, Lintner, and Mossin** (extending Harry Markowitz's 1952 portfolio theory), CAPM prices assets held in a diversified portfolio via the **Security Market Line (SML)**:

$$
R_i = R_F + [E(R_M) - R_F]\beta_i
$$

| Term | Meaning |
| --- | --- |
| $R_i$ | Required rate of return on stock $i$ |
| $R_F$ | Risk-free interest rate |
| $E(R_M)$ | Expected return on the market portfolio |
| $E(R_M) - R_F$ | **Market risk premium** |
| $[E(R_M) - R_F]\beta_i$ | **Stock's risk premium** |

### Valuation Using the SML

- **Plotting above the SML** (Expected return $>$ SML required return): **Undervalued** (attractive buy).
- **Plotting below the SML** (Expected return $<$ SML required return): **Overvalued**.
- **Plotting on the SML**: Correctly valued.

## 10. Arbitrage Pricing Theory (APT) & Multi-Factor Models

Developed by **Stephen Ross (1976)**, **APT** is a **multi-factor asset pricing model** explaining expected return through an asset's sensitivity to multiple macroeconomic / systematic risk factors (unlike single-factor CAPM).

- **Common risk factors:** Inflation, interest rates, GDP growth, market returns, oil prices.
- **Fama–French Three-Factor Model:** Extends this idea using **Market risk**, **Size** (small vs large firms), and **Value** (high vs low book-to-market).
- **Arbitrage mechanism:** If an asset is mispriced relative to its factor exposures, arbitrageurs buy undervalued assets and sell overvalued ones until prices adjust and no risk-free arbitrage opportunities remain.

## 11. Complete Formula Sheet & Exam Traps

| Requirement | Formula |
| --- | --- |
| Historical Mean Return | $\bar{r} = \sum r_i / n$ |
| Sample Variance & Std. Dev. | $s^2 = \sum (r_i - \bar{r})^2 / (n - 1)$, $\; s = \sqrt{s^2}$ |
| Coefficient of Variation ($CV$) | $s / \bar{r}$ |
| Expected Return (probabilistic) | $\hat{r} = \sum r_i P_i$ |
| Variance (probabilistic) | $\sigma^2 = \sum (r_i - \hat{r})^2 P_i$ |
| Portfolio Expected Return | $\hat{r}_P = \sum w_i \hat{r}_i$ |
| Covariance & Correlation | $\text{Cov}(A,B) = \rho_{A,B}\sigma_A\sigma_B$ |
| 2-Asset Portfolio Variance | $w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2w_A w_B \text{Cov}(A,B)$ |
| Capital Market Line (CML) | $\hat{r}_P = r_{RF} + \left(\frac{\hat{r}_M - r_{RF}}{\sigma_M}\right)\sigma_P$ |
| Asset Beta ($\beta_i$) | $\text{Cov}(r_i, r_M) / \sigma_M^2$ |
| Portfolio Beta ($\beta_P$) | $\sum w_i \beta_i$ |
| CAPM / SML | $R_i = R_F + [E(R_M) - R_F]\beta_i$ |

> **Exam Traps:**
> - **Sample vs Probability Variance:** Historical data divides by $n - 1$; probability distributions weight by $P_i$ (no $n - 1$).
> - **Diversification:** Only **unsystematic** risk is diversified away; **systematic** risk ($\beta$) remains and is priced by CAPM.
> - **SML Mispricing:** **Above** SML = **undervalued** (offers higher return for its beta); **below** SML = **overvalued**.
> - **CML vs SML:** CML uses **total risk ($\sigma_P$)** for efficient portfolios; SML uses **systematic risk ($\beta_i$)** for any individual asset or portfolio.
