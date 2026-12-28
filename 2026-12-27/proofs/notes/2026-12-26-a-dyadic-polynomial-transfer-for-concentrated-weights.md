# A dyadic polynomial transfer for concentrated weights

26 December 2026. Both tracks. New unconditional conclusions
include exact weighted Hilbert division for the real parts
in Section 3 with one budget for a fixed relative degree,
including arbitrarily concentrated densities. This is the
analytic real-part factor of (EF1), with an extra restriction
on its Schur parameter. Section 4 specifies the limitation for (3).

Use \(A=A(\mathbb D^2)\) with the boundary supremum norm.
For a finite positive measure \(\sigma\) on the distinguished
boundary let \(H_\sigma\) denote the analytic closure in
\(L^2(\sigma)\). Use a row \(F\in A^{1\times m}\) with
\(\delta\le |F|\le1\) on the full closed bidisk.

## 1. A positive resolution of the identity

For \(0<x\le1,\ \theta=\arcsin\sqrt x\) and \(k=1,2,4,\ldots\)
put
\[
 p_k(x)=\frac{\sin^2(k\theta)}{k\sin^2\theta},\qquad
 a_k(x)=x p_k(x)^2 .
\]
Then \(p_k\) is a real polynomial of degree at most \(k-1\).
Indeed \(p_1=1\), and \(p_{2k}=2p_k(1-kxp_k)\).
One has
\[
  \sum_{k}a_k(x)=1,\qquad
  \sum_k k a_k(x)\le 4/\sqrt x .                               \tag{DP1}
\]
For the first relation, telescope
\(a_k=p_k/k-p_{2k}/(2k)\). For the second use
\(0\le p_k\le\min(k,1/(kx))\).
Up to \(x^{-1/2}\), sum \(x k^3\) with ratio eight.
Beyond that threshold sum \(1/(kx)\) with ratio one half.
Both series in (DP1) converge uniformly away from zero.

## 2. A transfer with one analytic product condition

Suppose \(D\) is continuous, \(0<D\le1\), and
\[
 g,1/g\in A,\quad v\in A,\quad |v|\le1,\quad vD\in A,
 \qquad |1-v|\le M|g|,\quad Q=D/|g|^2 .                         \tag{DP2}
\]
All boundary conditions are on the distinguished boundary.
Here and below membership in \(A\) for a boundary function
means it is the restriction of an algebra element.
There are countable lists \(b_j,f_j\in A\) satisfying
\[
 \sum_j b_j f_j=1,\qquad
 Q\sum_j|b_j|^2\le 1+8M,\qquad
 \sum_j|f_j|^2\le Q+8M.                                       \tag{DP3}
\]
The sums converge uniformly for each fixed input.
The constants are independent of the minimum of \(D\),
the norms of \(g,1/g\) and any degree.

Take the dyadic terms
\[
    b_k=g v^{k-1}p_k(D),\qquad
    f_k=v^k D p_k(D)/g .
\]
These are analytic because \(v^l D^i=v^{l-i}(vD)^i\)
for \(0\le i\le l\). The sums in the two inequalities
over these terms are at most \(1\) and \(Q\) respectively.
By (DP1) the analytic remainder
\[
    R=1-\sum_k b_k f_k=\sum_k a_k(D)(1-v^{2k-1})
\]
has
\[
   |R|\le 8\,|1-v|/\sqrt D,\qquad
                 \sqrt Q\,|R|\le 8M.                           \tag{DP4}
\]
For \(M>0\) add \(b_*=R/\sqrt{8M}, f_*=\sqrt{8M}\).
For \(M=0\) no extra term is needed. This proves (DP3).
The approximation by an analytic sum is useful here because
the error itself has the required multiplier estimate.

For any probability \(\sigma\) and \(\int Q\,d\sigma=1\)
the analogue of (LT1) with base \(\sigma\) satisfies
\[
              \mathcal L_\sigma(Q)\ge(1+8M)^{-2}.              \tag{DP5}
\]
Indeed integrate the first identity of (DP3) and pair
the analytic projections of \(Q\bar b_j\) with \(f_j\).
Cauchy–Schwarz gives the claim after dividing the \(b\) list
by \(\sqrt{1+8M}\) and passing from finite sublists to the limit.

