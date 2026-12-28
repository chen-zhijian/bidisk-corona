# Local Laurent budgets on the semigroup curves

26 December 2026. Approximation and endpoint. The reductions
below are unconditional. Write \(A=A(\mathbb D^2)\). The parent
is always \(F\in A^{1\times m}\), \(\delta\le |F|\le1\)
on the full closed bidisk. Use the notation of
[Moving fibers, Theorem 1 and (3)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Let \(L(N)\to\infty\) be **any** fixed envelope and let
\(D=D(N)\ge1\) be any positive integers with
\[
                    D=o(\min(N,L(N))).                         \tag{LB1}
\]
No rate of divergence of \(D\) is required. Fix integers
\(M,b\ge1\), and a real \(\gamma>0\). On the curve
\((z,w)=(t^N,t^{N+1})\) take \(f=F(z,w)\) and
\(d\lambda=\rho(z,w)\,dm(t)\), with \(1/L(N)\le\rho\le L(N)\)
a trigonometric polynomial of degrees \(<N\) and \(\le L(N)\)
in both variables. Use \(A_{\Gamma_N}\) of (3), the uniform
closure of the polynomials in \(t^N,t^{N+1}\).

## 1. More choices for the column

Allow an ordinary column \(G_0\in A_{\Gamma_N}^m\) charged
its \(L^2(\lambda)\) norm, and add any finite number of
groups of the following kind. For one group choose up to
\(b\) graphs \(z^{d_i}=t_i(w)\) with \(1\le d_i\le D\)
and \(t_i\) arbitrary disk algebra contractions. Let \(a_i\)
be the largest power of two at most \(D/d_i\), and put
\[
            d=\min(1,\min_i a_i|z^{d_i}-t_i(w)|),
            \qquad h(v)=\min(v,1/v),\quad h(0)=0 .
\]
For an empty list put \(d=1\). Take any finite array of
columns \(G_n\) indexed by dyadic integers \(n\ge1\) with
\[
 \begin{gathered}
   t^{MnDN+D\cdot(N+1)}G_n\in A_{\Gamma_N}^{m},\\
   \text{column of the group}=\sum_n G_n,\qquad
   \text{cost}=\left(\int\sum_n \frac{|G_n|^2}{h(nd)^\gamma}
                                           \,d\lambda\right)^{1/2}.
                                                               \tag{LB2}
 \end{gathered}
\]
This is the cancellation condition \(z^{MnD}w^D G_n
\in A_{\Gamma_N}^m\). A zero denominator requires zero
numerator almost everywhere there, with zero cost. Charge
the **sum** of all group costs and the ordinary cost.
The resulting column \(G\) is a sum. Its second norm is
bounded by \(C_\gamma\) times the cost by the geometric
sum bound on \(\sum h(nd)^\gamma\). Graphs, scales, the
number of groups and all coefficients may be chosen after
seeing the data and the law. Denote the infimum of
\(\|1-fG\|_{L^2(\lambda)}\) at total cost at most \(K\)
by \(b_K^{\rm loc}\).

Then
\[
 \boxed{\begin{aligned}
   \lim_{K\to\infty}\limsup_{N\to\infty}
      \sup_{F,\rho:\ \rho\,dm_2\in\mathcal P_z} b_K^{\rm loc}
        &= B_z,\\
   \lim_{K\to\infty}\limsup_{N\to\infty}
      \sup_{F,\rho:\ \int\rho\,dm_2=1} b_K^{\rm loc}
        &=\begin{cases}
           0 &\text{with a uniform full inverse},\\
           1 &\text{otherwise}.
           \end{cases}
 \end{aligned}}                                                \tag{LB3}
\]
The second supremum imposes no analytic moment condition.
For the first line the original semigroup columns are included,
so the upper bound follows from (3). In the second line a
uniform inverse restricts directly and the zero column gives
the upper bound 1. If \(B_z>0\), the lower bound in the
first line will even be proved on examples for which the
infimum at each fixed \(K\) has lower limit at least \(B_z\).
All budgets and all fixed constants are independent of the
degree of the parent.

## 2. A curve test resistant to the initial shifts

We prove a preparatory statement for either moment convention.
Let \(B\) be the limiting worst quadratic error for ordinary
columns over the corresponding torus probabilities. Then
\(B=B_z\) in the first convention, and \(B=1\) under failure
in the second. For the latter fact, a common quadratic
bound below 1 on **all** probabilities at fixed budget \(K\)
would give a uniform inverse. Indeed add a small penalty
\(\kappa\|G\|_2^2\) keeping the bound below 1 for the sum of
the squared error and penalty. Compactness of probabilities
and a finite subcover followed by convex minimax give one
column with this pointwise bound for each parent. The
penalty bounds the column and a geometric series completes
the inversion. Equivalently, for the minimax step take a
finite set of candidate columns covering the probabilities,
minimize over convex combinations of their scalar costs
and apply pointwise convexity to the columns.

Suppose \(B>0\). We can choose a sequence of curve data with
\(N=N_j\to\infty\) and \(L_j\to\infty\) such that, with
\(\mathcal H=\overline{A_{\Gamma_N}}^{L^2(\lambda)}\),
\[
       \inf_{\substack{J\in (zw)^{-D}\mathcal H^m\\
                       \|J\|_2\le L_j}}
                     \|1-fJ\|_2\longrightarrow B .              \tag{LB4}
\]
In the first convention they also have
\[
                    w^D\perp z\mathcal H .                      \tag{LB5}
\]
These data are chosen without seeing any graphs.

To prove this, at budget \(L_j=j\) first take a torus pair
\(F_*,\rho_*dm_2\) within \(1/j\) of the ordinary supremum
with \(\rho_*>0\) a trigonometric polynomial. This is possible
by the rotation argument in Theorem 1, also without the moment
condition. With this pair fixed, let \(N\to\infty\), put
\(E=D+1\), and use
\[
            F=F_*(z^E,w^E),\qquad \rho=\rho_*(z^E,w^E).
\]
These are admissible eventually by (LB1). The parent gap is
unchanged. Whenever \(a\ge1,\ c\ge -D\), an integral of
\(z^a w^c\rho\) on the curve can receive a contribution only
from the origin in the frequency lattice
\(\mathbb Z(N+1,-N)\): a nonzero vector has one coordinate
at most \(-N\), and the lifted degrees plus \(D\) are \(o(N)\).
That origin requires both indices divisible by \(E\), hence
\(c\ge0\). The first convention kills it by the original
moment hypothesis. This proves (LB5), and the same calculation
at \(a=c=0\) gives total mass one in either case.

To pass a moving shifted column to the torus, use the
product Fejér kernel of degree \(R=\lfloor N/2\rfloor\)
in the transfer proof of Theorem 1. All retained frequencies
of a monomial from the shifted space have both coordinates
at least \(-D\). Indeed aliasing by a nonzero lattice vector
would make one coordinate at least \(N-D>R\). The same is
true for the closure by the positive lower density bound.
Average the resulting polynomial over independent \(E\)-th
roots of unity. Only nonnegative multiples of \(E\) survive,
and the averaging cannot increase the quadratic norms of
the column or residual with respect to \(\rho\,dm_2\).
They now descend to the original torus data.

Here the transfer error still vanishes with the growing
power \(E\). With \(j\) fixed, \(\rho_*,F_*\) are uniformly
continuous and the kernel probability of either angular
increment exceeding \(\eta/E\) is \(O(E/(\eta R))\) for
each \(\eta>0\) by the Fejér kernel bound. The upper and
positive lower density bounds for this step depend only
on \(\rho_*\). Consequently both transfer errors \(a_R,e_R\)
of Theorem 1 vanish by first taking \(N\to\infty\) and
then \(\eta\downarrow0\). Jensen and rescaling therefore
give (LB4) from below on choosing \(N_j\) sufficiently large.
The upper bound follows from inclusion of ordinary columns
and the definition of their supremum. This proves (LB4).

There is a useful additional choice in (LB4). Let \(R_j^-\)
be the minimum residual for the shifted closed ball there.
We may require the existence of analytic polynomials \(x\)
of norm one on the curve, lifted from polynomials in the old
variables, with
\[
                     R_j^-= Bx+o_{L^2(\lambda)}(1).             \tag{LB6}
\]
Indeed before sending \(N\to\infty\), choose a feasible
**polynomial** ordinary column for \(F_*,\rho_*\) within
\(1/j\) of its minimum. Use approximation and rescaling.
Its pullback to the curve has the original norm for large
\(N\) by the frequency calculation. The residual norm tends
to the original one as \(N\to\infty\) at fixed \(j\), by
uniform polynomial approximation of \(F_*\) and the same
calculation. Choose a polynomial approximating this original
residual uniformly within \(1/j\), then normalize it to norm
one in the original law. Its pullback \(x\) has norm one
for large \(N\). The pulled-back feasible residual tends
to \(Bx\) in second norm along the diagonal. Since its norm
and that of \(R_j^-\) tend to the same limit, the nearest
point inequality gives (LB6). We may therefore ensure that
the extra density
\[
                      \rho'=\frac{|x|^2+j^{-1}}{1+j^{-1}}\rho
                                                               \tag{LB7}
\]
satisfies **all** degree and value bounds of the second
convention, including total mass one. Its old polynomial
is fixed before increasing \(N\) for this \(j\).

## 3. A common singular test

Suppose a uniform inverse fails. Write \(s=S_z\ge1,\ r=1/s\).
For \(s>1\) use (LB4)–(LB6) in the first convention, so
\(B=B_z=\sqrt{1-r^2}>0\) by the slice relation. For \(s=1\)
use the second convention, \(B=1\), and take \(x=1\) in
(LB6): the zero column is already asymptotically optimal.
In either case
\[
  \sup_{\substack{J\in(zw)^{-D}\mathcal H^m\\\|J\|_2\le1}}
         |\langle fJ,x\rangle|=o(1),\qquad
  \|M_f^*x\|+\|M_f^*z^D x\|+\|M_f^*w^D x\|=o(1).
                                                               \tag{LB8}
\]
Indeed the first left side with \(R_j^-\) in place of \(x\)
is at most \(1/L_j\) by the nearest point inequality applied
to all \(L_j J\) after scalar rotation. Use (LB6), then
restrict to the indicated shifted columns. All \(M_f^*\)
here act in the ordinary analytic closure.

Write \(u=(I-M_z M_z^*)x\). The definition of \(s\) gives
\(\liminf\|M_z^* x\|\ge r\) directly: use the slice residual
\(1-FG=zH_0\) with common column bound at each fixed slack
and \(\|H_0\|_\infty\le s+\epsilon\) in the adjoint equation.
When \(s>1\), the nearest point inequality
against the zero column gives
\(\Re\langle 1,R_j^-\rangle\ge\|R_j^-\|^2\), so
\(\liminf\Re\langle 1,x\rangle\ge B\).
Since \(1\perp z\mathcal H\), this forces
\(\|u\|\to B,\ u=B\,1+o(1)\). For \(s=1\) we have
\(u=o(1)\) by the lower bound on \(\|M_z^* x\|\).
Thus in both cases
\[
    \|M_z^* x\|\to r,\qquad
                  {\rm dist}(w^D u,(z\mathcal H)^\perp)=o(1).
                                                               \tag{LB9}
\]
The second assertion uses (LB5) for the first convention.

Apply [Extremal phase, (EA1)–(EA3)](2026-12-26-an-extremal-phase-at-all-graph-scales.md)
with \(\sigma=\lambda\) and \(\mu=|x|^2\lambda\). These
ordinary analytic spaces are the bidisk polynomial closures
on the curve. In the case \(s=1\) use \(H=1\). Indeed
\(Hx=(x-u)/r+o(1)\) still holds, and the proof of (EA3)
through (EA9) uses only this relation and the hypotheses on
\(\alpha(D)\), without using the law \(\nu\) in (EA1).
Use a common slowly increasing delay factor and a common
array \(p_n\) by (11) as in (EA2). The phase assertion yields
\[
          \int\sum_n h(nd)^\gamma |p_n\bar H-1|^2\,d\mu=o(1)
                                                               \tag{LB10}
\]
uniformly for the allowed lists. To change the power of
\(h\), discard the two tails \(nd<\eta,\ nd>1/\eta\) at
pointwise cost \(O_\gamma(\eta^\gamma)\) and use comparability
on the remaining compact interval. Also use
\(\int(1-|H|^2)d\mu=o(1)\). For an empty list take a
single graph \(t_i=0\) so \(d=1\).

## 4. A single budget and the lower bounds

For a group of cost at most one form the analytic column
\[
                       V=w^D\sum_n G_n p_n .
\]
It belongs to \(z A_{\Gamma_N}^m\) eventually by (EA2)
and the shift in (LB2). Also \(\|V\|_2\le C_\gamma\) by
pointwise Cauchy–Schwarz and the geometric sum bound.
For \(G=\sum G_n\), weighted Cauchy–Schwarz and (LB10) give
\[
     \langle fG,x\rangle
          =\langle fV,w^D Hx\rangle+o(1)
          =r^{-1}\langle fV,w^D x\rangle+o(1)=o(1).
                                                               \tag{LB11}
\]
The first error is at most the square root of (LB10).
The second uses (LB9) and \(fV\in z\mathcal H\), and the
last uses (LB8). The estimates are uniform over all unit
cost groups. The ordinary unit cost term follows directly
from (LB8). Thus for their sum at cost at most \(K\) the
error is at most \(K o(1)\), **irrespective of how many
groups are used**. The conclusion for the first line of
(LB3) now follows from testing against \(x\), since
\(\liminf\Re\langle1,x\rangle\ge B_z\) in the case \(s>1\).
For \(s=1\) its lower bound is automatic.

For the second line under failure with \(s=1\), use the
law just constructed and \(x=1\) in (LB11). For \(s>1\)
use (LB7) as the new law. If a column has cost \(K\)
in that law, the column \(xG\), with each term multiplied
by the same polynomial \(x\), has cost at most
\(\sqrt{1+j^{-1}}K\) in the original law and has every
required cancellation. Therefore
\[
   \int fG\,d\mu=\langle f(xG),x\rangle=o(1),\qquad
   \|1-fG\|_{L^2(\rho'dm)}\ge(1+j^{-1})^{-1/2}|1-o(1)|.
\]
This proves the second line. No assumption that the modified
law has the slice moments is made.

## 5. Scope of the reduction

In particular, in the second line even one fixed budget and
a common error strictly below one for all sufficiently large
\(N\) imply the full uniform inverse. In the first line budgets
at every positive tolerance are required to obtain \(B_z=0\).
When the left side is zero the proof gives no rate for
recovering a column with all the original frequencies.

The result does not allow arbitrary negative shifts on the
whole curve. To see one limitation, for \(D\ge N\) the
group with \(d=1,\ n=1\) permits all ordinary analytic disk
columns since the forward shift exceeds the conductor
\(N(N-1)\). A disk inverse then solves this enlarged test
directly. The proof used (LB1) to retain both the original
approximation obstruction and the density restrictions.
The case of general concentrated tests in (3) is still open.

As a check on the shifted frequency calculation, the alias
inequalities and root divisibility were tested for 1,183
pairs \(8\le N\le85,\ 1\le D\le\lfloor N/3\rfloor\).
Sampled lifted mixed frequencies within the degree cutoff
also gave no exceptions to (LB5). The transfer proof uses
the exact lattice inequalities rather than sampling.

