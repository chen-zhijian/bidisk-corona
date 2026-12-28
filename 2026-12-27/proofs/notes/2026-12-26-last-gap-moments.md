# The last gap, analytic moments and the full corona estimate

26 December 2026. Approximation and endpoint. Use \(\mathcal A=A(\mathbb D^2)\) and normalized Haar measures \(m_1,m_2\). The row \(F\in\mathcal A^{1\times m}\) satisfies \(\delta\le |F|\le1\) on the full closed bidisk. Write
\[
 z=t^N,\quad w=t^{N+1},\quad N\ge2,\qquad
 f(t)=F(z,w),\quad \Gamma=\langle N,N+1\rangle,\quad
                      d=N(N-1)-1 .
\]
Use \(H^\infty_\Gamma\) for bounded functions on the circle with Fourier support in \(\Gamma\), identified with bounded analytic functions. Algebra polynomials in \(z,w\) restrict to polynomials supported in \(\Gamma\). The elementary symmetry
\[
                     i\notin\Gamma\ \Longleftrightarrow\
                     d-i\in\Gamma\qquad(i\in\mathbb Z)           \tag{LG1}
\]
was used in [029, §2](../../output/pdf/bidisk-corona-2026-12-24/notes/029-rotation-bounds.tex). In fact for \(i=qN+j,\ 0\le j<N\), membership is equivalent to \(q\ge j\). For \(d-i\) the corresponding pair is \((N-2-q,N-1-j)\). In particular \(d\) is the largest gap and every integer \(>d\) belongs to \(\Gamma\).

## 1. A criterion for all row lengths

Fix any \(0<|a|\le1/2\), and let \(\mu_N\) be the image on the torus of
\[
                       p(t)\,dm_1(t),\qquad
                  p=1+a t^{-d}+\bar a t^d .                    \tag{LG2}
\]
It represents the origin by (LG1). The following estimate for these laws alone is equivalent to the full uniform bidisk corona estimate, for each fixed row length and all gaps. For each polynomial row in the stated class there are arbitrarily large \(N\) with measurable columns such that
\[
  FZ=1,\qquad \|Z\|_{L^\infty(\mu_N)}\le K,\qquad
   \int h Z\,d\mu_N=0\quad(h\in\mathcal A,\ h(0,0)=0),           \tag{LG3}
\]
with \(K\) depending only on \(m,\delta,a\). There is no requirement that \(Z\) be analytic. The density in (LG2) is bounded above by two and, for \(|a|<1/2\), bounded below by a positive constant. This does not allow use of the one-step product Haar estimate of [062]. The underlying Haar parameter is the circle of the curve and the largest gap grows quadratically.

Here is a direct proof. Write
\[
                 t^d=z^N\bar w=w^{N-1}\bar z .
\]
Take a weak-star cluster point \(Y\) of the measures \(t^d Z\mu_N\) on the torus. The notation uses the one-to-one boundary parametrization. The unweighted curves converge weakly to \(m_2\), by Fourier testing. Both \(t^d\) and \(t^{2d}\) times those unweighted laws tend to zero weak-star, because their exponents have quadratic order against every fixed Fourier test. Thus \(\mu_N\to m_2\), \(|Y|\le K m_2\) and \(FY=a m_2\). For each fixed \(j<0\) and any \(i\), the \((i,j)\) Fourier coefficient of \(Y\) vanishes. Indeed \(t^d z^{-i}w^{-j}=z^{N-i}w^{-1-j}\) is a nonconstant analytic monomial for large \(N\). For \(i<0\) use the other representation instead. Consequently \(Y/m_2\) is bounded analytic and division by \(a\) gives a bidisk inverse of norm \(\le K/|a|\). The same proof only needs the indicated individual moments to tend to zero along the sequence. Conversely a bounded analytic corona bound gives uniform algebra inverses for polynomial rows by dilation and scalar correction, hence (LG3). The standard polynomial approximation with slack and normal limits extends the forward implication to bounded analytic rows.

