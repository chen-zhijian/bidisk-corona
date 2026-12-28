# R274. All normalized inverse moments for finite commuting pairs

27 December 2026, endpoint. Working proof. We remove the hypothesis on \(S_z\) in the moment assertion (TR2) of [R270](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md). The conclusion concerns a normalized trace. It does not give an operator bound. The argument does not assert (TR1) at every threshold.

## 1. Statement and selection of a scale

Fix \(m,\delta\) and a parent \(F\in A(\mathbb D^2)^{1\times m}\) satisfying \(\delta\le |F|\le1\) on the closed bidisk. For commuting contractions \(S_1,S_2\) on a nonzero finite-dimensional Hilbert space \(X\), write
\[
 R=F(S_1,S_2),\quad A=RR^*,\quad P_t=\mathbf1_{[0,t^2]}(A),
 \qquad d(t)={\rm rank}\, P_t .
\]
We use the isometric dilation and matrix norm bound of R270 §3. The individual algebra inverse implies \(A>0\). For every \(p>0\) we claim
\[
              {\rm tr}\,A^{-p}\le C(p,m,\delta)\dim X .        \tag{AM1}
\]
In particular this holds for every semigroup compression in [R266](2026-12-27-r266-amplifying-the-wandering-spectral-test.md), without any moment or size constraint on the positive weight.

It suffices to treat \(\|S_1\|<1\), since replacing \(S_1\) by \(r S_1\) and letting \(r\uparrow1\) gives norm convergence for each fixed test. Suppose for some fixed \(a>0\) that \(d(t)t^{-a}/\dim X\) is unbounded. On each of a sequence of tests with unbounded maxima choose \(h\) attaining its maximum over \(t>0\), necessarily at a singular value. Pass to a sequence of maxima tending to infinity. Then \(h\to0,\ d=d(h)>0\), and
\[
                d(Lh)\le L^a d \qquad(L\ge1).                  \tag{AM2}
\]
We will contradict this simultaneously for all fixed \(L\) using dyadic cuts, in two uniformly equivalent metrics.

## 2. A bounded last coefficient

We need only the following weak part of [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). For each integer \(k\ge1\) and \(i\ge1\),
\[
 z^i=FG_{ik}+z^{(1+k)i} b_{ik},\qquad
 \|G_{ik}\|_\infty\le C_k,\quad \|b_{ik}\|_\infty\le M.        \tag{AM3}
\]
At \(i=0\) replace this by \(1=FG_{0k}+z^k b_{0k}\). The important point is that \(M\) is independent of \(k\), while \(C_k\) need only be finite for each \(k\). Both may depend on \(m,\delta\).

Here are details to reduce dependence on earlier power estimates. Use [R272 (OT3)](2026-12-27-r272-an-unconditional-inverse-moment-for-finite-commuting-pairs.md) repeatedly from \(n=i\) until the doubled exponent reaches or exceeds \(D+j\), absorbing any excess in the last coefficient. For \(n=0\) first use the frozen inverse at zero to reach exponent one. With \(D=n+d_0,\ d_0=k\max(1,i)\), this gives
\[
 z^n=FU+z^{D+j} W,\qquad
 \|U\|_\infty+\|W\|_\infty\le C(2+(D+j)/(n+1))^C
\]
because the cost per doubling is bounded by a fixed factor.

Use the averaging identity of the [power transfer note](2026-12-24-power-transfer.md), §1. For \(a_0=e^{-1/d_0}\xi\), \(\xi\in\mathbb T\), take frozen disk inverses \(W_{a_0}(w)\) at \(a_0\), continuous in the parameter with uniform bound by local continuation and a finite partition of unity. Set \(c_{a_0}=1-FW_{a_0}\). On \(|z|=1\) average
\[
 T=\int (z/a_0)^{d_0} P_{a_0}(z)c_{a_0}\,dm(\xi),\quad
 V_j=\int (z^{d_0+j}/a_0^{d_0}-a_0^j)P_{a_0}(z)W_{a_0}\,dm(\xi).
\]
The Poisson kernel equals \((1-|a_0|^2)z/((z-a_0)(1-\bar a_0 z))\) there. The pole cancels in both integrands. Hence \(T\in z^{d_0+1}A(\mathbb D^2)\), both norms are bounded uniformly, and
\(z^j(1-T)=FV_j+E_j\) with \(\|E_j\|_\infty\le C e^{-j/d_0}\) by the Poisson average of \((z/a_0)^{d_0}\) and the remaining term with \(a_0^j\). Thus
\[
 z^n=F[U(1-T)+z^D W V_j]+z^D[T/z^{d_0}+WE_j].
\]
Take \(j=J_k d_0\) with \(J_k\) large enough to make \(C(2+(1+J_k)k+1)^C e^{-J_k}\le1\), increasing the constants as necessary. This proves (AM3).

## 3. Summed comparison on a dyadic family

