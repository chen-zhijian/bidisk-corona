# R429. A weighted perturbation excludes the scalar extremum in length three

27 December 2026. Endpoint. Conditional on hypothetical failure, for the selected parents at \(m=3\) and the **original exact laws** of [R424](2026-12-27-r424-a-bound-of-one-sixth-and-a-scalar-constraint-on-the-analytic-matrix.md). There is a strict gap below one sixth,
\[
       \boxed{\qquad \limsup\|Jg\|_2^2<1/6 .\qquad}               \tag{WPT1}
\]
The inequality holds with the supremum over the choices of those laws taken before the limsup. The proof gives no numerical size of the gap. It also gives a matrix inequality with a weight from the large space \(\mathcal X\cap\overline{\mathcal X}\), where the bar means conjugation. The weight need not be bounded or approximable by sequences of a common global bound.

## 1. The weighted estimate

Use the notation and Hilbert ultraproduct convention of [R424 §§1,2](2026-12-27-r424-a-bound-of-one-sixth-and-a-scalar-constraint-on-the-analytic-matrix.md). In particular we use [R199](2026-12-26-stability-under-analytic-row-perturbations.md) parents of fixed starting gap \(\delta>0\), of gap \(\delta-o(1)\) and upper bound one throughout the closed bidisk, with reciprocal inverse cost \(\lambda\to0\) and the stated perturbation comparison. The exact probabilities \(\nu\) and minimizing columns satisfy
\[
 X=\overline{A(\mathbb D^2)}^{L^2(\nu)},\qquad
 M_F^*1=\lambda g,\quad Fg=\lambda,\quad |g|=1\quad\text{a.e.}
\]
Write \(\mathcal X\) for the ultraproduct of the \(X\)'s, \(Jv=P_{\mathcal X}\bar v\) on \(\mathcal X\), and \(B=J^2\) there. Use \(J\) and \(B\) componentwise on columns. Norms and inner products are in the ambient second norm ultraproduct, with Hilbert–Schmidt matrix norms and first argument linear. Put
\[
 \mathcal N=\ker(J|_{\mathcal X^3}),\qquad
 K=\mathbf1_{(0,1]}(B)\quad\text{on }\mathcal X^3.
\]
Thus \(K\) projects off \(\mathcal N\) within \(\mathcal X^3\). All distances to \(\mathcal N\) use the ambient space. This cutoff is taken on the limiting space.

Use the rank-one projections \(P=gg^*, Q,\Pi=I-P-Q\) of R424 §1, where \(Q\) is the projection onto \(F^*-\lambda g\) before passing to the limit. As in [R408 (EDP5)](2026-12-27-r408-exterior-defect-and-the-three-entry-first-projection.md), put
\[
          \mathcal D(Y)=g\,\operatorname{tr}(\Pi Y)-\Pi Yg,
          \qquad \rho_H=\mathcal D(H^*).
\]
For any sequence of three by three bidisk algebra matrices \(H\) of a common uniform bound, and any \(h\) with **both** \(h,\bar h\in\mathcal X\), we have
\[
 \boxed{\begin{aligned}
  2\sum_{j\ge1}\|J^j(hHg)\|^2
   &+\max\{\operatorname{dist}(h\rho_H,\mathcal N)^2,
                  \operatorname{dist}(\bar h\rho_H,\mathcal N)^2\}\\
   &\le \|hH\Pi\|^2 .
 \end{aligned}}                                                   \tag{WPT2}
\]
The matrices here denote actual bounded sequences used for multiplication. On the full ambient ultraproduct a sequence small in second norm need not be small as a multiplier.

