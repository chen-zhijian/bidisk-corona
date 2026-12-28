# R355. Sharp exponents for products and Hilbert space cuts

27 December 2026, endpoint. Working proof. We examine
\[
       a=\frac2\pi\arcsin(1/S),\qquad b=1-a,\qquad 1<S<\infty .
\]
The power \(b\) of [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) is sharp for scalar weights that factor across the ordered cuts. A common probability attaining the marginal obstruction cannot extend to all analytic moments. A different result gives the same sharp power for Hilbert space decompositions by **exact** nested projections of norm at most \(S\). In that model a normalized inverse moment of order \(p\) is uniformly bounded for \(p<1/b\), and can diverge for each \(p>1/b\), even for a single invertible contraction commuting with the cuts and admitting uniformly bounded lifts of every adjacent difference. At \(p=1/b\) we give an obstruction with two operators which commute with the cuts but do not commute with one another. Neither model settles the unrestricted analytic weight problem.

## 1. Independent factors and a common part

For \(k\ge2\) write \(s^j_i=\mathbf1_{i<j}\), \(1\le i<k,\ 1\le j\le k\). On the polydisk of radius \(S\) suppose
\[
          h_j(x)=\prod_{i=1}^{k-1} g_{ji}(x_i),\qquad
          h_j(s^j)=1
\]
with holomorphic factors. Then for \(1\le p<\infty\)
\[
         \boxed{\quad\sup_x\left(\sum_j|h_j(x)|^p\right)^{1/p}
                                   \ge k^{b/p}.\quad}             \tag{NMB1}
\]
For the converse in exponent, R353 (EOC4) is a product of this kind after fixing \(p_0=1,p_k=0\) there. In (EOC4) use a slightly larger radius than \(S\), and then \(\lambda\) close enough to \(1/(2p)\). This gives the upper bound \(C_{\epsilon,S,p} k^{b/p+\epsilon}\) for every \(\epsilon>0\).

Here is the lower estimate. Work first on the circle of radius \(R\) with \(1<R<S\). In angular variables the representing probabilities for \(0,1\) have respective densities \(p_0=1,\ p_1=P_{1/R}\) relative to normalized Haar. The common density \(\min(p_0,p_1)\) has mass \(1-a_R\), where \(a_R=2\arcsin(1/R)/\pi\). Indeed \(p_1>1\) on \(|\theta|<\alpha=\arccos(1/R)\). The integral of \(p_1-1\) over that arc is \(1-2\alpha/\pi\), by integrating the Poisson kernel using the half-angle tangent. Write the two probabilities as
\[
          (1-a_R)\mu+a_R \nu_i\qquad(i=0,1)
\]
by normalizing the common part and the remainders. On the product torus put
\[
        \sigma_j=(1-a_R)\mu^{\otimes(k-1)}
                    +a_R\bigotimes_{i=1}^{k-1}\nu_{s^j_i}.
\]
Each single marginal represents the required value. Hence \(\int\log|h_j|\,d\sigma_j\ge0\) by summing the one-variable submean inequalities. The factors do not vanish at their respective evaluation points and the logarithms are integrable by analyticity past this circle and the bounded marginal densities.

Let \(M\) denote the supremum in (NMB1), assuming it finite. In the common part Jensen gives \(k^{-1}\sum_j\log|h_j|\le\log M-p^{-1}\log k\) pointwise. In the residual parts use \(\log |h_j|\le\log M\). Thus \(0\le\log M-(1-a_R)p^{-1}\log k\). Increase \(R\) to \(S\). The same exponent holds if the logarithms have an additive interaction bounded by \(o(\log k)\) uniformly, in the sense that multiplying each normalized product by a factor of modulus between \(e^{-o(\log k)}\) and \(e^{o(\log k)}\) can change the bound only by that factor.

**A check on the dual approach.** For \(k\ge3\), no probabilities on this product torus representing **all holomorphic polynomials** at the steps can have a common submeasure of mass \(1-a_R\). In fact the marginals of any such representing laws are forced by the positive moments and conjugation. A common submeasure of that mass must have the common density above as each marginal since both cases occur at each index. Thus in the remainder of both laws \(j=2,3\), the first coordinate \(x_1\) satisfies \(\Re x_1>1\) almost surely, by the support of \((p_1-1)_+\) on the radius-\(R\) circle. Test the difference of these two laws against
\[
                            x_2 \exp(L(1-x_1)),\qquad L>0.
\]
The absolute difference of the evaluations is one by polynomial approximation on the closed polydisk for fixed \(L\). On removing the common part, the difference tends to zero by dominated convergence as \(L\to\infty\), a contradiction. Even the maximum common mass is strictly smaller by weak compactness for fixed \(R,k\), allowing the submeasure as a further variable. This only rules out that particular proof for general weights. The measure \(\sigma_j\) in the proof of (NMB1) uses the common part precisely at its maximal marginal mass.

