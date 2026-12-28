# Two terms at the critical input scale

26 December 2026. Both tracks. This complements
[the dyadic transfer](2026-12-26-a-dyadic-polynomial-transfer-for-concentrated-weights.md).
Within the same class of analytic real parts that permits
uniform division for 1, **two monomials** at the right input
scale suffice to test unrestricted weighted division.
This also tests (3) with an extra moment restriction on the
amplitude. The result is an equivalence and supplies no
estimate at the critical scale.

## 1. A uniform finite-budget comparison

Write \(m_2\) for normalized Haar on the two-torus and
\(A=A(\mathbb D^2)\). For a weight \(a\), not necessarily of
mean one, put
\[
 r_K(F,a;h)=\inf\{\|h-FG\|_{a\,dm_2}:
       G\in A^m,\ \|G\|_{a\,dm_2}\le K\},\quad
 b_K(F,a)=r_K(F,a;1).
\]
Use second norms and a fixed length with
\(\delta\le |F|\le1\) on the closed bidisk.

Take **any** strictly positive trigonometric polynomial
probability density \(p\) of rectangular degrees at most
\(n,n\), \(n\ge1\). Set
\[
 \begin{split}
  &e=z^L w^J,\quad L,J>3n,\quad 0<t\|p\|_\infty=\epsilon<1,
        \quad u=e(1-tp),\\
  &q_t=\Re\frac{1+u}{1-u},\qquad
         h_t=\frac{1-e}{\sqrt{2t}} .
 \end{split}                                                    \tag{CT1}
\]
One may always use consecutive \(L,J\).
Here \(u\) is an analytic strict Schur polynomial satisfying
(DP8) with \(a=2\), uniformly in all parameters.
Then
\[
 \|h_t\|_{q_t}=1,\qquad
 \left|r_K(F,q_t;h_t)-b_K(F,p)\right|
 \le\sqrt{\epsilon/2}+1-\sqrt{1-\epsilon/2}.                     \tag{CT2}
\]
This holds at **the same budget** for every \(K\ge0\).

Indeed \(q_t=1+2\Re\sum_{j\ge1}u^j\) converges uniformly
for each fixed choice. Only \(u\) contributes to the
coefficient at \((L,J)\) and that coefficient is \(1-t\).
Also \(\int p^2 q_t\,dm_2=\int p^2\,dm_2\) by the frequency
gap. Hence
\[
 \|1-e\|_{q_t}^2=2t,\qquad
 \left\|h_t-\frac{1-u}{\sqrt{2t}}\right\|_{q_t}^2
      =\frac t2\int p^2\,dm_2\le\epsilon/2 .                     \tag{CT3}
\]
Multiplication by \((1-u)/\sqrt{2t}\) carries the weighted
space with density \(\ell=p(1-tp/2)\) unitarily onto that
for \(q_t\), on scalar functions and on columns. It maps
\(A\) onto \(A\) and commutes with the row. This follows from
\[
              q_t |1-u|^2/(2t)=p(1-tp/2).                      \tag{CT4}
\]
Thus changing the target to \((1-u)/\sqrt{2t}\) leaves the
error exactly \(b_K(F,\ell)\). Put \(c=\sqrt{1-\epsilon/2}\).
Since \(c^2p\le\ell\le p\), we have
\[
 b_K(F,\ell)\le b_K(F,p)\le b_K(F,\ell)+1-c .
\]
The second inequality uses \(cG\) in place of each competitor
\(G\) for \(\ell\) and the identity
\(1-F(cG)=c(1-FG)+1-c\). This proves (CT2).

For any nonempty class of amplitudes \(p\) as above and
any nonempty class of parents, the limit as \(\eta\downarrow0\)
of the supremum on the left test \(r_K(F,q_t;h_t)\)
over \(0<t\|p\|_\infty\le\eta\) and the displayed choices
of \(L,J\) equals the supremum of \(b_K(F,p)\).
One may prescribe \(L,J\) as arbitrarily large functions
of \(p,F\) or let them diverge with \(t\). The estimate
is uniform already before the limit.

## 2. Two distinct uses

