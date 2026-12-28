# Exact quadratic penalties at a fixed budget

26 December 2026. A refinement of
[First norm budgets](2026-12-26-first-norm-budgets-and-inexact-moments.md)
using the exact attainment argument of
[Exact norming](2026-12-26-exact-norming-law-and-defects.md).
No sequence of parents, failure assumption, selection of a
smaller gap, or choice of a slower envelope is needed for
Sections 1–4. The extremal probability need not be regular.

## 1. Fixed-row formulas

Use any one parent \(F\) of the class in (3), and let \(A\)
be the bidisk algebra. For \(t>0\) write
\[
 \begin{split}
 C(t)&=\inf_{FY+z h=1}\ \sup_{\mathbb T^2}
                              (t|Y|^2+|h|^2),\\
 b(t)&=\max(0,1-1/C(t)),\\
 L(\alpha)&=\sup_{\nu\in\mathcal P_z}
                \inf_G\int (|1-FG|^2+\alpha |G|^2)\,d\nu .
 \end{split}
\]
Columns and scalars are in the algebra. \(C(t)\) is the
**squared** inverse cost of \([F/\sqrt t,z]\). Write \(b_K\)
for the original quadratic error in norm, before squaring.
Then
\[
 \boxed{\quad
    L(t b(t))=b(t),\qquad
    \sup_{\nu\in\mathcal P_z} b_K(F,\nu)^2
                 =\sup_{t>0} b(t)(1-tK^2)_+ .
                      \quad}                                    \tag{EQP1}
\]
In \(L\) one may also take the infimum in \(G\) **outside**
the supremum in \(\nu\). In the second formula the budget
is measured separately in each probability, with its own
choice of column. Put \(t_0=\max\{t:C(t)\le1\}\). We have
\[
 \boxed{\quad
 \sup_{\nu\in\mathcal P_z}\inf_{FG=1}\int |G|^2d\nu
       =\inf_{FG=1}\sup_{\nu\in\mathcal P_z}\int |G|^2d\nu
       =1/t_0 .
       \quad}                                                    \tag{EQP2}
\]
Thus a uniform bound on the exact restricted quadratic problem
would be equivalent to \(C(t)\le1\) for a single \(t>0\)
uniformly in the parents. The limiting slice estimate \(s\le1\)
alone does not give this finite assertion.

## 2. A common column for the upper bound

Fix \(t\) with \(C(t)>1\). Write
\(\lambda=C(t)^{-1/2}\), \(b=1-\lambda^2\).
For \(0<\ell<\lambda\) take \(Y,h\) with \(FY+zh=1\)
and \(t|Y|^2+|h|^2\le\ell^{-2}\) pointwise.
Set \(W=\ell z h,\ v=\ell\sqrt t\,Y\),
\(u=1-\ell W,\ d=1-\ell^2\). Then
\[
       |v|^2+|W|^2\le1,\qquad Fv=\sqrt t(\ell-W).
\]
In particular the inverse of \(u\) is in \(A\).
For \(G=\ell v/(\sqrt t\,u)\),
\[
 1-FG=d/u,\qquad
 |1-FG|^2+t d |G|^2
            \le d\,\Re\frac{1+\ell W}{1-\ell W}.               \tag{EQP3}
\]
Indeed after clearing \(|u|^2\) the right side is
\(d(1-\ell^2|W|^2)\).
The real part integrates to one for the fraction in
(EQP3) under every \(\nu\in\mathcal P_z\), since \(W\in zA\).
As \(b<d\), the cost with penalty \(t b\) is at most \(d\)
for all these laws. Let \(\ell\uparrow\lambda\).

## 3. Exact attainment on equivalent probabilities

Use (EN1)–(EN2) on the augmented row \([F/\sqrt t,z]\).
Scaling it by a constant to fit its upper norm into one
does not change the normalized column or the law. We get
a probability \(\sigma\) and normalized inverse \((v,h_0)\)
in the analytic closure for \(\sigma\) such that, putting
\(W=z h_0\),
\[
  |v|^2+|W|^2=1,\qquad Fv=\sqrt t(\lambda-W),\qquad
    F-\lambda\sqrt t\,v^*,\quad z-\lambda\bar h_0
            \quad\text{annihilate against }\sigma .              \tag{EQP4}
\]
Throughout, the annihilation means testing the algebra,
and hence also the corresponding analytic second norm
closure. Both components are limits of algebra functions
with joint uniform bound \(1+o(1)\), so multiplication
by them preserves the closure. This applies also to
\(1/(1-\lambda W)\) by the geometric series.

