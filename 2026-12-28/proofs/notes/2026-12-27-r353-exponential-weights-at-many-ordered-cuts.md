# R353. Exponential weights at many ordered cuts

27 December 2026, endpoint. Working proof. This combines the ordered averaging in [R350 (HBI5)](2026-12-27-r350-analytic-weights-for-many-radial-bands.md) and the logarithmic tests in [R352](2026-12-27-r352-binary-coefficients-and-the-cost-of-common-domination.md). A strip map followed by exponentiation yields explicit exponents for delayed division, the radial-band test and a comparison with one probability. We include a proof of the discrete exponential estimate.

## 1. Results

Use \(A=A(\mathbb D^2)\), \(\delta\le |F|\le1\) on the closed bidisk with fixed \(m,\delta\), Euclidean norms and \(s=S_z(m,\delta)\). Put
\[
      a(S)=\frac{2}{\pi}\arcsin(1/S)\quad(S\ge1).
\]
Assume \(s\ge1\) since \(s<1\) gives uniform inversion by scalar correction. Then the following hold.

* For every \(\epsilon>0,\ \gamma>1-a(s)\), and integers \(D>n\ge0\),
\[
  z^n=FG+z^D H,\quad \|H\|_\infty\le s+\epsilon,\quad
  \|G\|_\infty\le C_{\epsilon,\gamma}
        (1+\log(1+D/(n+1)))^\gamma .                            \tag{EOC1}
\]
  The improvement over the binary exponent of R352 is strict for \(1<s<\infty\). Indeed for \(x=\arcsin(1/s)\), \(\log_2(1+\cos x)\) is strictly concave on \([0,\pi/2]\) with endpoint values \(1,0\).
* For every \(\gamma>1-a(s)/2\), every probability \(\nu\) on the union of \(k\) first-coordinate bands of R348 times the whole closed disk satisfies
\[
    \sup_{H,b}\left|\int F H(z,w)\overline{b(z)}\,d\nu\right|
                          \ge c_\gamma (2k)^{-\gamma}.           \tag{EOC2}
\]
  Use a disk algebra column \(b\) and an algebra matrix \(H\) with \(m\) output rows, both contractions, of arbitrary compatible finite sizes. In particular this holds for any \(k\) first radii and no restriction on the second variable.
* For every \(\beta<a(s)\) the common domination cost of R352 (BCD6) for the separated measures in (BCD8), including replacements of small analytic moment error, is at least \(c_\beta k^\beta\) when the two errors are sufficiently small depending only on \(m,\delta,\beta\). The mutual information of (BCD7) is at least \(\beta\log k-O_\beta(1)\).

All fixed constants can depend on \(m,\delta\). No uniformity as the exponent approaches the stated endpoint is used.

## 2. The discrete exponential estimate

For \(N\ge2\) take real \(u_i\in[-1,1]\), \(0\le i\le N\), extended constantly on the two sides. For \(1\le j\le N\) put
\[
      L_j=\sum_{\ell=1}^N\frac{u_{j-\ell}-u_{j+\ell-1}}{\ell}.
\]
For every \(0<\lambda<1/2\),
\[
                 \sum_{j=1}^N e^{\lambda L_j}\le C_\lambda N.    \tag{EOC3}
\]
Let \(u(t)=u_i\) on the intervals \([i-1/2,i+1/2)\) with \(1-N\le i\le 2N-1\), and zero elsewhere. In the upper half-plane form
\[
                   V(z)=\int_{\mathbb R}\frac{u(t)}{z-t}\,dt .
\]
Then \(|\Im V|\le\pi\), so \(U=\Re\exp(\lambda V)\) is positive harmonic with \(U\ge\cos(\pi\lambda)e^{\lambda\Re V}\). At \(iN\) on the imaginary axis, \(|V|\le3\) by the support length. The Poisson integral of the boundary values of \(U\) there is at most \(U(iN)\), by mapping this point to zero and applying Fatou to circle means. The boundary limits exist except at the finitely many endpoints by the explicit integral on each interval. The Poisson density is at least \(c/N\) on \([0,N]\).

On \([j-9/10,j-3/4]\) the boundary real part of \(V\) equals \(L_j+O(1)\) uniformly. Indeed integrate in principal value. The two terms with \(\ell=1\) are bounded since the distances to both endpoints of the interval containing the point are at least \(1/4\). For \(\ell\ge2\) the integrals over the two unit intervals have coefficients \(1/\ell+O(\ell^{-2})\) and \(-1/\ell+O(\ell^{-2})\), respectively. All other retained intervals have distances of order at least \(N\) for a total bounded contribution. Integration over these \(N\) disjoint subintervals gives (EOC3). Taking \(u_i=1\) before a fixed cut and \(-1\) after it gives \(L_j=2\sum_{\ell\le N}1/\ell\) at that cut, so no fixed \(\lambda>1/2\) works.

