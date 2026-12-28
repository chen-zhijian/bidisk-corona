# Joint tests for a row and its inverse

26 December 2026. The Hilbert space change of measure below
works for any length. It does not need an estimate for the
second Koszul map. Use the notation in
[Analytic perturbations](2026-12-26-stability-under-analytic-row-perturbations.md).
The application requires failure, with a parent gap
\(\delta-o(1)\) on the selected sequence. The two general
inequalities in Sections 1 and 2 are at an unchanged row.

## 1. Keeping the original norming probability in variation

Let \(F\) be a gapped algebra row with \(\|F\|_\infty\le1\),
write \(\lambda\) for the reciprocal inverse cost and use any
exact norming probability \(\sigma\) and column \(g\) from
(EN1)–(EN2). Suppose \(L\) is **any** algebra row, of any
finite length, satisfying
\[
        \sup_{\|Z\|_\infty\le1}\left|\int LZ\,d\sigma\right|
                     \le d .                                   \tag{JRI1}
\]
For \(0<e<1\) one can find a probability \(\xi\) and rows
\(E_F,E_L\) such that \((F-E_F)\xi,(L-E_L)\xi\)
annihilate all algebra columns, and
\[
 \begin{split}
 \|\xi-\sigma\|_{\rm var}&\le 2\sqrt e+2e,\\
 \|E_F\|_{L^2(\xi)}&\le\lambda\sqrt{1+e},\qquad
 \|E_L\|_{L^2(\xi)}\le d\sqrt{(1+e)/e}.                         \tag{JRI2}
 \end{split}
\]
The first error estimate retains the **relative** constant.
If \(g_0\) is an algebra column with \(Fg_0=\lambda\) then
\[
        \|E_F^*/\lambda-g_0\|_{L^2(\xi)}^2
                         \le e+\|g_0\|_\infty^2-1.             \tag{JRI3}
\]

Indeed use Hahn–Banach on continuous columns and represent
the functional in (JRI1) by \(v\,d\eta\), where \(\eta\) is
a probability and \(|v|\le d\) almost everywhere. Put
\[
  \tau=\sigma+e\eta,\quad r=d\sigma/d\tau,\quad
  u=d\eta/d\tau,\quad x=P_{\overline A^{L^2(\tau)}}r,\quad
      \alpha=\|x\|_{L^2(\tau)}^2,\quad d\xi=|x|^2d\tau/\alpha .
\]
Testing against 1 gives \(1/(1+e)\le\alpha\le1\),
and \(\|x-r\|_2^2\le1-\alpha\). Thus
\(\||x|^2-r^2\|_{L^1(\tau)}\le2\sqrt e\).
The replacement of \(r^2\) by \(r\) costs at most \(e\),
as does normalization, proving the variation estimate.

For every algebra function \(a\), the projection identity gives
\[
             \int a\,d\xi=\alpha^{-1}\int a x\,d\sigma .
\]
In particular one can use the analytic vector \(x\) in both
annihilation identities by second norm approximation in
\(\tau\), since \(\sigma\) and \(\eta\) have bounded densities
there. Set
\[
          E_F=\lambda g^* r/\bar x,\qquad E_L=v u/\bar x
                           \quad(x\ne0),
\]
using zero on \(x=0\) and extending densities by zero where
needed. This gives the two new identities, and the squared
norms are at most \(\lambda^2/\alpha,d^2/(\alpha e)\)
by \(r\le1,u\le1/e\). Finally
\(\int E_F g_0d\xi=\lambda\), proving (JRI3).

Simply adding \(e\eta\) to the old testing probability
would not give the same relative bound on \(E_F\).
The second change of measure by the analytic projection
is important here. No moment conditions or exact Haar
marginals are asserted for \(\xi\).

## 2. Pointwise errors if proximity to the original law is dropped