Suppose the base space permits division of **every**
\(h\in H_\sigma\) as \(FY=h\), \(Y\in H_\sigma^m\),
\(\|Y\|_\sigma\le K\|h\|_\sigma\). Then for every \(h\in H_\sigma\)
there exists \(G\in H_{Q\sigma}^m\) with
\[
 FG=h,\qquad
 \|G\|_{Q\sigma}^2\le
   K^2(1+8M)\int (Q+8M)|h|^2\,d\sigma .                         \tag{DP6}
\]
In fact divide all \(f_j h\) in the base, obtaining \(Y_j\),
and sum \(b_jY_j\). Pointwise Cauchy–Schwarz gives convergence
in the target norm using the square summability of \(Y_j\).
Multiplication by \(F\) is bounded, and the first relation in
(DP3) identifies the target. The two analytic closures
coincide as sets for each positive continuous \(Q\), without
assuming uniform equivalence of their norms.
If \(Q\ge1\), the new division constant on the entire
weighted space is at most \(K(1+8M)\). This last assertion
iterates for products, with cost the product of the factors.
If \(\sigma\) is a probability and \(\int Q\,d\sigma=1\),
the same constant works for \(h=1\) with no lower bound on \(Q\).
For the corresponding algebra approximation errors take a
slightly larger budget, or use approximation with rescaling.

## 3. Real parts with a relative degree bound

Let \(u\in A,\ \|u\|_\infty<1,\ u(0)=0\), and put
\[
 q=\Re\frac{1+u}{1-u}=\frac{1-|u|^2}{|1-u|^2}.
\]
For the target 1, if some integer \(a\ge1\) satisfies
\(u^a|u|^2\in A\), use \(D=1-|u|^2,\ g=1-u,\ v=u^a\).
This gives \(Q=q,\ M=a\) in (DP2).
For division of arbitrary inputs with the Haar norm also
controlled, assume \(u^a\bar u\in A\). Use instead
\[
      D=\Re(1-u)/2,\quad g=(1-u)/2,\quad
      v=u^a,\qquad Q=1+q,\quad M=2a .                           \tag{DP7}
\]
Both sets of conditions hold, for example, if
\[
       u=z^r w^s U(z,w),\quad r,s\ge1,\qquad
          \deg_z u\le ar,\quad\deg_w u\le as                  \tag{DP8}
\]
with \(U\) a polynomial. Indeed \(u^a\) cancels all the
negative powers of \(\bar u\). The first, weaker condition
alone only requires the bounds \((a+1)r,(a+1)s\).
In one active variable the corresponding single degree
condition suffices. There are also nonpolynomial examples
by inner substitution. For instance one may replace each
coordinate in (DP8) by a finite Blaschke product of that
coordinate preserving zero.

Take \(\sigma=m_2\). The unweighted bidisk \(H^2\) theorem of
[Treil and Wick, Theorem 0.2, p. 5](https://arxiv.org/pdf/math/0409494#page=5)
supplies \(K=K_0(\delta,m)\), with a smaller fixed gap if
needed. In (DP8) the denominator may approach zero without
restriction. We get exact Hilbert division for 1 in
\(q\,dm_2\) with budget \(K_0(1+8a)\), and division for
every input of \(H_{(1+q)m_2}\) with constant \(K_0(1+16a)\).
The latter statement gives a common solution controlling
both Haar and \(q\). Neither budget depends on \(r,s\),
absolute degrees, peak sizes or the data of the parent.

These bounds remain true with any base probability
representing evaluation at zero which admits the assumed
all-input estimate. Such a probability integrates \(q\)
to one by analyticity. More generally (DP6) applies to
any base, with the displayed integral.
For limits of strict parameters no assertion about division
on a singular weak limit follows by simply interchanging
the varying solution and the measure.

## 4. Scope

The sign of the frequencies matters. A mixed expression
\(u(z,\bar w)\) from the moment factor in (3) need not be
analytic. In general \(1-u\) is unavailable as the invertible
\(g\) in (DP2). The example \(P_t(z\bar w)\) in (LT1) rules
out a uniform (DP2) for all those densities over Haar.
For the products of (EF1), exact all-input division on an
arbitrary moment base is unavailable, and arbitrary real
parts need not satisfy the product condition on \(u\).
Thus these results give neither unrestricted (3) nor
strictness under failure.

Numerical checks independent of the proof used 10007 samples
with \(\sqrt D\) between \(e^{-14}\) and one and 48 dyadic
indices starting at one. The largest mass error was below
\(1.1\cdot10^{-15}\), with observed
\(\sqrt D\sum k a_k\le1.296\).
For \(u=(1-2^{-9})[(z^b w^r+z^r w^b)/4+(zw)^r/2]\) and
\((r,b)=(1,3),(2,4),(3,7)\), on a square grid of side 192
the largest Fourier coefficient outside the predicted
nonnegative degree ranges of \(b_k,g f_k\), \(k=1,2,4\),
was less than \(4\cdot10^{-16}\).
The same grid overestimates the mean of \(q\) by as much as
0.324 at peak height 1023. The mean used in the theorem
is obtained analytically.
