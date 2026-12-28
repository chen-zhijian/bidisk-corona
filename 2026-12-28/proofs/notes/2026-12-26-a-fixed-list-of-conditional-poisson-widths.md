# A fixed list of conditional Poisson widths

26 December 2026. Approximation. Final investigation
before the requested research pause. This is a working
proof, subject to review. It combines the finite matrix
selection of (PB2) with a correction preserving each
frozen inverse fiber. It requires a fixed bound on the
number of different widths and on the conditional list
length, with no ratio condition on those widths.

## 1. Statement

Write \(A=A(\mathbb D^2)\). Let \(\mu\) be a probability
on the two circles with arbitrary first marginal.
Conditionally at each first coordinate use a mixture
of at most \(d\) probabilities, each either a point
mass or a Poisson probability centered at a circle
point, with radius \(1-1/T\), where \(T\) belongs to
one fixed list of at most \(q\) numbers in \([1,\infty)\).
All centers, weights, and selections from the list
can be measurable functions of the first coordinate.
For \(F\in A^{1\times m}\) with \(\delta\le|F|\le1\)
throughout the closed bidisk and \(0<\epsilon<1\)
there is a column with
\[
        G\in A^m,\qquad \|G\|_\infty\le K,\qquad
                  \|1-FG\|_{L^2(\mu)}\le\epsilon,               \tag{CW1}
\]
where \(K=K(m,\delta,d,q,\epsilon)\), independent of
the numbers in the list. We do not give a polynomial
dependence on \(q\). The same assertion follows for
dominated measures, adjusting for the dominating constant.

## 2. A finite dictionary and its images under the row

For every small \(\theta>0\) there are constants
\(B=B(m,\delta,q)\), \(L=L(m,\delta,q,\theta)\) such that
for any \(\beta>0\) there is a finite list of columns
\(V_i\in A^m\) with the properties below.
\[
 \begin{gathered}
 \|F V_i\|_\infty\le1,\quad\|V_i\|_\infty\le L,\qquad
 \forall t\in\overline{\mathbb D}\quad\exists r:\quad
       \|1-B F(t,\cdot)V_r(t,\cdot)\|_\infty\le\beta .          \tag{CW2}
 \end{gathered}
\]
At almost every first boundary point \(\zeta\) there
is a subspace of dimension \(\le D_0=d(q+2)\) in which
every \(F V_i\) has an approximant within \(\theta\)
in conditional second norm. For this statement keep the
mixture label, so the space is a weighted direct sum of
the spaces on the individual components. Actual functions
of \(w\) have the original norm when repeated on those
labels. Neither the rank nor the bound \(B\) depends
on the accuracy \(\theta\).

Begin with the finite normalized-cover argument of
[A polynomial budget](2026-12-26-a-polynomial-budget-for-conditional-points.md),
Section 2, using unnormalized frozen inverses \(U_i\)
of norm \(\le M_0=M_0(m,\delta)\) constant in \(z\).
Make the initial errors at the respective fibers as small
as desired. The number of columns is unrestricted.

In decreasing order of \(T\), update every \(U_i\) by
(UL3) of
[Uniform local errors](2026-12-26-uniform-local-errors-for-a-delayed-target.md),
using the **same** \(Y\) in a given step. Here \(n=\lfloor cT\rfloor\)
for a small fixed \(c>0\). The fiber supremum of each
residual increases by a factor at most \(C_*\ge1\)
per step. Hence their global supremum is at most
\(B_0=C_*^q(1+M_0)\), independent of all accuracies.
The final columns have norm bounded by a constant depending
on \(M_0,B_0,q\) and the budget \(M\) in (UL1). Use
\(B=1+B_0\) and divide the final columns by \(B\) to get
\(V_i\). The initial cover can enforce errors
\(\beta/C_*^q\) at the selected fibers. This proves (CW2).

