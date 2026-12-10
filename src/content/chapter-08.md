## 1. Introduction to Capital Budgeting

**Capital budgeting** (also known as **Investment Appraisal**) is the process of evaluating long-term investment opportunities to determine whether they are worth funding.

Examples include purchasing machinery, introducing new product lines, constructing buildings, expansion, and R&D projects.

### Definitions

- **Charles Horngren:** Long-term planning for making and financing proposed capital expenditures.
- **Lynch:** Planning and development of available capital to maximise long-term profitability.

> **Primary objective:** Maximisation of shareholders' wealth.

## 2. Need and Importance of Capital Budgeting

- **Profitability:** Investment decisions affect future profitability and competitive position.
- **Large investment:** Capital projects require substantial financial resources.
- **Long-term impact:** Decisions shape future growth and business performance.
- **Irreversibility:** Investments cannot easily be reversed without significant financial loss.
- **Risk and uncertainty:** Long-term decisions involve greater uncertainty than short-term decisions.
- **Financial consequences:** Incorrect investment decisions may severely damage the financial position of a firm.
- **Working capital management:** Proper management of working capital supports capital investment decisions.

## 3. Methods of Capital Budgeting

| Method | Basis of Evaluation |
| --- | --- |
| **Net Present Value (NPV)** | Present value of wealth generated |
| **Internal Rate of Return (IRR)** | Percentage return earned by project |
| **Modified IRR (MIRR)** | Return using a realistic reinvestment rate |
| **Payback Period (PBP)** | Time required to recover investment |
| **Discounted Payback Period (DPP)** | Time required to recover investment using discounted cash flows |

## 4. Net Present Value (NPV)

NPV is the difference between the present value of future cash inflows and the present value of cash outflows. It measures the **net wealth added** by an investment.

$$
NPV = \sum_{t=1}^{n} \frac{C_t}{(1 + r)^t} - C_0
$$

| Symbol | Meaning |
| --- | --- |
| $C_t$ | Net cash inflow in year $t$ |
| $C_0$ | Initial investment |
| $r$ | Discount rate or cost of capital |
| $t$ | Year of cash flow |
| $n$ | Project life |

### Present Value Factor (PVF)

$$
PVF = \frac{1}{(1 + r)^t} \qquad \text{and} \qquad PV = C_t \times PVF
$$

### Decision Criteria

| Condition | Decision |
| --- | --- |
| $NPV > 0$ | Accept |
| $NPV = 0$ | Indifferent |
| $NPV < 0$ | Reject |

- Positive NPV indicates the investment generates more than the required rate of return.
- For **mutually exclusive** projects of comparable risk and life, prefer the project with the higher positive NPV.
- For **independent** projects, accept all positive-NPV projects if sufficient funds are available.

### 4.1 Equal vs Unequal Cash Inflows

- **Unequal cash inflows:** Discount each year's cash inflow separately.
- **Equal annual cash inflows:** Use the **Present Value Interest Factor of Annuity (PVIFA)**:

$$
PVIFA(r, n) = \frac{1 - (1 + r)^{-n}}{r}
$$

$$
NPV = C \times PVIFA(r, n) - C_0
$$

### 4.2 NPV With Salvage Value

Salvage value ($SV$) is the amount received from selling an asset at the end of its useful life. Include it as an additional cash inflow in the year $m$ in which it is received:

$$
NPV = \sum_{t=1}^{n} \frac{C_t}{(1 + r)^t} + \frac{SV}{(1 + r)^m} - C_0
$$

> **Important:** If cash flows run for 10 years but salvage value is received in year 11, discount the salvage value for 11 years.

### 4.3 Independent vs Mutually Exclusive Projects

| Independent Projects | Mutually Exclusive Projects |
| --- | --- |
| Acceptance of one does not prevent acceptance of another. | Acceptance of one prevents acceptance of another. |
| Accept all projects with positive NPV, subject to funds available. | Select the project with the highest positive NPV for comparable projects. |

## 5. Internal Rate of Return (IRR)

IRR is the discount rate at which the present value of cash inflows equals the present value of cash outflows—i.e., **the discount rate at which $NPV = 0$**:

$$
0 = \sum_{t=1}^{n} \frac{C_t}{(1 + IRR)^t} - C_0
$$

### Decision Criteria

