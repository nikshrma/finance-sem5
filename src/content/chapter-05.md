## 1. Capital Structure

Capital structure refers to the combination of **debt** and **equity** used to finance a firm's operations and investments.

- **Debt:** Borrowed funds carrying fixed interest payments.
- **Equity:** Owners' capital carrying a relatively higher risk and expected return.
- **Financial leverage:** Use of debt in the capital structure.
- **Optimum capital structure:** Debt-equity combination at which WACC is minimum and firm value is maximum.

The fundamental question of capital structure theory is whether changing the debt-equity ratio affects the value of the firm.

### Important Formulas and Terminology

| Symbol | Meaning |
| --- | --- |
| $D$ | Market value of debt |
| $S$ | Market value of equity |
| $V$ | Total value of firm |
| $K_d$ | Cost of debt |
| $K_e$ | Cost of equity |
| $K_o$ | Overall cost of capital (WACC) |
| $T$ | Corporate tax rate |
| $I$ | Interest on debt |
| $EBIT$ | Earnings before interest and taxes |

**Common formulas (without tax):**

$$
I = D \times K_d
$$

$$
NI = EBIT - I
$$

$$
S = \frac{NI}{K_e}
$$

$$
V = S + D
$$

$$
K_o = \frac{EBIT}{V}
$$

$$
K_o = K_e\frac{S}{V} + K_d\frac{D}{V}
$$

> **Key Insight:** Lower WACC means higher firm value, assuming constant operating earnings.

## 2. Net Income (NI) Approach

The NI approach states that **capital structure affects the value of the firm**.

### Assumptions

- Cost of debt ($K_d$) remains constant.
- Cost of equity ($K_e$) remains constant.
- Debt is cheaper than equity.
- Corporate taxes are ignored.
- Financial risk does not increase the cost of equity.

### Effect of Increasing Debt

- $K_d$ remains constant.
- $K_e$ remains constant.
- $K_o$ (WACC) decreases.
- Firm value ($V$) increases.

**Numerical solving order:**

$$
I \rightarrow NI \rightarrow S \rightarrow V \rightarrow K_o
$$

- **Conclusion:** Optimum capital structure is **100% debt financing**.
- **Limitation:** Unrealistic because increasing debt generally increases financial risk and the required return of shareholders.

## 3. Net Operating Income (NOI) Approach

The NOI approach states that **capital structure is irrelevant** to the value of the firm.

Increasing the proportion of cheaper debt increases financial risk, causing shareholders to demand a higher return. This exactly offsets the advantage of cheaper debt.

### Assumptions

- Overall cost of capital ($K_o$) remains constant.
- Cost of debt ($K_d$) remains constant.
- Cost of equity ($K_e$) increases with leverage.
- Corporate taxes are ignored.

### Formulas

$$
V = \frac{EBIT}{K_o}
$$

$$
S = V - D
$$

$$
K_e = \frac{EBIT - I}{S}
$$

Alternatively:

$$
K_e = K_o + (K_o - K_d)\frac{D}{S}
$$

**Numerical solving order:**

$$
V \rightarrow S \rightarrow I \rightarrow NI \rightarrow K_e
$$

- **Conclusion:** No unique optimum capital structure exists. All debt-equity combinations have the same firm value and WACC.

## 4. Traditional Approach

The traditional approach is an **intermediate approach** between NI and NOI. It states that moderate debt increases firm value, but excessive debt decreases firm value.

### Three Stages

| Stage | Effect |
| --- | --- |
| **Stage I: Low leverage** | Benefit of cheaper debt exceeds increase in equity cost. WACC decreases and firm value increases. |
| **Stage II: Optimum leverage** | WACC is minimum and firm value is maximum. |
| **Stage III: Excessive leverage** | Financial risk increases substantially. WACC increases and firm value decreases. |

- **Conclusion:** An optimum debt-equity combination exists between 0% and 100% debt.

## 5. Modigliani–Miller (MM) Approach Without Tax

### Assumptions of the MM Model

