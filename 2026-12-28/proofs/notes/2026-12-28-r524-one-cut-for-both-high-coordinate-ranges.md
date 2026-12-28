# R524. One cut for both high coordinate ranges

28 December 2026. Endpoint. Working proof. We transfer a scalar cut to homogeneous degree for any row length and any doubling angular law of bounded doubling constant. At \(S_z=1\) the cuts on near-null adjoint vectors act as the corresponding projections in homogeneous degree, even in the ambient second norm. The same cuts have prescribed first and second moments on singular partners.

## 1. Two-coordinate masks

Fix \(m,\delta,F\) as in R353, and \(s=S_z\ge1\). Take integers \(a\ge0,\ b>0\) and set \(L=1+\log(1+(a+b)/(a+1))\). The ideal \(\mathfrak m^b\) means vanishing of total degrees below \(b\). For each \(S>s,\ \gamma>1-(2/\pi)\arcsin(1/s)\), there are algebra functions with
\[
 \begin{split}
     p&\in\mathfrak m^b,\qquad \|p\|_\infty\le S^2,\\
     z^a(1-p)&=F G_z,\qquad w^a(1-p)=F G_w,\qquad
                 \max_i\|G_i\|_\infty\le C_{S,\gamma}L^\gamma .
 \end{split}                                                     \tag{TH1}
\]
Constants allow \(m,\delta\). Indeed by R353 (EOC1) use separate \(u\in z^b A,\ v\in w^b A\) of bound \(S\) with \(z^a(1-u)\) and \(w^a(1-v)\) so divisible. For \(T>1\) put \(\phi_T(x)=(1-x)/(1-x/T^2)\). It maps the disk of radius \(T\) onto itself interchanging 0 and 1. Take
\[
            p=\phi_{S^2}(\phi_S(u)\phi_S(v)).
\]
It vanishes to the specified order since the two inner factors start at 1. The quotient of \(1-p\) by either \(1-u\) or \(1-v\) is rational with removable factors canceled and bounded on the two disks, since all remaining denominators are separated from zero. This proves (TH1).

The constant \(S^2\) is sharp for a universal scalar joining function holomorphic on the product of the two open disks of radius \(S\) with value 0 at \((0,0)\) and value 1 on \(u=1\) and on \(v=1\). If its bound is \(T>1\), compose with \(\phi_T\), obtaining value 1 at the origin and zeros on both hypersurfaces. Division by \(\phi_S(u)/S\) and then \(\phi_S(v)/S\) preserves the bound \(T\) by the one-disk Schwarz lemma. Evaluate at the origin to get \(T\ge S^2\). This tests only that scalar construction.

At \(s=1\), for every \(0<e<1\) and every \(\gamma>0\) we can require instead
\[
       \operatorname{dist}(p,[0,1])\le e,\qquad
             \max_i\|G_i\|_\infty\le C_{e,\gamma} L^\gamma        \tag{TH2}
\]
with the same divisibility and order. Apply to the disk bound in (TH1) a polynomial fixing 0 and 1 and mapping a disk of radius slightly above 1 to this neighborhood (R438 §1), choosing \(S\) sufficiently close to 1. The polynomial quotients after taking out \(p\) and \(1-p\) are bounded for fixed \(e\). For bounded \(b/(a+1)\) one may also combine the short cuts from (NRB3) by \(1-(1-u)(1-v)\) at a smaller tolerance.

## 2. Divisibility of homogeneous tails

