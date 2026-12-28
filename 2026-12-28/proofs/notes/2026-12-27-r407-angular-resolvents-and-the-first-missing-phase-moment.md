# R407. Angular resolvents and the first missing phase moment

27 December 2026. Endpoint. Conditional on failure for pairs, with no slice assumption. Working proof on the exact law. For independently selected trace corrections, an improvement of the mean spectral distance over a certain threshold forces a positive commutator difference on the **actual pair** and its phase lift. The first coefficient beyond [R405 (GTC9)](2026-12-27-r405-multiple-shifts-with-independent-trace-corrections.md) is detected by just one negative angular frequency of the inverse family. More generally there is a triangular list of such coefficients. This gives improved bounds for two classes of moving corrections. The unrestricted coefficients remain uncontrolled.

## 1. Results

Use the laws and rows in [R229 §1](2026-12-26-the-phase-in-operator-norm.md), and the notation of R405 §1. In particular \(M\to\infty,\ \Lambda\) is the polylogarithmic bound, \(\mu\) is the exact probability, \(H\) the analytic second norm closure on \(\mu\), \(P=P_H,\ \ell(y)=\int y\,d\mu\). The unimodular \(h\) is perpendicular to \(H\). We have
\[
        V=h F+R=F W,\quad W=TI+B_{\rm mat},\qquad
        R F^*=0,\quad \|R\|_\infty\le C/M .
\]
Here \(B_{\rm mat}\) is the matrix in (NPO1), \(W\) and \(V\) are analytic multipliers, and orthogonality is pointwise by the definition of \(R_0\) in [A045 §2](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex). We use \(M_a\) for multiplication on \(H\), with row and matrix versions. Define
\[
    q=P h^2,\qquad
    \mathcal C(A)=\sum_{i=1}^2(M_{A_i}^*M_{A_i}-M_{A_i}M_{A_i}^*)
\]
for a multiplier row \(A\). Each summand is positive by orthogonal compression of scalar multiplication.

Fix \(0\le\beta<1\). Write \(x_*=\sqrt2-1,\ s\downarrow0,\ (\log\Lambda/\log M)^2=o(s)\), and \(dm\) for normalized Haar measure. For each direction \(u\in\mathbb T\) allow an independent choice
\[
       B_u=T+F D_u\in\mathcal B=H\cap L^\infty(\mu),\qquad
        D_u\in H\oplus H,\qquad\|D_u\|_2\le M^\beta .
\]
Write \(d_u=\operatorname{dist}(su,\operatorname{spec}_{\mathcal B} B_u)\) and \(d_{\rm sup}(su)=\sup_{D_u}d_u\) as in R405. The spectrum uses the essential supremum algebra on this law.

**An unrestricted implication.** Suppose along the sequence
\[
            \int_{\mathbb T}d_{\rm sup}(su)\,dm(u)
                         \ge x_*-0.55s-o(s).
\]
Then, with \(c>0\) uniform along it,
\[
 \boxed{\begin{split}
     &\|M_F^*q\|\ge c\,s M^{-\beta},\qquad
           \|M_W^* M_F^* q\|=\|M_V^*q\|\le C/M,\\
     &\langle(\mathcal C(V)-\mathcal C(F))q,q\rangle
                             \ge c\,s^2 M^{-2\beta}.
 \end{split}}                                                    \tag{ARM1}
\]
More precisely one can take near-maximizing step families \(B_u\) with
\[
 \boxed{\quad
    Y=\int_{\mathbb T} u^3\,x_*(B_u-su)^{-1}\,dm(u)=F Z,\qquad
    \|Z\|_2\le C M^\beta,\quad
    \|Y\|_\infty\le1+O(s),\quad \|Y\|_2=O(\sqrt s),\quad
          \Re\ell(\bar h^2 Y)\le-0.10s .
 \quad}                                                        \tag{ARM2}
\]
These inequalities hold for sufficiently late rows. In particular a one-sided upper bound \(o(s^2 M^{-2\beta})\) on the displayed form implies
\[
                  \int d_{\rm sup}(su)\,dm(u)
                              \le x_*-0.569s+o(s).              \tag{ARM3}
\]
The \(0.569\) uses the full estimate (ARM16) below.

