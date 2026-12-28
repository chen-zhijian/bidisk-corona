# R602. A necessary jump in diagonal jet metrics

28 December 2026. Endpoint. We rule out bounded diagonal profiles varying slowly in the coefficient index in R597, even without a lower bound on their weights or regularity in the row variables. The test uses only rows of degree one, with a common inverse on each of the disks being tested. A negative statement about this proposed construction does not refute R501 or the corona theorem.

## 1. Statement and choice of a disk

Use (SF2)–(SF3) for pairs on \(1/4<|f(w)|<1\) throughout the closed disk, for all rows of degree at most one. Suppose that along unbounded dimensions \(N\) one has nonempty feasible sets and jointly plurisubharmonic supports with measurable metrics
\[
       M(f)=\operatorname{diag}(d_0(f),\ldots,d_{N-1}(f)),
                           \qquad 0<d_i(f)\le C
\]
where \(C\) is independent of \(N\). Put \(r_0=1/2,\ \rho=1/8,\ R=1/4\). For \(|t|=\rho,\ |s|<R\) take
\[
            r=\sqrt{r_0^2+\rho^2},\qquad
            f_{t,s}=(r_0,t)+s w\,(-\bar t,r_0)/r .
\]
The two summands are orthogonal and the gap and upper bounds are strict. Then
\[
    \liminf_{N\to\infty}
     \int_{|t|=\rho}\int_{|s|<R}
       \max_{0\le j<N-1}|d_{j+1}(f_{t,s})-d_j(f_{t,s})|
                                      \,dA(s)\,dm_\rho(t)>0 .   \tag{DJ1}
\]
Use normalized arclength and ordinary plane area. Borel measurability on these parameter sets suffices. In particular uniformly bounded sampled profiles with a common modulus of continuity in \(j/N\) are impossible.