Write \(\mathcal H_\sigma\) for this closure. Let
\[
   u=1-\lambda W,\quad \beta=\int|u|^2d\sigma,\qquad
                  d\nu=|u|^2d\sigma/\beta .
\]
By the second identity for annihilators,
\(\int z a\,\bar u\,d\sigma=0\) for every \(a\in A\).
Since \(W\in z\mathcal H_\sigma\), \(u\) is precisely
the projection of 1 onto the orthogonal complement of
\(z\mathcal H_\sigma\). Consequently
\[
 \begin{split}
  \nu&\in\mathcal P_z,\qquad
   \beta=\int u\,d\sigma= b+\lambda^2\int|v|^2d\sigma ,\\
  \frac{(1-\lambda)^2}{\beta}
      &\le\frac{d\nu}{d\sigma}
          \le\frac{(1+\lambda)^2}{\beta}.                       \tag{EQP5}
 \end{split}
\]
Use \(z a u\perp u\) for the first assertion. In particular
these laws are exactly equivalent with the indicated
bounds, without a variation error, for every such \(t\).
Their analytic closures have identical elements.

Now \(G_*=\lambda v/(\sqrt t\,u)\) in the analytic closure
attains the minimum of the cost at penalty \(t b\) on
\(\nu\). To check the normal equation, put \(H=1-FG_*=b/u\).
For every algebra variation \(J\), (EQP4) gives
\[
 \int \bar H FJ d\nu
  =\frac b\beta\int u FJ d\sigma
  =\frac{b\lambda\sqrt t}{\beta}\int u v^*J d\sigma
  =t b\int G_*^*J d\nu .
\]
The same equality holds on the closure. Thus expanding
the squared cost proves minimality, and (EQP3) now holds
with equality and \(\ell=\lambda\). Its mean is \(b\),
either by (EQP5) and direct computation or by
\(\int W/u\,d\nu=0\).
Approximate in second norm by algebra columns for equality
of infima. This proves the first identity of (EQP1) for
\(C(t)>1\), including the common-column version by Section 2.
When \(C(t)\le1\), \(b=0\) and \(L(0)=0\) using an
individual algebra inverse of \(F\).

## 4. Removing the penalty