Put \(N=S_1^*\), \(T_i=(z^i b_{i1})(S_1,S_2)^*\) for \(i\ge1\), with the star on the value of the whole scalar function, and \(T_0=I\). Use the indices
\[
 \mathcal I=\{0,1,2,4,8,\ldots\},\qquad
 i^+=\max(1,2i),\qquad l_i=\max(1,i).
\]
Let \(B\) be any positive matrix with \(I\le B\le2I,\ N^*B N\le B\). View \(X\) as a Hilbert space with norm \(\|\cdot\|_B\), dilate \(N\) as the restriction of the adjoint of an isometry \(V_B\) to a coinvariant copy \(J_B X\), and denote the tail projections there by
\[
 E_i^B=V_B^i V_B^{*i}, \qquad D_i^B=E_i^B-E_{i^+}^B .
\]
For instance use the defect-space shift dilation of the adjoint of \(N\) in this metric. The embedding \(J_B\) satisfies \(J_B^*J_B=B\) when the adjoint is taken with the original metric on \(X\). In particular
\(J_B^* E_i^B J_B=N^{*i} B N^i\).

Fix \(L\ge1\). Let \(Y_i\) be arbitrary operators from finite-dimensional spaces into \(P_{Lh}X\), with \(\sup_i\|Y_i\|\le1,\ \sum_i\|Y_i\|_2^2\le d\), using the original metric and Hilbert–Schmidt norm \(\|\cdot\|_2\). Along (AM2) we claim, uniformly for these families and \(B\),
\[
 \sum_{i\in\mathcal I}\big(
 \|J_B T_i Y_i-E_i^B J_B Y_i\|_2^2
       +\|D_i^B J_B Y_i\|_2^2\big)=o(d).                      \tag{AM4}
\]
All little-oh estimates are along the chosen sequence. A fixed multiple of either family bound is harmless.

First,
\[
 \|E_i^B J_B(T_i-I)Y_i\|_2=\|J_B N^i(T_i-I)Y_i\|_2
                  \le C Lh\|Y_i\|_2
\]
by (AM3) with \(k=1\), including the trivial case \(i=0\). To control the low frequencies of \(T_iY_i\), set \(U_{ik}=b_{ik}(S_1,S_2)^* T_i Y_i\). Then
\[
 \|N^{kl_i} U_{ik}-T_iY_i\|_2\le C_k Lh\|Y_i\|_2,\qquad
 \|U_{ik}\|\le M^2,\qquad
 \|R^*U_{ik}\|_2\le M^2 Lh\|Y_i\|_2.                         \tag{AM5}
\]
For the first bound, multiply the adjoint equation from (AM3) by \(b_{i1}(S_1,S_2)^*\) for \(i>0\). At zero use the separate identity. The last bound uses commutation of all scalar adjoints with each component of \(R^*\).

Fix \(H\ge1\). The part \((I-P_{Hh})U_{ik}\) has Hilbert–Schmidt norm at most \(M^2 L\|Y_i\|_2/H\). Applying \(I-E_{i^+}^B\) to \(J_B N^{kl_i}U_{ik}\) measures exactly the norm of the part of \(J_B U_{ik}\) in the projection
\[
           D_{ik}'=E_{kl_i}^B-E_{kl_i+i^+}^B .
\]
For \(1\le k\le K\) these intervals have multiplicity at most \(C\log(2K)\) over all \(i\). Indeed for an integer slot \(v>0\), a positive dyadic \(i\) must satisfy \(v/(K+2)<i\le v\), with at most two \(k\)'s per \(i\), and the zero index adds at most one. The assertion holds for the projections by the orthogonal differences of integer tails. Consequently
\[
 \sum_{i,k\le K}^{\prime}\|D_{ik}'J_B P_{Hh} U_{ik}\|_2^2
 \le M^4 \sum_{i,k\le K}^{\prime}\|D_{ik}'J_B P_{Hh}\|_2^2
 \le C M^4\log(2K)\,d(Hh).
\]
Here the prime means all \(i\in\mathcal I,\ 1\le k\le K\). Squaring the three bounds and averaging in \(k\) yields
\[
 \frac1d\sum_i\|(I-E_{i^+}^B)J_B T_iY_i\|_2^2
 \le C M^4\left(\frac{H^a\log(2K)}{K}+\frac{L^2}{H^2}\right)
              +C_{K,L}'h^2 .                                  \tag{AM6}
\]
First let \(h\to0\), then \(K\to\infty\), then \(H\to\infty\). Together with the high-frequency estimate this proves (AM4), since \(D_i^B\le E_i^B\) and \(D_i^B\le I-E_{i^+}^B\).

## 4. A second metric and spectral separation

Use both \(I\) and
\[
                B=I+A(A+h^2 I)^{-1}.                          \tag{AM7}
\]
For the latter, \(N^*A N\le A\) by \(R^*N=N^{\oplus m}R^*\). The quadratic form of \(B-I\) on \(x\) is the infimum over \(x=u+v\) of
\(h^{-2}\langle Au,u\rangle+\|v\|^2\), as seen by minimizing in each eigendirection. Applying \(N\) to the decomposition proves \(N^* B N\le B\). The norm comparison is uniform even at the very bottom singular value.