Suppose the integral tends to zero along a subsequence. Pass to a further subsequence with the maximum tending to zero almost everywhere on this product, by taking summable integrals. At a constant row \((r_0,t)\), \(|t|\le\rho\), the solutions are \(G=(r_0^{-1}-t q,r_0 q)^{\mathsf T}\), with \(T=q-c_t I\) and \(c_t=\bar t/(r_0(r_0^2+|t|^2))\). Hence the disk of possible \(q_0\)'s has center \(c_t\) and radius
\[
                 A_N(t)=\min_i\sqrt{d_i d_{N-1-i}} .
\]
Indeed the condition is the contraction of \((M^\#)^{-1/2}T M^{-1/2}\). Its diagonal gives the bound, and constant \(q\) gives the whole disk. Test the support with dual pairing \(-t q_0\) as \(t\) varies. Submean at zero gives
\[
                    \int A_N(t)\,dm_\rho(t)
                                   \ge\frac{\rho}{r_0(r_0^2+\rho^2)}.
                                                                    \tag{DJ2}
\]
Since the radii are bounded, there is a fixed \(t\) on this circle with \(\limsup A_N(t)>0\) and the neighboring differences tending to zero for almost all \(s\). This follows by the reverse Fatou bound for the radii and Fubini for the differences. Restrict to a subsequence with \(A_N(t)\ge\eta>0\).

For this fixed \(t\), \(f_{t,s}=(r,s w)V\) where the rows of \(V\) are \((r_0,t)/r,(-\bar t,r_0)/r\). This is a determinant-one unitary. It sends solutions of the model to \(V^*G\) and sends \(D,Y\) to \(V^*D,V^*Y\), leaving \(T\) unchanged. Thus the support in \(q\)-coordinates for the model (TC1), with the given weights at \(f_{t,s}\), is jointly plurisubharmonic. Here the functional on \(q\) is obtained from the second component of \(V G_{\rm actual}\) divided by \(r\). At \(s=0\) the radius of \(q_0\) in these coordinates is still \(A_N(t)\), directly from \(T=q\).

## 2. Limit on each slowly varying row

Fix \(s\ne0\) where the neighboring differences tend to zero. Write \(c=\bar s/(r(r^2+|s|^2))\). Work temporarily along any further subsequence with
\[
                   b_N=\min_i\sqrt{d_i d_{N-1-i}}\longrightarrow b.
\]
We claim that the support for \(\Re(x q_0+y q_1)\) converges to (MR1) with \(L=b-|c|^2/b\). Feasibility says
\[
          \|(M^\#)^{-1/2}(q-cS^*)M^{-1/2}\|\le1.               \tag{DJ3}
\]
Since the superdiagonal is fixed, \(d_j d_{N-j}\ge |c|^2\) for \(1\le j<N\). Neighboring differences give \(b\ge |c|>0\), also covering \(i=0\) by the pair \(1,N-1\). Thus all the entries have a positive lower bound eventually at this fixed parameter. Also \(q=0\) is feasible whenever the set is nonempty, since the scaled shift alone has norm equal to the maximum modulus of its entries.

For an upper limit, take any feasible sequence, passing to convergent subsequences coefficient by coefficient, possible since \(\|q-cS^*\|\le C\). Let \(q(w)\) denote the analytic limit on \(|w|<1\). For each fixed \(n\), take \(n\) consecutive indices containing a minimizer for \(b_N\). Restrict (DJ3) to this same interval on the input and output. On that interval each of \(M,M^\#\) differs by \(o(1)\) from a scalar matrix, using its own value at the minimizer. Thus the unweighted block has norm at most \(b+o(1)\), giving
\[
                         \|q(S_n)-c S_n^*\|\le b.
\]
Here \(S_n\) is the shift on \(n\) coefficients. This holds for every \(n\) since the unweighted blocks are identical wherever the interval starts. Test on normalized truncated vectors proportional to \((1,\bar w,\ldots,\bar w^{n-1})\), then let \(n\to\infty\), to obtain \(|q(w)-c\bar w|\le b\). The passage follows by geometric convergence since the limit coefficients are bounded. Multiplying by \(w\) and applying the maximum principle on circles tending to the boundary yields
\[
                               \|w q-c\|_\infty\le b .           \tag{DJ4}
\]

If \(b=|c|\), (DJ4) forces \(q=0\) and proves the claim. For \(b>|c|\), first consider a fixed polynomial \(q\) with strict (DJ4). Its unweighted compression has norm bounded by \(\|w q-c\|_\infty\) by compressing multiplication by the circle symbol \(q-c\bar w\). In (DJ3) one can move the right diagonal factor past this fixed band matrix at cost \(o(1)\) in operator norm. Indeed on each of its finitely many diagonals the neighboring differences of the inverse square roots tend to zero by the lower bound, and the norm of each error diagonal is its largest entry modulus. The two diagonal factors together have norm \(1/b_N\), so this polynomial is feasible eventually. The first coefficients of strict polynomial solutions approximate those of every (DJ4) solution. Multiply \(q\) first by a number less than one near one, using \(|c|<b\) for slack. Dilate \(w q-c\) on smaller disks and approximate the resulting \(q\) uniformly by polynomials. This proves the converse support limit.

Finally apply the scalar disk automorphism to \((w q-c)/b\) with initial value \(-c/b\). The possible functions are given by
\[
             q(w)=\frac{L h(w)}{1-(\bar c/b)w h(w)},
                   \qquad \|h\|_\infty\le1 .
\]
Taking \(h(0)=v,\ h'(0)=(1-|v|^2)u,\ |u|\le1\), proves the exact support formula (MR1).

## 3. The subharmonic compactness step

Let \(H_N(s,x,y)\) be the projected support in §2, and \(L_N(s)=H_N(s,1,0)\). On the entire parameter disk \(L_N\) is nonnegative, bounded by \(C\) by (DJ3), and subharmonic. In particular its area average over \(|s|<R/2\) is at least \(A_N(t)\ge\eta\).

For completeness these bounded nonnegative subharmonic functions have uniformly bounded local \(W^{1,2}\) norms. Smooth inside the disk by a nonnegative mollifier. For the resulting nonnegative smooth subharmonic \(v\), \(\Delta(v^2)\ge2|\nabla v|^2\). Integrate against a nonnegative smooth cutoff equal to one on a chosen smaller disk and move the Laplacian to the cutoff. This gives a uniform bound, which passes to the original functions by weak compactness in the second norm. A subsequence therefore converges locally in second norm and almost everywhere to a locally \(W^{1,2}\) function \(L\). One direct compactness argument uses a further cutoff, extends the products by zero and approximates them by convolution at scale \(\epsilon\). Their second-norm errors are \(O(\epsilon)\) by the first derivative bound and translation along line segments. For each fixed scale the convolutions are uniformly bounded and equicontinuous on compact sets. Diagonal extraction gives the stated convergence, with almost everywhere convergence after a further subsequence. The area mean of \(L\) on the smaller disk is at least \(\eta\).

For almost every \(s\ne0\) the conclusion of §2 now identifies every cluster value of \(b_N\) by \(L=b-|c|^2/b\), since \(L_N\to L\). This equation uniquely determines \(b\ge |c|\). Thus the full chosen subsequence has \(H_N(s,x,y)\to H(s,x,y)\) of (MR1) for every \(x,y\) at those \(s\). The supports are locally uniformly bounded by (DJ3), so the distributional Hessian of the limit is nonnegative. R601 gives \(L=0\) almost everywhere, contradicting its area mean. This proves (DJ1).

The constant-row test (DJ2) was used before selecting the fixed shift disk. Without such a step a positive-dimensional limit of the observed coefficients would require justification, since all their radii could a priori tend to zero. The argument does not control profiles with abrupt changes, and it uses the diagonal structure in both directions of §2.
