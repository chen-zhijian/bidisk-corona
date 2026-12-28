# R545. Splitting a hard interval into two on the same parent

28 December 2026. Endpoint. We obtain simultaneous lower bounds on **both** children of a selected split and can repeat the selection on each child. The same torus law controls all descendants by absolute continuity. The argument combines the minimization in R380 §2 with the shifted positive tests in R495–497. It gives a consequence for free jets despite the example in R498.

## 1. A relative inequality on intervals

Use the bidisk algebra \(A\) with the usual whole closed bidisk bounds \(\delta\le |F|\le1\) for a row of fixed length \(m\). Write \(M=C_F,\ s=S_z(m,\delta)\). Let \(0\le a<b\le\infty\) be integer endpoints with the infinity convention of R497, and write
\[
 N_{a,b}=\inf_{z^a=FJ+z^b U}\|J\|_\infty .
\]
For finite \(b\) there is no bound on \(U\). Omit the second term entirely when \(b=\infty\).

Say a probability \(\mu\) on the torus passes the following test with \(h>0,\ \kappa\ge1\):
\[
 \left|\int Y\,d\mu\right|\le h\int (|J|+\kappa |U|)\,d\mu
         \qquad(z^a Y=FJ+z^b U),                              \tag{SP1}
\]
for all algebra inputs. In particular \(d(\mu)\le h\) in R495 by \(J=z^a V,\ U=0\). The right endpoint gives \(\alpha_1^\mu(b-a)\le\kappa h\) for \(b<\infty\), where
\[
 \alpha_p^\mu(l)=\sup_{H\in z^l A,\ \|H\|_{p,\mu}\le1}
                                   \left|\int H\,d\mu\right|.
\]
Every exact norming law of R099 (EN2) passes (SP1) at \([0,\infty]\) with \(h=M^{-1}\), for any \(\kappa\). Conversely
\[
                   N_{a,b}\ \ge\ \frac{h^{-1}-\kappa}{1+\kappa}.
                                                                  \tag{SP2}
\]
Use \(Y=1\) and \(|U|\le1+|J|\) on the torus.

**Split.** There are \(L>1,\ \kappa\ge1,\ h_*>0\), depending only on \(m,\delta\), such that whenever (SP1) holds with \(h\le h_*\), there is a **single** \(a<c<b\) and probabilities \(\mu_-,\mu_+\ll\mu\) passing (SP1) at \([a,c]\), \([c,b]\), respectively, with \(Lh,\kappa\). If \(s\le1\) we can prescribe **any** \(L>1\), allowing the other constants to depend on it.

## 2. A change of probability with a prescribed ideal

For \(Z\in A,\ l\ge0,\ 0<\beta<1\), assume some \(T_0\in z^l A\) satisfies
\[
                  \Re\int ZT_0\,d\mu>\beta\int |T_0|\,d\mu .
                                                                  \tag{SP3}
\]
Minimize on \(X_l=\overline{z^l A}^{L^2(\mu)}\) the real functional
\[
              \tfrac12\int|T|^2\,d\mu+\beta\int |T|\,d\mu
                                     -\Re\int ZT\,d\mu .
\]
It is continuous and coercive, and the midpoint inequality makes every minimizing sequence Cauchy. The unique minimizer \(T\) is nonzero by testing small positive multiples of \(T_0\). For any \(V\in A\), vary along \((1+tV)T\), with real \(t\), then replace \(V\) by \(iV\). The absolute value term differentiates even on \(T=0\) along these variations. We obtain
\[
    W=|T|^2+\beta|T|,\quad \int VW\,d\mu=\int VZT\,d\mu,\quad
                 d\tau=\frac{W\,d\mu}{\int W\,d\mu} .             \tag{SP4}
\]
In particular \(\beta|T|\le W\). We will use the moment formula for the numerator and this inequality for all absolute values in the denominator. The prescribed ideal is essential to the right child.

## 3. The two children

Write \(n=c-a\). Use a cut
\[
       e\in z^n A,\quad z^n(1-e)=FG,\quad
                 \|e\|\le B,\quad \|G\|\le K,\quad B,K\ge1 .      \tag{SP5}
\]
Uniform choices for every \(n\ge1\) are given by P01 (11) at a bounded ratio, or by R353 (EOC1) at \(n,2n\). At \(s\le1\) use R438 (NRB3) to impose in addition \(\operatorname{dist}(e,[0,1])\le\eta\) for any fixed \(\eta>0\), with bounds depending on \(\eta\).

For the left child take \(l=0,\ Z=1-e\) in (SP4). If \(z^aY=FJ+z^c U\), then
\[
          z^a(1-e)Y=F\big((1-e)J+z^a G U\big).
\]
Multiply by \(T\) and use the parent test with zero second input. This is legitimate by approximating \(T\) in second norm by algebra functions, with the other inputs fixed. It gives
\[
           \left|\int Y\,d\tau\right|\le
          (h/\beta)\int (|1-e|\,|J|+K|U|)\,d\tau.                \tag{SP6}
\]
For the right child take \(l=n,\ Z=1\). Multiply \(z^cY=FJ+z^b U\) by \(T/z^n\) using approximants from \(z^n A\) before division. Thus
\[
           \left|\int Y\,d\tau\right|\le
                  (h/\beta)\int (|J|+\kappa|U|)\,d\tau.          \tag{SP7}
\]
Indeed the left output in the old test is \(TY\) and the multiplying factor has modulus \(|T|\) on the torus. Take \(\kappa\ge K\) and \(L\ge\max(1,\|1-e\|)/\beta\). It remains to ensure (SP3) in both uses.