## 2. Exact Hilbert space cuts

On a finite-dimensional Hilbert space \(X\) of dimension \(n\) let
\[
       Q_0=I,\quad Q_k=0,\qquad Q_iQ_j=Q_{\max(i,j)}
                       \quad(0\le i,j\le k),\qquad
                         \max_i\|Q_i\|\le S .
\]
These are idempotents, possibly oblique. Set \(D_j=Q_{j-1}-Q_j\), \(E_j=D_j X\), \(Y=\bigoplus_j E_j\) with the orthogonal sum norm and \(L:Y\to X,\ L(x_j)=\sum_j x_j\). The \(D_j\) are mutually annihilating idempotents summing to \(I\), so \(L^{-1}x=(D_j x)_j\). Write \(\|\cdot\|_q\) for the Schatten norm. We prove
\[
 \begin{split}
     \|L\|+\|L^{-1}\|&\le C_S k^{b/2},\\
     \|L\|_{2p}^{2p}+\|L^{-1}\|_{2p}^{2p}&\le C_{S,p} n
                          \qquad(1\le p<1/b).
 \end{split}                                                     \tag{NMB2}
\]
In particular if \(R:X^m\to X\) is a row and
\[
               R J_j=D_j,\qquad \|J_j\|\le K ,
\]
there is a right inverse of norm at most \(C_S K k^{1-a/2}\) by summing \(J_j D_j\) and using Cauchy–Schwarz. With the additional intertwining \(R D_j^{\oplus m}=D_j R\), there is one right inverse \(G\) with
\[
          \boxed{\quad \|G\|\le C_S K k^b,\qquad
             \frac1n\operatorname{tr}(RR^*)^{-p/2}
                      \le\frac1n\|G\|_p^p\le C_{S,p,m} K^p
                      \quad(1\le p<1/b).\quad}                    \tag{NMB3}
\]
Indeed \(G=L^{\oplus m} B L^{-1}\) where \(B\) acts separately on \(E_j\) by \(D_j^{\oplus m}J_j|_{E_j}\) and has norm at most \(2S K\). Then \(RG=I\). Apply (NMB2) and Schatten Hölder. Equivalently \(s_{2i-1}(G)\le\|B\|s_i(L^{\oplus m})s_i(L^{-1})\) follows by removing the first \(i-1\) singular directions in each factor and estimating the remaining product, with the removed terms of total rank at most \(2i-2\). Sum the powers by Cauchy–Schwarz. Finally \(G^*G\ge(RR^*)^{-1}\) by orthogonal projection onto \((\ker R)^\perp\). The trace assertion follows by comparing eigenvalues. Constants in the moment estimates need not be uniform up to \(p=1/b\).

## 3. A Fourier estimate at the exact power

Write \(d=\sqrt{1-S^{-2}}=\cos(\pi a/2)\). At each split the earlier and later spans have angle bound
\[
          |\langle u,v\rangle|\le d\,\|u\|\|v\|
              \quad(u\in\textstyle\sum_{j\le i} E_j,\
                    v\in\textstyle\sum_{j>i} E_j).              \tag{NMB4}
\]
Indeed \(\|v\|\le S\|v+cu\|\) for all complex \(c\), so minimize in \(c\). Conversely the same angle bound gives the indicated norm bound for projection onto either span along the other one. Zero spans cause no issue.