Use the rotating-line law and \(X_\beta\) of R521 with full-support doubling constant \(\le D\). Write \(P_{\ge l}\) for the orthogonal projection onto the sum of degrees \(\ge l\). For every \(a\ge1\), each \(g=P_{\ge 3a}g\) admits a linear decomposition
\[
       g=z^a g_z+w^a g_w,\qquad
              \|g_z\|_\beta+\|g_w\|_\beta\le C_D\|g\|_\beta.      \tag{TH3}
\]
For \(a=0\) use \(g_z=g,\ g_w=0\) with the bound valid for any law. Indeed in degree \(n\ge3a\) use a smooth angular multiplier \(\chi(k/n)\) equal to 1 on \([0,1/3]\), zero on \([2/3,\infty)\), compactly supported. The first piece has \(z\)-powers \(\ge a\), the complementary piece \(w\)-powers \(\ge a\). Its kernel bound is \(C_B k_n\) in the notation of R521. By Cauchy–Schwarz the squared norm of the first piece is at most \(C_B\int|g_n|^2 w_n\,dm_\lambda\), bounded by \(C_D\|g_n\|_\beta^2\) by (AO12). The complementary estimate follows by subtraction. Division by the corresponding power preserves the second norms and the pieces retain different total degrees. Sum the squares. The proof requires only this scale-uniform angular multiplier bound.

Put \(R=M_F:X_\beta^m\to X_\beta\). By (TH1) and (TH3),
\[
 \|P_{\ge3a}x\|_\beta\le S^2\|P_{\ge b}x\|_\beta
                     + C_{S,\gamma,D} L^\gamma\|R^*x\|_\beta . \tag{TH4}
\]
Indeed for any \(g=P_{\ge3a}g\), \((1-p)g=F(G_z g_z+G_w g_w)\) and \(pg\) has order at least \(b+3a\), so that index could even replace \(b\) on the right. In particular there is a right inverse on targets in degrees \([3a,3a+b)\) modulo all degrees \(\ge3a+b\), of cost \(C_{S,\gamma,D}L^\gamma\), with no constraint on the lower degrees of the column. The resulting pairing vanishes below \(3a\).

There is a separate check on a fixed-ratio interval which even restricts the column to that interval. For \(a\ge1,\ a\le n\le C_0a\), write \(W_a(\lambda)=a\beta(I_a(\lambda))\) as in R521. Uniformly on polynomials of degree \(\le C_0a\) in \(\lambda\), the norms for \(\beta\) and \(W_a\,dm_\lambda\) are equivalent with constants depending on \(D,C_0\). One direction uses (AO12) and doubling to compare the scales \(a,\lceil C_0a\rceil\). For the other use a smooth reproducing cutoff at that higher scale and Cauchy–Schwarz as above. Choose a positive trigonometric polynomial \(q\) of degree \(\le a\) comparable to \(1/W_a\). To see existence, convolve \(1/W_a\) with the normalized power \(|1+\cdots+\lambda^{l-1}|^{2J}\), \(l=1+\lfloor a/J\rfloor\), \(2J>s(D)+2\) in R521 §7. The normalized kernel is bounded by \(C_J l(1+l d(\lambda,1))^{-2J}\) and bounded below by \(c_J l\) on an arc of radius \(1/l\), by the geometric sum and the integral of its power. The weight comparison of R521 gives the assertion since \(a/l\le J\) and \(l/a\le2\). Normalize \(q^{-1}\,dm_\lambda\) to probability. By scalar Fejér–Riesz factorization \(q\) is the squared modulus of a polynomial of degree at most \(a\) with no zeros on the closed disk. Its reversal at degree \(a\), times a positive normalization after fixing the phase, is the orthonormal polynomial at \(a\) for the normalized reciprocal law, and subsequent polynomials are its monomial shifts by the integral in R468 §4. Thus R468 §3 gives a bounded right inverse on this interval, restricting the column to the interval. Norm equivalence transfers back, as both input and output are in those degrees and truncation in total degree is identical. This argument gives no uniform constant for arbitrary \(C_0\).

## 3. The same projection in the physical norm

