# Sector estimates for delayed marginals

26 December 2026. Both tracks. No hypothesis on \(S_z\).
The assumption on the test in this note is **pointwise**
dual error. The conclusion for arbitrary small sets has no
additive error, unlike (SME2) for a general Hilbert vector.

Let \(A=A(\mathbb D^2)\), \(\delta\le |F|\le1\) on the
closed bidisk, and let \(\mu\) be a torus probability with
\[
               (F-E)\mu\perp A^m,\qquad |E|\le\epsilon
                                      \quad\mu\text{-a.e.}
\]
These include an exact inverse norming law at the reciprocal
inverse cost, and the regular laws in
[Joint tests](2026-12-26-joint-tests-for-a-row-and-its-inverse.md).
Let \(U\in A\) be inner and suppose \(F Y_N=U^N\),
\(N\ge1,\ \|Y_N\|_\infty\le B\). Write \(d=\epsilon B\)
and \(b_j=c_F(U^j)\) for the algebra division costs.
Choose any \(a\in A\) with \(|a|\le1\) and any nonnegative
continuous \(u\) with \(au\in A,\ \int u\,d\mu>0\).
Normalize \(\nu=u\mu/\int u\,d\mu\). Let \(\sigma\)
be the probability on the circle obtained by mapping \(\nu\)
by \(D=Ua\), replacing each interior value by its Poisson law
and keeping each boundary value as an atom. Thus analytic
moments are preserved. We use normalized Haar measure \(m_1\).

## 1. An analytic measure after a shift, with small argument

Apply the same map and Poisson replacement to the complex
measure
\[
               (1-\bar U^N E Y_N)\nu
\]
and call the answer \(\rho\). Then
\[
 \begin{gathered}
    |d\rho/d\sigma-1|\le d,\qquad
                  \widehat\rho(-j)=0\quad(j\ge N),\\
    |\widehat\sigma(-j)|\le\epsilon b_j\quad(1\le j<N),
    \qquad \widehat\tau(n)=\int t^{-n}\,d\tau(t).               \tag{SEM1}
 \end{gathered}
\]
Indeed multiply the lifted identity at \(N\) by
\(U^{j-N} a^j u\), analytic when \(j\ge N\). Use the identity
at \(j\) for the lower moments, with \(a^j u\) analytic,
then take an infimum. Domination passes through a probability
kernel. All constants are relative to the normalized probability.
For \(u=1\) one also has \(1\le\epsilon b_0\).

Set \(\theta=\arcsin d\) for \(0\le d<1\). For every integer
\(l\ge2\) with \(l\theta<\pi/2\) the probability has a density
and
\[
 \boxed{\quad
 \left\|\frac{d\sigma}{dm_1}\right\|_l
   \le
   \frac{C N^{1/2-1/l}
      (1+N d^2+\epsilon^2\sum_{j=1}^{N-1} b_j^2)^{1/2}}
        {(1-d)\cos(l\theta)^{1/l}} .
       \quad}                                                   \tag{SEM2}
\]
The numerical constant \(C\) is independent of \(l\).
If \(U=\beta_b(z)\) is a coordinate automorphism then (CH2)
of [Changing the map](2026-12-26-small-changes-of-the-disk-map.md)
gives \(\sum_{0\le j<N} b_j^2\le C_B N\) by dyadic grouping.
Thus in the untilted case, for **any** \(a\), and \(ld\le1/2\),
\[
 \left\|\frac{d\sigma}{dm_1}\right\|_l
      \le C_B\epsilon N^{1-1/l},\qquad
 \boxed{\quad \sigma(L)\le C_B\epsilon
                       (N m_1(L))^{1-1/l} .\quad}                \tag{SEM3}
\]
In particular arbitrary Borel null sets are excluded, and the
exponent can approach one with the pointwise error. The power
\(N\) is a delay for the **original** parent. It need not
be the degree of the map \(a\), which need not even be rational.

For the proof convolve \(\rho,\sigma\) by the same Fejér kernel
of arbitrary order, writing \(f,g\) for the two densities.
Thus \(g\ge0,\ |f-g|\le dg\), and \(f\) has no frequency
\(\le-N\). The complex number \(f\) is in the sector of
half-angle \(\theta\) around the positive ray. Hence
\[
 (1-d)^l\cos(l\theta)\int g^l\,dm_1\le\Re\int f^l\,dm_1 .
\]
For a bound independent of the smoothing order, put
\(h_n=e^{-n/N}|\hat f(n)|\). Since \(g\) is real, (SEM1)
bounds \(|\hat f(n)|\) by \(\epsilon b_{|n|}+d\) for
\(0<|n|<N\), and by \(2d\) for \(n\ge N\), using the
vanishing coefficient on the negative side. The zero term
is at most \(1+d\). With \(D_0^2=1+Nd^2+
\epsilon^2\sum_{j=1}^{N-1} b_j^2\), it follows by
Cauchy–Schwarz and geometric summation that
\[
             \|h\|_2\le C D_0,\qquad
             \|h\|_1\le C\sqrt N D_0 .
\]
The exponential weights cancel on a zero sum of indices.
Thus \(|\int f^l|\le(h^{*l})_0\le\|h\|_2^2\|h\|_1^{l-2}\).
Pass to a weakly convergent subsequence in \(L^l\), identified
by continuous tests. This proves (SEM2), without assuming a
density to begin with.

