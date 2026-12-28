# Quantitative localized labels on porous supports

26 December 2026. This proof gives simultaneous control on the
support and away from it, at an adjustable cost. It uses the
extremal interpolation nodes of [Porous compression](2026-12-26-porous-compression.md)
on a rescaled **local** interval, and an angular polynomial factor
to control the extension. The estimate will allow arbitrary angular
masses under common Poisson smoothing.

All circle distances in this note use radians. Let \(E\) be a compact
\(a\)-porous set as in [Porous labels](2026-12-26-porous-labels.md).
Let \(I\subset E\) be a nonempty compact cell of diameter \(\le1/N\)
and separated from its complement in \(E\) by \(\ge b/N\),
where \(0<b<1\). We require that \(I\) consist of all points of \(E\)
between the two ends of \(I\) in its short arc. This holds for the
chain partitions in Section 3 of Porous labels, since a point of \(E\)
between the two ends can join the chain. Fix \(v_I\in I\).

For \(c>0\), there are \(K_0\ge1,\ C>0,\ \alpha,\beta>0\)
depending only on \(a,b,c\) such that for integers
\(K_0\le K\le N/16\) there is an analytic polynomial \(L_I\) with
powers only from 2 through \(\lfloor c N\rfloor\), satisfying
\[
 \begin{split}
  |L_I(u)-\mathbf1_I(u)| &\le C e^{-\alpha K^\beta} k_I(u)
                                             &&(u\in E),\\
  |L_I(u)|+N^{-1}|L_I'(u)| &\le C e^{C K} k_I(u)
                                             &&(u\in\mathbb T),\\
          k_I(u)&=(1+N\operatorname{dist}(u,v_I))^{-3}.
 \end{split}                                                      \tag{PL1}
\]
We may shrink \(c\) to at most one. The conjugate polynomials give
the corresponding assertion for negative powers with the first
two powers excluded.

## 1. Local coordinates and the interpolation contour

Rotate \(v_I\) to 1. Put \(R=K/N\), \(x=\sin\theta/R\) in the arc
\(|\theta|\le\arcsin R\). Take the compact real set
\[
       S=\{x:\ e^{i\theta}\in E,\ |\theta|\le\arcsin R\}
                                          \ \cup\ [1/2,1] .
\]
It is in \([-1,1]\). The extra interval will bound the size of
polynomials away from \(S\). The cell lies in \([-1/K,1/K]\).
For all large \(K\) it has a surrounding rectangle \(\Gamma\) with
real sides at the two extremal real coordinates enlarged outwards by
\(b/(4K)\) and with imaginary heights \(\pm b/(4K)\). Its distance
to \(S\) is \(\ge c_b/K\), and its interior contains precisely the
cell among the points of \(S\). This uses the angular separation and
\(\cos\theta\ge 1/2\) on the arc. Also in every interval \([s,2s]\),
\(0<s\le1/8\), there is a subinterval of length \(\ge a_1 s\)
at distance \(\ge a_1 s\) from \(S\), with \(a_1>0\) depending
only on \(a\). Pull the interval to the arc, apply porosity, and
use the middle half of the hole and the derivative bounds.

Let \(n=\lfloor\gamma K\rfloor\), with an arbitrarily small
**fixed** \(\gamma>0\) chosen later, and let \(P\) be the monic
polynomial at \(n\) extremal Vandermonde nodes of \(S\).
The real-set version of (AC2), with the same proof since the
diameter is at most two and the support lies in the unit disk, gives
\[
    g(z):=\frac1n\log\frac{|P(z)|}{\|P\|_S}
       \ \ge\ \frac1n\log\frac{\operatorname{dist}(z,S)}{2n}
                    +\frac{n-1}{n}\log^+|z| .                  \tag{PL2}
\]
We claim that for some \(c_1>0,\ 0<\beta<1\), for all sufficiently
large \(K\) depending also on \(\gamma\),
\[
                       \min_\Gamma g\ge c_1 K^{\beta-1}.         \tag{PL3}
\]