For arbitrary \(x_j\in E_j\) put \(P(t)=\sum_{j=1}^k e^{ijt} x_j\). Use
\[
     r=1-1/k,\qquad U(t)=(1-r e^{it})^{-a/2}
                        =\sum_{l\ge0}c_l e^{ilt}
\]
with real coefficients. The coefficient at index \(i\) in \(UP\) comes from \(j\le i\), and that in \(e^{-it}\bar U P\) comes from \(j>i\). Thus (NMB4) and Parseval give, in probability normalization,
\[
        \int |U|^2\big(\cos(t+2\arg U)-d\big)\|P(t)\|^2\,dm(t)
                         \le0 .                                 \tag{NMB5}
\]
Here \(\arg U=-(a/2)\arg(1-r e^{it})\) with the right-half-plane argument. For \(|t|\le\pi\) the bracket is at least \(-|t|\) since \(|2\arg U|\le a\pi/2\). The negative part of the whole scalar weight is bounded by \(C\), using \(|1-r e^{it}|\ge c|t|\) for \(k\ge2\). On \(|t|\le c_S/k\), \(|2\arg U|\le a k |t|\), so choosing \(c_S\) sufficiently small makes the bracket at least \((1-d)/2\) there. Also \(|U|^2\ge c k^a\) there. We get
\[
      \int_{|t-t_0|\le c_S/k}\|P(t)\|^2\,dm(t)
                     \le C_S k^{-a}\sum_j\|x_j\|^2
\]
for every center \(t_0\), by replacing \(x_j\) by \(e^{ijt_0}x_j\) and using periodic distance. At a maximum of \(\|P\|\), Bernstein's inequality gives \(\|P\|\ge\|P\|_\infty/2\) throughout an interval of radius \(\min(c_S,1/2)/k\). The vector inequality follows by scalar testing. This proves \(\|L\|\le C_S k^{b/2}\), with \(k=1\) immediate.

Apply the same result to \(Q_i^*\), with synthesis \(L_*\) on \(\bigoplus D_j^* X\). We have
\[
                 (L^{-1})^*=L_*\,\operatorname{diag}
                                   (D_j^*|_{E_j}) .
\]
The diagonal norm is at most \(2S\), proving the other assertion on operator norms and reducing the Schatten bounds to \(L\).

## 4. A sector estimate for the moments

We give the triangular completion argument explicitly. There is an operator \(C:X\to X\) with \(\|C\|\le d\) and
\[
         \langle Cx,y\rangle=\langle x,y\rangle
                          \quad(x\in E_i,\ y\in E_j,\ i<j).       \tag{NMB6}
\]
Use orthogonal blocks in the domain adapted to the successive prefix spans, and orthogonal blocks in the range adapted in reverse to the suffix spans. In these two bases prescribe the strictly lower blocks of the identity map. Each rectangle of first \(l\) columns and rows \(>l\) has norm at most \(d\) by (NMB4). Suppose the first \(l-1\) block columns have already been completed with norm at most \(d\). In the first \(l\) columns the rows \(>l\) are now fully prescribed by a map \(V\). In rows \(\le l\) the old map \(W\) on the first \(l-1\) columns satisfies
\[
             \|Wx\|\le\|(d^2 I-V^*V)^{1/2}x\|
\]
on that subspace, since the old column completion was bounded. Factor \(W\) through this square root by a contraction defined on its image of the old subspace and extend the contraction by zero on the orthogonal complement. Composing with the square root gives the required new rows \(\le l\) on all \(l\) columns. Continue from the empty subspace. This constructs \(C\).

Let \(T=L^*(I-C)L=A+iB\) with \(A,B\) self-adjoint. Then \(T\) is block upper triangular, its diagonal blocks have norms at most \(1+d\), and \(A\ge(1-d)L^*L>0\). The numerical range of \(I-C\) lies in the disk of radius \(d\) centered at one. Consequently
\[
       -(\tan\theta) A\le B\le(\tan\theta) A,\qquad
            \theta=\arcsin d=\pi b/2.
\]
Fix \(1\le p<1/b\). On a neighborhood of the segment \([0,i]\) in the complex plane, of width depending only on \(S,p\), all \(1+zt\), \(|t|\le\tan\theta,\ t\) real, have arguments of modulus strictly less than \(\pi/(2p)\). Indeed the segment itself gives at most \(\theta\), with positive real part, and the parameters are compact. Thus all eigenvalues of \(A+zB\) on that neighborhood lie in the same open sector by testing on eigenvectors. The function
\[
                      u(z)=\Re\operatorname{tr}(A+zB)^p
\]
is positive harmonic there. Use the principal power and ordinary holomorphic matrix calculus, for example local Cauchy integration around the spectrum. Positivity follows by summing the powers of the eigenvalues with multiplicities. Harnack along this fixed segment gives \(u(0)\le C_{S,p}u(i)\). By triangularity every eigenvalue of \(T\) has modulus at most \(1+d\), so
\[
           (1-d)^p\operatorname{tr}(L^*L)^p
                     \le \operatorname{tr} A^p
                     \le C_{S,p}(1+d)^p n .
\]
The first inequality is eigenvalue comparison. Apply the adjoint reduction of §3 to finish (NMB2).