- Perfect capital markets.
- No corporate or personal taxes.
- No transaction or bankruptcy costs.
- Investors and firms can borrow at the same rate.
- Firms being compared belong to the same business-risk class.
- Investors have access to the same information.

### Proposition I — Irrelevance of Capital Structure

The value of a firm is independent of its capital structure:

$$
\boxed{V_L = V_U}
$$

Where $V_L$ is the value of a levered firm and $V_U$ is the value of an unlevered firm.

$$
V_L = V_U = \frac{EBIT}{K_o}
$$

The firm's value depends on its operating income and business risk, not on how it is financed.

### Arbitrage & Homemade Leverage

- **Arbitrage:** Exploiting price differences between equivalent investments to obtain a gain without taking additional risk.
  1. Investors sell shares of the overpriced firm.
  2. Investors buy shares of the underpriced firm.
  3. They use personal borrowing or lending to replicate the original risk and return.
  4. Demand and supply eventually equalise both firms' values.
- **Homemade leverage:** Investors can create financial leverage themselves by borrowing personally and investing in an unlevered firm. Therefore, corporate borrowing does not provide a unique advantage to shareholders.

> **Conclusion:** Through arbitrage and homemade leverage, the values of levered and unlevered firms become equal.

### Proposition II — Cost of Equity

The cost of equity of a levered firm increases with its debt-equity ratio:

$$
\boxed{K_e = K_o + (K_o - K_d)\frac{D}{S}}
$$

- $K_o$: Overall cost of capital.
- $K_o - K_d$: Spread between overall cost and debt cost.
- $(K_o - K_d)\frac{D}{S}$: Financial risk premium.

**Example:** Given $K_o = 15\%$, $K_d = 10\%$, and $D/S = 2$:

$$
K_e = 15 + (15 - 10) \times 2 = \boxed{25\%}
$$

The increase in cost of equity exactly offsets the benefit of cheaper debt, keeping WACC constant.

### Proposition I vs Proposition II

| Proposition I | Proposition II |
| --- | --- |
| Explains firm value | Explains cost of equity |
| Firm value remains constant | Cost of equity increases |
| Capital structure is irrelevant | Financial risk increases with leverage |
| $V_L = V_U$ | $K_e = K_o + (K_o - K_d)\frac{D}{S}$ |

## 6. MM Approach With Corporate Tax

When corporate taxes are introduced, debt becomes advantageous because **interest payments are tax deductible**, whereas dividends and retained earnings are not.

### Interest Tax Shield

The reduction in corporate tax liability due to interest payments:

$$
\boxed{\text{Annual tax shield} = I \times T = D K_d T}
$$

For permanent debt:

$$
PV(\text{Tax shield}) = \frac{D K_d T}{K_d} = \boxed{DT}
$$

### Proposition I, II, and WACC with Tax

- **Proposition I with tax:**

$$
\boxed{V_L = V_U + DT}
$$

$$
V_U = \frac{EBIT(1 - T)}{K_u}
$$

*(where $K_u$ is the unlevered cost of capital)*

- **Proposition II with tax:**

$$
\boxed{K_e = K_u + (K_u - K_d)(1 - T)\frac{D}{S}}
$$

- **WACC with tax:**

$$
\boxed{K_o = K_e\frac{S}{V} + K_d(1 - T)\frac{D}{V}}
$$

### Worked Example

Given: $V_U = ₹10,00,000$, Debt $D = ₹4,00,000$, $K_d = 10\%$, Tax rate $T = 30\%$.

- Annual interest: $I = 4,00,000 \times 0.10 = ₹40,000$
- Annual tax shield: $40,000 \times 0.30 = ₹12,000$
- PV of tax shield: $DT = 4,00,000 \times 0.30 = ₹1,20,000$
- Levered firm value:

$$
V_L = 10,00,000 + 1,20,000 = \boxed{₹11,20,000}
$$

### Assumptions and Limitations

