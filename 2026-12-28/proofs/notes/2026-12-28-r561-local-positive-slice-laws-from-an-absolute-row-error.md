# R561. Positive slice laws at the actual cuts of an arbitrary probability

28 December 2026. Endpoint. We convert a small absolute row functional to an approximation by positive **exact** slice laws, one for each selected center. No global regularity, relative defect or outer normalization of the first marginal is required. The new estimate is local in a power below one, so its size has one common integrable maximal bound. The Hilbert calculation is related to R002 (P4)–(P6).

## 1. The statement

Use the notation of R555, with (VO1), \(p\) algebra inner, \(\sigma\) an arbitrary torus probability, \(h\) its absolute defect for \(F\), and \(\xi=\epsilon+Kh\le1\). Put \(Q_b=1-q_b=FG_b\). Take the row measure \(\mathcal E\) there of variation \(h\) with \(F\sigma-\mathcal E\) annihilating all algebra columns, and put
\[
       \Lambda=\sigma+K|\mathcal E|,\qquad
       \mathcal H=\overline A^{L^2(\Lambda)},\qquad
       W=\mathcal H\ominus p\mathcal H .
\]
Write \(X\in H^2(W)\) for the pure part of \(1\) in the Wold decomposition for the isometry \(M_p\). The unitary summand is allowed. For \(a\in W\) denote its physical realization by \(\widetilde a\). Put
\[
          \Phi_b=\widetilde{X(b)},\quad d_b=\|X(b)\|^2,\qquad
                   \rho^b=|\Phi_b|^2\Lambda .
\]
Then \(\rho^b\) is positive of mass \(d_b\) and annihilates \(pA\). Its \(p\)-marginal is \(d_b\,dm\). These assertions are exact, including when \(d_b=0\), by orthogonality to \(p\mathcal H\).

Disintegrate the absolutely continuous parts over \(p=t\), writing \(\sigma(dt,ds)=dm(t)\,\sigma[t](ds)\) there, with the marginal density \(f(t)\) **included** in \(\sigma[t]\). Likewise use \(\rho^b[t]\) and \(\Lambda[t]\). Let \(f_1\) denote the absolutely continuous density for \(|\mathcal E|/h\), using zero if \(h=0\), and \(f_0=f+f_1\). Set
\[
      r=2/3,\quad \|u\|_{a,b}=(\int P_b |u|^a dm)^{1/a},\qquad
                     B_b=\|f_0\|_{r,b}.
\]
Let \(u_b\) be a nearest point in \([0,1]\) to \(Q_b\), and \(D_b=\{\Re Q_b\ge1/2\}\). Then, with absolute constants,
\[
\begin{split}
 \left\|\left(\int |Q_b-\Phi_b|^2d\Lambda[t]\right)^{1/2}
                                      \right\|_{2r,b}
                    &\le C\xi^{1/6}\sqrt{B_b},\\
 \boxed{\quad\left\|\,\|\mathbf1_{D_b}\sigma[t]-\rho^b[t]\|_{\rm TV}
                                      \right\|_{r,b}
                    \le C\xi^{1/6} B_b .\quad}                   \tag{PL1}
\end{split}
\]
The second assertion holds with \(u_b\) in place of the indicator. In R559 with \(p=z\), the same \(\Lambda\) works for the dilated and corrected tests on taking \(2K,2\epsilon\) at the start. In particular \(\sup_{I\ni t} B_{b_I}\) has bounded first norm by R555 §3. The use of \(P_b f_0\) in place of this power mean would lose the maximal estimate.

## 2. Pairings in the two summands

The Wold decomposition writes \(\mathcal H\) as the sum of \(\bigoplus_{j\ge0}p^j W\) and \(\mathcal H_u=\bigcap_{j\ge0}p^j\mathcal H\), and each algebra multiplier leaves the latter invariant. For pure vectors the physical pairing pushed to \(p=t\) equals the boundary \(H^2(W)\) pairing times Haar. Its cross pairing with any unitary vector vanishes as a measure. Indeed this follows on all Fourier coefficients by shifting one factor by powers of \(p\), using the reducing decomposition, and then by uniqueness. In particular the density of the squared physical norm of any vector on the absolutely continuous part equals the sum of the pure squared norm function and the unitary squared norm density.

Fix \(b\), abbreviate \(Q=Q_b,\ G=G_b\), and define the scalar complex measure
\[
           M=(F\sigma-\mathcal E)G.
\]
Its density relative to \(\Lambda\) is bounded, and
\[
        |dM/d\Lambda|^2\,d\Lambda
                        \le |Q|^2d\sigma+K\,d|\mathcal E| .       \tag{PL2}
\]
This is convexity of the square on the two summands. Its pairing without conjugation with every vector in \(\mathcal H\) vanishes by continuity. For every \(y\in\mathcal H\), \(p_*(y M)\) therefore has an analytic first-norm density with zero constant term by the F. and M. Riesz theorem. For \(y\in\mathcal H_u\) it is identically zero, since even multiplication by negative powers keeps \(y\) in \(\mathcal H\).