## 5. An invertible contraction attaining the power

The example here is abstract. It uses no parent row or bidisk realization. For \(k\ge2\), let \(X_\beta\) be the span of \(1,z,\ldots,z^{k-1}\) with norm
\[
          \|p\|_\beta^2=\int_{\mathbb T}|p(z)|^2|1-z|^\beta\,dm(z),
                              \qquad -b\le\beta\le b .
\]
Projection onto the last \(k-i\) monomials along the first \(i\) has norm at most \(S\). To verify this, put \(w=|1-z|^\beta,\ f=(1-z)^\beta,\ \phi=\pi|\beta|/2\). For an earlier polynomial \(u\) and a later one \(v\) we have \(\int f v\bar u=0\) by positive frequencies. For negative \(\beta\) use radial dilation of \(f\) and the integrable majorant \(C|1-z|^{-b}\) for radii at least \(1/2\). Since \(f/w\) is unimodular with argument in \([-\phi,\phi]\),
\[
          |w-\cos\phi\, f|\le w\sin\phi .
\]
Insert this difference in \(\int w v\bar u\). This proves (NMB4) since \(\sin\phi\le d\), hence the projection bound. Individual monomial norms are bounded above and below by positive constants depending only on \(b\).

Let \(l=\lceil\log k\rceil\), \(\beta_h=b-2bh/l\), \(0\le h\le l\), and take the orthogonal sum \(X=\bigoplus_{h=0}^l X_{\beta_h}\), with the same suffix projections on all summands. Define \(R_0\) by mapping the polynomial in each summand identically to the next one, and the last to the first. This invertible cyclic map commutes with all the projections.

The norms of the forward steps are uniformly bounded. For the last step use \(|1-z|^{2b}\le2^{2b}\). At every other step the ratio of new to old weights is \(|1-z|^{-2b/l}\). Off the arc \(|\arg z|< k^{-A_0}\), \(A_0=2/(1-b)\), this ratio is bounded by \(C_b\) since \(l\ge\log k\). On that arc use \(\|p\|_\infty\le C_b k\|p\|_{\beta_h}\), obtained by estimating each coefficient by the unweighted first norm and applying Cauchy–Schwarz with the reciprocal weight. The new weight integrates there to at most \(C_b k^{-A_0(1-b)}\), as required.

Choose \(C_b\ge1\) uniformly large and put \(R=R_0/C_b\), a contraction. Now \(D_j\) projects onto a single monomial in each summand. Hence \(J_j=R^{-1}D_j\) is uniformly bounded, by \(\|D_j\|\le2S\) and the monomial norm bounds. But \(R^{-1}\) includes the step from \(X_b\) to \(X_{-b}\). For \(p_k=\sum_{j=0}^{k-1}z^j\),
\[
            \|p_k\|_{\beta}^2\asymp_b k^{1-\beta}.
\]
Indeed on \(|\arg z|\le 1/k\) the modulus is comparable to \(k\), and outside use \(C/|\arg z|\) and integrate. Consequently
\[
        \|R^{-1}\|\ge c_b k^b,\qquad
        \frac{\operatorname{tr}(RR^*)^{-p/2}}{\dim X}
                  \ge \frac{c_b^p k^{bp}}{k(1+\lceil\log k\rceil)} .
                                                                    \tag{NMB7}
\]
This proves the operator power in (NMB3) sharp and gives divergence for all \(p>1/b\). The critical moment \(p=1/b\) for a single commuting invertible operator is left open by these estimates.

**Critical moment for an intertwining row.** On \(X=X_{-b}\oplus X_b\), let \(A_0:X_{-b}\to X_b\) be the identity on polynomials, of norm at most \(2^b\). Take
\[
       R_1(x,y)=(x,0),\qquad R_2(x,y)=(0,2^{-b}A_0x).
\]
Then \(R=[R_1,R_2]\) is a contraction intertwining the exact cuts. Its two entries do not commute since \(R_2R_1=R_2,\ R_1R_2=0\). The diagonal blocks of \(RR^*\) are \(I\) and \(2^{-2b}A_0 A_0^*\). We can lift \(D_j\) through \(R\) using the first input to recover the first monomial component and the second input to recover the other by \(2^b A_0^{-1}\) on its monomial. This is uniformly bounded by the monomial estimates above.