There is also a version with \(w^N=z^N\), Haar in \(z\) and uniform roots. Replace \(t^d\) in the preceding argument by \(v=z^{N-1}\bar w=w^{N-1}\bar z\), and use the weight \(1+a\bar v+\bar a v\). The perturbed law represents zero. The frequencies of \(\bar v\) times the uniform law are \((1-N+kN,1-kN)\), all strictly mixed for \(N\ge2\), and similarly for \(v\). For \(N>2\), \(v\) and \(v^2\) times the uniform laws tend to zero by their growing total degrees. These observations give the identical weak-limit proof. Thus even a single high harmonic on the uniform family of lines suffices.

For comparison, (LG2) with a fixed nonzero \(a\) is not asserted to be a member of the small-degree, slowly growing envelope in (3) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). The equivalent problem (LG3) is a stronger type of test than a constant-target quadratic estimate on such laws.

## 2. Exact finite duality and a shift

Let \(k>0\) be any gap and use \(p=1+a t^{-k}+\bar a t^k,\ 0<|a|\le1/2\). Fix any \(Z\) satisfying the corresponding (LG3), write \(c=\int pZ\,dm_1\), so \(f(0)c=1\). Then
\[
                 U=t^d(pZ-c)\in (H^\infty_\Gamma)^m .          \tag{LG4}
\]
Precisely, the forbidden coefficients of \(U\) are indexed by \(d-\Gamma\), by (LG1). Their vanishing is exactly the system of analytic moments including the constant after centering. Conversely, this support condition gives the moments. Moreover
\[
             fU=a t^{d-k}
                  +t^d(1-fc)+\bar a t^{d+k},                   \tag{LG5}
\]
where the last two terms together have support strictly above \(d\). Multiplying those two terms by an ordinary disk corona inverse \(Y\) of \(f\), of norm \(\le C_{m,\delta}\), gives a solution supported above \(d\). Write \(C_f(s)\) for the least bounded semigroup solution norm for target \(t^s,\ s\in\Gamma\), and \(M_f(p)\) for the infimum bound in (LG3) for this \(p\). It follows that
\[
      |a|\, C_f(d-k)\le C_{m,\delta}(1+M_f(p)).                  \tag{LG6}
\]
Use \(|c|\le M_f(p)\) up to slack, and \(\|p\|_\infty\le2\). This direction holds even if \(p\) vanishes.

If \(|a|<1/2\), the reverse estimate is immediate. Choose \(c=f(0)^*/|f(0)|^2\) and \(U\) solving (LG5) by adding the solution supported above \(d\) to \(a\) times a semigroup solution for \(t^{d-k}\). Then \(Z=(c+t^{-d}U)/p\) works, with bound
\[
 M_f(p)\le \frac{C_{m,\delta}}{1-2|a|}
                              (1+|a| C_f(d-k)).                 \tag{LG7}
\]
For \(k\ge\kappa d,\ \kappa>0\), the denominator can be replaced by a constant depending only on \(\kappa\), **including at** \(|a|=1/2\). To see this factor \(p=|1+b t^k|^2/(1+|b|^2)\) with \(|b|\le1\) and \(\bar b/(1+|b|^2)=a\). For \(L=\lfloor d/k\rfloor+1\) put \(\Phi=(1-(-b t^k)^L)^2\). Then \(1-\Phi\) has support strictly above \(d\), and \(|\Phi|\le 2L^2 p\) by the finite geometric sum. Define
\[
                  Z=\frac{\Phi(c+t^{-d}U)}p+(1-\Phi)Y .
\]
Use any bounded interpretation on the null set of zeros. It solves \(fZ=1\), with the required bound. Indeed \(pZ=\Phi(c+t^{-d}U)+(1-\Phi)pY\) differs from \(c+t^{-d}U\) only at strictly positive frequencies. Hence all moments are preserved.

## 3. A uniform range for **every** single gap below the top

For any \(0<\theta<1\), all \(k\le(1-\theta)d\) that are gaps and all \(|a|\le1/2\), one has
\[
               \boxed{\quad M_f(p)\le C_{m,\delta,\theta}.\quad} \tag{LG8}
\]
The same holds for convex mixtures of these probabilities with the moments normalized to \(f(0)^*/|f(0)|^2\). This includes harmonics of quadratic order and densities touching zero.

