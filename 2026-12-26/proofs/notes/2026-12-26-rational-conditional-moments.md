# Uniform division for laws with finite-rank conditional moment tails

26 December 2026. Working proof. This uses
[(PR7)](2026-12-26-polynomial-relations-on-grouped-variables.md)
and recovers the analytic polynomial relation directly from
a.e. conditional data. No measurable choices of poles, analytic
labels, rates of radial convergence or common bound away from
the circle are assumed.

## 1. Statement

Let \(\nu\in\mathcal P_z\) on the torus be invariant under the
\(d\)-th root rotations of \(w\), \(d\ge1\) arbitrary. Thus the first
marginal is Haar and, for \(t=w^d\),
\[
       b_j(z)=\int t^j\,d\nu_z(w),\qquad j=0,1,\ldots,
\]
are boundary functions of analytic contractions, \(b_0=1\).
Fix integers \(L\ge1,\ k\ge0\), and suppose
\[
    {\rm rank}\big(b_{L+i+j}(z)\big)_{i,j\ge0}\le k
                \quad\text{for a.e. }z\in\mathbb T.              \tag{RM1}
\]
Rank means the supremum of finite submatrix ranks. With
\(F\in A(\mathbb D^2)^{1\times m}\) and
\(\delta\le |F|\le1\) on the closed bidisk, every cycle of
\(D=\iota_F\) on the analytic \(L^2(\nu)\) closure has a solution
\[
            Dg=h,\qquad \|g\|_\nu\le C(m,\delta,L,k)\|h\|_\nu .
                                                                    \tag{RM2}
\]
The constant is independent of \(d,\nu,F\). In particular the
infimum for target 1 in the algebra is zero with any strictly
larger budget. The same conclusion at target 1 holds for laws
dominated by \(A_0\nu\) with the budget multiplied by
\(\sqrt{A_0}\), using algebra approximants for the original law.

## 2. Recovering an analytic recurrence

All minors of size \(k+1\) vanish also in the open disk, by
uniqueness of bounded analytic functions. Let \(s\le k\) be
the largest size of a minor not identically zero, with \(s=0\)
allowed. Off the discrete zero set of one such minor, the
infinite matrix has rank \(s\). Its columns form a sequence
\(v_j=(b_{L+i+j})_{i\ge0}\) of iterates of the left shift.
The first \(s\) columns are independent, since any earlier
dependence would propagate by shifting. Choose an \(s\)-row
minor of these first columns not identically zero. Off its
zero set,
\[
      b_{L+i+s}+\sum_{j=0}^{s-1}p_j b_{L+i+j}=0\quad(i\ge0).
                                                                  \tag{RM3}
\]
The coefficients are meromorphic in the disk by Cramer's rule.
The companion polynomial \(P(z,t)=t^s+\sum_{j<s}p_j(z)t^j\)
is the characteristic polynomial of the shift on the span of
the columns. The shift has norm at most one for the sequence
supremum norm there, since each column is bounded. Thus all
roots have modulus at most one at every regular point in the
disk. In particular \(|p_j|\le\binom{s}{j}\). Remove the
isolated singularities. Continuity of the roots as a multiset
gives the same bound on their moduli everywhere. The identities
(RM3) hold in the disk and on a common set of full boundary
measure, where the root bound follows by radial limits.
When \(s=0\) take \(P=1\), with the entire tail zero.

The use of the infinite matrix and of the interior bounds
on **all** the moments avoids inferring bounded analyticity
just from essentially bounded boundary quotients.

## 3. Regularization

For \(0<r<1\) convolve each conditional law in \(w\) with the
Poisson kernel of radius \(r\), writing \(\nu^{(r)}\) for
the resulting law. Its density with respect to Haar product is
\[
 W_r=1+\sum_{j\ge1}
  \big(r^{dj}b_j\bar t^{\,j}+r^{dj}\overline{b_j} t^j\big).
\]
It has individual positive upper and lower bounds. Use
\(P_r(z,t)=r^{ds}P(z,t/r^d)\), whose roots have modulus
at most \(r^d<1\). For the coefficient of \(\bar t^{\,n}\),
\(n\ge L\), in \(P_r W_r\), (RM3) gives zero. It follows that
\[
          W_r=U_r(z,t)/|P_r(z,t)|^2,\qquad
                      \deg_t U_r\le L+s-1                     \tag{RM4}
\]
in trigonometric degree, by multiplying by \(\overline{P_r}\)
and using reality. The numerator has individual positive
bounds by the root bound. It is measurable in \(z\) and invariant
under the required rotations. The bounded-degree numerator
case of (PR7) now gives (RM2) for \(\nu^{(r)}\) uniformly in
\(r,d\). If \(s=0\) use (U2) directly.

## 4. Passage to singular laws

Let \(h\) first be an algebra cycle. Solve for \(g_r\) on
\(\nu^{(r)}\). Since this weight is individually comparable with
one, the analytic closure is product Hardy space as a set.
The map \(C_r f(z,w)=f(z,rw)\) on algebra polynomials extends
contractively from that analytic closure into the analytic
closure for \(\nu\), by Poisson averaging and Jensen. Also
\(C_r D=\iota_{F(z,rw)} C_r\) by polynomial approximation.
Consequently
\[
 \|\ C_r g_r\|_\nu\le C\|h\|_{\nu^{(r)}},\qquad
 D C_r g_r=C_r h+
       \big(\iota_F-\iota_{F(z,rw)}\big)C_r g_r .
\]
The input norms tend to \(\|h\|_\nu\) by uniform Poisson
approximation on continuous functions. The last term tends to
zero in norm because \(F\) is continuous on the closed bidisk.
Take a weak subsequential limit as \(r\uparrow1\). This gives
(RM2) for algebra cycles without using upper bounds on the
cost at a weak limit of measures.

For an arbitrary cycle, choose one algebra inverse \(G\) of
\(F\), available for this fixed row by the maximal ideal space
of the bidisk algebra. The bounded projection
\(D(G\wedge\,\cdot\,)\) on cycles is the identity there, and
sends algebra approximants to algebra cycles. Thus the latter
are dense in the cycles. Use (RM2) for these and weak limits
again. No uniform bound for this auxiliary \(G\) enters (RM2).

## 5. Examples and scope

For a.e. \(z\) form the Carathéodory function
\[
      H_z(\xi)=1+2\sum_{j\ge1} b_j(z)\xi^j .
\]
If this is rational with numerator and denominator degrees at
most \(q\), (RM1) holds with \(L=q+1,\ k=q\), by multiplying
the Taylor series by the denominator, normalized at zero.
The same statement applies when \((H_z-1)/(H_z+1)\) is rational
of degree at most \(q\). There may be atoms, absolutely
continuous mass, or both. For example any analytic Schur
function of \((z,\xi)\) vanishing at \(\xi=0\), with rational
boundary slices of that degree, gives such a law: use its
Cayley transform and the probability measures represented by
the positive real parts on the \(\xi\)-disk, with the circle
coordinate conjugated to give the stated moments. The Taylor
coefficients in \(z\) are bounded analytic by the normalized
positive-real-part condition. Measurability follows by
trigonometric polynomial approximation. Distribute over the
\(d\) roots uniformly. Conversely the proof of (RM4) recovers
rationality at a bounded degree from (RM1).

This handles finite rank of the tail, not a uniform estimate
for arbitrary growing ranks. All finite trigonometric densities
pass (RM1) with a sufficiently late starting index depending
on the density, which gives no uniform estimate in (3).