## 3. Normalization and analytic weights

Choose \(s<S_0<S\). For \(|x|\le S_0\) put
\[
  r=\frac{1/S}{1+\sqrt{1-S^{-2}}},\qquad
  f(x)=\frac4\pi\arctan\left(\frac{x/S-r}{1-r x/S}\right).
\]
Use the branch at zero of arctangent, analytic on the unit disk, with real part between \(-\pi/4\) and \(\pi/4\) by its logarithmic formula. Thus \(|\Re f|\le1\). As \(2r/(1+r^2)=1/S\), \(f(0)=-a(S),\ f(1)=a(S)\).

For a list of complex numbers \(p_0,\ldots,p_N\) in this closed disk extend it by its endpoints and set
\[
 \begin{split}
    A_N&=\sum_{\ell=1}^N 1/\ell,\\
    Z_j&=\sum_{\ell=1}^N
            \frac{f(p_{j-\ell})-f(p_{j+\ell-1})}{\ell},\\
    h_j&=\exp\big(\lambda(Z_j-2a(S)A_N)\big).
 \end{split}                                                     \tag{EOC4}
\]
These functions are holomorphic on a neighborhood of the closed polydisk. At the ordered vertex with \(p_i=1\) for \(i<j\), \(p_i=0\) otherwise, \(h_j=1\). With \(1\le p<\infty,\ 0<\lambda<1/(2p)\), apply (EOC3) to \(u_i=\Re f(p_i)\) to obtain
\[
             \left(\sum_j |h_j|^p\right)^{1/p}
                   \le C_{p,\lambda} N^{1/p-2\lambda a(S)} .     \tag{EOC5}
\]
In particular the first norm is bounded by \(P=C_{p,\lambda} N^{1-2\lambda a(S)}\), with \(C_{p,\lambda}\ge1\).

Suppose now that \(p_i\in A\) have norms at most \(S_0\) and that
\[
             p_b(1-p_a)=F W_{ab},\quad \|W_{ab}\|\le B
                                     \quad (0\le a\le b\le N).
\]
Then
\[
      p_0-p_N=\sum_{j=1}^N h_j (p_{j-1}-p_j)+F W,
                 \qquad \|W\|\le C_{N,S_0,S,\lambda} B .         \tag{EOC6}
\]
In fact telescope \(1-h_j\) from the indicated ordered vertex to the actual tuple, factoring out \(1-p_i\) for \(i<j\) and \(p_i\) for \(i\ge j\). All divided differences have fixed bounds by integration of the first derivatives. The products of these factors with \(p_{j-1}-p_j\) are differences of two of the given parent products, including diagonal products. Sum these lifts. Only fixed \(N\) is needed for (EOC6).

## 4. Recursion for the two division estimates

For a longer ordered list with \(l\) differences and the same bounds for every ordered pair, pad by repeats of the last value up to \(N^v,\ v=\lceil\log_N l\rceil\). At each node apply (EOC6) to the endpoints of the \(N\) equal subintervals. Multiplying path weights, the sum of their moduli at depth \(j\) is at most \(P^j\) pointwise, and their \(p\)-norm at most \((P N^{-1+1/p})^j\), by induction using (EOC5). With
\[
                   \sigma=\log_N P<1
\]
upon taking \(N\) large, the original difference of endpoints is therefore
\[
  \sum_{i=1}^l g_i(p_{i-1}-p_i)+F W,\qquad
  \|W\|\le C B l^\sigma,\quad
  \sum_i |g_i|\le C l^\sigma,\quad
  \left(\sum_i |g_i|^p\right)^{1/p}\le C l^{\sigma-1+1/p}.         \tag{EOC7}
\]
Sum the geometric series of first-norm bounds for the internal corrections. The last estimate uses \(P N^{-1+1/p}\ge1\). The constant may now depend on fixed \(N\).

For (EOC1), use \(p=1\). First choose \(s<S_0<S\) with \(S_0<s+\epsilon\), then \(\lambda<1/2\) sufficiently close to \(1/2\), then fixed \(N\) sufficiently large to have \(\sigma<\min(1,\gamma)\). Use the doubling chain of R352 §2 with its masks of bound \(S_0\) and with all ordered products and adjacent differences lifted at fixed cost. Applying (EOC7) and lifting the leaf differences gives cost \(O(l^\sigma)\). The terminal coefficient is unchanged as in that section. This proves (EOC1).

