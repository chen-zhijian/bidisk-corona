# A martingale formula with any fixed order of cancellation

26 December 2026, approximation track. Part II. Use the setup of
[Local angular norms](2026-12-26-local-angular-norms.md) (LN) and
[Porous directions](../../output/pdf/porous-directions-and-weighted-corona-division.tex)
(PA). We give the algebra, the martingale bounds, and the approximation
before converting cell indicators into physical functions.

## 1. A telescoping identity

Fix an integer \(l\ge1\). Given a row \(R_0\) and columns \(Y_p\),
\(p_*\le p\le j\), put
\[
  e_p=1-R_0 Y_p,\quad d_p=Y_p-Y_{p-1},\quad
  P(e)=1+e+\cdots+e^l,\quad
  Q(e,f)=\frac{P(e)-P(f)}{e-f}
\]
using the polynomial divided difference on the diagonal as well.
With \(D=\iota_{R_0}\), set
\[
 \begin{split}
 H_{p_*}&=P(e_{p_*})Y_{p_*},\\
 H_p&=\left(\sum_{h=0}^l e_p^h e_{p-1}^{l-h}\right)d_p\qquad (p>p_*),\\
 B_j&=\sum_{p_*<p\le j}Q(e_p,e_{p-1})Y_{p-1}\wedge d_p .
 \end{split}
\]
Then
\[
                \sum_{p=p_*}^j H_p=P(e_j)Y_j-D B_j.             \tag{HM1}
\]
Indeed \(R_0d_p=e_{p-1}-e_p\). Subtract the summand of \(D B_j\)
from the difference of the two adjacent \(P(e)Y\) terms.
The coefficient of \(Y_{p-1}\) cancels, and the coefficient of
\(d_p\) is
\[
 P(e_p)-(1-e_{p-1})Q(e_p,e_{p-1})
              =(e_p^{l+1}-e_{p-1}^{l+1})/(e_p-e_{p-1}).
\]
This is the displayed polynomial of degree \(l\). In particular
it has \(l\) small factors whenever both errors are small. At a
limit \(Y\) with \(R_0Y=1\), the right side of (HM1) is an
inverse column if the sum defining \(B_j\) converges.

## 2. The coefficient martingales

Let \(\mathscr P_p\) be the partitions of PA p. 3, using the support
of \(\nu\). Use \(\xi^d=\varphi(z)\), and \(w_x=\xi x^{1/d}\) with
the cut as on PA p. 5. For \(v\) in the support take the extension
of PA (16)
\[
    \mathcal Y_v(z,s)=(\varphi(z)v)^{-1}
                                  (\mathcal T_d Z(z,v))(s).
\]
It is a polynomial in \(s\) of degree \(<2d\), uniformly bounded
for every \(|s|=1\) and almost every \(z,v\). Its coefficients
belong to \(\bar\varphi H^\infty_z\), and
\(F(z,w_v)\mathcal Y_v(z,w_v)=1\) almost everywhere. The matrices
here come from PA (3) on the original row. Define
\[
      Y_p(z,s,v)=\mathbb E_\nu[\mathcal Y_\cdot(z,s)
                                    \mid\mathscr P_p](v).
\]
Use one common exceptional set for the coefficient statements,
by Fubini and the countably many levels. For fixed \(z,s\) these
are bounded martingales, as are their first two angular derivatives
in \(s\), divided respectively by \(d,d^2\), by Bernstein's
inequality for polynomials.

Expand \(B_j\) in (HM1) as a polynomial in the formal entries of
\(R_0\) **before** any substitution for that row. Its coefficients
are finite sums of processes of the form
\[
        \sum_{p_*<p\le j}
                    P_1(Y_{p-1},d_p)d_p^{(i)},                 \tag{HM2}
\]
where \(P_1\) is a polynomial of bounded degree depending only
on \(l\), and \(d_p^{(i)}\) denotes a component. Products below
use ordinary scalar components and a fixed number of terms.
The part of (HM2) with \(P_1(Y_{p-1},0)\) is a martingale
transform with bounded predictable coefficients. The rest is
bounded by \(C_l\sum |d_p|^2\). For any one of the bounded
martingales \(M_p\) in use, normalized also for the derivatives,
\[
 \sum_{p_*<p\le j}|M_p-M_{p-1}|^2
     = |M_j|^2-|M_{p_*}|^2
       -2\Re\sum_{p_*<p\le j}
                \langle M_p-M_{p-1},M_{p-1}\rangle .
\]
The last transform has bounded second moment by orthogonality,
even after conditioning on any positive-mass starting cell
\(C\in\mathscr P_{p_*}\). Thus the increasing sum of squares
has a bounded second moment in the limit, and its tails tend
to zero in that norm. Differentiating (HM2) up to twice and
normalizing gives the same assertions. Every term either has
one increment with a predictable coefficient, or at least two
ordinary or differentiated increments, bounded in sum by a
constant times the sum of their squares. This proves convergence
in conditional \(L^2\) and uniform conditional bounds for each
coefficient and its first two normalized derivatives.

