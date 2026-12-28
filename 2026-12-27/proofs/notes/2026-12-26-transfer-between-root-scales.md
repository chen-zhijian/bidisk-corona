# Passing from a narrow neighborhood to a smaller target

26 December 2026. Working proof. References are
[(ST1)–(ST8)](2026-12-26-scaled-tuple-approximation.md)
and Appendix A of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
All laws here have first marginal Haar. They need not be in
\(\mathcal P_z\) unless this is specified separately.

## 1. A statement that can be iterated

Let a family consist of pairs \((\nu,\alpha)\), with
\(0<\alpha\le1\). Say the family satisfies the following
estimate for all fixed \(m,\delta,A\) and \(\varepsilon>0\).
For every bidisk algebra row \(F\) with
\(\delta\le|F|\le1\) on the closed bidisk, and every target
\(h\) polynomial in \(w\) with bounded analytic coefficients
in \(z\), assume
\[
        \|h\|_\infty\le2,\qquad e(h):=
            \int(|h|^2+|h|^4)\,dm_2\le A\alpha.
\]
There is an analytic \(L^2(\nu)\) column \(G\) with
\[
             \|G\|_{L^2(\nu)}\le C_\varepsilon,\qquad
                     \|h-FG\|_{L^2(\nu)}\le\varepsilon .          \tag{TR1}
\]
Here analytic means in the closure of the bidisk algebra.
The constants in (TR1) are uniform over the family, rows
and targets, with the fixed parameters above. There is no
limit on the target degree. In particular \(\alpha=1,\ A=2\)
allows \(h=1\). In the proof each target used as a multiplier
has boundary values in \(w\) defined by its polynomial on a
common full set of \(z\)'s. Such bounded multipliers preserve
the analytic closure: first apply them to algebra functions
and approximate each coefficient, then use boundedness.

For each member \((\nu,\alpha)\) suppose there are integers
\(1\le D\le R\le T\) with
\[
                  \alpha\le C_0 D/R
\]
and an auxiliary conditional atom law \(\lambda\) on the
\(D\) roots of a monic analytic polynomial as in Section 2
of (ST2). Its masses need only satisfy (ST2) with \(R\) cells
and a common function \(\eta\). Suppose one can couple
\((z,w)\) of law \(\nu\) with \((z,v)\) of law \(\lambda\)
using the same \(z\), so that
\[
        \Pr\{T\,{\rm dist}_{\mathbb T}(w,v)>B\}
                   \le \tau(B),\qquad \tau(B)\longrightarrow0 .   \tag{TR2}
\]
Distance is shortest angular distance in radians.
Then
\[
 \boxed{\quad
      \text{(TR1) for the family }(\nu,D/T)
        \ \Longrightarrow\ \text{(TR1) for }(\nu,\alpha).
            \quad}                                               \tag{TR3}
\]
Uniformity may depend on \(\eta,\tau,C_0\). No uniformity
in the number of uses of (TR3) is asserted.

## 2. A bounded degree approximation before the transfer

For \(n\ge1\), let \(T_n\) denote a fixed smooth cutoff in
\(w\), equal to one at indices from 0 to \(n\), zero at and
above \(2n\), of bounded convolution norm as in (ST1).
Put \(F_n=T_nF,\ h_n=T_nh\). The differences are divisible
by \(w^n\), with uniformly bounded quotients on the boundary
and hence inside. In particular
\[
   \mathcal F_n=(F_n,w^n)
   \quad\text{has a closed-bidisk lower bound }c_\delta>0
              \text{ and upper bound }C .                       \tag{TR4}
\]
For \(|w|^n\) small use the estimate
\(|F-F_n|\le C|w|^n\) and the parent gap, elsewhere use
the last component. Also \(e(h_n)\le C e(h)\), by the
ordinary \(L^2,L^4\) convolution bounds.

