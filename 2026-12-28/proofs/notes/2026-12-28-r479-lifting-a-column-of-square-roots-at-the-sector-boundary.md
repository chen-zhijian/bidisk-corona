# R479. Lifting a column of square roots at the sector boundary

28 December 2026. Endpoint. Conditional working proof. We use the all-law hypothesis on separate scalar entries of a growing list, and obtain an adjoint lift for the entire column. The assumption on sizes is a pointwise sum, with no uniform control of its small terms. Orthogonality across logarithmic scales is important at the stated half-plane angle.

## 1. Statement

Use [R339 §§1–3](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md), with a sequence of parents of fixed row length and \(\delta\le |F|\le1\) on the whole closed bidisk. Write \(A=A(\mathbb D^2)\). Test on all subsequences, free ultrafilters and regular probabilities \(\mu\) on the torus, with individually bounded densities and reciprocals relative to product Haar. The analytic Hilbert space is the closure of \(A\) in second norm. For any moving finite auxiliary space \(E\), \(K(E)\) is the kernel of the parent multiplier adjoint in the ultraproduct with that auxiliary factor. Write \(K=K(\mathbb C)\). For an analytic column \(b\) of length \(J\), write
\[
 C_b:K\longrightarrow K(J),\qquad D_b:K(J)\longrightarrow K
\]
for the adjoints of multiplication by \(b^{\mathsf T}\) and \(b\) respectively, restricted to singular inputs. Use the analogous notation on blocks. These actions preserve singularity by adjoint commutation. Hilbert adjoints of restricted maps use a star, and inner products are conjugate-linear in the first variable. For a scalar \(h\), write \(\pi(h)=C_h=D_h\).

At each test index let \(u_j\in A,\ 1\le j\le J\), with
\[
            \Re u_j\ge0,\qquad
            \sup_{\overline{\mathbb D}^2}\sum_j |u_j|\le1.
\]
Put \(p_j=(1-u_j)/(1+u_j)\). Assume that for **every** moving choice \(j\) and every moving disk algebra Schur function \(h\), the scalar action \(\pi(h(p_j))\) is normal in all the tests. No common choice of the \(p_j\) is required. Then the principal square roots \(b_j=\sqrt{u_j}\) give a column with the lifting property
\[
 \boxed{\ \exists[q]\in\mathcal Q_J,\quad \|[q]\|\le1,\qquad
                 C_q=D_b^*,\quad D_q=C_b^*
                       \quad\text{in all tests}.\ }              \tag{SBL1}
\]
Here \(\mathcal Q_J\) is the quotient of R339 by the closure of uniform parent products, using Hilbert–Schmidt norm for the array of coefficients. There is just one class, by (UAL1). In particular the scalar action of \(\sum_j c_j u_j\) is normal for arbitrary numerical \(|c_j|\le1\), with no bound on \(J\). In fact it is \(D_b\operatorname{diag}(\bar c_j) C_b\), whose adjoint is the action for \(\sum_j\bar c_j q_j^2\) using any bounded representative of the class. Products are continuous for these quotient norms. Polarization by different columns satisfying (SBL1) also works. The representatives of (UAL9) can be chosen simultaneously close to complex conjugates in Euclidean norm on the whole closed bidisk.

The hypothesis follows from all-law normality of every moving automorphism of each selected \(p_j\) by [R337](2026-12-27-r337-normality-for-all-disk-substitutions.md). In particular [R338 §6](2026-12-27-r338-diagonal-substitutions-and-normality-of-words.md) supplies examples if \(s=S_z\le1\). The proof from the stated hypothesis will only require R339, with elementary finite sign averages for the columns used below.

We may take \(\Re u_j>0\) everywhere, including on the boundary. Indeed add a common \(\epsilon/J\) to each and divide by \(1+\epsilon\), with \(\epsilon\to0\). The new Cayley parameter is a disk algebra self-map of the old one, including the limit at infinity of the half-plane variable. The square roots change by \(O(\sqrt\epsilon)\) in column norm since roots in this sector have nonnegative mutual real inner product and \(|v-w|\le |v+w|\). The actions of the original and perturbed columns agree in the limit. All dimensions below are finite at each index and may grow without bound.

## 2. Normal diagonal actions and a decomposition of the column