By taking \(h=0\) and an individual bounded inverse, and
by evaluation at \(z=0\), we have \(t\le C(t)\le M_F^2 t\),
where \(M_F\) is the infimum uniform inverse norm of \(F\).
Also \(C\) is nondecreasing and \(C(t')\le(t'/t)C(t)\)
for \(t'\ge t>0\). Thus \(C\) is continuous,
\(0<t_0<\infty\), and \(t\mapsto t b(t)\) carries
\((t_0,\infty)\) continuously and strictly increasingly
onto \((0,\infty)\).

For a fixed law let \(L_\nu(\alpha)\) denote the infimum
before taking the supremum in \(L\). For \(K>0\) we have
\[
        b_K(F,\nu)^2=\sup_{\alpha\ge0}
                             (L_\nu(\alpha)-\alpha K^2).
\]
Indeed the inequality with the left side larger follows
by testing feasible columns. In the Hilbert closure the
unique minimizers at \(\alpha>0\) are
\((M_F^*M_F+\alpha I)^{-1}M_F^*1\).
Their norms vary continuously, tending to zero at infinity
and to the minimum norm of an exact solution as
\(\alpha\downarrow0\). For the latter use boundedness
by that minimum, residual convergence and weak compactness,
or the spectral theorem. If the minimum is at most \(K\),
use \(\alpha=0\). Otherwise the intermediate value theorem
gives a penalty with norm exactly \(K\). These statements
about infima transfer back to the algebra by density with
slack on the ball. The exact minimum norm infimum is
unchanged too, by correcting approximants with a fixed
algebra inverse.

Take the two suprema in either order and substitute
\(\alpha=t b(t)\). This proves the second part of
(EQP1), with the option of zero accounting for the
positive part. Likewise the minimum exact squared norm
for a fixed law equals
\(\lim_{\alpha\downarrow0} L_\nu(\alpha)/\alpha\),
a monotone supremum. Interchange suprema to obtain
\[
     \sup_\nu\inf_{FG=1}\int|G|^2d\nu
        =\lim_{\alpha\downarrow0}L(\alpha)/\alpha
        =\lim_{t\downarrow t_0}1/t.
\]
Finally use convex minimax over the affine space
of exact algebra inverses and the compact convex
\(\mathcal P_z\), by the finite-cover argument in
Section 2 of (FNM4)'s proof. This proves (EQP2).

## 5. An explicit first norm obstruction

For the same law (EQP5) at \(C(t)>1\) use \(Z=u/\bar u\).
Then
\[
    |\textstyle\int ZFJ\,d\nu|\le
              \lambda\sqrt t\int |J|\,d\nu,\qquad
                 \Re\int Z\,d\nu\ge b .                         \tag{EQP6}
\]
The first statement is (EQP4) tested on \(u^2J\).
For the other, test on \(u v\), use
\(Fv=\sqrt t(\lambda-W)\) and rewrite
\[
    \int u^2d\sigma=b\beta+\lambda^2\int |v|^2u\,d\sigma .
\]
The real part of \(u\) is at least \(1-\lambda>0\).
This proves (EQP6) with no limiting errors. Consequently
if
\[
      D_K(F)=\sup_{\nu\in\mathcal P_z}
          \inf_{\int |J|d\nu\le K}\int|1-FJ|\,d\nu ,
\]
the following inequalities hold at finite parameters:
\[
 \begin{split}
   D_K(F)&\ge (b(t)-\lambda\sqrt t K)_+
                      &&(C(t)>1),\\
   \sup_\nu b_L(F,\nu)^2
          &\le D_K(F)+K/L &&(0<K,L<\infty).                   \tag{EQP7}
 \end{split}
\]
For the second assertion it suffices to consider
\(t<L^{-2}\) in (EQP1). In particular a first norm
estimate at budget \(K\) transfers to a quadratic
estimate at any larger chosen budget with the explicit
additive loss on its **square**. All these worst-law
identities and inequalities for the two budgets remain
valid separately on the semigroups of (3), using Theorem 1
of Moving fibers and Section 6 of the preceding note
for each fixed \(F\) and budget.

There is even a first norm upper bound from (EQP3).
For \(\ell<\lambda=C(t)^{-1/2}<1\), take the same
algebra \(v,W\), \(d=1-\ell^2\), \(u=1-\ell W\).
Use the column \(G_1\) with
\[
    1-FG_1=d^2/u^2,\qquad
       G_1=\frac{\ell v}{\sqrt t}\frac{u+d}{u^2}.
\]
The first norm of the residual for every restricted
law is at most \(d\), since
\(d/|u|^2\le\Re((1+\ell W)/(1-\ell W))\).
Also \(\|G_1\|_\infty\le 3/(\sqrt t(1-\ell))\)
because \(d/|u|\le1+\ell\). Hence
\[
                D_{3/(\sqrt t(1-\lambda))}(F)\le b(t)
                                      \qquad(C(t)>1).            \tag{EQP8}
\]
One may improve constants by using other exponents
in (FNM3). The estimates (EQP7)–(EQP8) suffice here.

## 6. Limiting and strict questions

At length \(m\) and gap \(\delta\), let \(C_*(t)=\sup_F C(t)\).
Then \(\lim_{t\downarrow0} C_*(t)=s^2\): any fixed uniform
budget gives the upper bound in the limit, and a bound on
the penalized cost gives a common budget for each fixed
positive \(t\). In particular the first part of (EQP1)
at one fixed positive \(t\) makes no inference that the
limit is attained there. The equality \(s=1\) remains
compatible with \(C_*(t)>1\) for every \(t>0\), as far as
these formulas establish. The separate strict condition
requires a residual below one on a common budget.

