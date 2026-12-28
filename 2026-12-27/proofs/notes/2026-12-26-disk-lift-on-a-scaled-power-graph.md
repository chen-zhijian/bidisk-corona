# A disk lift with one loss on a scaled power graph

26 December 2026. Use [One nilpotent contraction and a scaled power](2026-12-26-one-nilpotent-and-a-scaled-power.md)
and \(0<\eta<1,\ h\ge1,\ \rho=\eta^{1/h}\). The graph
\((z,w)=(\rho t,t^h)\) has defining equation \(z^h=\eta w\)
in the closed bidisk. We give a linear extension operator
from the disk algebra to the bidisk algebra, with bounds uniform
over \(h\), also for matrix-valued data. The reciprocal loss is
necessary for the extension of arbitrary data. It remains to
improve the cost for solutions of the corona equation with
the gap on a parent row.

## 1. A positive kernel with an exact cancellation

For \(0\le j\le h\) put
\[
       p_j=\frac{\rho^j-\eta^2\rho^{-j}}{1-\eta^2},\qquad
       P(z)=\sum_{|k|<h}p_{|k|}z^k .
\]
Extend \(p_j\) by zero after \(h\). The sequence is convex
and decreasing from one to zero, by
\(p_j=\sinh((h-j)\log(1/\rho))/\sinh(h\log(1/\rho))\)
in the displayed range. Hence \(P\ge0\) on the circle:
it is the sum of the normalized Fejér kernels of orders
\(k+1\), with coefficients \((k+1)(p_k-2p_{k+1}+p_{k+2})\)
for \(0\le k<h\), using kernel coefficients
\((1-|j|/(k+1))_+\). Its mean is one. We use the identity
\[
                  p_j+\eta^{-1}p_{h-j}=\rho^{-j}
                                  \quad(0\le j<h).              \tag{GL1}
\]

For \(g\) in the disk algebra and \(|z|=|w|=1\), define
\[
    C(z)=\sum_{j<h,\ j\ge0}p_j g_j z^j,\qquad
    Q(z,w)=\frac1h\sum_{u^h=w} P(z\bar u)g(u),
                \qquad g_j=[t^j]g .
\]
Then \(\|C\|_\infty,\|Q\|_\infty\le\|g\|_\infty\) by
positivity and by the absence of nonzero multiples of \(h\)
in the support of \(P\). The first expression is a convolution
on the circle. The second has powers of \(z\) from \(1-h\)
to \(h-1\). Its \(w\)-frequencies are nonnegative and the
constant term in \(w\) is \(C(z)\), by averaging monomials
and then by uniform approximation. Thus
\[
 \begin{split}
       H(z,w)&=z^h(Q(z,w)-C(z))/w,\\
       \mathcal L_{\eta,h}g&=C+\eta^{-1}H,\\
       \|\mathcal L_{\eta,h}g\|_\infty
                &\le (1+2/\eta)\|g\|_\infty,\qquad
       (\mathcal L_{\eta,h}g)(\rho t,t^h)=g(t).                \tag{GL2}
 \end{split}
\]
Indeed \(H\) is analytic in both variables, a polynomial in \(z\)
of degrees from 1 through \(2h-1\). For \(g(t)=t^{lh+j}\),
\(l\ge0,\ 0\le j<h\), the two possible terms in \(Q\) are
\(p_j z^j w^l\) and \(p_{h-j}z^{j-h} w^{l+1}\), with
the second zero at \(j=0\). For \(l=0\) the first term is
\(C\), and otherwise \(C=0\). In either case restriction
of the lift to the graph gives
\(\rho^j(p_j+\eta^{-1}p_{h-j})t^{lh+j}\), as required.
All estimates used ordinary norm convexity and hold for any
finite matrix size.

For arbitrary data take \(g(t)=t^{h-1}\).
The coefficient \([z^{h-1}w^0]\) of **every** extension is
\(\rho^{1-h}\). Consequently no bound \(o(\eta^{-1})\)
uniform over \(h\) can hold for all disk data, even allowing
nonlinear choices. This computation alone says nothing about
optimal solutions for the restricted parent row.