For \(H=I\), \(a=hg\) and \(a'=\bar h g\) belong to \(\mathcal X^3\). In particular
\[
   2\sum_{j\ge1}\|J^j a\|^2+
        \max\{\|Ka\|^2,\|Ka'\|^2\}\le\|h\|^2,
    \qquad
   \boxed{\ \|J(hg)\|^2\le (3-2\sqrt2)\|h\|^2.\ }   \tag{WPT3}
\]
Indeed, on \(0<t<1\), \(t/[2t/(1-t)+1]\le3-2\sqrt2\) by \((t-(\sqrt2-1))^2\ge0\). Use the spectral measure of \(B\) at \(a\), where finiteness excludes an atom at one. At zero both contributions vanish.

## 2. Products of two analytic inputs

The basic observation on each law is that for any \(D\in X^3\) of finite essential bound with \(FD=\lambda c\), \(c\) bounded, one has
\[
            \int (g^*D-c)\,v w\,d\nu=0 \qquad (v,w\in X).         \tag{WPT4}
\]
This follows from the exact adjoint at \(1\) on multiplying \(D\) by an algebra scalar. Approximate \(v,w\) separately by such scalars in second norm. The products converge in first norm. In applications the coefficient is uniformly bounded at every fixed perturbation scale. Thus both \(h,\bar h\) can be used as the two inputs in the limit. Even if representatives of \(h\) in \(X\) have conjugates outside \(X\), those conjugates agree in limiting second norm with a sequence in \(X\). This suffices against one other second norm input and a uniformly bounded coefficient.

We also need a weighted form of the exterior estimate. Let \(Z\) be a kernel matrix, \(FZ=0\), admitting algebra kernel approximants of common bound \(D_0\) as in R424 §1. Here and below common bounds can depend on a fixed scale. Then
\[
       h\,\mathcal D(Z),\ \bar h\,\mathcal D(Z)\in\mathcal N.     \tag{WPT5}
\]
In fact \(\|QZ\|_\infty\le C_\delta\lambda D_0\), so \(\mathcal D(Z)\) agrees with \(g\operatorname{tr}Z-Zg\) even after multiplying by either weight. That analytic vector consists of sums of two by two minors of \(g\) with columns of \(Z\). Each such minor \(L\) satisfies on the individual law
\[
           \left|\int L v w\,d\nu\right|
                 \le C bD_0\|v\|_2\|w\|_2,\qquad
       b=\lambda(1+\log(1/\lambda))(1+\log(1+\log(1/\lambda)))^2 .
\]
Indeed for algebra kernel approximants and normalized algebra inverses approaching \(g\) with bound two, [R400 (ECD2)](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md) gives \(L=FD\) at cost \(C bD_0/\lambda\). Apply (WPT4) with \(c=L/\lambda\). Pass to the approximants' limit at that fixed parent using their uniform bounds and first norm integrability of \(vw\), for instance along an almost everywhere convergent subsequence. Use \(v=h\) or \(\bar h\) and any \(w\in\mathcal X\) in the limit to get (WPT5), since \(b\to0\). The weighted vectors are analytic in second norm because the factors multiplying the weights are bounded analytic sequences. No product of three arbitrary second norm inputs has been used.

## 3. Applying the perturbation with a weight

We prove (WPT2) with the sign convention of [R404](2026-12-27-r404-a-logarithmic-penalty-and-the-series-of-alternating-projections.md). The zero case is immediate. Normalize \(\|h\|=1\) and scale \(H\) so each row is an algebra contraction. Use one row \(f\) at a time. At fixed \(0<r\le1/4\), take algebra contractions \(G(\theta)\) from [R398 (TEP3)](2026-12-27-r398-two-perturbations-and-the-first-projection.md), for the four fourth roots of unity, with
\[
   FG(\theta)=\lambda(1-C_0 br+r\theta fG(\theta)).
\]
Write \(G_j=\mathbb E_\theta\bar\theta^jG(\theta)\) and
\[
 W_r=G_1/r,\qquad V_r=G_{-1}/r,\qquad
 Z_r=-V_r+g fG_{-2}.
\]
Then \(FW_r=\lambda fG_0,\ FZ_r=0\). The strict slack allows the algebra choices at fixed scale on a tail, and replacing \(g\) just in the correction by normalized algebra inverses of bound two gives algebra kernel approximants to \(Z_r\), bounded by \(1/r+2\). All estimates in the rest of this section are **after the sequence limit for each fixed scale**. In particular the term \(b/r\) has vanished.

Use (WPT4) with \(v=h,w=\bar h\) in the perturbation equation. Parseval and the two pointwise unit bounds give
\[
 \begin{aligned}
 E_r&=r^{-2}\mathbb E_\theta\|h(G(\theta)-g)\|^2\\
    &=\|h W_r\|^2+\|hV_r\|^2+
        r^{-2}(\|h(G_0-g)\|^2+\|hG_{-2}\|^2)\\
    &\le -2\Re\int |h|^2 f V_r\le 2\sqrt{E_r}.
 \end{aligned}                                                     \tag{WPT6}
\]
In particular \(E_r\le4\) and \(\|h(Z_r+V_r)\|\le2r\). The weighted projection equations are
\[
    P_{\mathcal X}\overline{h(g^*W_r)}=J(h fG_0),
                    \qquad h Z_r^*g\perp\mathcal X .
\]
For the first, integrate \(h(g^*W_r-fG_0)v\) with \(v\in\mathcal X\), and for the second integrate \(\bar h\,g^*Z_r v\), using (WPT4) in both cases. The conjugate weight in the second test is essential.

Average over \(r=2^{-j}\) for \(n\le j<2n\), \(n\ge2\). The tangency estimate with this weight is
\[
             \left\|h\mathbb E_r(g^*W_r-Z_r^*g)\right\|
                          \le C n^{-1/2}.                         \tag{WPT7}
\]
Indeed \(L_r=-(g^*W_r+V_r^*g)=(2/r)\mathbb E_\theta\bar\theta
 [1-\Re(g^*G(\theta))]\). The bracket is nonnegative. Its average integral with weight \(|h|^2\) is \(-r^2\Re\int|h|^2 fV_r\le2r^2\), by the same pairing. Thus \(\int |h|^2|L_r|\le4r\), and \(\|L_r\|_\infty\le4/r\) at the individual laws. The absolute cross inner products of \(hL_r,hL_s\) cost at most \(16\min(r/s,s/r)\). Summing and replacing \(-V_r\) by \(Z_r\) proves (WPT7). In these weighted expressions the integrals use representatives before taking the limit and uniformly essentially bounded coefficients at each fixed scale.

Assemble the row averages as columns of \(W,Z\), and put \(A=h Z^*g\). The estimates just obtained and convexity give as \(n\to\infty\)
\[
 \begin{split}
  &\|hW\|^2+\|h Z\|^2\le 2\Re\int |h|^2\operatorname{tr}(H Z)+o(1),\\
  &\|hW\|\ge\|A\|-o(1),\qquad A\perp\mathcal X^3,\qquad
      P_{\mathcal X}\bar A=J(hHg)+o(1).
 \end{split}                                                       \tag{WPT8}
\]
All weighted norms on the left are bounded independently of \(n\) by (WPT6). The projection error uses (WPT7) and \(\|hf(G_0-g)\|\le2r\).

Since \(QZ=0\) in the limit even with this weight, split \(Z=PZ+\Pi Z\). The first part contributes zero to the integral because \(\langle hHg,A\rangle=0\). Also \(\|hPZ\|=\|A\|\). Completing the square in (WPT8) gives
\[
    2\|A\|^2+\|h\Pi(Z-H^*)\|^2\le\|hH\Pi\|^2+o(1).             \tag{WPT9}
\]
For each \(n\), (WPT5) and the pointwise bound \(|\mathcal D(Y)|\le|\Pi Y|_{\rm HS}\) from the rank-one calculation in R408 apply to the second term. It dominates each squared distance in (WPT2), since either \(h\) or \(\bar h\) gives the very same norm on the left.

In fact this term dominates \(\sum_i\operatorname{dist}(h_i\rho_H,\mathcal N)^2\) for **any finite list** \(h_i\in\mathcal X\) with representatives satisfying \(\sum_i|h_i|^2\le |h|^2\) almost everywhere at each index. For this assertion the \(h_i\) may be represented by ambient sequences defining those elements of \(\mathcal X\). Their conjugates need not lie in \(\mathcal X\). The proof of (WPT5) needs just \(h_i\in\mathcal X\) for \(h_i\mathcal D(Z)\in\mathcal N\), and then one sums the pointwise bounds before taking the sequence limit.

To finish, \(v=\bar A\) lies in \((\overline{\mathcal X}^{\,3})^\perp\). Let \(C\) be the orthogonal projection onto \(\mathcal X^3\) restricted to this domain. Then \(CC^*=I-B\). For \(\tau>0\), \((CC^*+\tau I)^{-1/2}C\) is a contraction, so
\[
    \|A\|^2\ge\langle(I-B+\tau I)^{-1}Cv,Cv\rangle .
\]
First send \(n\to\infty\) using (WPT8), then \(\tau\downarrow0\). The resulting lower bound for the liminf is \(\sum_{j\ge1}\|J^j(hHg)\|^2\) by expanding the resolvent and increasing the positive coefficients to one, as in [R404 §4](2026-12-27-r404-a-logarithmic-penalty-and-the-series-of-alternating-projections.md). This proves (WPT2) and the finite list strengthening. No weak limit of an unbounded product or exchange of a discontinuous spectral projection with the sequence limit is required.

## 4. The first projection and the equality case

Write \(U=Jg,\ x=JU,\ p=\|U\|^2\), and put \(\mathcal R=\mathcal X\cap\overline{\mathcal X}\). One consequence of (WPT3) is the following defect inequality, valid for every such sequence irrespective of extremality,
\[
       \boxed{\quad \operatorname{dist}(x,g\mathcal R)^2
                            \ge \|x\|^2-(3-2\sqrt2)p .\quad}       \tag{WPT10}
\]
Indeed \(h\mapsto gh\) is an isometry and the absolute pairing of \(x\) with \(gh\) equals \(|\langle J(gh),U\rangle|\) by symmetry of \(J\). Projecting onto \(g\mathcal R\) gives the result. In particular if \(x\in g\mathcal R\) and \(\|x\|^2=2p^2\), then \(p\le(3-2\sqrt2)/2\).

Suppose now the limsup in (WPT1) were \(1/6\), the largest value permitted by R424. Take a subsequence realizing it and a free ultrafilter. By (OSM9) one would have
\[
             p=1/6,\qquad x=g\bar u,\qquad
                   u,\bar u\in\mathcal X,\qquad \|x\|^2=2p^2 .
\]
This contradicts (WPT10). Equivalently \(Jx=2p U\) would give a ratio \(\|J(\bar u g)\|^2/\|\bar u\|^2=1/3\) in (WPT3). The argument works on any law sequence, in particular by selecting at each parent a law within a vanishing error of the supremum. If one allows multiple sequences with the same gap and descent constants, the gap in the limiting bound is uniform over those sequences by selecting one sufficiently late row and law from each purported countersequence, with \(\lambda\to0\), the gap slack tending to zero, and the same descent estimates. These are the only sequence hypotheses used here and in R424.

The proof avoids any analytic functional calculus on \(u\), including the one-sided approximation excluded by (OSM11). The real-part property there gives both \(u\) and \(\bar u\) as second norm analytic inputs. The equality of their squared moduli makes both available for the very same transverse error in (WPT9).

There is no conclusion here that the first projection vanishes. A next test is to estimate the distance of \(x\) to \(g\mathcal R\) using the linear family of kernel representatives for several inputs. Control only of the real part of a single approximant in second norm does not give a projection onto the intersection \(\mathcal R\). Any quantitative use of approximate membership would also need to track its error at the perturbation scales before sending those scales to zero.
