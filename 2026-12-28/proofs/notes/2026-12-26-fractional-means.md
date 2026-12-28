# Fractional means separate process laws from origin measures

26 December 2026. Approximation and endpoint tracks.
Write \(A=A(\mathbb D^2)\), and let \(m\) be product Haar probability.
Use the definition of analytic processes in [062, §§1,7] of the
[dated collection](../../output/pdf/bidisk-corona-2026-12-24/proof-map.md).
The conclusions below concern the **positive image laws**, including
weak limits and positive mixtures. The final test of [062] also allows
an analytic scalar process with zero starting value as a complex
multiplier. That larger question is addressed separately.

## 1. A restriction uniform in the number of transitions

Fix \(0<c\le1\le C<\infty\). There is \(p_*<1\), depending
only on \(c,C\), such that for every \(p_*\le p\le1\) and
every origin probability \(W\,dm,\ c\le W\le C\),
\[
 \boxed{\quad
 \int |a|^p W\,dm-|a(0)|^p\ \ge\
       \tfrac c2\left(\int |a|^p\,dm-|a(0)|^p\right)
                      \qquad(a\in A).\quad}                     \tag{FM1}
\]
We write \(0\) for \((0,0)\). Thus every analytic process
of bidisk points starting at zero, with these fixed bounds on
each sampling law, has terminal probability \(\mu\) satisfying
\[
                         \int |a|^p\,d\mu\ge |a(0)|^p.             \tag{FM2}
\]
Apply (FM1) at each history to the composition with the point
map, then use conditional expectation. The right side of
(FM1) is nonnegative by the disk submean inequality twice.
(FM2) passes to probabilities in the weak closed convex hull.