At fixed \(z,\xi\) let \(\Gamma_\xi\) be the arc traced by all
\(w_x\), including both endpoints. Its length is \(2\pi/d\).
The one-dimensional Sobolev inequality on that rescaled arc gives,
for every coefficient \(C_j\) of \(B_j\), including the limit,
\[
 \begin{aligned}
  \mathbb E_\nu\!\left[\sup_{\Gamma_\xi}
          (|C_j|^2+d^{-2}|\partial C_j|^2)\mid C\right]&\le C_l,\\
  \sum_{p>p_*}\mathbb E_\nu\!\left[
                     \sup_{\Gamma_\xi}|d_p|^2\mid C\right]&\le C_l .
 \end{aligned}                                                   \tag{HM3}
\]
For the first line integrate the bounds of orders 0, 1, 2 on the
arc with normalized length. For the second use orthogonality for
orders 0, 1 and sum. The first line also gives convergence for the
supremum norm by applying the same proof to tails and using
dominated convergence in the arc integrals. No bound depends on
\(d\) or on the mass of \(C\).

For \(R_v=F(z,w_v)\), plug \(s=w_v,\ R_0=R_v\) into (HM1).
The resulting limit \(G(v)\) satisfies \(R_v G(v)=1\).
For fixed \(d\), convergence of the coefficients of \(Y_j\) to
those of \(\mathcal Y_v\) follows by martingale convergence since
the diameters tend to zero. Uniform bounds in (HM3) control the
evaluation at \(w_v\). Every product in (HM1) starts in slot at
least \(-l-1\) at a fixed angle. Indeed it has at most \(l+1\)
factors \(Y\) or increments, with coefficients in
\(\bar\varphi H^\infty_z\); root multiplication may add a slot.

## 3. Targets and conditional estimates

Let \(W\) be as in (LN1), \(W\ge\sigma_a\), and \(R=2^{p_*}\)
a dyadic integer with \(R\ge4(l+2)\) and \(Ra\ge 2\).
We use the following physical targets \(g\).
They start in slots \(\ge R\) and have the form
\[
 g(z,w)=\sum_{\alpha=1}^{k} A_\alpha(z,w) U_\alpha(z,w),
 \quad \|A_\alpha\|_\infty\le1,\quad
       X_\infty(a,W;U_\alpha)\le L,\quad L\ge1.                  \tag{HM4}
\]
Here \(A_\alpha\) are bounded analytic multipliers,
\(U_\alpha\) are physical with angular degree at most \(R\)
in the root basis, and \(k\) is bounded. In applications the
\(U_\alpha\) are polynomials in \(w\) with \(H^2_z\) coefficients,
possibly with a factor inner in \(z\), and the \(A_\alpha\) are
continuous in \(w\) in the uniform boundary norm in \(z\).
We impose these latter conditions to use pointwise representatives.
The slot support of \(g\) is required for every \(u\).
Constants below may also depend on \(k\).

Put \(0\le t\le b\le1/R\). Couple \(v\sim\nu,\ u=v e^{i\theta}\),
where \(\theta\) is independent, distributed by the width \(t\)
Poisson kernel at 1, and zero for \(t=0\).
For a field \(f(x,v)\) in the root variables let
\[
    \mathcal N_t(f)^2=\mathbb E_{v,\theta}
                   \sup_{\operatorname{dist}(x,u)\le b}
                                      |f(x,v)|_x^2 .             \tag{HM5}
\]
For functions of \(x\) alone this controls \(\|f\|_{\sigma_t}\),
and at \(t=b>0\) controls \(X_\infty(b,\sigma_b;f)\). Indeed
each cell of \(\mathcal I_b\) lies in the ball at every one of
its points. Supremum estimates below may be taken with both
one-sided values of fractional powers at the cut. For the
polynomial expressions and their limits the bounds also follow
by taking countable dense sets on the smooth arcs.

We detail how to use (HM3) on a target which depends on \(x\).
For a starting cell \(C\) and a fixed \(\theta\), let \(L_{C,\theta}\)
be the pointwise sum over \(\alpha\) of the suprema of
\(|U_\alpha(z,w_x)|\) on the \(b\)-neighborhood of \(C e^{i\theta}\).
It dominates \(|g(z,w_x)|\) for all the relevant \(x\). The set
of \(x\)'s lies in an arc of length at most \(3/R\). If
\(v\in C,\ u=v e^{i\theta}\in I\in\mathcal I_a\), then
\[
   \|L_{C,\theta}\|_{L^2_{z,\xi}}\le D_I,\qquad
                       \sum_I W(I)D_I^2\le C L^2 .              \tag{HM6}
\]
Indeed each \(U_\alpha\) has root coefficients that are angular
polynomials of degree \(\le R\). The local supremum of their
fiber norm and of the norm of their angular derivative divided
by \(R\) on the arc is bounded by the cell envelope in Section 1
of LN, using a smooth reproducing cutoff and its derivative.
The extra phase \(x^{r/d}\) contributes at most one to the
derivative multiplier. On at most two subarcs avoiding the cut,
bound the pointwise supremum by the value at one endpoint plus
the integral of the derivative, and take the \(L^2_{z,\xi}\)
norm. A bounded number of neighboring cells suffices since
\(Ra\ge2\). This gives (HM6).

