# R500. A reduction to arbitrarily small affine cells

28 December 2026. Endpoint. We remove the arbitrary bidisk problem on each individual cell of R499. The new problem is simultaneous compatibility on a product of two finite ordered towers, with a bound independent of their lengths. All statements here are unconditional. The parameters of the construction can depend on the original parent and its individual finite cost.

## 1. Statement and the compatibility requirement

Use R499 (OD1) and the uniform algebra \(\mathcal A_{n,n}\) on two groups of \(n\) circles. On each group a nonzero frequency is positive when its last nonzero component is positive. The two frequency conditions are separate. Call an allowed Laurent polynomial **affine on the cells** if in each group every nonzero index in its support has last nonzero component equal to \(1\). Equivalently each restriction after averaging later circles is affine separately in the two current disk variables. The earlier phases can still occur with negative indices. For an individual cell and fixed earlier phases, define oscillation by the supremum of the Euclidean difference over pairs of points of that closed bidisk.

Fix \(m,\ 0<\delta'<\delta<1\). For **every** algebra row \(F\) of length \(m\) with \(\delta\le |F|\le1\) on the closed bidisk and every \(0<\epsilon<1\), there are \(n\) and such an affine Laurent polynomial row \(Q\) with
\[
 \boxed{\quad
   \delta'\le|Q|\le1\text{ on every cell},\quad
   \sup_{\rm cells}\operatorname{osc} Q\le\epsilon,\quad
   (1-\epsilon)M(F)\le M_{\mathcal A_{n,n}}(Q)
                                \le(1+\epsilon)M(F) .\quad}     \tag{ACR1}
\]
The length is unchanged. In particular uniform inversion at every gap for length \(m\) is equivalent to the following statement at every gap \(b>0\) below one: for **some** \(\eta_b>0\) and \(K_b<\infty\), independent of \(n\), all such cell-affine rows of gap \(b\), upper bound one and oscillation at most \(\eta_b\) have an inverse in the product algebra of norm at most \(K_b\). The forward implication uses (OD2) with a smaller gap, and the reverse uses (ACR1) with \(b<\delta\).

Each individual cell with oscillation \(<b/2\) has an inverse of norm at most \(2/b\): take a constant unit column norming one value of the row, then divide by its pairing. These separate inverses need not agree. The required columns are continuous on the whole torus product, with no negative frequency in either ordered group. Equivalently the restrictions on the disks at every pair of levels must agree along their common boundaries and centers as prescribed by (OD1). Only the row, not the inverse, has the frequency restriction to last component one.

## 2. A positive averaging map

We first explain why many small steps can retain the cost. On \(\mathbb T^n\) let \(p\in\mathcal L_n\) have zero mean, \(\|p\|<1\), with rotationally invariant distribution for product Haar. Use an independent copy \(q\) on the other group. Put \(s=1-\int |p|^2\). For any \(J\in\mathcal A_{n,n}\) define on the original distinguished torus
\[
   (\Phi J)(z,w)=\int J(x,y)
       \mathcal P_{p(x)}(z)\mathcal P_{q(y)}(w)\,dm_n(x)\,dm_n(y),
       \qquad \mathcal P_u(z)=\frac{1-|u|^2}{|z-u|^2}.
\]
This is a contraction also for Euclidean columns, since the weight is a probability. Its output lies in the bidisk algebra. Indeed the Fourier coefficient at a negative first index \(-k,\ k>0\), with \(w\) still fixed, uses \(\int J(x,y)p(x)^k dm_n(x)=0\) for every \(y\). The average is a character in that group and \(p\) has zero mean. The second direction is identical. Continuity holds for each finite construction and Fejér approximation finishes the assertion.

For every \(|z|=1\),
\[
        \int |z-p(x)|^2\mathcal P_{p(x)}(z)\,dm_n(x)=s .
\]
The same holds in the other variable. Consequently for fixed continuous \(F\), \(Q^*=F(p,q)\), we have
\[
 \|\Phi(Q^*J)-F\Phi J\|\le \omega(s)\|J\|,\qquad \omega(s)\to0
                                                     \quad(s\downarrow0).
                                                                  \tag{ACR2}
\]
For instance use the modulus of continuity at distance \(s^{1/4}\) plus \(4\|F\|\sqrt{s}\). Composition with \(p,q\) sends the original algebra contractively to the product algebra by polynomial approximation. Thus
\[
   \frac{M(F)}{1+M(F)\omega(s)}\le M_{\mathcal A}(Q^*)\le M(F).
                                                                  \tag{ACR3}
\]
For the lower bound apply (ACR2) to any inverse, correcting by division by the pairing if \(\omega(s)\|J\|<1\). Otherwise the claimed inequality is automatic. This uses a uniform approximation for arbitrary inverse columns, not only for polynomials of fixed degree.

## 3. Keeping just the first power at each step

Fix an integer \(D\ge1\). We construct \(p\) as above and \(U_l\in\mathcal L_n,\ 1\le l\le D\), with only first powers at the last positive index, such that simultaneously
\[
       s\to0,\qquad
       \max_{1\le l\le D}\|U_l-p^l\|\to0,\qquad
       \sup_{\text{one disk in (OD1)}}\operatorname{osc}p\to0.   \tag{ACR4}
\]
In particular the errors in the middle are uniform on all paths, even those of very small probability.

Take \(0<h<1/2,\ 0<\rho<1\). Start at \(p_0=U_{l,0}=0\). Write \(R_{l,i}=p_i^l-U_{l,i}\), and choose a continuous \(0\le\chi\le1\) equal to one on \([0,\rho/2]\) and zero on \([\rho,\infty)\). For independent circle variables \(x_i\) set
\[
 \begin{split}
   a_i&=h(1-|p_{i-1}|^2)\chi(\max_l |R_{l,i-1}|),\\
   p_i&=p_{i-1}+a_i x_i,\qquad
   U_{l,i}=U_{l,i-1}+l p_{i-1}^{l-1} a_i x_i .
 \end{split}                                                     \tag{ACR5}
\]
All coefficients are continuous functions of earlier phases. This is allowed because multiplication by \(x_i\) puts their frequencies in the positive cone. For each finite number of steps, \(\|p_i\|<1\) by \(r+h(1-r^2)<1\) for \(0\le r<1\) and compactness. The distribution is rotationally invariant by rotating all phases together, which rotates \(p_i\) by the same factor and \(U_{l,i}\) by its \(l\)-th power. Its mean is zero. On any one disk for \(p_n\), later increments average away, and the oscillation is at most \(2h\).

The increments of \(R_{l,i}\) are sums of powers \(x_i^j,\ j\ge2\), with absolute value bounded by \(C_D a_i^2\). Once the maximum reaches \(\rho\) no further movement is possible, so
\[
       \max_l\|R_{l,n}\|\le \rho+C_D h^2.
\]
Orthogonality of the increments in second mean gives for every \(i\)
\[
       \sum_{k\le i}\mathbb E a_k^2=\mathbb E|p_i|^2\le1,\qquad
       \max_l\mathbb E|R_{l,i}|^2\le C_D h^2 .
\]
Thus at any given step the probability of \(\chi<1\) is at most \(C_D h^2/\rho^2\). For \(s_i=1-\mathbb E|p_i|^2\), nonincreasing, we have
\[
       s_{i-1}^2
       \le\mathbb E(1-|p_{i-1}|^2)^2
       \le h^{-2}\mathbb E a_i^2+C_D h^2/\rho^2,\qquad
       s_n^2\le(nh^2)^{-1}+C_D h^2/\rho^2 .                     \tag{ACR6}
\]
For example let \(\rho=\sqrt h,\ n=\lceil h^{-3}\rceil\) and \(h\downarrow0\). This proves (ACR4) with \(p=p_n,U_l=U_{l,n}\). Put \(U_0=1\). Using the linear increment without controlling the previous errors would only bound a sum of size \(O_D(nh^2)\) on exceptional paths. That estimate would be inadequate for the required uniform norm.

## 4. Completion and tests

Approximate \(F\) uniformly by a polynomial \(P=\sum_{k,l=0}^D c_{kl} z^k w^l\). For this fixed polynomial use the row \(\sum c_{kl}U_k(x)U_l(y)\) with the same construction in both groups. Its distance from \(P(p,q)\) tends to zero by (ACR4). Approximate by a product Fejér mean, retaining the first-power restriction. Denote the resulting Laurent polynomial by \(Q'\). Its distance \(v\) from \(Q^*\) can be made arbitrarily small by choosing the polynomial first with sufficiently small error, then \(h\) small, then the Fejér orders large. The distance holds on every cell by contractivity. The oscillation of \(Q^*\) on each cell is bounded by the modulus of continuity of \(F\) at \(2\sqrt2 h\).

Take \(Q=Q'/(1+v)\), with gap at least \((\delta-v)/(1+v)\). Its distance from \(Q^*\) is at most \(2v\). Reciprocal costs differ by at most the uniform distance: test an inverse of one row on the other and divide by the pairing if the distance times the norm is below one, then exchange the rows. Applying (ACR3) proves (ACR1) since \(M(F)\) is finite before all these choices. This last order matters for arbitrarily large \(M(F)\). For comparison, without the first-power restriction we could take the exact composition \(Q^*\) with no gap loss and no taper in (ACR5).

By (OD2) these finite rows have realizations with asymptotically the same cost on genuine bidisks, with any further fixed gap slack. The test does not assert that the small degrees on individual cells give bounded total degree after substitution. A remaining question is how to choose compatible inverses using the conditional first powers in (ACR5). A necessary next check is extension from one group of disks with values in the algebra of the other, where the values at all earlier phases are already prescribed.