Here is a proof of (FM1) using one published interpolation input.
Use [V. Borovitskiy, *K-closedness of weighted Hardy spaces
on the two-dimensional torus*, Theorem 4, p. 5](https://arxiv.org/pdf/1707.05239#page=5),
with both weights one, lower exponent \(r=1/2\), upper
exponent 2. In the notation here this says that whenever
\(u\in A\) is split into \(L^r\) and \(L^2\) parts, it has a split
\(u=v+w\) with \(v\in H^r,\ w\in H^2\) and their respective
quasinorms at most a fixed multiple of those of the given parts.
The spaces on this use of the theorem are closures of analytic
polynomials. In particular \(w\) has zero pairing against
every bounded density annihilating \(A\).

Let \(3/4\le p<1\), and define
\[
  D=\int|a|^p\,dm-1,\quad u=a-1,\quad
  J=\int \min(|u|^2,|u|^p)\,dm
\]
when \(a(0)=1\). We first have \(J\le C_0D\) for an absolute
constant. In fact
\(\Phi_p(s)=|s-1|^2(1+|s-1|^2)^{p/2-1}\) is comparable to the
integrand as a function of \(s=a\). Its Laplacian has absolute
value at most \(C_0(1+|s-1|^2)^{p/2-1}\le C_1 |s|^{p-2}\),
by differentiation and \(|s|^2\le2(1+|s-1|^2)\). Since
\(\Delta |s|^p=p^2|s|^{p-2}\), the function
\(|s|^p-c_1\Phi_p(s)\) is subharmonic for a uniform small \(c_1>0\).
The formula at zero holds distributionally by the integrable
singularity and vanishing flux there. Apply the submean inequality
in each variable to its composition with \(a\).

For every real bounded \(V\) annihilating \(A\) we claim
\[
 \left|\int V u\max(1,|u|)^{p-1}\,dm\right|
                        \le C_2(1-p)\|V\|_\infty J.             \tag{FM3}
\]
At \(t\ge1\) use the interpolation input on the split
according to \(|u|>t,\ |u|\le t\), respectively. Thus
\(\int |v|^r\le C_3\int_{|u|>t}|u|^r\) and
\(\int|w|^2\le C_3\int_{|u|\le t}|u|^2\).
On \(|u|\le t\), the absolute difference
\(|u-w|=|v|\) is bounded by \(C t^{1-r}|v|^r\) where
\(|v|\le 2t\) and by \(C |w|^2/t\) elsewhere. On
\(|u|>t\) use \(|w|\le |w|^2/t+t\). Subtracting the
zero pairing with \(w\) yields
\[
 \left|\int_{|u|\le t} V u\,dm\right|
 \le C_4\|V\|_\infty
 \left(t^{1-r}\int_{|u|>t}|u|^r\,dm+
       t^{-1}\int_{|u|\le t}|u|^2\,dm\right).
\]
Integrate against \((1-p)t^{p-2}\,dt\) from 1 to infinity.
The first term uses \((p-r)^{-1}\), the second \((2-p)^{-1}\),
both uniformly bounded. This proves (FM3). Only the numerical
bound is integrated, so the decompositions need no measurable
choice in \(t\).

For \(A_p(s)=s|s|^{p-1}\), extended by zero at zero, one has
\[
 \left| A_p(1+u)-1-
     \left(\tfrac{p+1}{2}u+\tfrac{p-1}{2}\bar u\right)
                     \max(1,|u|)^{p-1}\right|
       \le C_5(1-p)\min(|u|^2,|u|^p).                            \tag{FM4}
\]
On \(|u|<1/2\) use Taylor's formula with second derivative
\(O(1-p)\). On \(1/2\le |u|\le2\) differentiate in \(p\),
using boundedness of \(t^p\log t\) for \(0<t\le3\).
For \(|u|>2\), first replace the linear expression times
\(|u|^{p-1}\) by \(A_p(u)\) at the stated cost.
In \(A_p(1+u)-A_p(u)-1\) the same differentiation in \(p\)
and integration along the line from \(u\) to \(1+u\)
cost at most \(C(1-p)(1+\log|u|)\), which suffices.

In particular (FM3)–(FM4) give
\(\left|\int (W-1) A_p(a)\,dm\right|\le C_6(1-p)(1+C)D\).
Also \(\Re\int A_p(a)\,dm\ge1-C_7(1-p)D\), since
\(\Delta\Re A_p(s)=(p^2-1)|s|^{p-2}\cos(\arg s)\)
and one may add \(C_7(1-p)|s|^p\) to get a subharmonic function.
Now split \(W=c+(W-c)\) and use
\(|a|^p\ge\Re A_p(a)\) on the second part. The resulting bound
is \(1+(c-C_8(1+C)(1-p))D\), proving (FM1) on choosing \(p_*\).
Scaling handles any nonzero value at zero. For zero value
use \(W\ge c\) directly. The case \(p=1\) follows immediately
by the triangle inequality for \(W-c\).

## 2. One measure failing every subunit power

Take the curve \((t^2,t^3)\) with probability
\((1-\Re t)\,dm_1(t)\), where \(m_1\) is circle Haar.
This represents zero since the missing positive frequency is 1.
For **each** fixed \(0<p<1\) a bidisk polynomial \(a\) exists
with \(a(0)=1\) and \(\int|a|^p\,d\mu<1\).

Indeed let \(a_0=e^{-x}\), with \(x>0\) small, and let
\(\lambda<1\) be positive and close to one. Put
\(q=\lambda-p\sinh x\), and take
\[
 f(t)=\frac{a_0-t}{a_0(1-a_0t)}
          \left(\frac{1-qt}{1-\lambda t}\right)^{2/p}.
\]
The powers use analytic logarithms zero at the origin.
Then \(f(0)=1\) and \(f'(0)=-2\sinh x+2(\lambda-q)/p=0\).
For fixed \(x\) the desired integral with \(f\), as
\(\lambda\uparrow1\), tends to
\[
 e^{px}\frac{1+(1-p\sinh x)^2}{2}
         =1-\frac{p(1-p^2)}{6}x^3+O_p(x^4)<1 .                  \tag{FM5}
\]
This follows from the boundary modulus, since
\(|1-t|^2/|1-\lambda t|^2\le 1/\lambda\).
Choose \(x\) first, then \(\lambda\), and approximate by
Taylor polynomials, keeping the zero linear coefficient.
Lift these to bidisk polynomials since every \(n\ge2\) is
in \(\langle 2,3\rangle\).

There is a version with constant values on both axes. Take
\((z,w)=(t^3,t^4)\) with weight \(1-\Re t^5\), still an
origin probability as 5 is a gap. Substitute \(z^2w,zw^3\)
for the two arguments of the preceding polynomial. These
restrict to \(t^{10},t^{15}\), and \(t^5\) is Haar under
the unweighted parameter. This gives exactly the same
strict violation with \(a-1\in zw A\).

## 3. Amplification and the semigroup envelope

For every fixed \(0<p<1\) there are strictly positive
trigonometric polynomial origin densities \(\rho\) and
polynomials \(a\) with \(a(0)=1,\ a-1\in zw A\) such that
\[
                      \int |a|^p\rho\,dm
                  \quad\text{is arbitrarily small}.             \tag{FM6}
\]
First smooth the second example by product Fejér kernels
and add a small Haar part to retain a strict bound \(b<1\).
This preserves the origin condition. Take products of
\(\rho(z^{n_j},w^{n_j})\) and of the corresponding \(a\)'s.
At each new step choose \(n_j\) larger than the maximum
absolute coordinate degree of the earlier product of densities.
Every nonconstant frequency of the new factor has strictly mixed
signs, and it dominates the earlier frequencies in both
coordinates. Thus each product remains an origin density.
The integral of the products of \(|a|^p\rho\) can be made
at most \(((1+b)/2)^j\) by choosing each \(n_j\) sufficiently
large. For each fixed earlier product the integral tends to
the product of the two integrals as \(n_j\to\infty\), by
uniform trigonometric approximation. This proves (FM6).

For fixed \(c,C\), choose \(p\in[p_*,1)\). No common finite
constant \(L\) suffices to find a process law \(\sigma\)
in the closed convex hull of Section 1 with
\(\sigma\le L\nu\) for every origin probability \(\nu\).
Indeed choose (FM6) with integral below \(1/L\) and apply
(FM2). Also the set of process laws for fixed bounds is
not weakly dense. These obstructions hold on the curve
tests (3) with any prescribed divergent envelope. Choose
the smooth weight and polynomial first and then \(N\) large
enough, using weak convergence in Theorem 1 of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Divisibility and sparse frequencies may be increased by
a common power substitution on the torus before this limit.

The scalar tests have no asserted uniform bidisk gap or
supremum bound. They separate **laws**. They do not refute
corona, nor do they exclude signed decompositions with an
extra analytic multiplier as in [062, §7].
