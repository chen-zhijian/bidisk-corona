# Penalties for general ideals and the sharp projection bound

26 December 2026. Extension and second proof of
[Exact quadratic penalties](2026-12-26-exact-penalties-at-a-fixed-budget.md)
(EQP1)–(EQP8). A fixed parent suffices throughout. No failure
assumption or uniform inverse for a family is used.

## 1. Statement

Let \(A\) denote the bidisk algebra on \(X=\mathbb T^2\) and
let \(I\) be **any** proper closed ideal of \(A\), possibly zero.
Use an algebra row \(F\), of uniform Euclidean norm at most one,
having an individual algebra right inverse. This includes every
parent in (3), with the lower bound on the entire closed bidisk.
Set
\[
 \mathcal P_I=\{\nu\in{\rm Prob}(X):\ \int h\,d\nu=0
                                             \quad(h\in I)\},
 \qquad C(t)=\inf_{R=1-FY\in I}\|\,|R|^2+t|Y|^2\,\|_\infty
                                                    \quad(t>0).
\]
Columns \(Y\) are algebra columns. Set \(b(t)=(1-1/C(t))_+\).
Use \(\mathcal P_I\) throughout the definitions of \(L(\alpha)\),
\(b_K\), \(D_K\) in the preceding note. Equations (EQP1),
(EQP2), (EQP7), (EQP8) remain valid with these conventions.
In particular
\[
 \sup_{\nu\in\mathcal P_I} b_K(F,\nu)^2
      =\sup_{t>0} b(t)(1-tK^2)_+,\qquad
 \sup_{\nu\in\mathcal P_I} b_L(F,\nu)^2\le D_K(F)+K/L .          \tag{PGI1}
\]
The budgets on the left sides are in the second norm for
each law, and \(D_K\) uses first norms for both input and error.

## 2. A law and two kinds of variations

At a fixed \(t\) write \(C=C(t)\). For a feasible \(Y\)
write \(c_Y=|1-FY|^2+t|Y|^2\). Separate the convex set
of real continuous majorants of the functions \(c_Y\)
from the open convex set of functions strictly below
\(C\) everywhere. Upward closure of the former forces a
nonzero separating functional to be positive with the
appropriate sign. Normalize it to a probability \(\sigma\).
Testing constant functions below \(C\), then taking uniform
near minimizers, gives
\[
          \inf_{1-FY\in I}\int c_Y\,d\sigma=C .
\]
For a sequence with \(\sup_X c_{Y_n}\to C\), the parallelogram
identity at the feasible midpoints gives strong convergence
in \(L^2(\sigma)\) of \(Y_n\) and \(R_n=1-FY_n\) to \(Y\) and
\(R=1-FY\) respectively. Their limit satisfies
\(|R|^2+t|Y|^2=C\) almost everywhere, by the upper bound
and equality of the integral. Write \(\mathcal H=\overline
A^{L^2(\sigma)}\), \(\mathcal J=\overline I^{L^2(\sigma)}\).
Each component of \(Y\) and \(R\) is a multiplier on both
spaces by boundedness, approximation and density, and
\(R\mathcal H\subset\mathcal J\).

For every algebra column \(D\) with \(FD\in I\), varying
by arbitrary complex multiples and passing to the limit
gives
\[
                  \int\bar R FD\,d\sigma=t\int Y^*D\,d\sigma.
\]
The identity persists on the second norm closure of these
variations. In particular for every algebra column \(G\)
take \(D=G-YFG\) by using \(Y_n\) in its place first.
Then \(FD=RFG\) and
\(\int C FG\,d\sigma=t\int Y^*G\,d\sigma\).
Likewise for \(h\in I\) take \(D=hY\) to obtain
\(\int h\bar R\,d\sigma=C\int h\,d\sigma\).
Writing \(\lambda=C^{-1/2}\), \(v=\lambda\sqrt t\,Y\)
and \(W=\lambda R\), we have proved
\[
 \begin{gathered}
 |v|^2+|W|^2=1,\qquad Fv=\sqrt t(\lambda-W),\qquad W\in\mathcal J,\\
 \int FG\,d\sigma=\lambda\sqrt t\int v^*G\,d\sigma,\qquad
 \int h\,d\sigma=\lambda\int\bar W h\,d\sigma
                   \quad(G\in\mathcal H^m,\ h\in\mathcal J).
                                                               \tag{PGI2}
 \end{gathered}
\]
Here \(m\) is the length of \(F\). This proof covers ideals
with no preferred list of generators. The two variations
avoid assuming that weak division modulo an ideal agrees
with the closure of the constrained algebra problem.