Here are the dimension and error checks, prior to division
by \(B\). At a component of parameter \(T'\ge T\),
the low term \(P_n r_i\) of (UL3) differs from its value
at the center by at most \(C B_0\min(1,n|t|)\) at angular
distance \(|t|\), by Bernstein, with zero variation
if \(n=0\). In conditional second norm this costs
\(\le C B_0\sqrt{n/T'}\le C B_0\sqrt c\).
Indeed integrate \(\min(1,n^2 t^2)J_{T'}(e^{it})\)
below and above \(1/n\). At the step \(T'=T\), (UL2)
bounds the remaining term by \(C B_0 c^{-1/2}M^{-2}\),
using \(p=4\) and \(n+1>cT\). All the updated residuals
therefore lie within
\(C B_0(\sqrt c+c^{-1/2}M^{-2})\) of the constants
on that component.

At any later step on an already treated component, put
\(b_*=R w^{-n}\) from (UL3). If the previous residuals
were within \(e\) of a common subspace \(W\), then the
new ones are within
\[
               C e+C B_0\sqrt c
        \quad\text{of}\quad b_* W+\operatorname{span}\{1-b_*\}.
\]
This follows from \(r'_i=b_* r_i+(1-b_*)P_n r_i\)
and the low-term bound just proved. It adds at most one
dimension. A point mass requires just one dimension at
the end. Include the constant to pass from the residual
to \(F V_i\), and sum the dimensions over the \(d\)
components. Since \(q\) is fixed, choose \(c\) small
and then \(M\) large to obtain the required \(\theta\).
The subspaces may use different approximants on different
labels. No holomorphic dependence of the approximants
is needed.

## 3. Using the dictionary in the determinant argument

For completeness the change of normalization needed
because \(L\) can be large is specified here. If (CW1)
fails for arbitrarily large budgets, take a sequence
of such failures and separate as in (PB1). There are
\(Y_0=y\mu,\ \|y\|_{L^2(\mu)}\le1\), and a row measure
\(D\) of variation tending to zero with
\(\Re\int dY_0\ge\epsilon/2\) and \(F Y_0-D\) annihilating
all algebra columns. The singular part of the first
projection contributes \(o(1)\) to the mean by Section 2
of (PB2). Denote the first absolutely continuous marginal
of \(\mu\) by \(\rho\,dm\), and the conditional row
measure including density of the absolutely continuous
part of \(D\) by \(D_\zeta\). Use the outer function of
boundary modulus
\[
        1+\rho(\zeta)\|y\|_{L^2(\mu_\zeta)}
                   +(L/\xi)\|D_\zeta\| ,
\]
taking \(L\ge1\). Its first norm is at most \(2+o(1)\)
for each fixed choice of parameters. Form the analytic
functions \(\mathcal L(G)\) using (PB3), and set
\[
    v_i=\mathcal L(V_i),\qquad H_{ij}=\mathcal L(V_i(FV_j)).
\]
All entries vanish at zero and have modulus \(\le1\) by
the chosen outer majorant when \(\xi\le1\). The defect
of symmetry is at most \(2\xi\). Moreover
\(\|\mathcal L(G)\|_\infty\le(1+\xi/L)\|G\|_\infty\)
for general columns. Freeze all factors at \(t\).
Taking \(\beta\le\xi/(2L)\) gives
\(|v_i-B H_{ir}|\le\xi\). Thus (PB4)–(PB5) hold with
\(B\) in place of \(M\) there, and boundary target
\(\rho\int y\,d\mu_\zeta/O\). These constants are
independent of \(L\).

In (PB6) take \(k=2D_0\). At the boundary replace the
factor \(F V_j\) in the \(Y_0\) part of each entry by the
approximant of Section 2, and omit the \(D\) part.
The resulting matrix has rank at most \(D_0\), since the
\(i\)-th row consists of the same linear functional of
those approximants. Its entrywise error is at most
\(\theta+\xi\) by conditional Cauchy–Schwarz and the
outer majorant. Each determinant of size \(k\) is at most
\[
           2^k k! 2^k (\theta+\xi)^{D_0}
\]
when \(\theta+\xi\le1\), by column expansion, since a
nonzero term requires at least \(D_0\) error columns.
The maximum principle transfers the bound to the disk.

Choose first \(s\le1/(2D_0)\) small enough that
\(3 C_B s D_0\log(eD_0/s)<\epsilon/4\) in the last
estimate of (PB8), using only \(B\) and the fixed rank.
Then choose \(\theta,\xi\) small enough that the last
determinant bound is at most \((s/2)^k\) and
\(\xi\le(s/100)^2\). Only now fix \(L,\beta\), and let
the original budgets tend to infinity. The comparisons
(PB7)–(PB8) give
\(\Re\int dY_0\le 3 C_B s D_0\log(e D_0/s)+o(1)\),
a contradiction. This proves (CW1).

The determinant proof does not provide control as the
number of widths grows. The bound on the residual during
the updates can grow geometrically with that number.
This is a separate limitation from the local count in
(DA1). The unrestricted weighted problem and the strict
endpoint are not settled here.