For (EOC2), take \(p=2\), choosing \(S,\lambda,N\) successively with \(\lambda<1/4\) and \(\sigma<\min(1,\gamma)\). Here we detail the use of [R350 §§2–4](2026-12-27-r350-analytic-weights-for-many-radial-bands.md) with the sharper mask bound. For \(1\ge t_1\ge\cdots\ge t_k>0\) use the union of \(t_i/2\le1-|z|\le2t_i\). Set \(n_j=\lceil c/t_j\rceil\) with \(0<c<1/4\), \(n_0=0\). For integer \(B_0\ge1\) take from P01 (11), at \(D=(B_0+1)n_j\) and at \(D=B_0\) when \(j=0\),
\[
  z^{n_j}(1-q_j)=F J_j,\qquad
   q_j\in z^{B_0\max(1,n_j)}A,\quad
   \|q_j\|\le S_0,\quad \|J_j\|\le C\log(2+B_0).
\]
Division by \(z^{n_j}\) is only on the delayed residual. Put \(q_{k+1}=0\). For \(a\le b\le k\), the product \(q_b(1-q_a)\) has lift \(W_{ab}=(q_b/z^{n_a})J_a\) by the delay, of cost at most \(C\log(2+B_0)\) by the torus norm. Use zero for \(b=k+1\). Apply (EOC7) to these cuts and use \(1=q_0+FJ_0\). Write
\[
  1=FU+\sum_{j\le k,\ j\ge1}g_j q_{j-1}(1-q_j)+g_{k+1}q_k ,
\]
where \(U\) includes \(J_0\), the lift in (EOC7) and \(-\sum_{j=1}^k g_j W_{j-1,j}\).

Use \(G=U+\sum_{j=1}^k\bar z^{n_j}V_j\), \(V_j=g_j q_{j-1}J_j\). Then
\[
 \|U\|_\infty+\sqrt{k}\sup_{z,w}
            \left(\sum_j|V_j|^2\right)^{1/2}
                       \le C(2k)^\sigma\log(2+B_0).
\]
The residual has the same sum of products plus the last term, each of the first \(k\) products now multiplied by \(1-|z|^{2n_j}\). For \(y=1-|z|\) in band \(i\), if \(y>c\) all the masks have modulus at most \(S_0 e^{-B_0 c}\). Otherwise \(1-|z|^{2n_j}\le 6c\) when \(j\le i\), and for \(j>i\) including the last term \(|q_{j-1}|\le S_0 e^{-B_0 c/2}\) since \(y n_{j-1}\ge c/2\). Thus the error is at most \(C(2k)^\sigma(c+e^{-B_0 c/2})\). Take \(c=c_0/(2k)\) with \(c_0\) sufficiently small and \(B_0=\lceil 2c^{-1}\log(1/c)\rceil\) to give error below \(1/2\). The disk column \((1,(z^{n_j}/\sqrt k)_j)\) has norm at most \(\sqrt2\). Use the matrix with columns \(U,\sqrt{k} V_j\) and normalize both factors. Absorb \(\log(2+B_0)=O(\log(2k))\) in the excess exponent. This proves (EOC2).

## 5. Many cuts directly for the moment laws

Take the \(k\) shifted probability laws of R352 §4 and their probability replacements \(\sigma_j\) with error at most \(\xi\) on the algebra unit ball. At each cut \(1\le i<k\) use \(p_i\) equal to the delayed mask there, of norm at most \(S_0\). Put \(p_0=1,p_k=0\). For each \(j\) the mean of \(f(p_i)\) against \(\sigma_j\) differs from \(f(1)\) if \(i<j\), or \(f(0)\) if \(i\ge j\), by at most \(C_{S_0,S}(e+\xi)\). This follows from the same bounded quotient of \(f(x)-f(1)\) by \(1-x\) and the degree test for early cells in R352. Here \(e\) is the error in (BCD8).

Apply (EOC4)–(EOC5) directly at \(N=k,\ p=1\), with \(\lambda<1/2\). Write \(Y_j=h_j/(C_{1,\lambda} k^{1-2\lambda a(S)})\). Then \(\sum|Y_j|\le1\), and
\[
   \int\log |Y_j|\,d\sigma_j
       \ge -(1-2\lambda a(S))\log k-\log C_{1,\lambda}
                                -C_{S_0,S}(e+\xi) A_k .
\]
Unlike the lifting argument, this requires no bound on divided differences of the whole list of weights. Jensen and R352 (BCD6)–(BCD7) with \(Y_j\) in place of \(W_j\) give the stated bounds, using \(A_k\le1+\log k\). Choose the two disk radii and \(\lambda\) first, then the errors, before \(k\).

The calculation uses the sharp exponential threshold for the displayed linear sum. Analytic weights on the full polydisk could be more effective, and the actual masks satisfy additional relations through the same parent. No optimality of these exponents for arbitrary such weights or parents is established. Even at \(s=1\) the constants in (EOC1) may depend on every fixed positive exponent. The step from positive exponents to a bounded cost remains unproved.