Consequently a field estimated by (HM3) can be multiplied by
\(g(z,w_x)\) at cost \(C_l L\) in \(\mathcal N_t\), and the
square-sum version holds for the increments. To check this,
condition first on \(C,\theta\), use \(L_{C,\theta}\), and
apply (HM3) at each \(z,\xi\). Integrate (HM6) and use (LN6).
With an additional factor
\(\min(1,N\operatorname{dist}(x,v))\) for \(N\ge R/2\), the
cost becomes \(C_l L\sqrt{Nb}\). For fixed \(\theta\) use
\(\operatorname{dist}(x,v)\le|\theta|+b\), then use the second
estimate of (LN6) and \(\min(1,Nb)\le\sqrt{Nb}\).
The constants from (HM3) conditional on a cell are independent
of \(\theta\). This is why a bound on the target over an entire
translated starting cell is used.

## 4. The retained expressions

Take a dyadic \(T=2^J\ge R\), \(Tb\le1\), or \(T=\infty\)
when \(b=0\). On each block \(2^i\le n<2^{i+1}\) of slots,
\(p_*-1\le i<J\), retain \(p_*\le p\le i+q\) with \(q\ge2\).
Use (HM1) at \(s=w_x,\ R_0=F(z,w_x)\), multiply the retained
sum by \(g(z,w_x)\), and project onto that block. Call the sum
of these expressions \(J_0(x,v)\). For all \(t\le b\),
\[
 \mathcal N_t(J_0)\le C_l L,\qquad
 \mathcal N_t\big(P_{<T}(g-FJ_0)\big)
             \le C_l L\big(2^{-l q}+\sqrt{Tb}\big).             \tag{HM7}
\]
The square-root term means zero for an infinite cutoff at zero
width. The letter \(J_0\) denotes an ambient vector, not yet a
physical one.

Here are the checks. Start at \(s=w_v,\ R_0=R_v\) with the
untruncated inverse \(G(v)g(z,w_x)\). Its norm is bounded by
(HM3)--(HM6). The error for \(F(z,w_x)\) below \(T\) is bounded
by \(C_l L\sqrt{Tb}\). In a product starting above \(-l-1\),
replace \(F\) in a difference by a smooth \(w\) cutoff retaining
through \(d(T+l+2)\), supported through twice that degree. The
discarded part starts in slot at least \(T+l+2\). Bernstein gives
the bound \(C_l\min(1,T\operatorname{dist}(x,v))\) for the
difference of the retained row. Crossing the cut costs only a
fixed constant since \(v\) is separated from it. Use (HM6)
with the additional factor. The high slots of the inverse
product cannot affect the projected equation.

For \(p>p_*\) and \(N\ge R/2\), each error factor \(e_p\)
or \(e_{p-1}\) at \(w_v,R_v\) is an average over a cell
of diameter \(\le2^{1-p}\) of
\[
 (F(z,w_s)-F(z,w_v))\mathcal Y_s(z,w_s)
       +F(z,w_v)\big(\mathcal Y_s(z,w_s)-\mathcal Y_s(z,w_v)\big).
\]
In a product projected below \(N\), the same cutoff through
\(d(N+l+2)\) is valid on all the row factors at once. Each
discarded term has at least that much slot gain in units of
\(d\), with at most \(l+1\) negative slots from the column
factors. The displayed expressions after cutoff have sup norm
\(\le C_l N2^{-p}\) by Bernstein for both \(F\) and the
polynomial extensions of the columns. Thus
\[
 \mathcal N_t\!\left(P_{<N}(H_p(w_v,R_v)\,g(z,w_x))\right)
       \le C_l(N2^{-p})^l d'_p,\qquad
                       \sum_{p>p_*}(d'_p)^2\le C_l L^2 ,
\]
where \(d'_p\) is the norm in (HM5) of the increment at \(w_v\)
times \(g(z,w_x)\). The square sum follows from (HM3)--(HM6).
On a block take \(N=2^{i+1}\), sum the omitted \(p>i+q\),
and take the square sum over \(i\). The triangle inequality
for translates of \(\ell^2\) bounds this by \(C_l 2^{-lq}L\)
in norm. Slot orthogonality is used at fixed \(x\) before taking
the supremum. All products start in slots \(\ge R-l-1\ge R/2\).

Finally replace \(w_v,R_v\) by \(w_x,F(z,w_x)\) in the entire
retained initial sum on each block. Use (HM1), not a sum of
individual errors. The \(B_j\) coefficients are estimated by
(HM3), their changes by the normalized derivative in (HM3)
times \(C\operatorname{dist}(x,v)\), with the supremum estimate
across the cut. The bounded \(Y_j\) have the same derivative
control by Bernstein. In every occurrence of the row use the
preceding cutoff at \(N=2^{i+1}\). Each projected change costs
at most \(C_l L\sqrt{2^{i+1} b}\) by (HM6). Square summation
gives the second term of (HM7). The argument may first be
applied to finite truncations. At \(b=0,T=\infty\) the exact
product and the omitted errors are square summable in slots,
and no change of angle is needed. This proves (HM7).