For integer \(n\) use the scale \(r_{jn}=e^{-2n}u_j\). Work with any sufficiently long finite integer interval of \(n\)'s at each index, chosen below. On \(K(J\times\{n\})\) the diagonal adjoint of
\[
                    Z(r_{jn})=(1-r_{jn})/(1+r_{jn})
\]
is a normal contraction \(N\). Indeed (UAL6) gives operator norm approximation of the restricted adjoint of this diagonal action by commuting analytic diagonal actions, to arbitrary tolerance. This works also on further finite enlargements and repeated lists. Write \(\tau=(1-N)/(1+N)\) in the spectral calculus, allowing \(0,\infty\). We apply only bounded functions in that calculus. For a scalar function \(f\) on the closed right half-plane including infinity, continuous there, analytic inside and real on the positive ray, the corresponding analytic diagonal has adjoint action \(f(\tau)\). Apply polynomial approximation in \(Z\) and conjugation of the scalar coefficients. Equations involving such symbols on relabeled lists use this same calculus. In particular a shift of indices by \(d\) rescales the half-plane spectral parameter by \(e^{2d}\) when moving from \(n\) to \(n-d\).

Use the functions
\[
 a(r)=\frac{r}{(1+r)^2},\qquad l(r)=a(r)^2,\qquad
 A_0(r)=\sum_{i=3}^{5}\binom5i
                     \left(\frac r{1+r}\right)^i
                     \left(\frac1{1+r}\right)^{5-i},\qquad
 k(r)=\frac{A_0(r)-A_0(e^{-2}r)}{l(r)} .
\]
The limits of \(A_0\) at 0 and infinity are 0 and 1, with respective errors \(O(|r|^3)\) and \(O(|r|^{-3})\), by the binomial identity. Thus \(a,l,k\) decay at both ends at least as \(\min(|r|,|r|^{-1})\) up to constants. For each fixed input \(u\) the absolute sums over scales are bounded by a universal constant. The sum of \(kl\) telescopes to one. Choose the intervals of scales so the truncated identity has error tending to zero uniformly in \(j\) and the bidisk variables, possible by strict positivity for each finite test.

Write \(V=C_l,\ W=D_l^*\), from \(K(J)\) to the enlarged space, for the block columns with entries \(l(r_{jn})\) over \(n\) on each \(j\). We shall use
\[
   R=V^*V=W^*W,\qquad cI\le R\le CI,\qquad
   V=a(\tau) C_a,\quad W=\overline{a(\tau)}D_a^*.                \tag{SBL2}
\]
The bars denote spectral conjugation. The factorizations are direct. The lower bounds follow from \(D_k V=I,\ C_k^* W=I\) by the truncated identity. For the equality of the two Gram operators, observe that each block column \(l\) has (UAL8) after scaling by a constant, uniformly for all moving choices of \(j\). Indeed for a block of length \(m_0\) write its value as
\[
 l=2^{-m_0}\sum_{\varepsilon\in\{\pm1\}^{m_0}}
                        \varepsilon\,(\varepsilon^{\mathsf T}l).
\]
The scalar signed sums are uniformly bounded disk algebra functions of \(p_j\), by the absolute-sum bound even on the full half-plane. The numerical matrix of sign columns divided by \(2^{m_0/2}\) is a coisometry. This gives (UAL7) with a uniform constant, hence (UAL8).