## 2. The threshold for the parent problem

For a parent \(F\) let \(L_{h,\eta}(F)\) be the infimum of
the uniform algebra norms of columns \(G\) with \(FG=1\)
on the graph. Write \(D=D(m,\delta)\) for a disk algebra
corona bound. The disk theorem on \((\rho t,t^h)\) and (GL2)
give
\[
    \frac1{D(1+2/\eta)}
          \le \frac1{L_{h,\eta}(F)}
          \le c_{h,\eta}(F).                                   \tag{GL3}
\]
For the second inequality any \(T\) in (SP1) satisfies
\(F(T,T^h/\eta)G(T,T^h/\eta)=I\) by evaluating the disk
identity formally at the nilpotent \(T/\rho\). Its norm
need not be at most one. Formal Taylor calculus is sufficient
because only a finite number of coefficients occur.
The norm of the column so substituted is at most the bidisk
norm by the two-contraction calculation of that note.

Put \(L(\eta)=\sup_{F,h}L_{h,\eta}(F)\) with any fixed
nonempty class of parent rows. Then
\[
 \boxed{\quad\sup_F K(F)<\infty
         \quad\Longleftrightarrow\quad
         \eta L(\eta)<1\text{ for some }0<\eta<1 .\quad}       \tag{GL4}
\]
Use (SP5) and (GL3) in the difficult direction. Quantitatively
the uniform inverse cost is then at most
\(L(\eta)/(1-\eta L(\eta))\).
Conversely one can restrict every bidisk solution.
In case of failure one must therefore have
\[
          1\le\eta L(\eta)\le (2+\eta)D
                  \quad\text{at every }0<\eta<1 .
\]
The estimates are simultaneous in degrees, data and matrix
sizes. Nothing in (GL2) gives the strict inequality in (GL4).
For example an arbitrary bounded disk inverse is not known to
avoid the expensive coefficients of the lift.

## 3. A smaller correction is sufficient

The leading loss in (GL2) can be limited to the \(z\)-powers
below \(h\). Suppose \(g\) is a disk inverse of the restricted
row of norm \(\le M\), and write
\[
     g(t)=\sum_{j=0}^{h-1}t^j b_j(t^h),\qquad
     H_-(z,w)=\sum_{j=1}^{h-1} p_{h-j} z^j b_j(w).
\]
The \(b_j\) are in the disk algebra by finite rotation averages,
removal of the power \(t^j\) and passage to \(t^h\).
The monomial calculation gives
\[
     H= H_-+z^h H_+,\qquad
     H_+=\sum_{j=0}^{h-1}p_j z^j\,\frac{b_j(w)-b_j(0)}{w}.       \tag{GL5}
\]
One may replace \(\eta^{-1}z^h H_+\) by \(w H_+\) on the
graph. Even if \(H_+\) is not estimated separately, its
norm is at most \(2M+\|H_-\|_\infty\) by (GL2) for \(H\).
It follows that the graph inverse cost is at most
\[
                  3M+(1+\eta^{-1})\|H_-\|_\infty .             \tag{GL6}
\]
Thus a **uniform** choice, for some fixed \(\eta\), with
\(3\eta M+(1+\eta)\|H_-\|_\infty\) bounded strictly below
one suffices for full division. This last test is sufficient
only. The expression \(H_-\) uses a one-sided cut at the end
of a block, for which no small bound has been proved here.

## 4. Finite checks

Checked (GL1) and positivity on a 2333-point circle grid for
\(h=1,2,3,8,27,129\) and
\(\eta=0.001,0.13,0.4,0.92,0.9999999\).
Also tested (SP3) and (SP4) with 50 random contractive polynomials
of degrees below \(h=1,2,3,5,8\) whose coefficient matrices were
strictly upper triangular of order three. For the 150 compressions
at \(\eta=0.01,0.33,0.9\), the projection loss divided by
\(\eta\) was below 0.796 and both adjoint invariance errors and
the scaled power identity residual were below \(4\cdot10^{-15}\).
These checks concern the finite operations, not uniform solvability.