**Two classes of moving choices.** Suppose \(x(u)\le d_u\) are positive lower bounds with \(x(u)=x_*+O(s)\) uniformly. We require measurability of \(x\) and strong second norm measurability of the columns and resolvents below. Step choices suffice for the applications to independent suprema. Write
\[
         r_u=x_*(B_u-su)^{-1}.
\]
Then
\[
                  \int x(u)\,dm(u)\le x_*-0.606s+o(s)            \tag{ARM4}
\]
under either of the following hypotheses.

* The angular Fourier support of \(u\mapsto r_u\) is in \([-1,\infty)\). Thus \(u r_u\) has no strictly negative Fourier mode. For instance this holds when \(B_u\) extends analytically to the disk and continuously to its closure in \(\mathcal B\), with \(B_u-su\) invertible there.
* For some common admissible \(B_\circ\), \(B_u-B_\circ=F W^3 E_u\) with \(\|E_u\|_2\le M^\beta\) for analytic columns \(E_u\) on the law. There is no angular regularity requirement on this representation. With \(W\) in place of \(W^3\) the bound holds with \(0.569\).

In the second case the result holds for the circular mean of the pointwise supremum under the stated restriction with a fixed common \(B_\circ\) at each row. In the first case one may simply take \(x(u)=d_u\) when the distances satisfy the specified two-sided size condition. With a **constant** lower bound \(x(u)=x\), the first case improves to
\[
             x\le x_*-\frac{s}{\sqrt2}+o(s).
                                                                    \tag{ARM5}
\]
With \(W^r\) in the second case for fixed \(r\ge1\), the corresponding constant in this last assertion is \(\cos(\pi/(r+4))/\sqrt2\). Any constant lower bound violating such an estimate is automatically \(x_*+O(s)\) after decreasing it if necessary, by the origin bound of R405 and the Lipschitz property.

## 2. A weighted marginal of the limiting law

In §§2–5 use any family with lower bounds \(x(u)=x_*+O(s)\). Put
\[
       L_M(u)=(x_*-x(u))/s,\qquad
       g_u=(x(u)/x_*) r_u,\qquad z_u=h g_u .
\]
Here \(\|g_u\|_\infty\le1\) by the spectral norm identity in [R399 §1](2026-12-27-r399-the-inverse-law-and-two-shifts-of-the-pair-trace.md). For an anchor take any one member \(B_a\) of the family, with associated direction \(a\), and put \(g_\circ=x_* B_a^{-1}\). It is defined since \(d_{B_a}(0)\ge x(a)-s\), and \(\|g_\circ\|_\infty\le1+O(s)\).

We first have
\[
           \sup_u\|r_u-g_\circ\|_2=O(\sqrt s).                    \tag{ARM6}
\]
Indeed for \(v=(g_u+g_a)/2\), write \(T v=x_*+e-F D\), where \(\|e\|_\infty=O(s)\) is an analytic multiplier and \(\|D\|_2\le M^\beta\). This follows by averaging \(Tg_u=x(u)+su g_u-FD_u g_u\). Use the positive polynomial \(K_n\) of R405 (GTC4), with \(n=\lfloor(1-\beta)\log M/(16\log\Lambda)\rfloor\). The first line of (GTC5) works with \(z=h v,\ X=x_*+e\). In detail, the moments \(\ell((hv)^j)\) up to \(2n-2\) equal \((j+1)\ell((x_*+e)^j)\) up to \(O((n+1)^2 M^{\beta-1}\Lambda^{2n+6})\) per moment by (NPO2) and the row bound of [R394 (PCT4)](2026-12-27-r394-the-pair-phase-and-the-positive-part-of-a-compressed-commutator.md), telescoping the powers of \(Tv\). The sum of errors is \(o(s)\), and the geometric decay on the right permits removal of the Jackson weights at cost \(O(n^{-2})=o(s)\). Thus \(\ell(K_n(hv))=2\Re\ell((1+x_*+e)^{-2})-1+o(s)=O(s)\). By (GTC4) this implies \(\ell(1-|v|^2)=O(s)\). The parallelogram identity gives \(\|g_u-g_a\|_2=O(\sqrt s)\). The scalar normalization changes and the resolvent shift at \(a\) each cost \(O(s)\) in supremum norm.