Call the density for \(y=1\) simply \(H\), and the row of densities on \(W\) call \(L\). Thus
\[
      H=L X,\qquad
      \|L(t)\|^2\le j(t)+Kh f_1(t),\qquad
          j(t)=\int |Q|^2d\sigma[t].                            \tag{PL3}
\]
For the inequality use (PL2) and conditional Cauchy on each unit wandering vector, of squared conditional norm one. Use a countable dense set of vectors to obtain a simultaneous bound. Thus \(L\) is an analytic Hardy row in second norm. The identity follows by first testing finite sums \(p^j\widetilde a_j\) in the pure summand, then by first-norm continuity, with no contribution from \(\mathcal H_u\). On the other hand the pure function \(Y\) of \(Q\cdot1\) has \(Y(b)=X(b)\), by \(Q-1\in\beta_b(p)A\) and the reducing decomposition. In particular none of these identities asserts that \(1\) belongs to the pure summand.

## 3. Nearly sharp evaluation in a power greater than one

From (VO3)–(VO5), there is \(c=c_b\ge0\) with
\[
        \|H-c\|_{r,b}+|H(b)-c|\le C\sqrt\xi B_b,\qquad
        \left\|\,\int u_b\,d\sigma[t]-c\,\right\|_{r,b}
                                      \le C\sqrt\xi B_b .        \tag{PL4}
\]
The point estimate uses subharmonicity. The density from \(G(1-Q)\) vanishes at \(b\), just as in R559 (DP2), so \(\|\int u_b(1-u_b)d\sigma[t]\|_{r,b}\le C\sqrt\xi B_b\). Hence
\[
 \|j-c\|_{r,b}+
 \left\|\,\int\big||Q|^2-\mathbf1_{D_b}\big|d\sigma[t]\right\|_{r,b}
                                            \le C\sqrt\xi B_b .
\]
Indeed \(|Q|^2\) differs from \(u_b^2\) by \(O(\epsilon)\) and \(\min(u_b,1-u_b)\le2u_b(1-u_b)\). Also \(c\le C B_b\).

Let \(V(t)\) be \(Y(t)\) with one extra coordinate equal to the nonnegative square root of the unitary squared norm density of \(Q\cdot1\). Then
\[
       \|V(t)\|^2=\int |Q|^2d\Lambda[t]\le j(t)+4Kh f_1(t).
\]
Put \(s=2r=4/3,\ E=C\xi^{r/2} B_b^r\). By the power inequality \(|u^r-v^r|\le|u-v|^r\) for nonnegative numbers, (PL3), and analytic evaluation at \(b\),
\[
 \|L(b)\|^s\le c^r+E,\quad
 d_b^r\le\int P_b\|V\|^s dm\le c^r+E,\qquad
                   |H(b)|^r\ge c^r-E .
\]
But \(|H(b)|^{2r}\le \|L(b)\|^s d_b^r\). Thus \(d_b^r\ge c^r-3E\) by division when \(c^r>E\), and trivially otherwise.

For \(a=(X(b),0)\) we have \(\int P_b\Re\langle V-a,a\rangle dm=0\). Apply the inequality
\[
 \|v\|^s-\|a\|^s-s\|a\|^{s-2}\Re\langle v-a,a\rangle
    \ \ge\ \frac{s(s-1)}2\,
          \frac{\|v-a\|^2}{(\|v\|+\|a\|)^{2-s}} .               \tag{PL5}
\]
It follows by integrating the lower bound for the real Hessian along the segment, or by first adding a positive constant inside the squared norms and passing to the limit. Use the continuous zero conventions. Integrate against \(P_b\) to bound the last quotient in first mean by \(CE\). Hölder with exponents \(2/s,\ 2/(2-s)\) yields
\[
                   \|V-a\|_{s,b}
          \le C E^{1/2}\big(\|V\|_{s,b}+\|a\|\big)^{1-s/2}
          \le C\xi^{1/6} B_b^{1/2}.
\]
By the conditional pairing statement this is the first line of (PL1). For the second use Cauchy in each fiber on the difference of the squares of \(Q,\Phi_b\), and Hölder on the base at exponent \(2r\) for the two factors. The added term \(|Q|^2 K|\mathcal E|\) has marginal density of \(r\)-quasinorm at most \(4Kh B_b\), and the indicator error was already estimated. This proves (PL1).

## 4. Scope of this representation

In particular it is the selected part of the **actual** law that is close, locally and in total variation on fibers, to a slice law whose mass is almost the constant in (DP2). No choice of the comparator depends on a test function after choosing the cut. For \(\sigma\) already satisfying \(M_F^*1=o(1)\) in its own analytic space, R002 (P4)–(P5) give related bounds in the Poisson second mean with an error involving that adjoint's local second mean. Here only the absolute functional is used, and no loss from the maximal function of a first power is incurred.

The laws \(\rho^b\) can differ completely at nonadjacent centers. At \(b=0\) (PL4) permits \(c=0\), and the local assertion provides no positive lower bound on the full overlap in R555. The next test is to exploit the fact that every \(\Phi_b\) is in a single wandering space. Its squared modulus gives a probability after normalization and all their mutual fiber inner products are constant. An estimate on how many directions are needed to represent a substantial fraction of these cut masses, with the order of limits of R559, would be useful.