## 3. Projection formula

For **each** probability \(\rho\) on \(X\), let \(H_\rho\)
be its analytic second norm closure and \(P_\rho\) the
orthogonal projection in this space onto the orthogonal
complement of \(\overline I^{L^2(\rho)}\). Let \(Q_\rho=1-P_\rho\)
and \(A_\rho=M_FM_F^*\) on \(H_\rho\), with \(M_F\) the row
multiplication operator. Then
\[
 \boxed{\quad C(t)^{-1}
  =\inf_{\rho}\inf_{\|x\|=1,\ x\in H_\rho}
      \langle(A_\rho/t+Q_\rho)x,x\rangle .\quad}                 \tag{PGI3}
\]
Indeed the row \([M_F/\sqrt t,Q_\rho]\) has a right inverse
\(x\mapsto(\sqrt t\,Y_nx,R_nx)\) of squared norm at most
\(\sup c_{Y_n}\), since \(R_nH_\rho\subset Q_\rho H_\rho\).
This proves the lower bound using adjoints. For equality
take the probability from Section 2 and \(x=1\). By (PGI2),
\(M_F^*1=\lambda\sqrt t\,v\) and \(Q_\sigma 1=\lambda W\),
giving the required value. In particular equality of the
infimum is attained on a constant vector for some law.

For \(\alpha>0\) we also have
\[
 \boxed{\quad L(\alpha)=
  \sup_\rho\|\alpha P_\rho(A_\rho+\alpha)^{-1}P_\rho\|.\quad}   \tag{PGI4}
\]
For a unit vector \(x\in P_\rho H_\rho\) the probability
\(\nu=|x|^2\rho\) annihilates \(I\), by multiplication.
The vector cost
\(\inf_{y\in H_\rho^m}\|x-M_F y\|^2+\alpha\|y\|^2\)
equals \(\langle\alpha(A_\rho+\alpha)^{-1}x,x\rangle\)
by completing the square. Restricting \(y\) to \(Gx\)
for algebra columns \(G\) bounds it above by the infimum
for \(\nu\). Conversely for a restricted law use that law
as \(\rho\) and \(x=1\), which belongs to \(P_\rho H_\rho\).
This proves (PGI4), with zero projection contributing zero.

By (PGI3), \(b=b(t)\) is the least \(d\ge0\) such that
\(A_\rho+td\ge tP_\rho\) for **every** \(\rho\).
For \(d>0\) this is equivalent to \(L(td)\le d\), by
conjugation by \((A_\rho+td)^{-1/2}\) and equality of the
norms of \(T^*T\) and \(TT^*\). Continuity on positive
parameters, for instance by the resolvent identity uniformly
in \(\rho\), now gives \(L(tb)=b\) when \(b>0\).
For \(b=0\), use an individual inverse.

## 4. Finite estimates and exact probabilities

Since \(I\) is proper, \(\|1-R\|_\infty\ge1\) for every
\(R\in I\), by invertibility of a perturbation of 1 of
norm less than one. Thus \(t\le C(t)\le t \mathfrak m_F^2\), where
\(\mathfrak m_F\) denotes the uniform inverse cost as in (EQP2).
All continuity, threshold and budget arguments of Section 4
of that note apply without change to prove (EQP1)–(EQP2).
The set \(\mathcal P_I\) is nonempty, for example by
Hahn–Banach applied to the norm-one functional \(c+h\mapsto c\)
on the constants plus \(I\), with positive extension since
the norm equals its value at 1.

