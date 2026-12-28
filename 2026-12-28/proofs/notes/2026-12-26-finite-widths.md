# Uniform weighted approximation for any fixed number of Poisson widths

26 December 2026, approximation track. Part IV. A working theorem
using Parts [I](2026-12-26-local-angular-norms.md) (LN),
[II](2026-12-26-higher-martingale.md) (HM) and
[III](2026-12-26-fine-angular-extension.md) (FE).
The three parts use PA for the slot rule, angular interpolation,
root inverse and high correction. This proof needs only the first
two inputs on page 2 of
[PA](../../output/pdf/porous-directions-and-weighted-corona-division.tex).
The power estimate (11) of Moving fibers is unnecessary here.

## 1. Result

Fix \(m\ge1,\ 0<\delta\le1\), a porosity \(a_0>0\), an integer
\(r\ge1\) and an accuracy \(\epsilon>0\). Suppose
\[
   F\in A(\mathbb D^2)^{1\times m},\qquad
   \delta\le |F(z,w)|\le1\quad ((z,w)\in\overline{\mathbb D}^{\,2}).
\]
For a disk inner function \(\varphi\) and \(d\ge1\), let
\(\mu(\nu,t)\) denote the law given by independent Haar \(z\)
and \(u\sim\sigma_t=P_t*\nu\), with \(w\) uniform among the roots
of \(w^d=\varphi(z)u\). At \(t=0\) take \(u\sim\nu\).
Here the \(t\)'s are widths, with radius \(1-t\).
For each \(1\le i\le r\), take an arbitrary probability \(\nu_i\)
on an \(a_0\)-porous compact set \(E_i\) and \(0\le t_i\le1\).
Put
\[
           \mu=dm_0^2+\sum_{i=1}^r\mu(\nu_i,t_i).
\]
Then a single algebra column \(G\) satisfies
\[
      \|G\|_{L^2(\mu)}\le K(m,\delta,a_0,r,\epsilon),
           \qquad \|1-FG\|_{L^2(\mu)}\le\epsilon .                \tag{FW1}
\]
The degree \(d\), inner function, supports, masses, widths and all
ratios of the widths are free. This includes simultaneous control
on the corresponding singular laws at zero width. There is no
claim of a budget independent of \(r\).

The union of the \(E_i\)'s is uniformly porous with a constant
depending on \(a_0,r\): take nested subarcs successively avoiding
each set, halving each guaranteed length if necessary. Thus we
can take a common law \(\nu=r^{-1}\sum\nu_i\) on a common porous
set, since \(\mu(\nu_i,t_i)\le r\mu(\nu,t_i)\). Repeated widths
can be discarded at a cost depending only on \(r\).
Constant \(\varphi\) is the product case treated in Section 6 of
[PB1](2026-12-26-porous-with-background.md). We assume a
nonconstant inner function below and use common \(\nu\), with
the reduced porosity constant understood.

## 2. Inductive assertion

Start with width 1 for product Haar and add the other distinct
widths in decreasing order, including zero only at the end.
After \(j\) additions at positive widths let \(a\) be the smallest
width so far and \(W\) the sum of their angular laws including
\(\sigma_1=m_0\). For any fixed small \(\eta_0>0\) we maintain
a product Hardy column \(V\) and residual \(e=1-FV\) such that
\[
 \begin{aligned}
     X_s(a,W;V)&\le C_j s^{B_j}\qquad(s=2,4,8,\ldots),\\
     e&\text{ is supported in slots }0\le n<1/a,\\
     \max\left(\|e\|_W,\ \sup_{0\le t\le a}\|e\|_{\sigma_t}\right)
                                           &\le E_j .           \tag{FW2}
 \end{aligned}
\]
The residual is a finite-slot vector. It uses its actual angular
polynomials in the last supremum. There is no assertion about
the trace of a general \(V\) on a singular law. We can take
\(E_0=0,\ E_{j+1}=2 E_j+4\eta_0\).
The bounds \(C_j,B_j\) depend on the fixed data and \(\eta_0,j\),
independent of the widths. In the final step at zero we only
require the sum norm of \(V\) and the corresponding error bound.

To start, use Input I of PA with target 1. The angular Riesz
estimate in LN at \(a=1\) gives the first line with \(B_0=1\).
The residual vanishes. This direct initialization eliminates
the auxiliary power and its subsequent removal in PA.

## 3. One step

Suppose the next width is \(0\le b<a\). Choose a large fixed
\(A_0\) and take \(R\) to be the smallest dyadic number with
\(Ra\ge A_0\). Thus \(A_0\le A=Ra<2A_0\).
Write \(U=P_{<R}V\). By (LN3),
\[
        X_\infty(a,W;U)\le C(1+\log A)^{B_j}.
\]
Let \(D=P_{<R} F U\). Then \(D=1-e\), since multiplication by
\(F\) cannot lower slots and \(R\ge1/a\). This is a polynomial
identity in the angular variable in the root basis. The same
bound holds for \(D\) by fiber contractivity. Thus
\[
                     g=F U-D=P_{\ge R}F U                       \tag{FW3}
\]
satisfies (HM4), with \(k=m+1,\ B=B_j\), and \(L_0\) depending
only on the inductive constants. Indeed \(U,D\) are polynomials
in \(w\) of degree \(<dR\) with \(H^2_z\) coefficients by the
slot rule, and the external factors are the entries of the
original \(F\) and \(-1\). The first \(R\) slots of \(g\)
vanish for every angle, because they are angular polynomials
vanishing almost everywhere for Haar.

