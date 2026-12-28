# Directional energy on all scales

26 December 2026. Endpoint track. Use (P1)–(P10) of
[Physical projections](2026-12-26-physical-projections.md), in particular
the maximal estimate (P7). Thus \(S_z\le1\) is assumed at the fixed
gap and row length, and \(x\) ranges over bounded singular sequences
in the regular Hilbert tests. Write \(p=z,w\) or \(zw\) as there,
\(X\in H^2(W)\) for the Wold function and
\(\ell=\log(1/|b|^2),\ dA=dx\,dy/\pi\). The dimensions can vary freely.

For every analytic function \(v:\mathbb D\to W\) of norm at most one,
uniformly including choices depending on the test and on \(X\),
\[
       \boxed{\quad\int_{\mathbb D}\ell(b)
              |\langle X'(b),v(b)\rangle|^2\,dA(b)=o(1).\quad}       \tag{DE1}
\]
The integral is over the entire disk. In fact a stronger statement
holds. Use the coordinates \(b=e^{2\pi i(t+iy)}\), \(0\le t<1\),
and the boxes \(B_I=I\times[|I|/2,|I|)\) of dyadic arcs \(I\).
Use them for \(|I|\le1/8\), ignoring the fixed compact disk by (P3).
Give the boxes labels as follows. Choose a collection of dyadic
stops including all top arcs of length \(1/8\), with
\[
       \sum_{L\subset I,\ L\ {\rm a\ stop}} |L|\le C_0 |I|.
\]
On \(B_I\) use any fixed unit vector \(v_L\) attached to the smallest
stop \(L\) containing \(I\). Then (DE1) holds for the resulting
piecewise constant directions, with uniformity at fixed \(C_0\).
One may also change the directions arbitrarily on a family of boxes
of bounded packing by [098, Lemma 2]. We give a separate argument
for the full sum, which need not be over a packing.

## 1. A scalar Hardy estimate at a moving center

By (P7) with \(g=a(p)\) there is a function \(d(b)\ge0\) with
nontangential maximal function \(d^*\) of \(L^2\) norm \(o(1)\) for
any fixed aperture, such that
\[
 \|\mathbb E_b(a X^*)-a(b)X(b)^*\|\le d(b)
                         \qquad(\|a\|_\infty\le1).               \tag{DE2}
\]
Only disk algebra tests are needed here. Choose a constant vector
\(v\) of norm at most one and put \(f(t)=v^*(X(t)-X(b))\).
For a disk automorphism \(\phi_b\) interchanging zero and \(b\),
the analytic function \(h=f\circ\phi_b\) has
\[
                         \|h\|_{H^q}\le C_q d(b),\qquad 0<q<1.    \tag{DE3}
\]
Indeed the functional \(a\mapsto\int a\bar h\,dm\) on the disk
algebra has norm at most \(d(b)\) by change of variables.
Hahn–Banach and the measure representation give a complex measure
of that variation bound. Testing on powers and conjugating shows
that \(h\) is the Cauchy transform of the conjugate measure with
kernel \(1/(1-t\bar u)\). For a positive summand of mass \(M>0\)
the transform \(H\) has positive real part and \(H(0)=M\).
Apply the mean value property to \(\Re H^q\), which dominates
\(\cos(\pi q/2)|H|^q\). Decompose the measure into four positive
parts with unit complex coefficients to prove (DE3).

## 2. A local fractional moment of the square function

For an arc \(I\) in the grid let \(b_I\) be the point at its midpoint
and height \(|I|\) in the above coordinates. With a fixed \(v\) write
\[
 e_J(v)=\frac1{|J|}\int_{B_J}\ell |v^* X'|^2\,dA,\qquad
 A_I(v)=\sum_{J\subset I} e_J(v)\mathbf1_J .
\]
For a fixed \(0<q<1\) one has
\[
                   \int_I A_I(v)^{q/2}dm
                         \le C_q |I| d(b_I)^q.                  \tag{DE4}
\]
Use \(f,h\) as in Section 1 with \(b=b_I\). On the tent of \(I\),
\(\log(1/|\phi_b(t)|^2)\ge c\,\ell(t)/|I|\). This follows from
\(1-|\phi_b(t)|^2=(1-|b|^2)(1-|t|^2)/|1-\bar b t|^2\).
Consequently Green's identity gives
\[
  \int_{\cup_{J\subset I} B_J}\ell |f'|^2 |f|^{q-2}dA
                          \le C_q |I|\|h\|_{H^q}^q .
\]
For justification apply Green after changing variable by \(\phi_b\)
to \((|h|^2+\epsilon)^{q/2}\), whose mixed derivative dominates
\((q/2)^2(|h|^2+\epsilon)^{q/2-1}|h'|^2\), then take limits.
The zero function is treated separately.

For \(\eta\in I\), set \(M_I(\eta)=
\sup_{J\subset I,\ \eta\in J}\sup_{t\in B_J}|f(t)|\).
Then \(\int_I M_I^q dm\le C_q |I|\|h\|_{H^q}^q\).
In fact \(\phi_b\) takes the indicated truncated cones to cones of
fixed aperture at \(\phi_b(\eta)\), by the difference formula and
\(|1-\bar b t|,|1-\bar b\eta|\asymp |I|\).
The boundary change of measure uses \(P_b\asymp1/|I|\) on \(I\).
For \(h\) the maximal bound follows by applying the ordinary
\(L^2\) maximal theorem to the Poisson majorant of \(|h|^{q/2}\).
Here \(h\in H^2\) individually, so the majorant follows by subharmonicity
and radial convergence.

In \(A_I(v)\) insert \(|f|^{q-2}\) in each integral, compensating
outside the sum by \(M_I^{2-q}\) as an upper bound. The integral of
the modified sum is bounded by the Green estimate. Hölder with
exponents \(2/(2-q),2/q\) proves (DE4) by (DE3).

## 3. Summing with changing directions

Let \(e_J=e_J(v_{L(J)})\), with \(L(J)\) the last stop, and
\(A_I=\sum_{J\subset I} e_J\mathbf1_J\). By subadditivity at power
\(r=q/2\), split this sum by labels and enlarge each group to a whole
subtree with the group's fixed direction. For the group inherited
at \(I\) use the entire subtree of \(I\); for each proper stop use
its own subtree. Then (DE4) gives
\[
  \int_I A_I^r dm\le C_q\left(|I|d(b_I)^q+
            \sum_{L\subsetneq I,\ L\ {\rm stop}}|L|d(b_L)^q\right)
              \le C_{q,C_0}\int_I (d^*)^q dm .                  \tag{DE5}
\]
Indeed \(d(b_L)\le\inf_L d^*\) with a fixed aperture. Integrate
the packing inequality on maximal subintervals with this infimum
above each level. This avoids a sum of conditional second moments
over an arbitrarily deep chain.

For clarity, (DE5) controls the first moment as well.
On the top arcs put \(A=\sum_J e_J\mathbf1_J\),
\(Z=(M_{\rm dyad}((d^*)^q))^{1/r}\).
Work first with a finite depth. Stop when the successive partial
sum starting at the top first exceeds \(\lambda>0\). On a stopping
arc \(I\) the earlier partial sum is at most \(\lambda\).
If \(I\) contains a point with \(Z\le\tau\lambda\), (DE5) bounds
the measure on \(I\) where \(A_I>\lambda\) by \(C\tau^r |I|\).
It follows that
\[
                m(A>2\lambda)\le m(Z>\tau\lambda)
                                    +C\tau^r m(A>\lambda).
\]
Integrate and choose \(\tau\) fixed and small. The maximal theorem
at exponent \(1/r>1\) and monotone convergence yield
\[
       \sum_J |J|e_J=\int A\,dm
                  \le C_{q,C_0}\int (d^*)^2dm=o(1).              \tag{DE6}
\]
This proves the piecewise constant assertion with a bound depending
only on the packing constant.

## 4. Consequences and limitation

For analytic \(v\) of norm at most one, the dyadic stopping argument
of [020, Section 6, (11)–(13)] gives, at fixed tolerance \(\epsilon\),
a packing of stops on which the last boundary means approximate \(v\)
within \(\epsilon\), outside an exceptional packing. It uses Hilbert
space martingale orthogonality, with no dimension factor. Use (DE6),
[098, Lemma 2] on the exceptional packing, and
\(\int\ell\|X'\|^2dA\le\|X\|^2\), then let \(\epsilon\downarrow0\).
This gives (DE1). The same reasoning applies to directions given
by a uniformly continuous function, with a common modulus, of
any bounded analytic Hilbert space observation.

More generally if \(R(b):W\to E\) has Hilbert–Schmidt norm at most
one and is analytic in that Hilbert norm, then
\[
                   \int\ell\|R(b)X'(b)\|^2\,dA=o(1).             \tag{DE7}
\]
Approximate by fixed Hilbert–Schmidt operators on the labels as above.
On each label keep only the largest \(k\) singular values. The operator
norm of what is discarded is at most \(1/\sqrt{k+1}\).
Apply (DE6) for each of the \(k\) right singular vector lists, then
let \(k\to\infty\) and the approximation tolerance decrease.
In particular a nonzero singular sequence has vanishing normalized
derivative energy in any bounded number of such directions, even
chosen from the data. The estimate does not apply directly to
\(A_F(b)^*\) with its operator norm bound and unrestricted rank.
No strictness conclusion follows yet.
