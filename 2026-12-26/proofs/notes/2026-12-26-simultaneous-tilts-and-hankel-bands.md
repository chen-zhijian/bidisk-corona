# Simultaneous tilts and operator bounds on frequency bands

26 December 2026. Endpoint. The hypothesis throughout is the
**pointwise** version of (19). It is available under failure
at the original gap and length by (JRI6) in
[Joint tests](2026-12-26-joint-tests-for-a-row-and-its-inverse.md).
In particular one may take a strictly positive polynomial density,
with no uniform bound on its reciprocal. The algebraic statements
hold for arbitrary torus probabilities.

Let \(\delta\le|F|\le1\) on the closed bidisk, \(A\) its algebra,
\(\mu\) a probability, and
\[
   \int(F-E)Y\,d\mu=0\quad(Y\in A^m),\qquad |E|\le\epsilon
                         \quad\mu\text{-a.e.}                    \tag{STH1}
\]
Write \(H=\overline A^{L^2(\mu)}\) and \(P\) for its projection
in the full \(L^2\). For any algebra inner \(D\) let \(E_D\) be
orthogonal projection onto \(DH\) in this same full space.
Write \(C h=\bar h\) and \(J=PC|_H\), a symmetric antilinear
Hankel contraction with \(J1=1\).
By multiplication of two second norm approximants, (STH1)
holds on products of two members of \(H\) (one column).
Consequently
\[
              \|M_F^* J\|=\|J M_F\|\le\epsilon .                 \tag{STH2}
\]
The equality is by symmetry and taking adjoints. Multiplications
on \(H\) have their Hardy-space adjoints here.

## 1. A simultaneous separation at one scale