Take \(A_0\) large enough for (FE1) with tolerance \(\eta_0\)
and for both small bounds in (LN8) to be at most \(\eta_0\).
In (FE1) choose a common \(0<\kappa\le1\) smaller than every
\(\kappa(A)\) for \(A_0\le A<2A_0\). This choice is independent
of \(a,b\). There are two cases.

**Comparable widths.** If \(Rb>\kappa/2\), then \(b>0\) and
\(a/b\le4A_0/\kappa\). Leave \(V\) unchanged. We have
\(\sigma_b\le C(a/b)\sigma_a\) by comparing kernels, and
refinement of cells gives the first line of (FW2) at the new
width and sum with a fixed enlarged constant. The old residual
is still supported below \(1/b\). Its norm on the new component
is bounded by \(E_j\) directly from the old supremum. Thus (FW2)
persists with the claimed error bound.

**Separated widths.** If \(Rb\le\kappa/2\) and \(b>0\), take
\(T\) the largest dyadic number at most \(\kappa/b\).
Then \(T\ge R,\ \kappa/2<Tb\le\kappa\). At \(b=0\) take
\(T=\infty\). Use the masked old tail \(Z\) from (LN8)
and the localized correction \(J_1\) of (FE1) with target (FW3).
Set
\[
                   V'=U+Z-J_1,\qquad e'=1-F V'.                \tag{FW4}
\]
On the old measure,
\[
      \|P_{<T} e'\|_W\le E_j+
                 \|Z-P_{[R,T)}V\|_W+\|J_1\|_W\le E_j+2\eta_0 .
\]
Only the high slots of \(V\) at or above \(T\) have been dropped
without an estimate; these cannot contribute to the projection.
On any \(\sigma_t,\ 0\le t\le b\), use instead
\(1-FU=e-g\) to obtain
\[
        \|P_{<T} e'\|_{\sigma_t}
          \le E_j+\|P_{<T}(g-FJ_1)\|_{\sigma_t}
                      +\|Z\|_{\sigma_t}\le E_j+2\eta_0 .        \tag{FW5}
\]
For \(T=\infty\), (LN6), (LN8) and (FE1) also give a uniform
bound for \(\|V'\|_{W+\nu}\). In particular \(U\) is controlled
by its coarse suprema and \(\nu(I)\le C\sigma_a(I)\) on coarse
cells. All three terms in (FW4) are in the common physical
closure. This completes the last step at zero.

For \(b>0\), (LN8) and (FE1) give
\[
           X_s(b,W+\sigma_b;V')\le C'_j(1+s)^{B_j+1}.
\]
For \(U\) here use (LN6) and its coarse supremum bound as just
explained, since the finer grid is nested. The finite factor
\((1+\log A)^{B_j}\) is uniformly bounded once \(A_0\) is fixed.
The same estimate holds for \(P_{\ge T} e'\) by contractivity
and the bound on the total mass. The new weight is a sum with
minimum width \(b\), so (LN4) yields one column \(Y\) with
\[
       F Y=P_{\ge T} e',\qquad
                  X_s(b,W+\sigma_b;Y)\le C''_j(1+s)^{B_j+2}.
\]
Now use \(V'+Y\). The residual is precisely \(P_{<T}e'\),
supported below \(1/b\). In (FW5) this polynomial expression
is the representative used for all future widths. No evaluation
of \(Y\) on a singular law is involved. This proves (FW2) with
\(B_{j+1}=B_j+2\) and its stated error recurrence in both cases.

## 4. Completion and transfer

Fix \(\eta_0\) so that the finite error recurrence through \(r\)
steps is below the required tolerance after the domination in
Section 1, with slack for algebra approximation. All choices at
a given step use earlier constants and the fixed \(\eta_0\),
without dependence on any future width. At the last positive
width the \(X_2\) bound is equivalent to the sum norm; at zero
we have the direct sum norm bound. Take a common algebra
approximant in that norm and use contractivity of \(F\).
This proves (FW1).

For every fixed \(r\), if the polynomial parent density in the
semigroup reduction satisfies PA (30) and its law is dominated
by \(D_0\mu\) above, (FW1) and PA (31) give a single budget in
(3) of Moving fibers depending only on the displayed fixed
parameters, the sampling constant and \(D_0\). The gap is on
the parent bidisk row. Both the number of atoms within each
width and the ratio of the largest positive width to the
smallest may be arbitrarily large.

The constants obtained by this induction have no demonstrated
bound as the number of widths grows. A general direction law
also need not have a porous support before smoothing. The
unrestricted semigroup estimate, \(B_z=0\), and strictness under
failure remain unresolved.