Here are the spectral details. Write \(d-k=N i+(N+1)j\), \(i,j\ge0\). Since \(d-k<d\), one has \(i+j\le N-2\). The representations
\[
       t^k=z^{N-i}w^{-1-j}=z^{-1-i}w^{N-1-j}
\]
show that among all nonconstant frequencies \((r,s)\) of the weighted curve law the positive first indices are at least
\(h_z=\min(N-i,1+i)\). The positive second indices are at least \(h_w=\min(N-1-j,1+j)\). Indeed the indices solve \(Nr+(N+1)s=0,\pm k\), and the translation vector is \((N+1,-N)\). They are all strictly mixed. If \(i\ge j\), use the first coordinate. If \(j>i\), use the second. In the chosen coordinate let \(h\) be the corresponding minimum and let \(A_0=N\) or \(N+1\) be its parameter exponent. Then
\[
                            k/A_0\le C_\theta h .                \tag{LG9}
\]
For example when \(i\ge j\), \(k/N<N-i\), \(i\ge\theta d/(2(N+1))\), and \(d/N\le 4(1+i)/\theta\). When \(j>i\), \(k/(N+1)<N-1-j\), with the analogous estimate from \(j\ge\theta d/(2(N+1))\).

Use [Lifted cusp transitions](2026-12-26-lifted-cusp-transitions.md), Sections 2–5, with the chosen coordinate first, cutoff scale \(h\) and \(x=y=0,\ P=A=1\). To spell out why this applies beyond the original degree assumption there, (LC4) holds for first index \(\le h/2\), second \(\le0\), by the lower bound for the positive first indices. With the disk auxiliary inverse in \(t\), the small row measure of (LC5) has no coefficients at first index \(<-C_\theta h\), second \(\le0\), by (LG9) and analytic support on the parameter disk before multiplication by \(p\). Thus (LC6) holds at scale \(h\). The second marginal is Haar, there is no remainder, and (LC7)–(LC11) use exactly these properties. This proves (LG8) with the prescribed center. For mixtures use linearity of (LC11) or condition the solutions.

Combining (LG8) for \(\theta=1/2\) with the cutoff \(\Phi\) above proves the **uniform** estimate on the whole range
\[
   M_f(1+a t^{-k}+\bar a t^k)\le C_{m,\delta}
                                  (1+|a| C_f(d-k)).             \tag{LG10}
\]
Together (LG6) and (LG10) give a finite comparison with no lower bound on the density. The difficult case \(k=d\) corresponds exactly to \(C_f(0)\). Sublogarithmic estimates for the shifted costs are consistent with these identities but do not bound the top case uniformly.

## 4. A lossless version at a zero of the density