Assume \(n\ge R\). Apply (ST5) after fixed rescalings of
the row and target, with tolerance small enough in terms
of the prescribed \(\varepsilon\). Its hypothesis follows
from \(e(h_n)\le C A C_0D/R\). We obtain \(U,V\) polynomial
in \(w\) with bounded analytic coefficients in \(z\) and
\[
 \begin{split}
    E &= h_n-F_n U-w^n V,\qquad \|E\|_{L^2(\lambda)}
                                                   \le\varepsilon/4,\\
    \|U\|_\infty+\|V\|_\infty+\|E\|_\infty&\le K,\qquad
                        \deg_w E\le K n.                        \tag{TR5}
 \end{split}
\]
The number \(K\ge1\) is independent of \(n,T,R,D\). Write
\[
      h-FU=E+w^n b,\qquad
            b=V+(h-h_n)/w^n+(F_n-F)U/w^n .
\]
The bounded multiplier \(b\) on the analytic closure has
norm at most \(K_1=C(1+K)\) by the same divisibilities.
For the term involving \(F_n-F\) use the algebra quotient
times the bounded polynomial \(U\). Thus it remains to divide
a single power, up to accuracy depending on \(K_1,\varepsilon\).

## 3. A polynomial small in product measure

Write the \(D\) roots of the auxiliary polynomial at a good
\(z\) as \(\lambda_i\). For any \(J\ge1\) use the function
of the independent disk variable \(x\)
\[
       B_J(z,x)=\prod_{i=1}^D
           \frac{J(1-\lambda_i x)}{1+J(1-\lambda_i x)} .
\]
It is bounded by one in the disk and its Taylor coefficients
in \(x\) are bounded analytic in \(z\), by symmetry and the
interior root bound. On \(|w|=1\),
\[
   |B_J(z,\bar w)|\le J\,{\rm dist}_{\mathbb T}(w,\lambda_i)
                       \quad\text{for every }i,\qquad
   \int |1-B_J(z,\bar w)|^2\,dm_w
       \le 2\big(1-(J/(J+1))^D\big)\le 2D/J .
\]
Convolve \(1-B_J(z,\bar w)\) with a nonnegative normalized
squared Fejér kernel of degree at most \(n\) and first
absolute angular moment at most \(C/n\). Call the result
\(A_n\). This can be done also for small \(n\) by increasing
the absolute constant. Now
\[
    H=w^n A_n,\qquad \deg_w H\le n,\quad
    \|H\|_\infty\le2,\quad e(H)\le10D/J,\quad
   |w^n-H|\le J\big({\rm dist}_{\mathbb T}(w,v)+C/n\big)         \tag{TR6}
\]
whenever \(v\) is one of the roots at \(z\). Indeed \(A_n\)
has frequencies from \(-n\) to zero, and the last bound
uses the positive kernel and just the factor for \(v\).
Thus \(H\) is an allowed analytic target. No lower bound on
the separation of the roots is required.

## 4. Order of choices

