# Rigidity and two dual problems for the multiplier test

26 December 2026. Both tracks. All results here are unconditional.
Haar probability on the distinguished boundary is \(m_2\).
Write \(A=A(\mathbb D^2)\). Use a strictly positive continuous
weight \(q\) of mean one, and \(\mathcal L\) from
[the Laplace test](2026-12-26-a-laplace-test-and-its-loss-at-all-scales.md),
(LT1). Real parts of analytic functions are included.

## 1. Two exact dualities

For the unweighted Hardy projection \(P\),
\[
 \mathcal L(q)=\min_\lambda\int q^{-1}\,d\lambda,\qquad
   \|P(q\bar b)\|_2^2\le\int |b|^2\,d\lambda\quad (b\in A).
                                                               \tag{RD1}
\]
Here \(\lambda\) is an arbitrary finite positive boundary
measure subject to the displayed inequalities. Equivalently
\[
          \left|\int q b f\,dm_2\right|
               \le\|f\|_2\|b\|_{L^2(\lambda)}\quad (b,f\in A).
\]
The weight \(q^2\,dm_2\) is feasible. Any feasible measure gives
the upper bound by addition. For the other direction let
\(L=\mathcal L(q)\). For every finite collection \(b_i\)
and \(t_i\ge0\),
\[
 \sum_i t_i\|P(q\bar b_i)\|_2^2
       \le L\left\|q\sum_i t_i|b_i|^2\right\|_\infty .
\]
Separate the target vector of squared norms from the convex
compact hull of the values \((Lq|b_i|^2)_i\) minus the positive
orthant if it is outside. The separating coordinates would be
nonnegative, contradicting this inequality. Thus there exists
a probability \(\nu\) with \(d\lambda=Lq\,d\nu\) meeting these
finitely many requirements. Compactness gives one probability
for all of them. The proof works also with another base
probability and its analytic projection throughout, for
continuous \(q\) normalized in that base.

Define the scalar majorant cost
\[
 C(q)=\inf\left\{\int |a|^2\,dm_2:
          a,1/a\in A,\quad |a|^2\ge q\right\}.
\]
It satisfies
\[
  C(q)^{-1}\le\mathcal L(q),\qquad
  \log C(q)=\max_{\lambda\sim\nu}
       \left(\int\log q\,d\lambda-D(\nu\Vert m_2)\right).
                                                               \tag{RD2}
\]
The measures on the right are probabilities with identical
analytic moments. The relation \(\sim\) here means equality
on \(A\), with no requirement of absolute continuity.
\(D(\nu\Vert m_2)\) is \(\int v\log v\,dm_2\) for density \(v\),
and infinity otherwise. For the first inequality take \(b=1/a\)
and pair the projection with \(a\). A uniform bound for \(C\)
would even give exact Hilbert division for the tested weights.
Indeed solve \(Fk=a\) by the unweighted theorem in (LT2) and
use \(k/a\) in the weighted space.

Here are details of strong duality in (RD2). On the real
continuous functions write \(V\) for the uniform closure of
real parts of analytic polynomials. Then
\[
 \log C(q)=\inf_{h\in V,\ h\ge\log q}\log\int e^h\,dm_2.
\]
Uniform approximation with an added constant permits the use
of polynomials. Conversely the real logarithm of the modulus
of every such \(a\) lies in \(V\) by radial dilation and the
holomorphic logarithm on the open bidisk.
Let \(J(g)=\log\int e^g\,dm_2\). For probabilities,
\[
       \sup_{g\in C_{\mathbb R}}\big(\nu(g)-J(g)\big)
                       =D(\nu\Vert m_2).
\]
For densities this follows from Jensen and taking the log of
the density truncated above and away from zero, followed by
bounded continuous approximation in both measures. On the
set where \(v\ge1\) use monotone convergence for \(v\log v\),
and where \(v<1\) use integrability of its negative part.
For singular mass, approximate arbitrarily high positive
constants on a compact Haar null set of positive \(\nu\)-mass
by continuous bumps on neighborhoods of arbitrarily small
Haar mass. This proves weak duality.