Pass to any weak limit of \((g_\circ,h,g_\circ h)\), denoted by \((g,h,z)\) under \(\mathbb E\). This limit obeys R399 (ITL4)–(ITL8), since \(a_\circ=B_a^{-1}\) satisfies (ITL3), using the origin upper bound and increasing \(\beta<1\) to absorb a constant if necessary. In particular the variables are unimodular, the \(z\) marginal has density \(f(z)=2x_*^3|1+z|^2/|1-x_*z|^4\), and
\[
  \mathbb E[h^k\mid z]=V_k(z),\quad
  V_k(z)=z^k\overline{P_k(1/\bar z)},\quad
  \tau_k=V_k(x_*),\qquad x_* V'_k(x_*)=k\tau_k .
\]
Here \(P_k\) are the conditional moment polynomials of R399. Define
\[
    c_*=(1+x_*^2)/4,\qquad
    b_k=\frac1{c_*}\,\mathbb E\frac{\bar h^k}{|1+z|^2}
            =(1+k/\sqrt2)\bar\tau_k .                            \tag{ARM7}
\]
This uses the moments of \(f/|1+z|^2\) computed in R399 §3. In particular \(b_1=b_2=0\). Moreover
\[
       |b_3|<0.092,\qquad
       \sum_{k\ge1}(k^2-\tfrac12)|\tau_k|^2\le\tfrac14 .          \tag{ARM8}
\]
Indeed by R405 (GTC6), \(P_3(t)=d(t^3/3-\sqrt2 t^2+t)\), \(|d|\le1/(4/3+\sqrt2)\). Substitute \(\tau_3=\bar d(1/3-\sqrt2 x_*+x_*^2)\). For the second bound use
\(H_y(t)=1+2\sum_{k\ge1}y^k V_k(t)\), \(|y|<1\). This is continuous on the closed disk and has positive real part, by the conditional Herglotz kernel for \(h\) on the circle, full support of the \(z\) law and \(\|V_k\|_\infty\le1\). Schwarz's lemma applied after disk and half-plane automorphisms gives
\((1-x_*^2)|H_y'(x_*)|\le2\Re H_y(x_*)\).
Since \(1-x_*^2=2x_*\), this says
\[
              \left|\sum_{k\ge1}k\tau_k y^k\right|
                            \le\tfrac12\Re H_y(x_*).
\]
Square, integrate on each circle in \(y\) and increase its radius to one, using Parseval and moving the positive-index terms on the right to the left. This proves (ARM8).

## 3. Which angular coefficients enter

For \(k\ge0\) put
\[
   G_k(u)=\ell(\bar h^k K_n(z_u)),\quad
   A_k=\frac1s\int u^k G_k(u)\,dm(u),\quad
   L_k=\int u^k L_M(u)\,dm(u).
\]
For \(k\ge3\) put
\[
    E_k=\frac1s\sum_{j=1}^{k-2}(-1)^j
               \ell\!\left(\bar h^{k-j}
                      \int u^k r_u^j\,dm(u)\right).
\]
By positivity of \(K_n\), the \(A_k\) are the moments of a positive measure under the map \((u,h)\mapsto u\bar h\). In particular the Toeplitz matrices with entries \(A_{j-i}\), \(A_{-k}=\bar A_k\), are positive. Along the chosen subsequence, at every fixed finite order,
\[
 \boxed{\quad
    A_0=\sqrt2 L_0+o(1),\quad A_1=-1/2+o(1),\quad A_2=o(1),
       \qquad A_k=\sqrt2 b_k L_k+E_k+o(1)\quad(k\ge3).
 \quad}                                                         \tag{ARM9}
\]

Here are details of the common parameters and errors. For the first three entries, R405 (GTC7)–(GTC8) apply with the anchor \(g_\circ\), since that calculation only requires a normalization \(x(u)=x_*+O(s)\) bounded above by \(d_u\), and a uniformly bounded anchor inverse at the origin with \(d_{B_a}(0)\to x_*\). To spell out the substitution, if \(m_j=\ell(g_\circ^j)\) then
\[
       \ell(r_u^j)=m_j+(j su/x_*)m_{j+1}+O_j(s^2+M^{\beta-1})
                                                             \tag{ARM10}
\]
for fixed \(j\). First compare the \(j\)-th powers using \(B_a\) at the same center \(su\). By the resolvent identity the error contains \(F(D_a-D_u)\) times bounded analytic multipliers. Then use the geometric expansion for \(B_a-su\). We have \(m_1,m_2,\ell(T^2)=o(1)\) by R399, and \(m_3\to m,\ |m|\le0.071069\). In particular, with \(c_1=1+1/\sqrt2\), (GTC5) gives uniformly in \(u\)
\[
 \begin{split}
    G_0(u)&=\sqrt2 s L_M(u)+o(s),\\
    G_1(u)&=-\tfrac12(m_1+s\bar u)+o(s),\\
    G_2(u)&=\tfrac12(m_2+(3+2x_*)\overline{\ell(T^2)})
                                    +c_1 su\,m+o(s).
 \end{split}                                                      \tag{ARM11}
\]
This proves the low entries. Uniformity also follows directly by applying (GTC5) along any sequence of directions, with the same anchor limits.

For higher \(k\), put \(t=x(u)/x_*=1-s L_M(u)/x_*\). The positive terms of index \(j\ge1\) in the Jackson expansion of \(G_k\) have factor \((-1)^j t^j\) times the Jackson coefficient. After removing these factors their moments are
\[
 \begin{cases}
  \ell(\bar h^{k-j}r_u^j),&1\le j\le k-2,\\
  0,&j=k-1,\\
  (j-k+1)\ell(r_u^k (x_*+su r_u)^{j-k})+\text{error},&j\ge k.
 \end{cases}                                                     \tag{ARM12}
\]
For \(j=k-1\) use \(h\perp H\). For negative terms of absolute index \(j\ge0\), including the constant term just once, the corresponding formulas are
\[
       (j+k+1)\overline{\ell(T^k(x_*+su r_u)^j)}+\text{error}.     \tag{ARM13}
\]
These use (NPO2) with \(r_u^j\) and \(T r_u=x_*+su r_u-FD_u r_u\). In taking \(j\le2n-2\), include the factor \(t^j\) when estimating row and trace errors. Thus powers of \(r_u\) have norm at most one after including the corresponding powers of \(t\), and powers of \(t(x_*+su r_u)\) are bounded by a geometric sequence. The analogue of the error in §2 is \(O_k((n+1)^2 M^{\beta-1}\Lambda^{2n+2k+6})\) per term, still summing to \(o(s)\).

To justify Taylor estimates in (ARM13) independently of \(\|T\|_\infty\), for \(0\le l\le k\) write \(W_{l,j}=\ell(T^l(x_*+su r_u)^j)\). For \(l,j\ge1\),
\[
   W_{l,j}=x_* W_{l,j-1}+su W_{l-1,j}
               +O_k(s M^{\beta-1}\Lambda^k).
\]
This is substitution in one factor \(T r_u\) using the row bound. Drop this error, keeping the original \(W_{l,0}=\ell(T^l)=O_k(1)\) and \(W_{0,j}=\ell((x_*+su r_u)^j)\). The accumulated error is \(O_k(s M^{\beta-1}\Lambda^k)\) by induction and geometric summation in \(x_*\). Even after multiplication by \(t^j\) for \(j\le2n\) it sums to \(o(s)\), since \(t^{2n}\le\exp(O(ns))=M^{o(1)}\). For a fixed \(R\in(x_*,1)\), the ideal sequences are \(O_k((j+1)^k R^j)\) by this recursion. The factor \(t^j\) can be included by increasing \(R<1\) slightly. This bound and (ARM12) permit replacing all Jackson coefficients by 1 and extending the ideal sums to infinity at cost \(O_k(n^{-2})=o(s)\).

At \(t=1\), each summed part except the finite first line in (ARM12) is a constant plus a linear combination of \(su,s\bar u\), up to \(o(s)\), with coefficients independent of \(u\). Indeed expand the factors \((x_*+su r_u)^j\) through first order, using (ARM10) at the fixed powers \(k,k+1\) or \(1\). The Taylor remainders cost \(O_k((j+1)^2 R^j(s^2+M^{\beta-1}))\) before the outer factors \(j\pm k+1\), with a fixed increased \(R<1\). For the ideal recursion one just convolves with the geometric sequence in \(x_*\) at each of the \(k\) steps, preserving summability including any fixed polynomial weight. Thus the integral against \(u^k\) kills these parts through first order. The finite first line contributes exactly \(E_k\) after division by \(s\).

Finally the first derivative of the entire ideal sum in \(t\) at 1 tends uniformly in \(u\) to
\[
    \lim_{\rho\uparrow1}\frac{d}{d\rho}
       \mathbb E\left[\bar h^k\Re\frac{1-\rho z}{1+\rho z}\right]
              =-2\,\mathbb E\frac{\bar h^k}{|1+z|^2}
              =-2 c_* b_k .
\]
Indeed each fixed moment converges by (ARM6), including the low mixed terms. The geometric bounds on the tails above also apply after two differentiations and justify convergence to the radial derivative and a uniform Taylor remainder \(O(s^2)\). To pass the derivative inside the limiting expectation, use
\(\left|2z/(1+\rho z)^2\right|\le 4/|1+z|^2\) for \(1/2\le\rho<1,\ |z|=1\), and the density \(f\). Multiplying by \(t-1\) thus gives the remaining term of (ARM9), since \(2c_*/x_*=\sqrt2\).

## 4. Numerical bounds from positivity

Apply positivity first pointwise, using the three by three matrix of the moments \(u^kG_k(u)/s\) on the vector \((1,\sqrt2,1)\). By (ARM11), with constants \(\gamma=m_1/s\) and \(\eta=(m_2+(3+2x_*)\overline{\ell(T^2)})/(2s)\),
\[
       L_M(u)\ge \tfrac12+\tfrac12\Re(\gamma u)
             -\frac1{2\sqrt2}\Re(\eta u^2+c_1 m u^3)+o(1).
\]
The constants are bounded by (ARM11) and \(|G_k|\le G_0\). The difference between the two sides up to the error is a nonnegative function of mean \(D=L_0-1/2+o(1)\). Hence writing \(D=L_0-1/2\) below,
\[
           D\ge-o(1),\qquad |L_3|\le D+0.0215+o(1),\qquad
                 |L_k|\le D+o(1)\quad(k\ge4).                   \tag{ARM14}
\]
This avoids any smoothness requirement on \(x(u)\).

For \(K\ge3\) use the unit vector \(v_i=\sqrt{2/(K+2)}\sin((i+1)\theta)\), \(0\le i\le K,\ \theta=\pi/(K+2)\). Put \(a_j=\sum_{i=0}^{K-j}v_i v_{i+j}\), so \(a_1=\cos\theta\) by the sine recurrence with zero endpoints. Positivity in (ARM9) gives
\[
  L_0\ \ge\ \frac{\cos\theta}{\sqrt2}
       -2\Re\sum_{k=3}^K a_k b_k L_k
       -\sqrt2\,\Re\sum_{k=3}^K a_k E_k+o(1).                    \tag{ARM15}
\]
For constant \(x\) one has \(L_k=0\) whenever \(k>0\). For variable \(x\), using (ARM8), (ARM14) and Cauchy–Schwarz gives
\[
 \begin{split}
 (1+2(0.092 a_3+B_K))D
    &\ge \frac{\cos\theta}{\sqrt2}-\frac12
            -2\cdot0.092\,a_3\cdot0.0215
            -\sqrt2\,\Re\sum_{k=3}^K a_k E_k +o(1),\\
 B_K&=\tfrac12\left(\sum_{k=4}^K
              \frac{a_k^2(1+k/\sqrt2)^2}{k^2-1/2}\right)^{1/2}.
 \end{split}                                                     \tag{ARM16}
\]
When the \(E_k=o(1)\) through order \(K\), the resulting lower bounds for \(L_0\) are greater than \(0.569\) at \(K=3\) and \(0.606\) at \(K=5\). For checking the rounding, at order 3 one has \(a_3<0.13820,\ B_3=0,\ \cos\theta/\sqrt2>0.57206\). At order 5 one has
\(a_3<0.41637,\ a_4<0.19385,\ a_5<0.05379,\ B_5<0.09743,\ \cos\theta/\sqrt2>0.63708\). These bounds follow from the displayed sine sums, for example using Taylor bounds through degree 20 on \([0,\pi]\) with error at most \(\pi^{21}/21!\).

In particular for \(K=3\), \(L_0\le0.55+o(1)\) requires \(\Re E_3\ge0.103+o(1)\), by (ARM16). Here \(E_3=-\ell(\bar h^2 Y)/s\) exactly. All subsequence reductions used in §§2–4 may be applied to any candidate for a violation, so conclusions with slack hold along the original sequence.

## 5. Applying the coefficient bound

For the unrestricted claim, select directions on a finite net of mesh at most \(s\), choosing admissible corrections within \(s^2\) of each supremum at the net points. Use each correction on its nearest-point cell and take \(x(u)=d_u\). By the Lipschitz property both before and after the supremum,
\(0\le d_{\rm sup}(su)-x(u)\le3s^2\). Under the proposed lower bound on the mean, \(d_{\rm sup}(0)\ge x_*-O(s)\) by Lipschitz continuity, and \(d_{\rm sup}(0)\le x_*+o(s)\) by R405. Hence all \(x(u)=x_*+O(s)\), as required. The same argument applies under a putative violation of (ARM3) or of the mean bound for a restricted pointwise supremum, using the same restriction for all directions.

The anchor function \(\widehat r_u=x_*(B_a-su)^{-1}\) is analytic in the angular disk with uniformly bounded norm, by the bound on \(B_a^{-1}\). Consequently its integral against \(u^3\) is zero. Subtracting it in (ARM2) gives
\[
       Z=x_*^{-1}\int u^3 r_u\widehat r_u (D_a-D_u)\,dm(u).
\]
This proves the factorization and its column bound. The supremum estimate uses \(|r_u|\le x_*/x(u)\) and the second norm estimate follows by subtracting \(g_\circ\) and using (ARM6). The final assertion of (ARM2) follows from §4. Since \(\ell(\bar h^2 Y)=\langle Z,M_F^*q\rangle\), it gives the lower bound in (ARM1). On the other hand
\[
            M_V^* q=P(V^* h^2)=P(R^* h^2)
\]
since \(P(F^*h)=0\) by \(h\perp H\). The difference of commutators evaluates to
\[
       \ell((|V|^2-|F|^2)|q|^2)
                  +\|M_F^*q\|^2-\|M_V^*q\|^2.
\]
The first term is nonnegative by \(R F^*=0,\ |h|=1\). Since \(M^{\beta-1}=o(s)\), this proves (ARM1). Conversely the one-sided hypothesis of (ARM3) implies \(\|M_F^*q\|=o(s M^{-\beta})\), so \(E_3=o(1)\) by the same formula for \(Z\). Apply (ARM16) at \(K=3\).

For the angular support hypothesis of (ARM4), \((u r_u)^j\) has no negative frequencies. This follows by taking angular Fejér means first. The means are bounded in essential supremum on the product probability and converge in second norm, so the same convergence holds for each fixed power by telescoping. Thus \(\int u^k r_u^j\,dm(u)=0\) for \(k>j\). This gives \(E_k=0\) at every fixed order.

For the other hypothesis take any fixed \(r\ge1\) with \(B_u-B_\circ=F W^r E_u\). In the anchor subtraction \(B_a-B_u=F W^r(E_a-E_u)\). In every integral defining \(E_k\), replace \(r_u^j\) by \(\widehat r_u^j\), with difference of the form \(F W^r Z_{u,j}\) for analytic columns of second norm at most \(C_j M^\beta\), by the resolvent identity and telescoping fixed powers. The anchor integral is zero again. If \(3\le k\le r+2\) and \(1\le j\le k-2\), the remaining pairings are
\[
       \ell(\bar h^{k-j}F W^r Z_{u,j})
         =\ell(h^{r-k+j}F Z_{u,j})+
                   O_j(M^{\beta-1}\Lambda^{r+1})=o(s).
\]
For the first equality use (NPO1). For the second, the exponent is at least \(-1\). At \(-1\) use \(h\perp H\) exactly, and for nonnegative exponents use (NPO3) at that fixed order. This proves \(E_k=o(1)\) through order \(r+2\). Apply (ARM16) at order 3 or 5 as appropriate. For constant \(x\) use (ARM15) at order \(r+2\), or at each fixed order and then let the order increase for the angular support condition. This proves (ARM4)–(ARM5).

## 6. Scope and a further test

The projected phase square \(q\) is tested at the original pair and exact law, with the closed-bidisk gap retained. The calculation does not transfer a norm estimate for \(V\) on this law into an interior gap for \(V\). Even though \(M_W^* M_F^*q\) is small, \(M_W^*\) could have near-kernel on that output. Also holomorphic dependence of \(B_u\) on \(u\) alone does not guarantee the inverse has the required Fourier support if the parameter disk meets singularities.

For unrestricted choices, (ARM9) controls the *sum* of the low mixed modes at each order. It gives no vanishing of the cubic mode or upper estimate of the needed size for the form in (ARM1). One next test is to compare the compressions of the pointwise equal-norm rows \(F\) and \(hF\) at \(q\), using the extra equation \(F\wedge V=1/(M D)\) of R229 with its norming distance \(D\). The identity \(|V|^2=|F|^2+O(M^{-2})\) controls the forward part of this comparison only. Even the improved constants in this note permit a positive origin distance, and neither the trace range assertion nor uniform division follows.