Take \(\varepsilon\le1\). First determine \(K,K_1\) in (TR5)
and set \(\gamma=\varepsilon/(8K_1)\).
Choose \(B\ge1\) so large that \(2K\sqrt{\tau(B)}\le
\varepsilon/8\) and \(3\sqrt{\tau(B)}\le\gamma\).
Choose \(0<c\le1/2\) small enough that
\(K^2 c B\le\varepsilon/8\).
Set \(n=\lfloor cT\rfloor\). If \(n\ge R\), Bernstein,
(TR2) and (TR5) yield
\[
              \|E\|_{L^2(\nu)}
                  \le\varepsilon/4+K^2 nB/T+2K\sqrt{\tau(B)}
                  \le\varepsilon/2.
\]
Choose \(0<c'\le1\) so that \(c'(cB+C)\le\gamma\), using
the constant in (TR6), and put \(J=c'n\) if this is at
least one. Then (TR6) gives
\(\|w^n-H\|_{L^2(\nu)}\le 2\gamma\), since on the exceptional
set the difference is at most 3. Also
\(e(H)\le20D/(c'cT)\), since \(n\ge cT/2\). Use (TR1) at
\(\alpha'=D/T\) for this fixed larger energy coefficient
and tolerance \(\gamma\) to find \(Y\) with
\(\|w^n-FY\|_{L^2(\nu)}\le3\gamma\).
Then \(U+bY\) has bounded norm in the analytic closure and
error at most \(\varepsilon/2+3K_1\gamma<\varepsilon\).

If \(n<R\) or \(c'n<1\), then \(T/R\) is bounded by a
constant depending only on the choices \(c,c'\). Hence
\(\alpha\le C_0(T/R)D/T\), and (TR1) for the smaller
parameter applies directly to the original target with
a fixed larger energy coefficient. This completes (TR3).
In particular the choices of \(n/T\) and \(J/n\) never have
to be made before the constants in the low-degree estimate
are known.

## 5. Two ways to finish the iteration

### A. A density with a uniform tail at its own scale

If \(\nu=\rho\,dm_2\) and
\[
          \sup\int_{\{\alpha\rho>M\}} \rho\,dm_2
                          \longrightarrow 0\quad(M\to\infty),   \tag{TR7}
\]
then (TR1) holds. Apply (ST1) with \(e\le A\alpha\).
The integral of the squared error against \(\nu\) is
at most \(M A\xi^2\) on the good set and at most a fixed
constant times the displayed tail on the bad set. First
choose \(M\), then \(\xi\). The bounded analytic column is
in the analytic closure by radial convergence and dominated
convergence under this absolutely continuous law.

### B. A law on the semigroup curve

For \((z,w)=(x^N,x^{N+1})\), \(N\ge2\), put \(p_I(z)=\nu_z(I)\)
on the \(N\) equal cells, and assume
\[
  \sup \int\sum_{I:\,\alpha N p_I>M}p_I\,dm(z)
                         \longrightarrow0\quad(M\to\infty).     \tag{TR8}
\]
Use a fixed-frequency correction. Take \(P\) from (ST1) for the **original** \(F,h\), with no
degree bound, and a smooth cutoff \(T_N\) as above. Let
\(E=T_N(h-FP)\), \(U=T_N P\). Then exactly
\[
             h-FU=E+w^N b,\qquad \|b\|_\infty\le C_\xi .
\]
Both \(E,U\) are polynomials in \(w\) of degree at most \(2N\)
with bounded analytic coefficients of \(z\). The quotient
\(b\) is a bounded multiplier on the analytic closure. To
see this, split \(h,F\) at \(2N\), taking their finite
Taylor polynomials, which for fixed \(N\) have bounded
coefficients. The remaining tails divided by \(w^N\) are
products of powers of \(w\) with a polynomial in \(w\)
for \(h\), and with an algebra function for \(F\); the
polynomial part of the numerator has zero Taylor terms
below \(N\). The stated bound follows directly from the
boundary identity. Bernstein gives
\[
     N^{-1}\int\sum_I\sup_I |E|^2\,dm(z)
                         \le C\|E\|_2^2\le C A\xi^2\alpha ,
                     \qquad \|E\|_\infty\le C.
\]
Use (TR8) as in (TR7), bounding the small part by
\(CM A\xi^2\). On the curve \(w^N=x^{N(N+1)}\), above
the conductor \(N(N-1)\). A disk algebra inverse of
\(F(x^N,x^{N+1})\) of cost \(C_{m,\delta}\), multiplied
by \(w^N\), belongs to the semigroup algebra and divides
this power. Add its product with \(b\) to \(U\). This proves
(TR1) by correcting the high part exactly, with no use
of (11).

## 6. Scope

Take any fixed finite number of links with parameters
\(\alpha_0=1,\ \alpha_{j+1}=D_j/T_j,\ \alpha_j\le C_0D_j/R_j\)
satisfying (ST2), (TR2). The reference laws at all levels
are coupled to the original \(\nu\); they need not be nested
or have compatible analytic labels. If (TR7) or (TR8) holds
at the last parameter, iteration gives (TR1) at target 1
with a single budget depending on the fixed parameters and
tail moduli, independent of all the degrees, locations, row,
individual weights and semigroup order. Algebra approximation
with one unit of norm slack gives the assertion for \(b_K\).
For (3) restrict this final approximation to the curve. The
row gap was always imposed on the original bidisk, with
(TR4) supplying its own lower bound.

No estimate here is uniform in the number of levels. Existence
of such a family of links with bounded length and fixed tail
moduli for every (3) law remains unproved.