There is also a probability \(\omega\) with simultaneous
annihilation as above such that
\[
             |E_F|\le(1+e)\lambda,\qquad
             |E_L|\le (1+e)d/e \quad\omega\text{-a.e.}         \tag{JRI4}
\]
Take \(d>0\) first. The auxiliary algebra row
\(R=[F,(e\lambda/d)L]\) has reciprocal cost between
\(\lambda\) and \((1+e)\lambda\). The first inequality uses
the old inverse padded by zeros. For the second, integrate
any inverse pairing for \(R\) against \(\sigma\), using
(EN2) and (JRI1). Apply (EN2) to \(R\) itself and split
the two blocks, undoing the scaling on the second block.
For \(d=0\) use the original law. This proof uses the
auxiliary length only to choose a law. The two final
tests are at the original \(F,L\).

## 3. Application and regularization

Select the original parents by (SAP1), and take \(g_0\)
approximating \(g\) with \(Fg_0=\lambda\),
\(\|g_0\|_\infty\le1+o(1)\). The approximation error in
the old second norm, and the norm excess, can be made
arbitrarily small at every individual input. By (SAP2)
take \(L=g_0^t\) and \(d=C\lambda q(\lambda)\) in
(JRI1). Thus even for \(m>2\) this **same** near-minimal
inverse has vanishing Hilbert adjoint at 1 on a nearby
law, with the rate in (JRI2). For example take
\(e=(1+\log(1/\lambda))^{-1}\).
The second bound is then \(\lambda^{1-o(1)}\).
This does not imply a small adjoint on the original law.

Moreover, without a variation claim, after a common analytic
pullback we can arrange regular probabilities \(\mu\) with
both marginals exactly Haar and algebra columns \(G\) such
that, writing again \(F,\lambda\) for the **new** parent and
its reciprocal cost,
\[
 \begin{gathered}
     FG=\lambda,\qquad \|G\|_\infty=1+o(1),\\
     (F-E_F)\mu,\quad(G^t-E_G)\mu\quad
                             \text{annihilate the algebra},\\
     \|E_F\|_\infty\le(1+o(1))\lambda,\qquad
     \|E_G\|_\infty\le C\lambda q(\lambda)/e,\qquad
     e=(1+\log(1/\lambda))^{-1}.                               \tag{JRI5}
 \end{gathered}
\]
One can impose (MAS1) on both axes at the same time.
We give the pointwise regularization argument separately.

## 4. A strictly positive testing density for an arbitrary row

Let \(R\) be any fixed gapped algebra row. For any
\(t>\lambda(R)\) there is a **strictly positive trigonometric
polynomial** probability density \(P\) and a trigonometric
polynomial annihilator \(V\) of algebra columns with
\[
                  |R-V/P|\le t\quad\text{everywhere}.          \tag{JRI6}
\]
In particular the infimum of these uniform bounds is exactly
\(\lambda(R)\), since testing any inverse supplies the
opposite inequality. Neither the minimum of \(P\) nor its
degree is uniform.

Choose \(\lambda(R)<s<t\). Put
\(f_Y=\Re(RY)-s|Y|\) on the torus for an algebra column \(Y\).
There is \(a>0\) depending on \(R,s\) with
\[
              \min f_Y\le -a\int|Y|\,dm_2.                    \tag{JRI7}
\]
In fact, normalize the integral to one for nonzero \(Y\).
Choose \(0<r<1\) so that
\(\|R-R(r\,\cdot)\|_\infty<(s-\lambda(R))/3\), and put
\(c_r=((1-r)/(1+r))^2\). Suppose \(f_Y\ge-a\) on the torus.
Then \(d=RY+2a\) has real part at least \(s|Y|+a\),
also on the closed bidisk by the maximum principle applied
to the scalar linear forms on the column. Its real part
on the bidisk of radius \(r\) is at least \(s c_r\) by
product Poisson integration. Consequently
\(Z=Y(r\,\cdot)/d(r\,\cdot)\) is an algebra column with
\[
   \|Z\|_\infty\le 1/s,\qquad
   \|1-RZ\|_\infty\le 2a/(s c_r)+(s-\lambda(R))/(3s).
\]
Choose \(2a/c_r<(s-\lambda(R))/3\). Division by \(RZ\)
would give an inverse of norm strictly below
\(1/\lambda(R)\), a contradiction. This proves (JRI7).

