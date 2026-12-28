# R263. Two scales of concentrated fiber mass

27 December 2026, approximation. A limitation of the majorants in [R262](2026-12-27-r262-broadened-laws-at-every-dyadic-scale.md), even with an arbitrary number of levels. The example is admissible in [P01 (3)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). One version is uniformly solvable for all parent rows by [R257](2026-12-26-ambient-approximation-for-product-probabilities.md).

## 1. Admissible clustered probabilities

Fix \(a=0\) or \(1\). Take \(n\ge4,\ M=n^8\) and integer \(N\) with \(N^{1/4}\ge2M\). At each first coordinate \(z\in\mathbb T\) use the uniform probability \(\omega_z\) on the \(n^2\) points
\[
       u_{jr}=z^a \exp(2\pi i j/n+i r/n^3),\qquad
                              0\le j,r<n .
\]
Set
\[
   \rho(z,w)=n^{-1}+(1-n^{-1})(\Phi_{M-1}*\omega_z)(w),       \tag{TC1}
\]
where \(\Phi_{M-1}\) is the normalized Fejér kernel. Both degrees are below \(M\), the density is between \(1/n\) and \(M\), and every positive conditional moment of order \(l\) is a constant times \(z^{al}\). This gives the required annihilation of \(zA\) and the envelope. On \(w^N=z^{N+1}\), denote by \(\lambda_z\) the law giving each grid point weight \(\rho(z,w)/N\). These sum to one by the degree condition. Put \(f_z=J_N*\lambda_z\), with the kernels of (BD2).

Let \(E_{jr}\) be the arc of angular radius \(n/M\) at \(u_{jr}\), \(E\) their union, and \(D_j\) the arc of radius \(2/n^2\) at \(u_{j0}\). Then
\[
 m(E)\le C n^3/M,\quad
 \int_{\mathbb T\setminus E} f_z\,dm\le C/n,\qquad
 \int_{\cup_{(j,r)\in I} E_{jr}} f_z\,dm
                   \le C(|I|/n^2+1/n) .                       \tag{TC2}
\]
Indeed the sampled kernel for each point before weighting has mass one. Its mass beyond distance \(n/(2M)\) is \(O(1/n)\) by the bound \(C/(M t^2)\) at distance \(t\) and grid counting in successive doubled shells. Convolution with \(J_N\), of mass comparable to one, adds tail \(O(M/(nN))\). The arcs are disjoint. Charge the entire constant summand and all tails only once in each inequality. As in [R254](2026-12-26-vanishing-overlap-with-boundedly-many-bands.md) (VO2), the grid fraction in \(E\) is \(O(n^3/M+n^2/N)\), so the mass above any fixed cell density tends to one.

## 2. Allow arbitrarily many comparison scales

Uniformly in \(z\) and in all finite or countable families from (BD2), for fixed \(b,C_1\),
\[
 \int \min\left\{ f_z,\ C_1\left(1+\sum_i a_i J_{T_i}*\sigma_{i,z}\right)\right\}dm
                     \le C(b,C_1)n^{-1/2}.                    \tag{TC3}
\]
Here \(a_i\ge0,\ \sum a_i\le1,\ d_{i+1}\ge2d_i\), each \(\sigma_{i,z}\) has moments zero in orders \(1,\ldots,d_i-1\) and at most \(b\) points per equal \(d_i\)-cell. Only these fiberwise hypotheses are needed. The estimate allows a different \(1\le T\le N\) at every comparison point, and even a probability mixture of these parameters there, integrating the corresponding kernels instead of using a common \(T_i\).

Discard the complement of \(E\) by (TC2). All contributions with \(T\le n^4\), including the constant, cost \(O(C_1 n^4 m(E))=O(C_1/n)\) on \(E\). For \(T>n^4\) the total contribution from displacements exceeding \(1/(4n^3)\) is \(O(C_1/n)\) by the kernel tail and the sum of weights. A remaining contribution on \(E_{jr}\) needs a comparison point in \(D_j\) and within \(1/(3n^3)\) of \(u_{jr}\), so any point can serve only one pair.

For \(d_i\le n^{5/2}\), the number of comparison points available inside each \(D_j\), **summed over all these levels**, is
\[
       \le C b\sum_{d_i\le n^{5/2}}(1+d_i/n^2)
          \le C b(\log n+\sqrt n).
\]
The integral of \(f_z\) on the served arcs is \(O_b(n^{-1/2})\) by (TC2). For \(d_i>n^{5/2}\), the moment condition implies
\(\sigma_{i,z}(I)\le C(m(I)+1/d_i)\) on any arc \(I\), by the Fejér kernel of order \(d_i-1\) and covering. Thus the comparison mass inside \(\cup_j D_j\) is at most \(C n(n^{-2}+n^{-5/2})\) at each such level. Sum with the weights and use the bounded integral of each kernel. This proves (TC3). The same counting proof allows any bounded number of additional moving centers with arbitrary mixtures of widths and bounded total weight.

For \(a=1\) the integrated overlap still tends to zero if one adds a fixed finite measure in the second variable, independent of \(z\), of bounded total mass. In fact the Haar average in \(z\) of that measure on the rotated \(E\) is its mass times \(m(E)\). This last statement uses a bounded constant multiplier independent of \(z\).

## 3. Scope

For \(a=0\), solve the sampled problem uniformly for **all** closed-bidisk parents of fixed length and gap. The conditional function \(f_z\) is bounded by \(C(1+J_M*\omega)\) with \(\omega=\omega_z\) fixed. To see this for one center \(u\), at distance \(t={\rm dist}(w,u)\le1/M\) use the bound \(M\) for the Fejér kernel and the bounded grid mean of translates of \(J_N\). Otherwise split nodes at distance \(t/2\) from \(u\). The near part costs \(C/(Nt^2)\) using sampled mass one and the far part \(C/(Mt^2)\) by the grid mean. Apply (AP1) to the normalization of \(1+J_M*\omega\), then the last cutoff and conductor correction of R262 Section 5. This gives a uniform ambient budget on the curve at every fixed tolerance. No inversion claim follows from the failure of domination.

For \(a=1\), the same product argument would choose a different column at each first coordinate and is insufficient. The estimate (TC3) only rules out the stated majorants. In particular it does not test arbitrary sums of laws with no separation of the moment scales, nor a construction with a further level of localization inside each group.