## 4. Locating an interior split

For \(p=1,2\), if \(z^j=FX+z^{j+1}D\), then
\[
           \alpha_p^\mu(j)\le h\|X\|+\|D\|\alpha_p^\mu(j+1).
                                                                  \tag{SP8}
\]
Use \(d(\mu)\le h\) on multiplying by \(H/z^j\) for the test at \(j\). The bounds \(\|X\|\le K_1,\ \|D\|\le B_1\), with \(B_1\ge1\), can be uniform for all \(j\ge0\), and \(B_1\) can be \(1+\eta\) at \(s\le1\), by R353 (or direct inversion for \(s<1\)). At the infinite right endpoint, for sufficiently large finite \(j\) depending on \(F\), \(\alpha_1^\mu(j)\le h K_2\) with \(K_2\) uniform. Indeed \(z^j\) has a lift at cost \(K_2\) by R486 §1. At a finite right endpoint we have the previous bound \(\kappa h\) at \(b-a\).

Unconditionally, take \(r=1/(2B)\), \(n\) the first integer with \(\alpha_1^\mu(n)\le r\). It is positive and finite when \(h_*\) is small. By (SP8), \(\alpha_1^\mu(n)>r/(2B_1)\) after decreasing \(h_*\), and thus \(n<b-a\) also for finite \(b\). Take \(\beta=r/(4B_1)\). For the right child (SP3) holds by definition, with a phase change if necessary. For the left take \(T_0=1\) since \(|\int e\,d\mu|\le Br=1/2\). We can take \(L=(1+B)/\beta,\ \kappa=K\).

At \(s\le1\), fix \(L>1\) and choose \(\beta<1\) sufficiently close to 1, then \(0<\eta<1/100\) sufficiently small that \(1+\eta\le L\beta\) and \(2\eta<(1-\beta)/10\). Take the near-interval cuts, \(B=B_1=1+\eta,\ \kappa=K\). Use the first \(n\) with \(\alpha_2^\mu(n)\le1/2\). As before, \(2/5<\alpha_2^\mu(n)\le1/2,\ 0<n<b-a\) for small enough \(h_*\). Now
\[
      \left|\int e\,d\mu\right|\le (1+\eta)/2,\qquad
            \|e\|_{2,\mu}\ge\alpha_2^\mu(n)-hK .
\]
For the second bound use \(|\int (1-e)H\,d\mu|\le hK\int |H|\,d\mu\) for \(H\in z^n A\), by (SP5), then Cauchy–Schwarz. Thus \(\int|1-e|\,d\mu>1/10,\ \int|e|\,d\mu>1/10\), using \(|e|\le1+\eta\) and \(h_*K<1/100\). For both functions \(f\) we have \(\Re f\ge |f|-2\eta\). This proves (SP3) with \(T_0=1\) for the left child and \(T_0=e\) for the right child. All choices of constants precede the row, probability and endpoints.

## 5. Growing lists on one row

Start at any R099 law. For every integer \(d\ge1\) with \(L^{d-1}\le h_* M\) the preceding construction gives a partition
\[
       0=a_0<a_1<\cdots<a_q=\infty,\qquad q=2^d,                 \tag{SP9}
\]
and \(q\) probabilities absolutely continuous with respect to the original law. On each interval they satisfy (SP1) with \(h=L^d/M\) and one fixed \(\kappa\). In particular unconditionally we can take a positive power of \(M\) many intervals, each with \(N_{a_i,a_{i+1}}\gtrsim\sqrt M\), by taking \(d=\lfloor\frac12\log_L M\rfloor\) for large \(M\).

If \(s\le1\), for **every** \(P>0,\ 0<\epsilon<1\) and sufficiently large \(M\) we can take \(q\ge M^P\) with
\[
          h\le M^{-1+\epsilon/2},\qquad
              \min_{0\le i<q} N_{a_i,a_{i+1}}\ge M^{1-\epsilon}.
                                                                  \tag{SP10}
\]
Choose \(L>1\) with \(P\log_2 L<\epsilon/2\), take \(d=\lceil P\log_2 M\rceil\), then use (SP2). The fixed \(\kappa\) depends on \(P,\epsilon,m,\delta\), never on the depth. By R353 at \(s=1\), on **every** finite interval in this partition the quantity \(\log(1+a_{i+1}/(1+a_i))\) exceeds \(M^A\) for all sufficiently large \(M\), for each fixed \(A>0\). Choose \(0<\gamma<(1-\epsilon)/A\) in (EOC1).

As a check, any fixed \(F\) has \(z^N\) cheaply liftable for all large \(N\), so the depth restriction really matters. Also R498 allows a preassigned split to have bounded right cost and a large drop for the free left cost. Our split is selected using the parent test, with the residual coefficient \(\kappa h\) retained at every step. No asymptotic maximum rule at arbitrary free splits was used.

The new laws need not be supported on disjoint sets, nor need their weighted sum recover the original law. An open question is whether many disjoint intervals at these costs can coexist on a single parent with a fixed pointwise gap. A next test is joint analytic separation of the interval laws by products of ancestor cuts, keeping the accumulated error at their actual value of \(h\).