For small \(\theta>0\) each \(f_Y\) has nonpositive
integral under some probability dominating \(\theta m_2\):
add \((1-\theta)\) times a point mass at its minimum to
\(\theta m_2\), using
\(\theta\|R\|_\infty\le(1-\theta)a\). A single such
probability \(\omega\) works for **all** \(Y\). Indeed for
any finite list of columns, each convex combination of
their functions \(f_Y\) is bounded above by the function
at the corresponding combined column, by the triangle
inequality. Convex separation in finite dimensions gives
a common law for the list. Use weak compactness for all
lists. Varying phase gives
\[
             \left|\int RY\,d\omega\right|
                        \le s\int |Y|\,d\omega .
\]
Hahn–Banach on \(L^1(\omega)\) gives an annihilator
\((R-v)\omega\) with \(|v|\le s\) almost everywhere.

Convolve \(\omega,(R-v)\omega\) with the same normalized
nonnegative polynomial kernels \(K_n\) tending uniformly
to zero off every neighborhood of the identity and forming
an approximate identity. For example take the product
of the normalized \(n\)-th powers of
\((1+\cos t)/2\) in the two angular coordinates. The
normalizing factors grow at most polynomially by
integrating on arcs of length \(n^{-1/2}\). Write
\(P_n,V_n\) for the outputs. They are polynomials,
\(P_n\ge\theta\), and \(V_n\) still annihilates by
rotation. The \(v\) term after division costs at most
\(s\) pointwise. The variation of \(R\) under rotation
costs at most its modulus of continuity on a chosen
small neighborhood plus
\(2\|R\|_\infty\sup_{\rm outside}K_n/\theta\).
Choosing the neighborhood first gives (JRI6).
The lower bound on the original law and the uniform
**off-neighborhood** bound on the kernel are used here.
An arbitrary approximate identity and a singular initial
law would not by themselves prove the relative statement.

## 5. Completion of the simultaneous assertion

Use (JRI6) for the auxiliary \(R\) of Section 2 with
\(t=(1+2e)\lambda\) and split the blocks as in (JRI4).
The two errors satisfy (JRI4) with \(1+2e\) instead of
\(1+e\) and are continuous at this input. Transfer
\(P,V\) by the common map \(\Pi\) of Section 4 of
[Fourier mass](2026-12-26-fourier-mass-on-algebraic-curves.md).
The errors differ uniformly from the composed old errors
by an arbitrarily small amount, since the old minimum of
\(P\) is positive. The new density has both marginals
exactly Haar. Include the continuous combination
\(E_F g_0 P\) in the finite list of trigonometric
approximations and separate all the corresponding
nonzero frequencies from both axes. Its old integral is
\(\lambda\), so the two new conditional integrals with
the pulled-back column are \(\lambda+o(\lambda)\)
uniformly. The new reciprocal cost for \(F\) alone
is at least the old \(\lambda\) by pullback, and is
at most \((1+2e+o(e))\lambda\) by the first uniform
error test. Rescale the pulled-back column by the ratio
of these costs. Expanding the square as in (JRI3),
conditionally on either coordinate, gives (MAS1) and
(JRI5). One may also retain the Fourier restrictions
in (FAC2). All approximation errors are chosen at each
old input before going to the next one.

The sharper conclusion in (JRI5) is simultaneous
**pointwise** control of both dual errors with a relative
constant on the original row. It does not provide an
estimate for the original unmodified norming law, nor an
analytic inverse independent of the input. No slice
endpoint assumption is needed.