Compressing (AM4) by \(J_B^*\) gives
\[
              \sum_i\|(B T_i-N^{*i} B N^i)Y_i\|_2^2=o(d).
\]
Since \(N^{*i} B N^i\) is self-adjoint, the same estimate on a second family \(Z_i\) as in §3 and Cauchy–Schwarz imply
\[
 \sum_i {\rm tr}\, Z_i^*(B T_i-T_i^* B)Y_i=o(d).
\]
Use the identity metric as well, with the family \(B Y_i\), whose range stays in \(P_{Lh}X\), to obtain
\[
              \sum_i {\rm tr}\, Z_i^*[B,T_i]Y_i=o(d).         \tag{AM8}
\]
Here and below the two families have the same domain at each index.

Now take \(Y_i\) with range in \(PX=P_hX\). Fix \(b>1,\ L>b\), and let \(Q_L=P_{Lh}-P_{bh}\). Use \(Z_i=Q_L T_i Y_i\), which meets the family bounds up to a fixed factor. On \(PX\), \(B\le3I/2\), whereas on \(Q_L X\) it is at least \(c_b I\), where \(c_b=1+b^2/(1+b^2)>3/2\). Apply (AM8) to \(B^jY_i,\ B^{-j-1}Z_i\) for \(0\le j<n\), first keeping \(n\) fixed. Telescoping gives
\[
 \sum_i\|Z_i\|_2^2
     = \sum_i {\rm tr}\,Z_i^* B^{-n} T_i B^n Y_i+o_n(d).
\]
The absolute value of the main term is at most \(M^2 d(3/(2c_b))^n\). Taking the limit along the sequence, then \(n\to\infty\), proves \(\sum_i\|Q_L T_i Y_i\|_2^2=o(d)\) for fixed \(L\). The remaining part above \(Lh\) contributes at most \(M^2 d/L^2\) by commutation with \(R^*\). Letting \(L\to\infty\) and using (AM4) in the original metric, identify \(X\) with its copy in that dilation and extend the spectral projections by zero. With \(E_i=E_i^I\) we have proved
\[
            \sum_i\|(I-P_{bh}) E_i Y_i\|_2^2=o(d)
                       \qquad(b>1\ \text{fixed}).              \tag{AM9}
\]

## 5. Rank growth at the selected scale

On the original dilation let \(D_i=E_i-E_{i^+},\ H_i=P D_iP,\ C_i=P(I-E_i)P\), as operators on \(PX\) for the compressions. Since \(N\) is strict, \(\sum_i H_i=I_{PX}\). Use \(Y_i=H_i^{1/2}\) in (AM4) and (AM9). It follows that
\[
 \sum_i{\rm tr}\,H_i^2=o(d),\qquad
 \sum_i\|(I-P_{bh})(I-E_i)Y_i\|_2^2=o(d).
\]
The first identity uses \(\|D_iY_i\|_2^2={\rm tr}\,H_i^2\). In the second we used \(Y_i\in PX\) in the sense of its range.

For \(g(t)=t^2/2-t^3/3\), the difference between
\({\rm tr}(g(C_i+H_i)-g(C_i))\) and \({\rm tr}(C_i-C_i^2)H_i\)
is bounded by \(3{\rm tr}\,H_i^2\) by direct expansion. Sum, use \(g(1)-g(0)=1/6\) and \(C_i-C_i^2=P(I-E_i)(I-P)(I-E_i)P\). Writing \(B_0=P_{bh}-P\), we get
\[
 (1/6-o(1))d=\sum_i\|D_i P(I-E_i)B_0\|_2^2
                   \le \sqrt{2d\,{\rm rank}\, B_0}.           \tag{AM10}
\]
The equality uses cyclicity of trace. The upper bound is the triangular calculation in R270 §2 applied to this dyadic nest. For a finite initial segment, \(T=\sum D_i P(I-E_i)\) has \(\|T\|_2^2\le d\) and the \(i,j\) blocks of \(TT^*\) for \(i\le j\) equal those of \(TP\). Thus \(\|TT^*\|_2^2\le2d\), and trace Cauchy–Schwarz bounds \(\|TB_0\|_2^2\). Increase the segment to exhaust the sum.

It follows that \(\liminf d(bh)/d\ge1+1/72\). Choose \(b>1\) with \(b^a<1+1/72\), contradicting (AM2). We have proved for each \(a>0\) a uniform estimate \(d(t)\le C_a t^a\dim X\). Taking \(a>2p\) and summing on the intervals \((2^{-j-1},2^{-j}]\) for the singular values gives (AM1).

The independent choices of the cutoff \(H\), shift count \(K\) and large spectral threshold \(L\) are essential here. The argument supplies no individual diagonal bound on \(A^{-p}\), even for a cyclic vector. The abstract construction in [R273](2026-12-27-r273-commuting-cuts-with-hereditary-trace-bounds.md) illustrates that difficulty. This proof uses the common analytic coordinate in (AM5) and does not produce either the uniform approximation of P01 (3) or strictness at one.