- Debt remains constant in perpetuity.
- Firm can always utilise the tax shield.
- Bankruptcy costs and agency costs are ignored.
- **Conclusion:** Increasing debt reduces WACC and increases firm value. Theoretically, 100% debt is optimal.

## 7. Miller's Approach With Corporate and Personal Taxes

Merton Miller extended the MM model by considering **both corporate and personal taxes**. Although debt provides a corporate tax advantage, investors may pay personal taxes on interest income, reducing the overall benefit of debt.

### Main Points

- Both corporate and personal taxes should be minimised.
- Personal tax rates differ among investors.
- Capital gains are generally taxed when shares are sold.
- Miller assumes the personal tax rate on equity income ($T_e$) is zero in the equilibrium argument.
- Firms issue debt until the marginal bondholder's personal tax rate equals the corporate tax rate. Beyond this point, additional debt provides no net tax advantage.

### Formula

$$
V_L = V_U + \left[1 - \frac{(1 - T_c)(1 - T_e)}{1 - T_d}\right]D
$$

| Symbol | Meaning |
| --- | --- |
| $T_c$ | Corporate tax rate |
| $T_e$ | Personal tax rate on equity income |
| $T_d$ | Personal tax rate on debt income |

### Special Cases

- When personal taxes are zero ($T_e = T_d = 0$): $V_L = V_U + T_c D$
- When $T_e = 0$ and $T_d = T_c$: $V_L = V_U$

> **Conclusion:** Personal taxes reduce the estimated benefit of the interest tax shield. In Miller's equilibrium argument, the marginal tax advantage of debt disappears.

## 8. Trade-off Theory

A firm should balance the **benefits of debt** against the **costs associated with excessive borrowing**.

| Benefits of Debt | Costs of Debt |
| --- | --- |
| Interest tax shield | Financial distress costs |
| Lower financing cost | Bankruptcy costs |
| Reduced managerial misuse of free cash flow | Agency costs, higher financial risk, reduced flexibility |

$$
\boxed{V_L = V_U + PV(\text{Tax shield}) - PV(\text{Financial distress costs})}
$$

At the optimum capital structure:

$$
\text{Marginal benefit of debt} = \text{Marginal cost of debt}
$$

- **Conclusion:** Some debt is beneficial, but excessive debt destroys firm value. More realistic than MM with corporate tax because it recognises financial distress costs.

## 9. Practical Considerations in Determining Capital Structure

All 17 factors to consider:

| Factor | Explanation |
| --- | --- |
| **1. Control** | Issuing equity may dilute existing ownership and control. |
| **2. Nature and size of firm** | Large, stable firms can generally support more debt. |
| **3. Requirements of investors** | Different investors have different risk and return preferences. |
| **4. Flexibility** | Firm should be able to adjust its financing structure. |
| **5. Capital market conditions** | Interest rates and market sentiment influence financing choices. |
| **6. Early repayability** | Ability to repay borrowed funds before maturity. |
| **7. Reserve capacity** | Maintain unused borrowing capacity for future emergencies. |
| **8. Marketability** | Ease of selling securities in the market. |
| **9. Assets structure** | Tangible assets can be used as collateral for debt. |
| **10. Flotation costs** | Expenses incurred when issuing securities. |
| **11. Capacity of raising funds** | Ability of the firm to obtain additional finance. |
| **12. Agency costs** | Costs arising from conflicts among managers, shareholders and creditors. |
| **13. Purpose of financing** | Financing source should suit the intended investment. |
| **14. Legal requirements** | Financing decisions must comply with applicable laws. |
| **15. Corporate tax rate** | Higher corporate taxes generally increase the value of the debt tax shield. |
| **16. Period of finance** | Financing maturity should match the investment duration. |
| **17. Personal considerations** | Preferences and risk attitudes of owners and management. |

## 10. Comparison of All Capital Structure Theories

> **Most important revision table for the exam.**