* With arbitrary amplitudes the latter supremum equals the
  one over all probability laws. With \(p\,dm_2\in\mathcal P_z\)
  it equals the one over all slice moment laws.
  To justify these assertions for fixed \(F,K>0\), convolve
  any test law by rectangular Fejér kernels and add a vanishing
  amount of Haar, preserving the moment condition if imposed.
  If the smoothed weights admit competitors, translate each
  competitor by the same phase shifts as in the convolution
  and average in those shifts. Vector Jensen bounds the budget
  in the initial law up to the factor from the added Haar,
  removed by rescaling. To control the error, one must also
  freeze the row. A full Fejér average with the translated
  column of uncontrolled size on large shifts need not do
  this. Use only shifts within a fixed small neighborhood
  of the identity and renormalize by their mass. The mass
  tends to one, so this costs another factor tending to one.
  On the retained shifts the change in the row costs at most
  its uniform modulus of continuity times the adjusted budget.
  Take the smoothing limit first and then shrink the neighborhood.
  The zero-budget case is immediate.
* Thus the limit in (CT2) for moment amplitudes, followed
  by \(K\to\infty\), is \(B_z\), the target of (3).
  With arbitrary amplitudes a strict bound below one at
  one fixed \(K\) is equivalent to uniform full corona
  division. Indeed, for an error bound \(b<1\) with a little
  slack use the convex averages of
  \(|1-FG|^2+\tau|G|^2\) with \(b^2+\tau K^2<1\).
  Separation from the open pointwise upper bound below one
  would give a probability contradicting the hypothesis.
  Convexity permits one column, which is bounded and gives
  an invertible \(FG\). Uniform full division gives the
  converse directly.
* In particular, all-input division on **pure** \(q_t\) with
  a uniform constant would imply full corona. Only the two
  terms \(1-e\) with column budget \(K\sqrt{2t}\) and error
  at most \(b\sqrt{2t}\), \(b<1\), are needed in that argument.
  Here (DP6) gives an absolute budget for \(1-e\)
  on these pure weights and the correct relative budget for
  every input on \(1+q_t\). The Haar norm of \(1-e\)
  is \(\sqrt2\) for every \(t\).

For fixed \(L,J,p\), \(q_t\,dm_2\) tends weakly as
\(t\downarrow0\) to normalized Haar on the compact subgroup
\(e=1\). Indeed each fixed Fourier coefficient involves only
finitely many terms in the expansion, which tend termwise
to those from the powers of \(e\). The subgroup has those
coefficients by elementary integration, or by using the
primitive character and averaging the root phases.
All the information about \(p\) in (CT2) survives despite
this common weak limit. Setting \(t=0\) in the unnormalized
input would lose it.

## 3. A check on the method

A version of (DP3) with \(Q+8M\) replaced by \(C Q\) and
\(Q\sum |b_j|^2\le C\) with uniform \(C\) is impossible even
on the class (CT1). In fact (CT4) would transfer such lists
to \(\ell\) by multiplying \(b_j\) by \((1-u)/\sqrt{2t}\)
and dividing \(f_j\) by that factor. The bounds on \(\ell/p\)
would then give lists for \(p\) with
\(p\sum |b_j|^2\le 2C,\ \sum |f_j|^2\le C p\).
Integration and analytic projection as in (DP5) force
\(\mathcal L(p)\ge1/(2C^2)\). For \(p\) the Fejér kernel of
order \(n\) at \(z\bar w\) averaged with density 1 in equal
parts, \(p\) represents the origin, so the projections in
(LT1) are constants. On \(z=w\) the weight is at least
\(n/2\). Integration on the diagonal bounds the test by
\(2/n\), a contradiction. This is an obstruction for those
scalar lists, independent of any putative inverse of \(F\).

Numerical checks of (CT3) on grids of side 529 used
\(p=1+.34\Re(z\bar w)+.22\Re((z\bar w)^n)\),
\(n=1,2,5,\ L=3n+2,\ J=3n+3,\ t=.08,.17\).
The two discrepancies in (CT3) after normalizing the first
by \(2t\) were below \(9\cdot10^{-12}\).
The pointwise discrepancy in (CT4) was below \(5\cdot10^{-14}\).