Assume now \(s=1,\ \|x\|_\beta=1,\ \|R^*x\|_\beta=h\). For \(b\ge3a\), \(b>0\), let \(p\) be from (TH2), and put \(t=P_{\ge3a}x,\ u=x-t\). With \(K=C_{e,\gamma,D}L^\gamma\), enlarging the constant if needed,
\[
 \boxed{\quad
    \|(1-p)t\|_\beta^2+\|pu\|_\beta^2\le C(e+K h),
    \qquad \|p x-t\|_\beta+\|\bar p x-t\|_\beta
                          \le C\sqrt{e+K h}.
          \quad}                                                 \tag{TH5}
\]
Here \(\bar p x\) is not projected. We have \(|p|^2\le\Re p+Ce\), \(|1-p|^2\le\Re(1-p)+Ce\) by (TH2). Since \(pt\) is a tail, \(\langle(1-p)t,t\rangle=\langle(1-p)t,x\rangle\) is bounded by \(Kh\) by (TH3). Since \(u\) has degrees below \(3a\), \(\langle pu,u\rangle=0\). Apply the two pointwise inequalities and then \(|p-\bar p|\le2e\). This proves (TH5), including \(a=0\) where there is no \(u\).

In particular the entire interval \([3a,3a+b)\) has
\[
                   \|P_{[3a,3a+b)}x\|_\beta^2\le C(e+Kh),
                                                                    \tag{TH6}
\]
by the order of \(pt\) and the first bound in (TH5). As \(h\to0\), (TH6) vanishes uniformly when \(b/(a+1)\le\exp(h^{-A})\) for any **fixed** \(A>0\). First fix \(e,\ \gamma<1/A\), then take \(h\to0\) before \(e\downarrow0\). In the same range the two errors of (TH5) tend to zero with a sufficiently slow choice of \(e\downarrow0\). Moreover, in physical measure,
\[
                  \int |t|\,|u|\le C\sqrt{e+K h}.
\]
Use \(1=(1-p)+p\) and Cauchy–Schwarz. The modulus is inside the integral.

## 4. The other singular vector

Suppose additionally \(R^*x=h V,\ \|V\|_\beta=1,\ R V=h x\) with \(h>0\). This can also be used for a pair of singular vectors in an initial truncation through any degree, with \(RV=h x\) then understood after truncation. The adjoint on such vectors is unchanged. For every analytic scalar \(q\in A\),
\[
                         \int q|V|^2=\int q|x|^2                 \tag{TH7}
\]
by pairing \(FqV\) with \(x\) in both ways. Higher-degree errors are orthogonal. In the range of (TH5) where \(e+K h\to0\), use \(q=p,p^2\) there. Then
\[
 \begin{split}
        \|pV\|_\beta^2&=\|t\|_\beta^2+o(1),&
        \quad \int |p(1-p)|\,|V|^2&=o(1),\\
        \|P_{\ge b}V\|_\beta^2&\ge \|t\|_\beta^2-o(1).
 \end{split}                                                     \tag{TH8}
\]
Indeed \(p^2=|p|^2+O(e)\) and \(p(1-p)\) is within \(O(e)\) of the nonnegative real axis. Use (TH5), orthogonality of \(t,u\), and (TH7). For the last estimate \(\langle pV,V\rangle=\langle pV,P_{\ge b}V\rangle=\|t\|^2+o(1)\) and apply Cauchy–Schwarz, separating the case of small \(\|t\|\) if necessary. This lower bound does not establish the reverse inequality for the second tail.

For \(a=0\) all conclusions in this section use no doubling. For fixed \(b=1\), \(p\) then has squared mean at most \(Ce\) in each ray by its zero constant and near reality. Since \(x-px\) and \(V-pV\) tend to zero, both \(x,V\) have joint first norm tending to zero. Indeed \(\|p x\|_1,\|p V\|_1\le\|p\|_2\). This is consistent with concentration of normalized disk kernels and does not alone preclude small singular values. The remaining difficulty is summing across an unbounded number of degree ranges. A next test is whether the near disjointness in (TH5) can control transfers on many ranges in a single column, taking account also of (TH7) on products of the cuts.