| Condition | Decision |
| --- | --- |
| $IRR > \text{Cost of capital}$ | Accept |
| $IRR = \text{Cost of capital}$ | Indifferent |
| $IRR < \text{Cost of capital}$ | Reject |

For conventional project cash flows, NPV decreases as the discount rate increases.

### 5.1 IRR With Equal Annual Cash Inflows

$$
PVIFA = \frac{\text{Initial Investment}}{\text{Annual Cash Inflow}}
$$

Locate the corresponding discount rate in the annuity table for the project's life $n$.

### 5.2 IRR With Unequal Cash Inflows (Trial-and-Error & Interpolation)

1. Assume a discount rate and calculate NPV.
2. If $NPV > 0$, try a higher rate; if $NPV < 0$, try a lower rate.
3. Find two rates ($L$ and $U$) between which NPV changes sign, then interpolate:

$$
IRR = L + \frac{NPV_L}{NPV_L + |NPV_U|}(U - L)
$$

*(Equivalently: $L + \frac{NPV_L}{NPV_L - NPV_U}(U - L)$, where $L$ is the lower rate with positive $NPV_L$ and $U$ is the upper rate with negative $NPV_U$.)*

### 5.3 Applications & Limitations of IRR

- **Applications:** Evaluating capital investments, comparing/ranking opportunities, revenue-generating and cost-reduction projects, private equity and venture capital investments.
- **Limitations:**
  - Assumes intermediate cash inflows are reinvested at the IRR itself (unrealistic when IRR is very high).
  - May give misleading rankings when mutually exclusive projects differ substantially in scale (NPV is better for wealth maximisation).
  - Unconventional cash flows (multiple sign changes) may produce multiple IRRs.

## 6. Modified Internal Rate of Return (MIRR)

MIRR fixes IRR's reinvestment assumption by compounding positive inflows at a realistic **reinvestment rate** and discounting negative cash flows at the **financing rate**:

$$
MIRR = \left(\frac{FVCF}{PVCF}\right)^{1/n} - 1
$$

| Symbol | Meaning |
| --- | --- |
| $FVCF$ | Future value of positive cash flows compounded at the reinvestment rate |
| $PVCF$ | Absolute present value of negative cash flows discounted at the financing rate |
| $n$ | Number of periods |

### Steps to Calculate MIRR

1. Compound every positive cash flow to the final year: $FV_t = C_t(1 + r)^{n - t}$.
2. Sum all future values: $FVCF = \sum_{t=1}^{n} C_t(1 + r)^{n - t}$.
3. Discount negative cash flows to year 0 using the financing rate (if only $C_0$ is negative, $PVCF = C_0$).
4. Compute $MIRR = (FVCF / PVCF)^{1/n} - 1$.

### Decision Criteria

| Condition | Decision |
| --- | --- |
| $MIRR > \text{Cost of capital}$ | Accept |
| $MIRR = \text{Cost of capital}$ | Indifferent |
| $MIRR < \text{Cost of capital}$ | Reject |

### IRR vs MIRR

| IRR | MIRR |
| --- | --- |
| Assumes reinvestment at IRR | Uses specified reinvestment rate |
| May involve unrealistic reinvestment assumptions | More realistic reinvestment assumption |
| May produce multiple rates | Generally produces a unique rate |
| Uses discounting to equate inflows and outflows | Compounds inflows and discounts outflows |
| Accept if $IRR > \text{Cost of capital}$ | Accept if $MIRR > \text{Cost of capital}$ |

## 7. Payback Period (PBP)

The payback period is the time required to recover the initial investment from project cash inflows.

- **Equal annual cash inflows:**

$$
PBP = \frac{\text{Initial Investment}}{\text{Annual Cash Inflow}}
$$

- **Unequal annual cash inflows:**

$$
PBP = A + \frac{B}{C}
$$

Where $A$ = complete years before recovery, $B$ = unrecovered investment at the start of the recovery year, and $C$ = cash inflow during the recovery year.

- **Decision criteria:** Accept if $PBP \le \text{Maximum acceptable period}$; prefer a shorter payback when comparing on liquidity/speed of recovery.

| Advantages | Limitations |
| --- | --- |
| Simple to understand | Ignores time value of money |
| Easy to calculate | Ignores cash flows after payback |
| Measures speed of investment recovery | Does not measure overall profitability |
| Useful for liquidity assessment | Does not directly measure shareholders' wealth |