Set \(v=t^d,\ p=1+\Re v=|1+v|^2/2\), and \(\Gamma'=\Gamma\cup\{d\}\). For this weight the bounded functions with analytic moments in (LG3) are **exactly** \(H^\infty_{\Gamma'}\) on the parameter circle. In fact
\[
                       vpZ=(1+v)^2Z/2 .
\]
By (LG4), the condition is precisely that this product be supported in \(\Gamma'\). Conversely its coefficient at \(d\) is \(\int pZ\), so no further condition is imposed at \(d\). Multiplication by \((1+v)^2\) preserves this support. If the product has the stated support, divide by \((1+rv)^2\), \(0<r<1\), using the absolutely convergent series with powers of \(v\). The ratio \(|1+v|^2/|1+rv|^2\le1/r\) tends to 1 almost everywhere. Dominated convergence of the complex products proves the claimed support of \(Z\). This is an equality of function classes up to null sets, since \(p>0\) almost everywhere.

If \(fZ=1\), then \(f(0)\widehat Z(d)=0\), by the semigroup and (LG1). Subtract
\[
                t^d\big(I-Y f\big)\widehat Z(d)
\]
from \(Z\), where \(Y\) is any ordinary bounded disk inverse. This leaves an inverse, kills exactly the coefficient at \(d\) below the conductor and costs at most \((1+C_{m,\delta})\|Z\|_\infty\) in the correction. Thus the last-gap moment condition is literally the bounded semigroup problem with at most one additional coefficient.

There is a different identity in the Hilbert norm. Multiplication by \((1+v)/\sqrt2\) is a unitary map from \(L^2(p\,dm_1)\) onto \(L^2(dm_1)\). It carries the closure of the semigroup polynomials exactly onto
\[
         \{u\in H^2_{\Gamma'}:\widehat u(d)=\widehat u(0)\}.    \tag{LG11}
\]
Inclusion follows from the coefficients. The range contains the full closed tail \(t^{d+1}H^2\), since \((1+v)/(1+rv)\to1\) boundedly almost everywhere, and multiplication by \((1+rv)^{-1}\) preserves that tail. The low coefficients of the claimed range are then obtained by polynomials and removal of the tail. In particular the quadratic target 1 becomes \((1+v)/\sqrt2\), and all multipliers by semigroup algebra functions are unchanged. Formula (LG11) is not a bounded moment assertion.

## 5. Simultaneous and isometric lifting of signed measures

Write \(\lambda_N\) for the image of unweighted circle Haar and again \(\mu_N=p\lambda_N\) for \(p=1+\Re(t^d)\). Let \(q\) be a scalar or vector trigonometric polynomial on the two-torus with \(q m_2\perp\mathcal A\) coefficientwise. For sufficiently large \(N\) there exists a single function \(b_N\) in the \(L^1(\mu_N)\) closure of the corresponding algebra polynomials vanishing at zero with
\[
       b_N\,\mu_N=q\,\lambda_N,\qquad
       \int|b_N|\,d\mu_N=\int|q|\,d\lambda_N
                             \longrightarrow\int|q|\,dm_2 .     \tag{LG12}
\]
The solution is \(b_N=q/p\), with \(q\) evaluated on the curve. Indeed each frequency \((i,j)\) of \(q\) has \(i>0\) or \(j>0\). If \(j>0\) then \(v z^i w^j=z^{N+i}w^{j-1}\), and if \(i>0\) then \(v z^i w^j=z^{i-1}w^{N-1+j}\). These are nonconstant analytic monomials for large \(N\). Thus \(v q\) has support in \(\Gamma\setminus\{0\}\), and so does \(v^k q\) for every \(k\ge1\), by the conductor. The uniformly converging series
\[
                     b_{N,r}=\frac{2v q}{(1+rv)^2},
                              \qquad 0<r<1
\]
therefore uses only restrictions of polynomials vanishing at the origin. Here the series is taken on the parameter circle. Furthermore
\[
         p b_{N,r}=\frac{(1+v)^2}{(1+rv)^2}q\to q
                         \quad\text{in }L^1(dm_1)
\]
by the same bound as above. This proves (LG12), using weak convergence of \(\lambda_N\) for the norm limit. For the family \(w^N=z^N\) the same proof applies with \(v=z^{N-1}\bar w=w^{N-1}\bar z\). Here \(v^2=z^{N-2}w^{N-2}\), and for \(N\) larger than the degree plus two, \(v^2 q\) is a sum of nonconstant analytic monomials. Higher powers follow from the even and odd cases.

For an arbitrary finite-dimensional vector measure \(\tau\perp\mathcal A\), convolve by product Fejér kernels and then choose a diagonal in (LG12). The vector measures \(b_N\mu_N\) converge weak-star to \(\tau\), their variations to \(|\tau|\) weak-star and their norms to \(\|\tau\|_{\rm TV}\), by positivity of the smoothing and the variation argument of [(TC1)](2026-12-26-two-circle-annihilators.md). Approximating the \(b_N\) in the indicated first norms allows actual polynomial multipliers with the same conclusions. For polynomial densities \(q\), all components in (LG12) use the same scalar multiplier \(1/p\). In particular pointwise linear relations with the data that hold for \(q\) hold for \(b_N\) on the curve. This avoids separate decompositions in coordinates and preserves the Euclidean total variation.

As a consequence, the unit ball of scalar annihilators is exactly the weak-star closed hull of the tests \(b_N\mu_N\) with \(b_N\) analytic polynomial vanishing at zero and first norm at most one. One may discard any finite number of these laws. The inclusion into the annihilator ball is immediate by representation. The other inclusion follows by the lossless limit and normalization. This gives a second, sharper answer to the signed decomposition issue, with varying origin laws. It does not contradict (EL1), which concerns the more restricted processes of [062].

The single family (LG2) at \(a=1/2\) also gives the equivalence for **all** row lengths between the full uniform corona estimate and existence of uniformly bounded inverses with analytic moments for all origin laws. The new direction uses just (LG3), with no assumption of a priori analyticity. The converse is immediate from an algebra inverse. No uniform proof of (LG3) for this family, or of the equivalent unrestricted inverse estimate, has been obtained here.

