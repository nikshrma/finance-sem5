## 1. Introduction to Time Value of Money

The **Time Value of Money (TVM)** is the principle that **money available today is worth more than the same sum in the future**, because money held today can be invested to earn a return and grow over time.

- **Compounding:** Moving cash flows **forward** in time (finding Future Value).
- **Discounting:** Moving cash flows **backward** in time (finding Present Value) using the cost of money (interest rate, discount rate, or opportunity cost).

## 2. Future Value & Compounding

**Future Value ($FV$)** is the value to which a current investment ($PV$) will grow by a future date under compound interest (earning interest on both principal and accumulated interest).

### 2.1 Annual Compounding

$$
FV = PV(1 + r)^n
$$

Where $(1 + r)^n$ is the **compound factor**, $r$ is the annual interest rate (as a decimal, i.e., $R/100$), and $n$ is the number of years.

### 2.2 Intra-Year Compounding ($m$ times per year)

When interest is compounded $m$ times per year (e.g., $m = 4$ quarterly, $m = 12$ monthly, $m = 365$ daily):

$$
FV = PV\left(1 + \frac{r}{m}\right)^{m n}
$$

More frequent compounding increases the effective future value for the same nominal annual rate.

### 2.3 Continuous Compounding

As compounding frequency $m \to \infty$, compounding becomes continuous:

$$
FV = PV \cdot e^{r n}
$$

*(where $e \approx 2.71828$)*

## 3. Present Value & Discounting

**Present Value ($PV$)** is today's value of a sum of money to be received in the future, given the discount rate $r$:

$$
PV = \frac{FV}{(1 + r)^n} = FV \times (1 + r)^{-n}
$$

Where $\frac{1}{(1 + r)^n}$ is the **discount factor**.

- For multiple cash flows at different times, discount each cash flow separately and sum their present values:

$$
PV = \sum_{t=1}^{n} \frac{CF_t}{(1 + r)^t}
$$

## 4. Annuities

An **annuity** is a series of **equal cash flows ($C$)** occurring at regular intervals over a fixed number of periods ($n$) at a constant interest rate ($r$).

### 4.1 Future Value of an Ordinary Annuity ($FVA$)

Payments occur at the **end** of each period:

$$
FVA = C \times \left[\frac{(1 + r)^n - 1}{r}\right]
$$

### 4.2 Future Value of an Annuity Due ($FVAD$)

Payments occur at the **beginning** of each period (each payment compounds for one extra period):

$$
FVAD = C \times \left[\frac{(1 + r)^n - 1}{r}\right] \times (1 + r) = FVA \times (1 + r)
$$

### 4.3 Present Value of an Ordinary Annuity ($PVA$)

Payments occur at the **end** of each period:

$$
PVA = C \times \left[\frac{1 - (1 + r)^{-n}}{r}\right]
$$

*(For an **Annuity Due**, multiply by $(1 + r)$: $PVAD = PVA \times (1 + r)$.)*

## 5. Perpetuity & Growing Perpetuity

A **perpetuity** is an annuity that pays a constant cash flow forever (infinite periods, e.g., perpetual bonds).

### 5.1 Level Perpetuity

$$
PV = \frac{C}{r}
$$

*(where $C$ is the constant periodic payment and $r$ is the discount rate)*

### 5.2 Growing Perpetuity

Cash flows grow at a constant rate $g$ forever (requires $r > g$):

$$
PV = \frac{C_1}{r - g}
$$

## 6. Key Financial Planning Takeaways (PPT)

- **Start Investing Early:** Because compounding is exponential in $n$, investing a smaller total amount early (e.g., ages 20–30 and letting it compound to 65) can beat investing much more later (ages 30–65).
- **Rule of 15/15/15:** A monthly SIP of ₹15,000 for 15 years at 15% p.a. accumulates roughly **₹1 crore**.
- **Rule of 15/15/30:** Extending the same ₹15,000/month SIP at 15% p.a. to 30 years accumulates roughly **₹10 crore** due to compounding.

## 7. Complete Formula Sheet & Exam Traps

| Concept | Formula |
| --- | --- |
| Future Value (annual) | $FV = PV(1 + r)^n$ |
| Future Value ($m$ times/year) | $\displaystyle FV = PV\left(1 + \frac{r}{m}\right)^{mn}$ |
| Future Value (continuous) | $FV = PV \cdot e^{rn}$ |
| Present Value | $\displaystyle PV = \frac{FV}{(1 + r)^n}$ |
| Future Value of Ordinary Annuity ($FVA$) | $\displaystyle C \left[\frac{(1 + r)^n - 1}{r}\right]$ |
| Future Value of Annuity Due ($FVAD$) | $FVA \times (1 + r)$ |
| Present Value of Ordinary Annuity ($PVA$) | $\displaystyle C \left[\frac{1 - (1 + r)^{-n}}{r}\right]$ |
| Present Value of Annuity Due ($PVAD$) | $PVA \times (1 + r)$ |
| PV of Perpetuity | $\displaystyle \frac{C}{r}$ |
| PV of Growing Perpetuity | $\displaystyle \frac{C_1}{r - g}$ *(for $r > g$)* |

> **Exam Traps:**
> - **Compounding frequency:** Divide annual rate $r$ by $m$ and multiply years $n$ by $m$ when compounding quarterly ($m=4$) or monthly ($m=12$).
> - **Ordinary Annuity vs Annuity Due:** End-of-period payments = Ordinary Annuity; beginning-of-period payments = Annuity Due (multiply by $1 + r$).
> - **Growing Perpetuity:** Always requires $r > g$, and uses the next period's payment $C_1$ in the numerator.
