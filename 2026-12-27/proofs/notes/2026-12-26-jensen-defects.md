# Jensen defects of the semigroup tests

26 December 2026. Approximation track. Here Jensen at the origin
means \(\int u\,d\nu\ge u(0,0)\) for every continuous function on
the closed bidisk plurisubharmonic in the open bidisk. For disk
algebra curves the submean inequality suffices for this condition.
Use \(\mathcal P_0\) from [Cone transfer](2026-12-26-cone-transfer.md).

## 1. A characterization on each curve

Take relatively prime \(A,B\ge2\) and the curve \((t^A,t^B)\)
on \(\mathbb T^2\). It is one-to-one on the circle. Every origin
probability on it has a pullback \(p\,dm\) with
\[
 p=1+2\Re\sum_{k\in\mathbb N\setminus\Gamma} c_k t^k\ge0,
 \qquad \Gamma=\langle A,B\rangle .                              \tag{JD1}
\]
Indeed all nonzero moments from \(\Gamma\) vanish and there are
only finitely many gaps. For the latter fact, the multiples
\(iB,\ 0\le i<A\) cover all residues modulo \(A\).
Uniqueness of Fourier coefficients proves the assertion, and
the converse follows on testing the monomials.

**The only Jensen law on this curve is its Haar parametrization.**
More strongly if \(p\ne1\), for every fixed integer \(L\ge1\)
there are polynomial tests \(P\) with
\(P-P(0,0)\in (zw)^L A(\mathbb D^2)\), nonzero at the origin
and everywhere on the curve, for which
\[
 \log |P(0,0)|-\int\log|P(t^A,t^B)|p(t)\,dm(t)
                 \quad\text{is arbitrarily large}.              \tag{JD2}
\]
The polynomials can be scaled to have bidisk supremum one.

For the proof choose an integer \(H\) larger than all gaps
and so large that every exponent \(n>H\) belongs to
\(L(A+B)+\Gamma\). For \(0<|a|<1\) write
\[
 D_a(t)=\sum_{k=1}^{H}(a^{-k}-\bar a^k)t^k/k,\qquad
 g_a(t)=\frac{a-t}{1-\bar a t}\exp D_a(t).
\]
The logarithm of \(g_a(t)/a\) vanishes to order \(H+1\) at
zero, by its local Taylor series. Hence so does \(g_a-a\).
The boundary logarithm of the modulus is exactly \(\Re D_a\),
and its mean against \(p\) is
\[
          \Re\sum_{k\in\mathbb N\setminus\Gamma}
                    (a^{-k}-\bar a^k)\bar c_k/k .
\]
Make the term of highest nonzero index negative real by the
choice of \(\arg a\), and take \(|a|\downarrow0\).
The expression tends to minus infinity faster than \(\log|a|\).
For each fixed \(a\) the Taylor polynomials approximate \(g_a\)
uniformly on the closed disk. Take the accuracy smaller than
half the minimum modulus on the **circle**, with arbitrarily
small logarithm error there. Lift every nonconstant coefficient
by its representation in \(L(A+B)+\Gamma\). This proves (JD2).
Truncating \(\log|P|\) from below by a sufficiently low constant
gives a continuous plurisubharmonic countertest. The converse for
\(p=1\) follows by the submean inequality.

For example, \(A=2,B=3,\ p(e^{i\theta})=1-\cos\theta\).
Already \(D_a(t)=(a^{-1}-a)t\) works without the extra divisibility
when \(0<a<1\). The integral is \(-(a^{-1}-a)/2<\log a\), since
\(\sinh x>x\) for \(x=\log(1/a)>0\).

## 2. Consequences for the support restrictions in (3)

Apply (JD1) with \(A=N,B=N+1\). Every nonconstant weight in
the point version of the curve test fails Jensen, regardless
of how small its oscillation is. There are also positive
**torus** polynomial densities in \(\mathcal P_0\) failing
Jensen with arbitrarily large defect in (JD2). Fix a curve
countertest with a larger desired defect and a continuous
truncation as above, convolve the measure with product Fejér
kernels and mix in a sufficiently small Haar mass. The
strict violation persists by weak convergence. To make all
mixed frequencies have absolute indices at least \(D\) in
both coordinates, lift under \((z^D,w^D)\) and use the same
substitution in the test. This preserves both integrals.
For any fixed such polynomial density, the semigroup laws
of [Moving fibers, Theorem 1](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
converge weakly to the density, so the very same continuous
test works for all large \(N\) subject to any fixed divergent
envelope. In this order the test is fixed **before** \(N\).

Nor is there a uniform modulus of absolute continuity of a
Jensen law with respect to arbitrary origin laws on the curves.
For instance fix \(A=N,B=N+1\), let
\(p_N=N^{-1}|1+t+\cdots+t^{N-1}|^2\) and take its image law.
It satisfies (JD1). Any Jensen law absolutely continuous with
respect to it must have the Haar parametrization, by Section 1.
The complement of the arc \(|\arg t|\le N^{-1/2}\) has
\(p_N\)-mass \(O(N^{-1/2})\) and Haar mass tending to one.
A mixture with Haar of mass \(1/N\) gives the same conclusion
with a strictly positive weight. This last obstruction concerns
general (JD1) weights and by itself imposes no degree envelope
on a parent torus density.

## 3. A consequence of the actual bidisk gap for a Jensen test

Let \(F=(f,g)\) be a row with scalar \(f\), the other entries
grouped into \(g\), and \(\delta\le |F|\le1\) on the closed
bidisk. Suppose \(g(0,0)=0\). For a Jensen origin law \(\lambda\),
\[
         -\log |f(0,0)|
               \le C_\delta\int (1-|f|^2)d\lambda .               \tag{JD3}
\]
On \(|g|<\delta/2\) we have \(|f|\ge\sqrt{3}\delta/2\). Use
\(\max(-\log|f|,C|g|^2)\) there and \(C|g|^2\) elsewhere.
Take \(C>16\delta^{-2}\log(2/\delta)\), so the two formulas
coincide on the inside collar \(\delta/4\le |g|<\delta/2\).
The resulting function is continuous and plurisubharmonic
by locality, since the negative logarithm is pluriharmonic
where used. Its value at the origin is the left side, and
it is everywhere at most \(C_\delta(1-|f|^2)\) by the lower
bound for \(|f|\) in the first region. This proves (JD3).

Writing \(a=|f(0,0)|\), a constant multiple of the first
coordinate column now gives
\[
  b_{1/\delta}(F,\lambda)^2
  \le 1-\frac{a^2}{\int|f|^2d\lambda}
  \le 1-\frac{a^2}{1-(-\log a)/C_\delta}.                       \tag{JD4}
\]
Indeed the optimal constant is \(\overline{f(0,0)}/\int|f|^2\)
and its modulus is at most \(1/a\). An arbitrary row can be
rotated by a constant unitary so that the hypothesis on
\(g(0,0)\) holds. In particular equality at the elementary
point bound \(1-a^2\) from (PC2) is quantitatively excluded
when \(a<1\) is fixed and the law is Jensen.

The test polynomials in (JD2) do **not** have a uniform gap
as single rows. Their construction does not refute (JD3) for
general representing measures. The distinction prevents
deducing a corona counterexample or an unrestricted estimate.