For any \(c<\log C(q)\) separate \((0,0,c)\) from the open
convex set of triples
\[
 (g-h,\ \log q-h+v,\ t),
 \quad h\in V,\quad g,v\in C_{\mathbb R},\quad
       v>0,\quad t>J(g).
\]
A nonzero functional bounded below on the set and taking
a value at most that lower bound at the point has the form
\((-\nu,\lambda,\alpha)\), with \(\lambda\ge0,\ \alpha\ge0\)
and \(\lambda\sim\nu\) by varying \(h\).
Varying constant \(g\) gives \(\nu(1)=\alpha\). Testing
\(g\) going to minus infinity along any nonnegative direction
gives \(\nu\ge0\). Thus \(\alpha>0\) and can be normalized to
one. Taking the infimum in \(g,v,t\) gives
\(c\le\lambda(\log q)-D(\nu\Vert m_2)\).
Compactness and upper semicontinuity yield the maximum.

## 2. Quantitative obstruction to full recovery

Let \(c_0=\min q\). A Jensen probability \(\sigma\) at the
origin is used only through
\(\int\log|b|\,d\sigma\ge\log|b(0)|\) for \(b\in A\).
Define
\[
 J_0(q)=\sup_{\sigma\ {\rm Jensen\ at}\ 0}
           \int\log q\,d\sigma-\int\log q\,dm_2,\quad
     t=\sqrt{(1-\mathcal L(q))/c_0}.
\]
Then
\[
          1-t^2-t\le \exp(t-J_0(q)/2).                           \tag{RD3}
\]
In particular
\[
 \mathcal L(q)=1\ \Longleftrightarrow\
   \log q\in V\ \Longleftrightarrow\ C(q)=1.                     \tag{RD4}
\]
For trigonometric polynomial \(q>0\), in this case there
exists \(a,1/a\in A\) with \(|a|^2=q\).

To prove (RD3) take any admissible list \(b\), set \(f=P(q\bar b)\)
entrywise, \(E=\int\|f\|^2\,dm_2\), and temporarily take
\(t=\sqrt{(1-E)/c_0}\). Orthogonal projection and
\(q\|b\|^2\le1\) give
\[
   \int(1-q\|b\|^2)\,dm_2\le t^2,\quad
   \int\|f-q\bar b\|^2/q\,dm_2\le t^2.
\]
Hence
\[
 1-t^2-t\le\left|\int b\cdot f\,dm_2\right|
              =|b(0)\cdot f(0)|\le\|b(0)\|\|f(0)\|.
\]
Use the scalar Jensen inequality along the unit vector of
the value at zero for each list, with the zero case automatic.
For the first list use \(\log\|b\|\le-\tfrac12\log q\) in
each Jensen probability. For the second use Haar and
\[
   \log\|f\|\le\tfrac12\log q+\|f-q\bar b\|/\sqrt q.
\]
This yields the stated bound by passage to the supremum.
It uses no compactness or fixed bound on the length of the list.

If \(\mathcal L=1\), every Jensen probability has log integral
at most the Haar log integral. For every pair \(j,k>0\) use
the disk \((z,w)=(\alpha u^k,\beta u^j)\) with independent
unit phases. Its Haar image on the boundary is Jensen.
The average over the phases is \(m_2\). Continuity now forces
the log integral on every such disk to equal the Haar one.
The \((j,-k)\) coefficient in the phases is the corresponding
mixed coefficient of \(\log q\), so it vanishes. The conjugate
coefficients vanish too. Rectangular Fejér approximation
gives \(\log q\in V\), which implies \(C=1\) by uniform
approximation from above. Apply (RD2) to finish (RD4).
If \(\log q\) is smooth its Fourier series is absolutely
convergent and one may use the exponential of its analytic
part with half constant term.

## 3. A strict loss for a real part with both moment zeros

For \(q=1+\tfrac25\Re(z^3w+z^2w^2)\) we have \(c_0=1/5\)
and \(q=1\) on \(w=-z\). The real summand before the factor
\(2/5\) is symmetric in distribution by simultaneous rotation
and has second moment one. Averaging the two signs and using
\(\log(1-x)\le-x\) gives \(J_0(q)\ge2/25\).
At \(t=1/60\) one has
\(1-t^2-t>\exp(t-1/25)\), also true below that value.
Thus
\[
            \mathcal L(q)<1-\frac{1}{18000}.                   \tag{RD5}
\]
This example belongs even to the real parts with nonconstant
analytic terms divisible by \(zw\). The test cannot give zero
residual for every such weight just by making the list longer.
It does not disprove a uniform positive lower bound for
\(\mathcal L\). Neither a bound on this subclass alone nor
its failure resolves the mixed weights in (EF1) or the
unrestricted concentrated laws of (3).