| Theory | $K_d$ | $K_e$ | WACC | Firm Value | Optimum Debt |
| --- | --- | --- | --- | --- | --- |
| **NI** | Constant | Constant | Decreases | Increases | 100% |
| **NOI** | Constant | Increases | Constant | Constant | Any mix |
| **Traditional** | Eventually increases | Increases | Falls, then rises | Rises, then falls | Moderate |
| **MM without tax** | Constant | Increases | Constant | Constant | Any mix |
| **MM with tax** | Constant | Increases | Decreases | Increases | 100% theoretically |
| **Miller** | — | — | Depends on tax effects | Depends on tax effects | Tax equilibrium |
| **Trade-off** | May increase | Increases | Falls, then rises | Rises, then falls | Moderate |

## 11. Complete Numerical Formula Sheet

| Requirement | Formula |
| --- | --- |
| Interest | $I = D K_d$ |
| Net income without tax | $NI = EBIT - I$ |
| Net income with tax | $NI = (EBIT - I)(1 - T)$ |
| Market value of equity | $S = NI / K_e$ |
| Firm value | $V = S + D$ |
| WACC without tax | $K_o = EBIT / V$ |
| WACC with tax | $K_o = EBIT(1 - T) / V$ |
| Weighted WACC without tax | $K_o = (K_e S + K_d D) / V$ |
| Weighted WACC with tax | $K_o = [K_e S + K_d D(1 - T)] / V$ |
| NOI firm value | $V = EBIT / K_o$ |
| NOI equity value | $S = V - D$ |
| MM I without tax | $V_L = V_U$ |
| MM II without tax | $K_e = K_o + (K_o - K_d)D/S$ |
| MM I with tax | $V_L = V_U + DT$ |
| MM II with tax | $K_e = K_u + (K_u - K_d)(1 - T)D/S$ |
| Annual tax shield | $IT$ |
| PV of permanent tax shield | $DT$ |
| Unlevered firm with tax | $V_U = EBIT(1 - T) / K_u$ |
| Trade-off theory | $V_L = V_U + PV(TS) - PV(FDC)$ |

*The earnings-capitalisation formulas assume constant earnings in perpetuity.*

## 12. Additional Chapter Objectives

### Beta and Capital Structure

Beta measures systematic risk. Increasing financial leverage generally increases equity beta (assuming debt beta is zero):

$$
\beta_L = \beta_U\left[1 + (1 - T)\frac{D}{S}\right]
$$

### Adjusted Present Value (APV)

APV evaluates a project separately from the effects of financing:

$$
APV = \text{Base-case NPV} + PV(\text{Financing effects})
$$

For a simple case involving only tax shields:

$$
APV = NPV_{\text{all-equity}} + PV(\text{Tax shield})
$$

## 13. Important Expected Exam Questions

### Exam Preparation Checklist

- [ ] Explain the NI approach with assumptions, formulas and graph.
- [ ] Explain the NOI approach with assumptions, formulas and graph.
- [ ] Differentiate between NI and NOI approaches.
- [ ] Explain the traditional approach and its three stages.
- [ ] Explain MM Proposition I and Proposition II without tax.
- [ ] Explain arbitrage and homemade leverage.
- [ ] Solve a numerical based on NI or NOI approach.
- [ ] Explain MM approach with corporate tax and derive $V_L = V_U + TD$.
- [ ] Calculate the interest tax shield and levered firm value.
- [ ] Explain Miller's approach with corporate and personal taxes.
- [ ] Explain the trade-off theory of capital structure.
- [ ] Discuss practical considerations in determining capital structure.
- [ ] Compare all capital structure theories.

### Last-Minute Memorisation

| Theory | Remember This |
| --- | --- |
| **NI** | Debt is good. |
| **NOI** | Debt makes no difference. |
| **Traditional** | Moderate debt is good. |
| **MM Proposition I** | Financing does not change firm value without tax. |
| **MM Proposition II** | More debt means more expensive equity. |
| **MM with tax** | Debt saves taxes and increases value. |
| **Miller** | Personal taxes reduce debt's tax advantage. |
| **Trade-off** | Balance tax savings against financial distress. |
