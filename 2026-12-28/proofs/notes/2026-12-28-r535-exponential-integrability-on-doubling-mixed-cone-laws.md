# R535. Exponential integrability on doubling mixed cone laws

28 December 2026. Endpoint, pairs. We obtain one exact inverse with uniform exponential estimates on each full-support doubling class with mixed Fourier margin. The scalar coefficient in the kernel direction, before the final dilation correction, has bounded mean oscillation with respect to each such law. No uniform bound for its means on small balls is asserted.

## 1. Statement and the choice common to all margins

Fix \(0<\delta<1\). For every algebra pair \(F\) with \(\delta\le |F|\le1\) on the closed bidisk there exists a single algebra inverse \(G\) such that for all \(D_0,\kappa\) of R532
\[
     \boxed{\quad
      \sup_{\mu}\int \exp(c_{\delta,D_0,\kappa}|G|)\,d\mu
                             \le C_{\delta,D_0,\kappa}.
          \quad}                                                  \tag{EI1}
\]
Here \(\mu\) ranges over full-support probabilities of doubling constant \(\le D_0\) satisfying (EP1). The positive constants depend also on the fixed smooth cutoffs. They do not use the particular law or the row. In particular \(\|G\|_{L^p(\mu)}\le C_{\delta,D_0,\kappa}p\) for every \(p\ge1\). A single choice works for all \(\kappa>0\), without asserting that the bounds are uniform in \(\kappa\).

Use the smooth construction in R529 with \(h=1\). In §5 there first fix a smooth partition on the **whole** circle of directions, with each piece having one signed coordinate bounded away from zero as described there. Then multiply it by \(1-\sigma\). In fact the resulting scalar \(Q\) of §6 is independent of the choice of \(\sigma\) in §4. Before discarding analytic polynomials one just adds back the two bands in (EP6). Every nonzero discarded coefficient has both indices nonnegative, and there \(1-\sigma=1\). Thus only the estimates depend on the margin. The disk fields and partitions can be fixed without specifying any measure or class.

## 2. A local mean estimate

We claim, for this scalar \(Q\),
\[
       \int |Q|d\mu\le C,\qquad
       \sup_B\inf_{c_B\in\mathbb C}
          \frac1{\mu(B)}\int_B |Q-c_B|\,d\mu\le C,               \tag{EI2}
\]
with the dependence in (EI1) and angular balls \(B\). The first follows from (EP8)–(EP10) by (DC1). For the second decompose \(Q\) as in R529, combining (EP7) for \(1/(2L)<s\le1/L\) with the scale \(L\) (also \(1<s\le2\) at \(L=1\)). Write \(Q=\sum_L (A_L+C_L)\) where \(A_L\) consists of that integral and \(B_L^{\rm mix}\), and \(C_L\) is the remaining corrected band of §5 there. With \(e_L=E_L(F)\) of (LA4), and sufficiently large \(b\) as in R528,
\[
     |A_L|+|C_L|^2\le C K_{L,b}*e_L,\qquad
                      e_L\le C .                               \tag{EI3}
\]
This follows from (EP4), (EP7)–(EP10) and Cauchy's derivative estimates. The two summands have absolute degrees \(\le C L\). Hence their first angular derivatives are \(O(L)\) by a differentiated smooth reproducing kernel. The \(C_L\) have the additional annular support away from (EP1).

Take \(B=B(y,r)\) with \(0<r\le1\), and \(N\) dyadic with \(1/N\le r<2/N\). The terms with \(L<N\) change by \(O(1)\) in sum on \(B\), by the derivative estimates, so use their summed value at \(y\) as \(c_B\). To bound the remaining terms choose a nonnegative trigonometric polynomial \(V\) of degrees \(O(N)\), with \(V\ge1\) on \(B\), and \(V(x)\le C_M(1+N d(x,y))^{-M}\) for a fixed sufficiently large \(M\) in terms of doubling. Such polynomials are given by powers of products of centered Fejér kernels of order comparable to \(N/4\) divided by their maxima and multiplied by a constant, taking a constant function for bounded \(N\). For \(L\ge N\), increasing \(b\) if needed,
\[
          K_{L,b}*(V\mu)(x)
           \le C(1+N d(x,y))^{-M} w_L(x)
\]
by the triangle inequality and annular integration against the doubling law, with \(w_L\) of R528. By (LA7) for \(F\), summing over expanding balls about \(y\) and using doubling yields
\[
       \sum_{L\ge N}\int V(|A_L|+|C_L|^2)d\mu\le C\mu(B).        \tag{EI4}
\]
Indeed on radius \(2^j/N\) the scale restriction in (LA7) includes every \(L\ge N\), and the decay \(2^{-jM}\) absorbs the growth of the ball masses.

The \(C_L\) with \(L\ge N\) remain orthogonal for sufficiently large scale ratios under \(V\mu\). If \(L\gg J\ge N\), the difference of frequencies belongs to the high band perturbed by \(O(J)\), and the additional shifts from \(V\) cost \(O(N)\). For a uniform sufficiently large ratio all such shifts still avoid the origin and (EP1), by the angular margin of this band. Thus (EI4) and finite overlap give
\[
                  \int_B\left|\sum_{L\ge N}C_L\right|^2d\mu
                               \le C\mu(B).
\]
Together with the absolute first norm bound for the other pieces, this proves (EI2). Larger balls use the first estimate in (EI2) and doubling.

## 3. Exponential estimate

For clarity one can deduce exponential integrability directly on the dyadic subcubes of a torus fundamental square. Their masses and those of comparable centered balls are comparable by doubling, and the parent-to-child mass ratio is bounded by \(C_{D_0}\). The coordinate marginals are Haar by (EP1), so cube boundaries have zero mass. By (EI2) the mean absolute deviation from each cube average is bounded by a uniform \(K\ge1\), replacing the constant by the average at cost at most two. On any cube \(I\), take maximal dyadic descendants with average of \(|Q-Q_I|\) greater than \(2K\). Their total mass is at most \(\mu(I)/2\), and their averages of \(Q\) differ from \(Q_I\) by at most \(2K C_{D_0}\) by the parent bound. Off their union \(|Q-Q_I|\le2K\) by continuity. Iterate on the selected cubes. The mass at depth \(j\) is \(\le2^{-j}\) and the threshold grows at most linearly in \(j\). The initial mean has bounded modulus, proving \(\int\exp(c|Q|)d\mu\le C\) for a sufficiently small uniform \(c>0\).

Use \(|G|\le\delta^{-1}+|Q|\) for smooth data, and then the fixed dilation correction of R529 §6, of norm at most two pointwise on the column. This proves (EI1). In particular for any \(p\ge0\) measurable with \(\int p\log^2(2+p)d\mu<\infty\),
\[
                   \int p |G|^2 d\mu
                     \le C\left[1+\int p\log^2(2+p)d\mu\right].   \tag{EI5}
\]
On \(|G|\le 2c^{-1}\log(2+p)\) use the stated weight directly, and elsewhere use \(p|G|^2\le C_c \exp(c|G|)\). This also holds for mixtures by integration. The result does not replace bounded algebra division: the estimate can lose arbitrarily much on very small sets.