## 2. Growth from the gaps at successive scales

Choose a small fixed \(d_0=d_0(a,b)>0\), put \(y_0=d_0/K\) and
\(G=g+n^{-1}\log(2n/y_0)\). This function is nonnegative harmonic
in the open region of distance \(>y_0\) from \(S\), by (PL2).
In particular it is nonnegative on the line at height \(y_0\),
and on the upper half-plane above it. For each dyadic
\(s=2^{-j}\in[1/K,1/8]\) choose the subinterval \(J_s\subset[s,2s]\)
just described. On \(J_s+i y_0\),
\[
                     G(t+i y_0)\ge c_2 G(i s).                  \tag{PL4}
\]
Indeed join \(i s\) to \(t+i s\) and then to \(t+i y_0\). The
path has length at most \(3s\) and stays at distance \(\ge a_1 s\)
from \(S\). Choose \(d_0<a_1/8\), and use a bounded chain of disks
of radius comparable to \(a_1 s\) and Harnack's inequality.
Also \(G(i/8)\ge c_3>0\) by a fixed chain to \(2i\) using (PL2).

The Poisson integral of the nonnegative boundary data on the line
\(y_0\) is a lower bound for \(G\) above that line. This follows
from the disk mean inequality and Fatou after a conformal map of
the disk to that half-plane. At \(i y,\ 1/K\le y\le1/16\),
each disjoint \(J_s\), \(s\ge2y\), carries Poisson density at least
\(c_4 y/s^2\) relative to Lebesgue measure. Consequently
\[
           G(i y)/y\ \ge\ c_5
                   \sum_{2y\le s\le1/8,\ s\ {\rm dyadic}} G(i s)/s .
                                                                    \tag{PL5}
\]
For dyadic \(y\) this gives geometric growth of the partial sums:
if \(A_j=2^jG(i2^{-j})\), then \(A_3\ge8c_3\) and
\(A_j\ge c_5\sum_{l=3}^{j-1}A_l\) for \(4\le j\le\lfloor\log_2 K\rfloor\).
Decrease \(c_5\) to be \(<1\). With
\(\beta=\log_2(1+c_5)>0\) the last dyadic height gives
\(G(i\,2^{-\lfloor\log_2 K\rfloor})\ge c_6 K^{\beta-1}\).
A bounded Harnack chain at distance \(\ge c_b'/K\) from \(S\)
connects that point to each point of the rectangle: reach its upper
side first, use either vertical side for the crossing, then its
lower side if needed. Fix \(d_0\) small enough for all these chains.
Finally \(n^{-1}\log(2n/y_0)=O_\gamma((\log K)/K)\), negligible
against \(K^{\beta-1}\). This proves (PL3).

## 3. The window and the interpolation polynomial

Take a fixed \(A>100\), \(L=\lceil A/R\rceil\) and
\(m=\lfloor c K/(8(A+1))\rfloor\), and put
\[
     D_L(u)=L^{-1}\sum_{j=0}^{L-1}u^j,\qquad
       W(u)=u^{n+2}D_L(u)^m .
\]
For complex \(x\) on and inside \(\Gamma\) use the analytic
branch \(u(x)=\exp(i\arcsin(Rx))\) near 1. There
\(|\arcsin(Rx)|\le C_b/N\), so \(D_L(u(x))=1+O_b(A/K)\).
For \(K\) large the function \(f(x)=1/W(u(x))\) is analytic and
bounded there by a constant independent of \(K,N\), since \(m=O(K)\)
and \(n=O(K)\). Prescribe \(f\) at the nodes inside \(\Gamma\)
and 0 at the nodes outside. The interpolation polynomial \(p\)
has degree \(<n\). The Cauchy interpolation formula, integrating
over \(\Gamma\) alone with its positive orientation, gives
\[
     \max_{x\in S}|p(x)-\mathbf1_{\mathrm{int}\,\Gamma}(x) f(x)|
                      \le C e^{-c_7 K^\beta}.                   \tag{PL6}
\]
The expression with \(f\) is defined as zero outside the rectangle.
In fact the residues at all inside nodes give the negative of the
interpolation sum for the integrand
\(P(x)f(\zeta)/(P(\zeta)(\zeta-x))\), and the residue at \(x\)
when inside is \(f(x)\). Use (PL3) and the bounded ratio of
perimeter to distance from \(S\) to conclude (PL6).
Thus \(\|p\|_{[1/2,1]}\le C\), and
\[
                 |p(x)|\le C[C_0(1+|x|)]^n\quad(x\in\mathbb R)
                                                                    \tag{PL7}
\]
with an absolute \(C_0\). For example interpolate at \(n\) equally
spaced points of \([1/2,1]\). The product of spacings in the
denominator of the \(j\)-th term, \(0\le j<n\), is
\((2(n-1))^{1-n}j!(n-1-j)!\). Sum these bounds and use the
elementary factorial estimate. The prefactor may depend on the
bound on \(f\), but the exponential base does not.

On \(u=e^{i\theta}\) define
\[
                   L_I(u)= W(u)\,p(\sin\theta/R).
\]
Here the last argument is the Laurent polynomial
\((u-u^{-1})/(2iR)\). The shift by \(n+2\) ensures minimum power
at least 2; the maximum is at most \(2n+2+m(L-1)\le cN\)
for sufficiently small \(\gamma\) and large \(K\).
On \(|\theta|\le\arcsin R\), (PL6) bounds the error on the
support by \(C e^{-c_7 K^\beta}\), since \(|W|\le1\). On this
arc \(1+N|\theta|\le1+2K\); absorb its third power by decreasing
the exponent constant. On the whole arc (PL7) gives the desired
exponential size estimate after the same polynomial factor is included.

If \(\arcsin R\le|\theta|\le\pi\), set \(t=|\theta|/R\ge1\).
Then \(|D_L(u)|\le\pi/(A t)\) by the geometric sum, and
\(|\sin\theta/R|\le t\). Hence
\[
            |L_I(u)|\le C (\pi/A)^m(2C_0)^n\, t^{n-m}.
\]
Choose \(\gamma\) so small in terms of \(a,b,c,A,C_0\) that
\(m-n\ge4\) and the two exponential factors give
\(\le e^{-c_8 K}\) for large \(K\). Since \(1+N|\theta|=1+K t\),
this proves the remaining function bounds. To treat the angular
derivative, convolve \(L_I\) with the derivative of a smooth Fourier
cutoff retaining all modes through \(N\), supported through \(2N\).
Its absolute kernel is bounded by \(C N^2(1+N|\theta|)^{-6}\)
by six summations by parts. The ratio of \(k_I\) at two angles
is at most \((1+N\operatorname{dist})^3\). Integrating gives the
claimed derivative estimate, finishing (PL1). Rotations change only
coefficient phases.

## 4. The mass-free estimate

For a whole partition at scale \(N\) with separated cells as above
one has \(\sum_I k_I(u)\le C_b\) by spacing. Let \(v\) have
**any** probability law on \(E\), and \(u\mid v\) Poisson at
\((1-\eta)v\), including \(u=v\) at width zero. For arbitrary
Hilbert space labels \(x_I\), (PL1) gives
\[
 \left\|\sum_I(L_I(u)-\mathbf1_I(v))x_I\right\|_{L^2(v,u)}
 \le C\left(e^{-\alpha K^\beta}
            +e^{C K}\sqrt{N\eta}\right)\max_I\|x_I\| .            \tag{PL8}
\]
Use the first line of (PL1) at \(v\). The change from \(v\) to \(u\)
is bounded by \(C e^{CK}\min(1,N\operatorname{dist}(u,v))\) times
the maximum, by the second line and summation. The squared minimum
has Poisson integral at most \(C N\eta\) by splitting the distance
integral at \(1/N\). This proves (PL8), including for the conjugate
polynomials. Unlike an estimate requiring the weighted square sum of
the labels, it does not deteriorate on cells with tiny masses.