## 8. Discounted Payback Period (DPP)

Time required for cumulative **discounted cash inflows** to recover the initial investment:

$$
PV_t = \frac{C_t}{(1 + r)^t} \qquad \text{and} \qquad DPP = A + \frac{\text{Unrecovered investment}}{\text{Discounted inflow of recovery year}}
$$

For conventional cash flows and a positive discount rate, discounted payback is longer than ordinary payback.

| Payback | Discounted Payback |
| --- | --- |
| Uses actual cash inflows | Uses present value of cash inflows |
| Ignores time value of money | Considers time value of money |
| Generally shorter | Generally longer |
| Ignores post-payback cash flows | Also ignores post-payback cash flows |

## 9. Comparison of Capital Budgeting Methods

| Basis | NPV | IRR | MIRR | Payback | Discounted Payback |
| --- | --- | --- | --- | --- | --- |
| **Result** | Monetary value | Percentage | Percentage | Years | Years |
| **Time value of money** | Yes | Yes | Yes | No | Yes |
| **Entire project life** | Yes | Yes | Yes | No | No |
| **Reinvestment assumption** | Cost of capital | IRR | Specified rate | — | — |
| **Acceptance criteria** | $NPV > 0$ | $IRR > \text{Cost of capital}$ | $MIRR > \text{Cost of capital}$ | Within limit | Within limit |
| **Preferred result** | Higher | Higher | Higher | Lower | Lower |

> **Key Takeaway:** NPV is generally the preferred method for shareholders' wealth maximisation because it measures the absolute value added by an investment.

## 10. Complete Numerical Formula Sheet

| Requirement | Formula |
| --- | --- |
| Present value | $\displaystyle PV = \frac{CF}{(1 + r)^t}$ |
| Future value | $FV = CF(1 + r)^t$ |
| Present value factor | $(1 + r)^{-t}$ |
| Annuity factor | $\displaystyle PVIFA = \frac{1 - (1 + r)^{-n}}{r}$ |
| NPV | $\displaystyle \sum_{t=1}^{n} \frac{C_t}{(1 + r)^t} - C_0$ |
| NPV (equal inflows) | $C \times PVIFA - C_0$ |
| Maximum purchase price | Total PV of future cash inflows |
| IRR condition | $NPV = 0$ |
| IRR annuity factor | $\text{Initial investment} / \text{Annual inflow}$ |
| IRR interpolation | $\displaystyle L + \frac{NPV_L}{NPV_L + \|NPV_U\|}(U - L)$ |
| Future value for MIRR | $C_t(1 + r)^{n - t}$ |
| MIRR | $\displaystyle \left(\frac{FVCF}{PVCF}\right)^{1/n} - 1$ |
| Payback (equal inflows) | $\text{Initial investment} / \text{Annual inflow}$ |
| Payback (unequal inflows) | $\text{Complete years} + \text{Unrecovered amount} / \text{Next annual inflow}$ |
| Discounted payback | $\text{Complete years} + \text{Unrecovered amount} / \text{Next discounted inflow}$ |

## 11. Common Exam Traps

| Situation | Remember |
| --- | --- |
| NPV calculation | Discount future cash flows and subtract initial investment. |
| Maximum price of machine | Calculate total PV without subtracting an unknown initial investment. |
| Equal annual inflows | Use annuity factor ($PVIFA$) to save time. |
| Unequal annual inflows | Discount each cash flow separately. |
| Salvage value | Include in the exact year it is received. |
| Year-zero investment | Do not discount it. |
| Positive NPV during IRR | Increase the discount rate. |
| Negative NPV during IRR | Decrease the discount rate. |
| IRR interpolation | Use one positive and one negative NPV. |
| MIRR | Compound positive cash flows forward, not backward. |
| MIRR compounding period | Use $n - t$, not $t$. |
| Final-year inflow in MIRR | Compounding exponent is zero. |
| MIRR denominator | Use absolute PV of negative cash flows. |
| MIRR decision | Compare MIRR with cost of capital, not reinvestment rate. |
| Payback period | Use undiscounted cash flows. |
| Discounted payback | Use discounted cash flows. |
| Independent projects | Multiple projects may be accepted. |
| Mutually exclusive projects | Only one alternative can be selected. |