Assume \(S_z(m,\delta)\le1\). Use \(D=D_1(z)^n D_2(w)^l\)
where each \(D_i\) is any disk automorphism, exponents are
nonnegative and \(n+l>0\). Fix an integer \(k\ge2\).
For every small \(\eta>0\), one can take
\[
 q\in D^k A,\quad {\rm dist}(q,[0,1])\le\eta,\quad
        D(1-q)=FG,\quad\|G\|_\infty\le K_{\eta,k}.             \tag{STH3}
\]
The budget is independent of exponents, automorphisms, data
and weights. Indeed (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
with exponents \(n,(k+1)n\), in automorphism coordinates,
and the near-real polynomial (16) give the individual
coordinate estimate as in (OL3) of
[Overlap](2026-12-26-overlap-with-positive-moment-laws.md).
Use the product of the two filters and
\(1-q_1q_2=(1-q_1)+q_1(1-q_2)\), choosing smaller tolerances.
The absent factor gives \(q_i=1\).

Choose \(\eta\to0\) so slowly with \(\epsilon\to0\) that
\(a=\eta+\epsilon K_{\eta,k}\to0\). The following bounds also
hold at fixed choices with their indicated errors.
For **every** nonnegative continuous weight \(u\) on the
torus with \(Du\in A\), normalize
\(d\nu=u\,d\mu/\int u\,d\mu\) when the denominator is nonzero.
The set \(B=\{\Re q>1/2\}\) works simultaneously for all of them,
with
\[
 \begin{split}
  \int |q-\mathbf1_B|\,d\nu &\le C a,\\
  \sup_{\|Y\|_\infty\le1}\left|\int_B FY\,d\nu\right|
       +\sup_{\|h\|_\infty\le1}
                  \left|\int_{B^c} D^2 h\,d\nu\right|&\le C a .
 \end{split}                                                     \tag{STH4}
\]
The tests are algebra columns and scalars respectively. In the
second term one may use any exponent at least two. There is
no lower bound on \(\int u\,d\mu\).

Indeed \(q(1-q)u=FG(q/D^2)(Du)\). Using (STH1) gives
\(|\int q(1-q)d\nu|\le(1+\eta)\epsilon K_{\eta,k}\).
For \(t\) the closest point of \([0,1]\) to \(q\),
\(\min(t,1-t)\le2t(1-t)\), giving the first line.
Use \(qu\in A\) for the first test in the second line and
\(D^2(1-q)u=FG(Du)\) for the other.
The same argument gives
\[
 \sup_{\|h\|_\infty\le1}\left|\int D^j h\,d\nu\right|
                        =\nu(B)+O(a),\qquad 2\le j\le k.       \tag{STH5}
\]
For the lower bound use \(h=q/(D^j(1+\eta))\).
The low part can be changed by \(O(\sqrt a)\) in variation
to a positive measure of the same mass annihilating \(D^2 A\),
by (OL1). Formula (STH4) permits arbitrary finite sums of such
experiments, with errors weighted by the masses and **no**
additional factor counting the weights. Examples include all
nonnegative trigonometric polynomials of rectangular degrees
\(n,l\) for \(D=z^n w^l\).

## 2. Both centers, including rare pairs

With \(D=\beta_b(z)\beta_c(w)\) and
\(\beta_b(z)=(z-b)/(1-\bar b z)\), one can improve the last
ideal in (STH4) to \(DA\). In fact in (STH3) one can take
\(1-q=FG\) without the leading \(D\), using the original
slice filters at \(b,c\) with small slack, the same near-real
polynomial, and multiplying the two residuals. It suffices
that \(q\in DA\). Use \(qu\) for the indicator test and
\(Du\) for the low moment. In particular for every pair of
centers take \(u=P_b(z)P_c(w)\), since
\(\beta_b P_b=(1-|b|^2)z/(1-\bar b z)^2\).
This gives (STH4) for the **normalized** two-center law at
each pair, without Haar marginals or averaging over the centers.
The low moment now concerns the union of the slices. It need
not give each of the two slice moments separately. In this
case (STH5) holds for \(j=1\). One center may be omitted.

## 3. Operator version for an entire subspace

For every \(h\in D\overline H\), without assuming analyticity
of \(h\), and for \(2\le j\le k\),
\[
 \boxed{\quad
        \|E_{D^j}h-qPh\|\le (4\eta+\epsilon K_{\eta,k})\|h\|,
 \qquad \|M_F^*E_{D^j}h\|\le C(a+\epsilon)\|h\| .
       \quad}                                                   \tag{STH6}
\]
Indeed \(D\bar h\in H\). For \(f\in H\),
\[
  \langle (1-\bar q)h,D^j f\rangle^{\,\ast}
     =\int (1-q)\bar h D^j f\,d\mu
     =\int FG D^{j-2}(D\bar h)f\,d\mu .
\]
The star denotes scalar conjugation, inner products being
linear in the first input. This costs at most
\(\epsilon K_{\eta,k}\|h\|\|f\|\), by (STH1).
Replace \(\bar q\) by \(q\) at cost \(2\eta\|h\|\), and
use \(E_{D^j}qPh=qPh\) and \(P\bar q(I-P)=0\) to get
the first estimate. For the second, \(P(qh)-qPh\) costs at
most \(2\eta\|h\|\). Pair \(qh\) with \(F Y\) using the
same replacement of \(\bar q\) by \(q\) and use
\(q\bar h=(q/D)(D\bar h)\in H\) in (STH1).
In particular the estimates apply to **all** vectors \(Ch\),
\(h\in H\), and all algebra polynomials in the indicated
box for plain powers.

The projected band bound applies at once to every vector
in that subspace. For \(0<n\) and \(D=z^n\), for example,
\[
        \|(E_{z^{2n}}-E_{z^{kn}})|_{z^n\overline H}\|
                       \le 8\eta+2\epsilon K_{\eta,k}.          \tag{STH7}
\]
Equivalently the band \([n,(k-1)n)\) on the output of
\(J\) has that same bound, by removing \(z^n\) in the full
space. For \(D=z\) the lowest band, at index zero, also
has norm \(o(1)\) on \(J\): use a near-real \(q\in zA\)
with \(1-q=FG\) and the proof of (STH6) on \(\overline H\)
starting at \(j=1\), or use (11) on \(Jh\) and (STH2).
Exchange coordinates freely. These estimates are in
operator norm on the whole input space at each scale.

## 4. A quantitative constraint on the number of scales

Use the \(z\) isometry and write \(T=M_z^*\) on \(H\).
For any \(n\ge0,\ k>n\), (11) and (STH2) imply, for
\(\|h\|\le1\), without assuming \(s=S_z\le1\),
\[
 \|T^n Jh\|\le(s+\eta)\|T^k Jh\|
           +\epsilon C_\eta (1+\log(1+k/(n+1)))^\gamma .         \tag{STH8}
\]
This is the adjoint of the multiplier identity
\(z^n=FG+z^kR\). Thus for \(s\le1\), with \(P_I\) denoting
the projection onto Wold indices in \(I\), the quantity
\[
 \Delta=\max\left(\|P_{\{0\}}J\|,
                       \sup_{n\ge1}\|P_{[n,2n)}J\|\right)
\]
tends to zero, also by this shorter proof. In general
\(\limsup\Delta\le\sqrt{1-s^{-2}}\) when \(s\ge1\).
The low index bound can also be made linear in
\(\eta+\epsilon K_{\eta,2}\) at the non-strict endpoint,
by the last argument of Section 3, allowing an increase
of that budget to cover the initial filter.

The following is the symmetric conjugation case of (SC1)–(SC2)
in [Selected octaves](2026-12-26-selected-octaves.md).
The earlier [Hankel cuts](2026-12-26-hankel-cuts.md) use a
different operator between two spaces. The main extra information
here is (STH4) at every normalized tilt, (STH6) and use of
the actual conjugation on the same physical space.
For positive trigonometric polynomial density of degree
at most \(d\) in \(z\), and \(L=1+\lceil\log_2(d+1)\rceil\),
\[
                   1\le (1+\lceil\log_2 L\rceil)\Delta .        \tag{STH9}
\]
Indeed \(JH\) has zero coefficients above \(d\), by testing
\(\int fg\,d\mu\) with \(g\in z^{d+1}H\). Its transpose
has the same property, and the first \(L\) dyadic bands
starting with the singleton 0 cover this range. For every
cut \(n\ge1\),
\[
 \|P_{[0,n)}J E_{z^n}\|=\|P_{[n,2n)}J\|\le\Delta
\]
by \(J M_z^n=T^n J\) and the isometry of \(M_z\).
The transpose has equal norm. Pad the list with empty
bands to the next power of two. Split it into halves,
then quarters, and continue. The two directions of each
off-diagonal pair have orthogonal domains and ranges. Thus
all the contributions at one depth together form a direct sum
of compressions of such cuts, of norm at most \(\Delta\).
The final diagonal blocks together cost at most \(\Delta\).
Sum and use \(J1=1\). This proves (STH9) even without
a failure hypothesis. Alternatively the low diagonal block
and the norm of any final tail may be kept separately for
laws without a degree bound.

This is a logarithmic loss in the number of octaves, not
a bound independent of the number of octaves. It does not
exclude a failure sequence whose degrees grow sufficiently
rapidly. The next issue is whether the fact that \(J\)
comes from multiplication in a single scalar algebra, along
with its compatibility with \(F\), can remove the loss.

