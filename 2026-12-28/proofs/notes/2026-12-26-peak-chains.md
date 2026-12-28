# Ordered iteration and analytic cutoffs

26 December 2026. Unconditional research proof using (11) of the
moving-fibers supplement and (V1) of 2026-12-26-frequency-variation.md.
Write \(\mathcal A=A(\mathbb D^2)\) and \(F\in\mathcal A^{1\times m}\)
with \(\delta\le |F|\le1\) on the closed bidisk. Euclidean vector norms.

## 1. Pointwise ordered iteration

Suppose \(0=N_0<N_1<\cdots<N_J\) are any integers. Write
\(a_j\in z^{N_j}\mathcal A\) for \(1\le j\le J\) and suppose
\(\sup_{\mathbb T^2}\sum_{j=1}^J |a_j|\le D\).
Assume there are analytic columns and scalars of norm at most \(K\)
satisfying
\[
             z^{N_i}=F C_i+\sum_{j>i}a_j h_{ij},\qquad
                       0\le i\le J.                             \tag{O1}
\]
Then \(F\) has an exact inverse of norm at most \(K e^{K D}\).
Indeed in descending order put
\[
            B_i=C_i+\sum_{j>i}(a_j/z^{N_j})h_{ij}B_j .
\]
One has \(F B_i=z^{N_i}\). On the torus all products of length \(l\)
arising in \(B_0\) have strictly increasing indices and are majorized
in sum by \(K^{l+1}D^l/l!\), by expanding the full \(l\)-th power.
This proves the bound, even when the number of steps diverges.
It also suffices in (O1) to have an extra term \(z^{N_i}E_i\)
on the right with common \(\|E_i\|_\infty\le c<1\), by division
by \(1-E_i\) before applying the argument.

There is a Hilbert-space variant. Assume instead
\(\sup_{\mathbb T^2}\sum|a_j|^2\le D^2\) and
\(\sup_i\sup_{\mathbb T^2}\sum_{j>i}|h_{ij}|^2\le K^2\).
The resulting bound is
\[
                   K\sum_{l\ge0} (KD)^l/\sqrt{l!}.             \tag{O2}
\]
For chains of length \(l\) the sum of the squared products of the
\(h\)'s is at most \(K^{2l}\), by successive summation. The sum of
the squared products of the \(a\)'s is at most \(D^{2l}/l!\). Use
Cauchy–Schwarz. All bounds here are pointwise before taking the supremum.

## 2. Cutoffs for large radial deviations

Take \(N_0=0,\ N_i=2^{i-1}\) for \(i\ge1\) and \(n_i=\max(1,N_i)\).
For each integer \(k\ge1\), write
\[
   L_i=k n_i,\qquad F_i=F(e^{-1/L_i}z,w).
\]
Suppose for each row there are functions
\(\phi_i\in z^{N_i}\mathcal A,\ i\ge1\), with
\[
 \sup_{\mathbb T^2}\left(\sup_{i\ge1}|\phi_i|
            +\sum_{i\ge1}|\phi_i-\phi_{i+1}|\right)\le D,       \tag{O3}
\]
and suppose
\[
 \inf_{k\ge1}\ \sup_{F,\ i\ge0}
                \|(1-\phi_{i+1})(F-F_i)\|_\infty=0 .            \tag{O4}
\]
The family then has a uniform corona bound. In fact only one
\(k\) with (O4)'s inner supremum sufficiently small depending
on \(m,\delta\) is needed. The cutoffs can be chosen for that \(k\).
The zeros at the origin, not positivity or monotonicity, are the
conditions on individual cutoffs.

To prove this, use (11) with tolerance one and (V1) to write
\[
 F G_i+z^{N_i+L_i}H_i=z^{N_i},\qquad F_i V_i=z^{L_i}.
\]
Here \(\|H_i\|_\infty,\|V_i\|_\infty\le C_{\delta,m}\)
and \(\|G_i\|_\infty\le C_{\delta,m}(1+\log(k+2))^\gamma\)
including \(i=0\). Hence
\[
 z^{N_i}=F\left(G_i+z^{N_i}H_i V_i\right)+z^{N_i}D_i,\qquad
                 D_i=H_i(F_i-F)V_i .                            \tag{O5}
\]
Choose one common \(k\) such that \(\|(1-\phi_{i+1})D_i\|_\infty
\le1/2\). For each row choose \(J\ge1\) sufficiently large that
\(\|D_J\|_\infty\le1/2\), by its individual continuity.
For \(j<J\) take \(a_j=\phi_j-\phi_{j+1}\), and take \(a_J=\phi_J\).
For \(i<J\) split \(D_i=(1-\phi_{i+1})D_i+\sum_{j>i}a_j D_i\).
For \(i=J\) take the entire \(D_J\) as error. This gives (O1)
with removable errors and a common bound independent of \(J\).
The integer \(J\) is chosen **after** the common \(k\).

## 3. Moving boundary sets

Let \(q_1,\ldots,q_b\) be disk algebra functions of \(w\), each
of norm at most one, varying freely with \(F\), where \(b\) is fixed.
A sufficient condition for the preceding result is
\[
          |\partial_z F(z,w)|\le
                   A\big/\min_{1\le h\le b}|1-zq_h(w)|          \tag{O6}
\]
in the open bidisk, with fixed \(A<\infty\).
There is no hypothesis on the derivatives or degrees in \(w\).
In (O6) one may work up to the \(w\)-circle at interior \(z\)
by the Cauchy formula and continuity.

For \(|t|\le1\) set
\[
     \psi_N(t)=\frac{t^N}{1+N(1-t)},\qquad
     \phi_i=1-\prod_{h=1}^b(1-\psi_{N_i}(zq_h(w))).
\]
These satisfy (O3). Indeed with \(d=|1-t|\), one has
\(|1-\psi_N(t)|\le2Nd,\ |\psi_N(t)|\le\min(1,1/(Nd))\)
with the natural convention at zero. The dyadic differences are
summable with a uniform bound by splitting at \(Nd=1\). The product
estimate follows by telescoping at each difference. Every term of
\(\phi_i\) is divisible by \(z^{N_i}\).
For \(d=\min_h |1-zq_h(w)|\) we have
\(|1-\phi_{i+1}|\le C_b \min(1,n_i d)\).
If \(d\ge2/L_i\), integrate (O6) along the radial segment to bound
\(|F-F_i|\le2A/(L_i d)\). Use the bound two for \(d<2/L_i\).
Together these give \(\|(1-\phi_{i+1})(F-F_i)\|_\infty
\le C_b(1+A)/k\). This proves (O4).

For example \(e^{-\pi|t|/2}(1-rzq(w))^{it}\) with \(t\) a fixed
real number and \(0<r<1\) satisfies (O6) using \(r q(w)\).
The example in Section 4 of 2026-12-26-frequency-variation.md shows
that the pointwise variation of smooth approximants of \(F\) need
not stay bounded even in the class (O6). Here the variation bound
is imposed instead on auxiliary functions. This example serves
only to separate the sufficient conditions.

For general rows neither the analytic cutoffs (O3)–(O4) nor the
more flexible ordered identities (O1) with uniform bounds have
been constructed. A proof of either would solve the uniform
bidisk problem. The construction above exploits the analytic
orientation \(1-zq(w)\) and does not replace it by \(z-q(w)\).