## 2. Centering and the single-power case

For \(l\ge2\) even and \(ld\le1/16\),
\[
  \left\|\frac{d\sigma}{dm_1}-1\right\|_l
    \le C N^{1/2-1/l}
         \left(Nd^2+\epsilon^2\sum_{j=1}^{N-1}b_j^2\right)^{1/2}
                          + C l d .                            \tag{SEM4}
\]
In fact in the preceding proof let \(T\) be the real
trigonometric polynomial of degree below \(N\) whose negative
coefficients are those of \(f\) and whose constant is
\(\Re\hat f(0)\). Parseval and the bound of a trigonometric
polynomial by the square root of its number of terms times
its second norm give the first term on the right for
\(\|T-1\|_l\). Write \(f-T=x+iy\) with real \(x,y\).
This is analytic with purely imaginary constant.
Thus \(\int (x+iy)^l=(i\int y)^l\). For
\(X=\|x\|_l,\ Y=\|y\|_l\), the binomial theorem and Hölder give
\(X^l\le Y^l+(X+Y)^l-X^l\). This implies \(X\le 4lY\),
since otherwise \(2\le(4l)^{-l}+\exp(1/4)\).
Here \(Y\le d\|g\|_l\). Consequently
\(\|g-T\|_l\le (4l+2)d\|g\|_l\). Absorb this term using
\(\|g\|_l\le1+\|g-1\|_l\) and pass to the limit.
In particular taking \(N=1\) with the inner function replaced
by the single delayed power \(U^N\) gives for every such
normalized tilt
\[
 \boxed{\quad
 \left\|\frac{d\,{\rm Bal}((U^N a)_*\nu)}{dm_1}-1\right\|_l
                    \le C l d.\quad}                           \tag{SEM5}
\]
Here \({\rm Bal}\) denotes the Poisson replacement above.
The same conclusion holds for every scalar function of the
form \(U^N a\) under the untilted law. For a coordinate power
the statement with \(N\) replaced by \(k\) and \(d\)
replaced by \(\epsilon c_F(U^k)\) applies whenever the latter
is small enough, with end cases by taking slack and a limit.

For example if \(U=\beta_b(z)\) with the indicated delayed bound,
\(a=\beta_c(w)\,a_0(z,w)\) and \(u=P_c(w)\), one can take
arbitrary disk centers, arbitrary Schur \(a_0\) and no lower
bound on the \(w\)-Poisson normalizer. If \(a\) has both
coordinate factors then one can use the product Poisson tilt.
These are estimates for a positive analytic product. Reversing
one phase would destroy the analytic multipliers in (SEM1).

## 3. An exact shape and a sharp exponent for the moment hypothesis

Suppose \(d<1/\sqrt2\). By (SEM2) at \(l=2\), write
\(d\rho=f\,dm_1,\ d\sigma=g\,dm_1\). Define the real function
\(\psi=\arg f\) where \(f\ne0\) and zero elsewhere.
It satisfies \(|\psi|\le\theta<\pi/4\).
Let \(H\) be the analytic exponential whose logarithm has
imaginary part the Poisson integral of \(\psi\) and real part
zero at zero. Then
\[
 \begin{gathered}
         f=H P,\qquad P\ge0\text{ a trigonometric polynomial
                                  of degree below }N,\\
       (1-d)g\le |H|P\le(1+d)g ,\\
  \int |H|^{\pm v}P_b\,dm_1
         \le\sec(v\theta)\,|H(b)|^{\pm v}
                  \quad (0<v,\ v\theta<\pi/2,\ b\in\mathbb D).
                                                                  \tag{SEM6}
 \end{gathered}
\]
To check the construction, the real and imaginary parts of
the analytic logarithm converge in boundary second norm by
their Fourier coefficients. Along a radial subsequence they
converge almost everywhere. The positive harmonic functions
\(\Re H^{\pm v}\) dominate \(\cos(v\theta)|H|^{\pm v}\).
Poisson integration on smaller circles and Fatou give
the estimates. In particular \(H,1/H\) have bounded radial
second norms, so their boundary values are analytic second
norm functions by Parseval, identified on that subsequence.
Now \(P=f/H\) is nonnegative, integrable, and has no frequency
\(\le-N\), by analytic polynomial approximation of \(1/H\)
in second norm. Reality supplies the other side of the
cutoff. These arguments also prove (SEM6) without a
regularity assumption on the angle at its jumps.

In the one-sided moment model (SEM1), the sector threshold for
integrability cannot in general be increased. For \(0<d<1\)
write \(\beta=2\arcsin(d)/\pi\). On the boundary take
\(H(t)=((1+t)/(1-t))^\beta\), with the branch real positive
on the real interval. Its argument is \(\pm\arcsin d\) off
two points. The boundary values are integrable and have no
negative frequencies by radial approximation, using
\(|1-r e^{ix}|^{-\beta}\le C |x|^{-\beta}\) near zero
for \(r\ge1/2\). Put \(Z=\int |H|\,dm_1\), \(g=|H|/Z\),
\(f=H\cos(\arcsin d)/Z\). Then \(|f-g|=dg\) and \(f\)
has the required vanishing for \(N=1\). But
\(g\notin L^{1/\beta}\). This checks sharpness of the
sector obstruction, not realizability as a gapped corona
norming law. In particular it does not disprove (3).