If \(C(t)>1\), take the variables of (PGI2) and
\[
  u=1-\lambda W,\quad \beta=\int|u|^2d\sigma,\qquad
                   \nu=|u|^2\sigma/\beta .
\]
In this notation \(u=P_\sigma 1\), \(u\) is a multiplier
on \(\mathcal J\), and \(u^{-1}\) is a multiplier there
by geometric series. Thus \(\nu\in\mathcal P_I\) and
\[
 \beta=\int u\,d\sigma=b+\lambda^2\int |v|^2d\sigma,\qquad
 (1-\lambda)^2/\beta\le d\nu/d\sigma\le(1+\lambda)^2/\beta .    \tag{PGI5}
\]
The equations (EQP3)–(EQP8) follow exactly as before using
\(W\in\mathcal J\) and the approximants
\((\ell\sqrt t\,Y_n,\ell R_n)\) for \(\ell<\lambda\).
In particular \(\nu\) attains the worst penalized cost,
and the first norm test \(Z=u/\bar u\) satisfies
\[
  |\int ZFG\,d\nu|\le\lambda\sqrt t\int |G|\,d\nu,\qquad
  \Re\int Z\,d\nu\ge b+
        \lambda^2(1-\lambda)\int |v|^2d\sigma/\beta .           \tag{PGI6}
\]
This proves (PGI1), including its first norm comparison.
For the zero ideal \(C(t)=t \mathfrak m_F^2\), so (PGI3) also recovers
the unrestricted sharp operator lower bound.

No estimate here gives a uniform positive lower bound in
(PGI3) for the zero ideal. For the slice ideal the limiting
condition \(C_*(0+)\le1\) and a value strictly less than one
at some \(t>0\) are different targets.

## 5. Constant-vector formula and numerical checks

For \(\rho\) arbitrary put \(r(\rho)=\|P_\rho 1\|^2\)
and \(p(\rho)=\|M_F^*1\|^2\). The extremal vector in
(PGI3) gives
\[
 b(t)=\max_\rho (r(\rho)-p(\rho)/t)_+,\qquad
 \sup_{\nu\in\mathcal P_I} b_K(F,\nu)
        =\max_\rho\big(\sqrt{r(\rho)}-K\sqrt{p(\rho)}\big)_+ .   \tag{PGI7}
\]
For the latter identity optimize the positive product in
(PGI1) over \(t\) for fixed \(\rho\). It is zero unless
\(\sqrt r>K\sqrt p\), and in the positive case the maximum
is at \(t=\sqrt{p/r}/K\). Here \(K>0\), and \(p>0\)
by the individual inverse. The maximum over \(\rho\)
is attained by (PGI3) at a maximizing \(t\) when positive,
since \(b(t)=0\) for small \(t\). Equivalently \(r\) is an
infimum of continuous affine functions and \(p\) a supremum
of such functions. The latter follows from
\[
    p(\rho)=\sup_G\int (2\Re FG-|G|^2)\,d\rho.
\]

In [the finite checks](../../tmp/pdfs/check_exact_penalties_20261226.py)
the rank-one disk sections use
\(F=(0.4+0.2z,0.3+0.15z^2)\), dimension \(4,9,24,48\).
The threshold \(t_0\) decreases from \(0.225033289\) to
\(0.225006273\). The projection calculation was also checked
for the first three jets and for complex positive matrices
of all four sizes with projections of rank one, half the
dimension and full rank. Discrepancies for \(L(tb)=b\)
were below \(4\cdot10^{-15}\), including the threshold
checks. Six independent rank-one budget checks per matrix
agreed to within \(2\cdot10^{-15}\) in squared error.
These are consistency checks of the finite operator identities,
not an approximation theorem for the bidisk extremal laws.