For clarity, on the indexed singular spaces this gives analytic block columns \(l'\) with \(D_{l'}\) approximating \(C_l^*\) and \(C_{l'}\) approximating \(D_l^*\) to any fixed tolerance in **every** test. One can use (UAL6) on the whole list of scalar sign choices and sandwich its approximants by the numerical matrices and vectors just given, as in (UAL8). This covers the indexed list before taking the ultraproduct. Thus \(V^*V\) and \(W^*W\) are approximated by \(D_{l'} C_l\) and \(D_l C_{l'}\), which agree exactly. This proves (SBL2). It also shows that \(R\) is approximable by analytic scalar diagonal actions uniformly over all laws. The factorizations in (SBL2) give uniformly small norms of both \(V,W\) on projecting their outputs onto \(|\tau|<\eta\) or \(|\tau|>1/\eta\), tending to zero with \(\eta\).

## 3. A logarithmic cutoff and the physical estimate

For an integer \(L\ge1\) set
\[
 f_L(r)=\frac1{2L}\int_{-2L}^0
            \big(A_0(e^{-v}r)-A_0(e^{-v-2L}r)\big)\,dv,\qquad
 h_L(r)=\frac{f_L(r)}{l(r)\sqrt r}.
\]
For each fixed \(L\), both extend continuously over the closed half-plane including its two ends, where they vanish. Indeed \(f_L\) vanishes to order at least three at both ends, with constants allowed to depend on \(L\). The functions are analytic inside, with real coefficients in the disk coordinate. On each closed annulus \(0<\eta\le |r|\le1/\eta\) intersected with the closed half-plane, \(f_L\to1\) uniformly, by the two tail bounds on \(A_0\). The identity
\[
 2L\,r f_L'(r)=A_0(e^{2L}r)-2A_0(r)+A_0(e^{-2L}r)               \tag{SBL3}
\]
gives a more precise estimate for its imaginary part.

Let \(P_\eta\) be the spectral projection of \(\tau\) on that annulus. We claim
\[
 \left\|P_\eta\left(h_L(\tau)V C_b-
              \overline{h_L(\tau)}W D_b^*\right)\right\|
                           \le C_\eta/\sqrt L .                  \tag{SBL4}
\]
We prove it on unit-ball inputs \(x\in K\) tested against \(y=P_\eta y\) of norm at most one. With representatives on the physical Hilbert spaces, the pairing in question is the ultralimit of
\[
        \int\sum_{j,n}\overline{y_{jn}}\,
              e^n\big(\overline{f_L(r_{jn})}-f_L(r_{jn})\big)
                                                   x\,d\mu .    \tag{SBL5}
\]
Indeed these are the two orientations of the same analytic column with entries \(b_j l(r_{jn})h_L(r_{jn})=e^n f_L(r_{jn})\). The column is uniformly bounded for fixed \(L\) by \(\|h_L\|_\infty\) times an absolute constant. In this calculation the adjoint of a restricted map is used only in a pairing on singular vectors, which permits the physical multiplier formula in the limit.

Fix \(j\) and a physical point. Define \(p\) by \(e^p\le|b_j|<e^{p+1}\), and write \(d=n-p\). This integer \(p\) is a size label distinct from the Cayley map \(p_j\). Put \(\theta_j=\arg u_j\in[-\pi/2,\pi/2]\). For \(1\le d\le L\), integrating (SBL3) along the arc of radius \(|r_{jn}|\) from angle zero gives
\[
  \left|2L\,\Im f_L(r_{jn})-\theta_j\right|
        \le C\left(e^{-6(d-1)}+e^{-6(L-d)}\right).              \tag{SBL6}
\]
In fact \(e^{-2d}\le|r_{jn}|<e^{2-2d}\), and \(e^{2L}|r_{jn}|\ge e^{2(L-d)}\). For \(d>L\) the bound on \(2L|\Im f_L|\) is \(C e^{-6(d-L-1)}\), and for \(d\le0\) it is \(C\).

Here is a uniform square estimate for the main sum. Extend \(y_{jn}\) by zeros when necessary. For \(1\le d\le L\), form the vectors \(y^{(d)}_{jp}=y_{j,p+d}\) on one common enlarged list of integers \(p\) including all physical size labels and all the shifted lists. On this list use the diagonal spectral variable \(\tau_0\) for the scales \(e^{-2p}u_j\). Then \(y^{(d)}\) is spectrally supported on
\[
                       e^{2d}\eta\le|\tau_0|\le e^{2d}/\eta .
\]
This follows from the isometric relabeling and the formula for \(Z(e^{2d}r)\) as a disk automorphism of \(Z(r)\). In particular it holds for the entire projected vector in the ultraproduct. Multiplication by the physical indicator \(1_{\{e^p\le|b_j|<e^{p+1}\}}\) in squared norms is bounded by the weight
\[
           C\Re\frac1{1+e^{-2p}u_j},
\]
because the denominator has real part at least one and modulus at most \(1+e^2\) on that set. For any singular array \(Y\), its squared physical norm integrated with this last real part has ultralimit
\[
                  \left\langle Y,\Re (1+\tau_0)^{-1}Y\right\rangle .
\]
This is just the real part of the scalar multiplier pairing on the array. The spectral weight on the support of \(y^{(d)}\) is at most \(C_\eta e^{-2d}\). This proves a bound \(C_\eta e^{-d}\) for the norm of \(y^{(d)}\) on the indicated physical cells. It also proves
\[
 \lim_{\mathcal U}\int\sum_{j,p}1_{\{e^p\le |b_j|<e^{p+1}\}}
        \left|\sum_{d=1}^L e^d y_{j,p+d}\right|^2d\mu
                             \le C_\eta L\|y\|^2 .              \tag{SBL7}
\]
Indeed the spectral annuli have overlap at most \(2+\log(1/\eta)\) for \(0<\eta<1\), up to integer rounding. Alternatively divide into that many rounded-up residue classes in \(d\), with disjoint supports in each class, and use orthogonality after applying the square root of the spectral weight. This is the step which uses the same \(u_j\) at different scales. The indicators themselves were used only on the physical spaces.

The main term in (SBL5) now costs \(C_\eta/\sqrt L\), by (SBL7), \(|\theta_j|\le\pi/2\), and
\(\int\sum_{j,p}1_{\{e^p\le |b_j|<e^{p+1}\}}e^{2p}|x|^2\,d\mu\le\|x\|^2\).
For each \(1\le d\le L\) use the single-shift bound \(C_\eta e^{-d}\) against the factor \(e^d\) times the error in (SBL6) divided by \(L\). This costs \(C_\eta/L\) in sum. The same argument applies for \(d>L\) using its exponentially decaying error. For \(d\le0\) use the unweighted norm bound and sum \(e^d/L\). All infinite tails here are legitimate. For fixed \(L\) the physical bound by \(\|y\|\) for a single shift gives summable majorants even before using the spectral weight, since \(e^d e^{-6(d-L-1)}\) is summable at positive infinity. One can truncate the shifts first and enlarge the output list accordingly. This proves (SBL4).

## 4. Combining the two orientations

On \(0<|\tau|<\infty\) let
\[
                 h(\tau)=1/(l(\tau)\sqrt{\tau}),\qquad
                 U=h(\tau)/\overline{h(\tau)} .
\]
Assign \(U=1\) at the two ends. This is a unitary on the enlarged singular space. Let \(L\to\infty\) in (SBL4) on a fixed annulus, where \(h_L\to h\) uniformly and \(h\) has a bounded reciprocal. Then let \(\eta\to0\), using the end bounds in (SBL2). The result is
\[
                  W D_b^*= U V C_b .                            \tag{SBL8}
\]
Put \(B=W^* U V\) on \(K(J)\). Both \(B\) and \(B^*\) are approximable to any fixed tolerance in all the tests by analytic scalar diagonal actions with uniformly bounded symbols for each tolerance. To see this, cut \(U\) off continuously at the two ends, losing arbitrarily little in the sandwich by (SBL2). Approximate that continuous spectral function on the \(Z\)-disk uniformly by polynomials in \(Z,\bar Z\). Replace \(N^*\) in a fixed polynomial by analytic diagonals using (UAL6). The maps \(W^*=D_l,V=C_l\) then give the required scalar diagonal by ordinary composition of the analytic arrays, whose norms are bounded for the fixed approximation. For \(B^*\) also use the analytic approximants to \(V^*,W\) in §2. The approximation is in operator norm on singular spaces, uniform in all tests. No continuity of \(U\) at the two ends is being asserted.

In particular \(B\) commutes with \(R\) by approximation with scalar diagonals. The same approximation assertion holds for \(R^{-1}\) by real polynomial approximation on the fixed interval in (SBL2). Put \(D=R^{-1}B\). Multiplying (SBL8) by \(W^*\), and the reversed identity by \(V^*\), gives
\[
                      D_b^*=D C_b,\qquad C_b=D^*D_b^* .          \tag{SBL9}
\]
Use commutation with \(R^{-1}\) in the second formula. Take analytic diagonal approximants \(D'\) to \(D\), with scalar entries represented by \(d_j\). For the analytic column \(q'_j=d_j b_j\), \(C_{q'}=D'C_b\) approaches \(D_b^*\) and \(D_{q'}=D_bD'\) approaches \(C_b^*\). For each tolerance these columns are bounded sequences, although the first chosen bounds need not stay bounded as tolerance decreases. By (UAL1) their classes are Cauchy, of limiting norm at most one. Continuity of both actions gives (SBL1).

## 5. Scope and tests

On a scalar list \(u_j=1/J\) the scale tends to zero. A fixed lower cutoff in \(u_j\) alone would discard the whole answer. On half-plane inputs at the limiting angles the positive harmonic bound in (SBL7) has precisely the squared decay used against \(e^d\) for the whole annulus. For positive real spectral values \(e^{2d}\) it is comparable to \(e^{-2d}\). Summing estimates separately at every \(d\) would cost order one instead of the vanishing bound in (SBL4). The width \(L\) was fixed before every ultraproduct and taken large only afterwards.

The hypothesis on all scalar choices is relative to one parent sequence. No full inversion follows, even if the lifted list were the parent, since zero classes also have (SBL1). There is a distinction between \(\sum|u_j|\le1\) on the physical bidisk and a bound only after division by \(1+\sum u_j\). In the latter case the common multiplier may have its own unknown adjoint. A next question is whether (SBL5) can compare the two orientations while allowing such a multiplier, first for inputs with a common sector strictly smaller than a half-plane.