We verify \(s_j(A_0^{-1})\ge c_b(k/j)^b\) for \(1\le j\le k\). Set \(r=\lfloor k/j\rfloor\), and take the \(j\)-dimensional subspace of polynomials \(p_r(z)q(z^r)\), \(\deg q<j\), with \(p_r(z)=\sum_{l=0}^{r-1}z^l\). For almost every \(\xi\in\mathbb T\),
\[
 \frac1r\sum_{z^r=\xi}|p_r(z)|^2 |1-z|^{-b}\ge c_b r^{1+b},\qquad
 \frac1r\sum_{z^r=\xi}|p_r(z)|^2 |1-z|^b\le C_b r^{1-b}.
\]
For the first inequality take the root with \(|\arg z|\le\pi/r\), where \(|p_r|\ge 2r/\pi\). For the second, that root costs at most \(C_b r^{1-b}\) after division by \(r\). For the others use \(|p_r|\le 2/|1-z|\) and sum \(C_b r^{1-b}\sum_{l\ge1}l^{-2+b}\) by angular spacing. Integrate against \(|q(\xi)|^2 dm(\xi)\) to obtain the singular value estimate by the minimum on this subspace. Consequently
\[
        \frac{1}{2k}\operatorname{tr}(RR^*)^{-1/(2b)}
                         \ge c_b\sum_{j=1}^k j^{-1}.
                                                                    \tag{NMB8}
\]
This obstruction applies to the full class in (NMB3), with the extra commutation issue as indicated.

## 6. Which analytic estimates this tests

For an ordered exact tuple, holomorphic functions of \(Q_1,\ldots,Q_{k-1}\) act by evaluation at \(s^j\) on \(E_j\). Consequently the following additional norm hypothesis would force (NMB1) at \(p=1\) even without a product condition. Suppose \(h_j(s^j)=1\) and the scalar analytic sum
\[
           H(x)=\sum_{j=1}^k(-1)^j h_j(x)(x_{j-1}-x_j),
                         \qquad x_0=1,\ x_k=0
\]
satisfies \(\|H(Q)\|\le C_S\|H\|_\infty\) for the exact cuts below, with supremum on the open polydisk of radius \(S\) and the tuple evaluation by its finite spectral decomposition. On the polynomial space of §5 instead use the weight \(w=|(1-z)/(1+z)|^b\). The same proof of (NMB4) works with \(f=((1-z)/(1+z))^b\), which has argument bounded by \(\pi b/2\) since the ratio has positive real part inside. Radial dilation is justified by \(C_b |1+z|^{-b}\). Now \(H(Q)=\sum(-1)^j D_j\) is sign alternation of the monomial coefficients. It takes \(p_k(z)\) to \(-p_k(-z)\). The input squared norm is \(O_b(k^{1-b})\) by the preceding integral on the half circle near one and integrability on the other half, while the output squared norm is at least \(c_b k^{1+b}\) by the arc of radius \(1/k\) near minus one. Thus
\[
             c_b k^b\le\|H(Q)\|\le 2 S C_S\sup_x\sum_j |h_j(x)|.
\]
This is a test for arguments that also give control on commuting operator inputs. Contractivity of scalar holomorphic functions on the polydisk alone has not been shown to imply the additional estimate for this tuple.

For the actual division problem, (EOC6) gives ordered products **modulo** lifts through \(F\). The operators of that construction need not be idempotents or give an exact direct sum, and (NMB3) has no error term repairing this. Conversely (NMB7) does not furnish a uniformly gapped scalar bidisk realization. The normalized moment estimates from [R279](2026-12-27-r279-short-and-long-shifts-in-the-spectral-comparison.md) and the newer [R357](2026-12-27-r357-exponential-trace-from-separated-products-of-smoothed-cuts.md) for actual commuting pairs use the power estimates and can be much stronger. A next test is to replace exact prefix and suffix spans in (NMB5) by the combinations of the actual cut differences with the indicated binomial coefficients. The decaying coefficients have bounded variation, so scalar errors that telescope can have bounded cost at an individual split. Their sum over all splits, and the adjoint reduction for approximate cuts, require new bounds. The sharp growth for arbitrary analytic weights, the strict slice endpoint and the unrestricted theorem remain unresolved.
