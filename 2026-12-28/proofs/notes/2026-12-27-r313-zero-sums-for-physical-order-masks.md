# R313. Zero sums for physical order masks

27 December 2026, endpoint. Conditional working proof for the original independent-sample laws in [R308](2026-12-27-r308-mixed-frequencies-in-the-original-cycle-test.md). The positive estimate for fixed product sets below only requires its stated test conditions. The constructions assume failure of uniform division and \(s=S_z(m,\delta)\le1\) at the **same** pair. They use [R307 §§2–4](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md) and [R180 (OSF3)–(OSF6)](2026-12-26-order-on-conditional-fiber-samples.md). We postpone the final monomial substitution in R307 so that its radial argument applies directly.

## 1. Two conclusions

Use \(A=A(\mathbb D^2)\), Euclidean norms, normalized Haar measures \(dm,dm_2\), and rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**. The probability \(\mu=\rho\,dm_2\) has strictly positive trigonometric polynomial density and both marginals Haar. Assume (MRC1), so there is a trigonometric polynomial row \(V\) annihilating analytic columns by bilinear Haar integration, and \(E=F-V/\rho\) has conditional second norms bounded by \(\epsilon\to0\) uniformly in either coordinate. Let
\[
 T_\rho g(z)=\int \rho(z,w)g(w)\,dm(w),\qquad Pg=\int g\,dm .
\]
Use the Schatten norms of operators between the two unweighted circle second-norm spaces.

For independent \(x_a=(z_a,w_a)\) with law \(\mu\), write
\[
 \mathcal I(\mathcal O,G)=
 \int \mathbf1_{\mathcal O} F(x_1)G(x_1,x_2)\,d\mu^{\otimes2}.
\]
Test by Laurent polynomial columns of second norm at most one on the **whole** product law. Require **both sums zero** on every monomial, so \(G=g(x_2/x_1)\) with componentwise ratios.

Take masks \(q_{u,n}\) for \(u=z,w\) as in [R308 (MRC3)–(MRC4)](2026-12-27-r308-mixed-frequencies-in-the-original-cycle-test.md), with \(p_{u,n}=\mathbf1_{\{\Re q_{u,n}>1/2\}}\). Thus
\[
 q_{u,n}\in u^n A,\quad u^n(1-q_{u,n})=FJ_{u,n},\quad
 \sup_{u,n}\|\operatorname{dist}(q_{u,n},[0,1])\|_\infty+
        \epsilon\sup_{u,n}\|J_{u,n}\|_\infty=o(1).
\]
Greater delays are allowed. At a common \(n\to\infty\) use \(H'=\{p_{z,n}=p_{w,n}=1\}\), \(L'=\{p_{z,n}=p_{w,n}=0\}\), and \(\mathcal O_n=H'\times L'\).

* If \(\mu(L'\triangle L)=o(1)\) for a fixed measurable product \(L=L_z\times L_w\), then
\[
       \|T_\rho-P\|_{\mathcal S^4}=o(1)
          \quad\Longrightarrow\quad
       \sup_G|\mathcal I(\mathcal O_n,G)|=o(1).                  \tag{ZSM1}
\]
  No product condition on \(H'\) is used. Under the failure and endpoint hypotheses, [R308 §4.2](2026-12-27-r308-mixed-frequencies-in-the-original-cycle-test.md) gives the opposite behavior with a fixed angular product low cell up to vanishing mass and convergence in every fixed \(\mathcal S^q,\ q>4\). Thus the exponent four is sharp here.
* Under the same failure and endpoint hypotheses, there are sequences with
\[
 \|T_\rho-P\|\,\|\rho\|_\infty^h\to0\quad(h=1,2,\ldots),\qquad
 \|T_\rho-P\|_{\mathcal S^q}\to0\quad(2<q<\infty).                \tag{ZSM2}
\]
  The four single-sample joint mask cells have masses \(1/4+o(1)\). Let \(U_z,U_w\) be the two physical labels of R180, each uniform given its own coordinate. Define \(\mathcal O_{1/2}\) by both labels above \(1/2\) at the first sample and both at most \(1/2\) at the second. Define \(\mathcal O_>\) by the two strict comparisons \(U_u(x_1)>U_u(x_2)\), \(u=z,w\). For one common \(n\to\infty\) and the **same** monomial \(G=e_j\overline{Z(x_1)}Z(x_2)\), where \(Z=(z/w)^d,\ d\ge1\), we obtain
\[
 \liminf\ \min_{\mathcal O\in\{\mathcal O_n,\mathcal O_{1/2},\mathcal O_>\}}
             \Re\mathcal I(\mathcal O,G)
                 \ \ge\ \frac{9\delta^2}{2048m}.                \tag{ZSM3}
\]
  In particular \(G\) has pointwise norm one. The conditional operator bound is on the whole single-sample law. The individual cells can retain large conditional correlations.

## 2. The fourth norm with a fixed product low set

Replace \(L'\) by \(L\) at cost at most \(\mu(L'\triangle L)^{1/2}\) by Cauchy–Schwarz on the original product law. Put \(\alpha=F\mathbf1_{H'}\rho,\ \beta=\mathbf1_L\rho\). Write
\[
 d_0(y)=\int\rho(x)\rho(xy)\,dm_2(x),\qquad
 h(y)=\int\alpha(x)\beta(xy)\,dm_2(x).
\]
The ratio law has density \(d_0\), and the new pairing is \(\int h g\,dm_2\). For \(\widehat a(t)=\int x^{-t}a(x)\,dm_2(x)\),
\[
     \widehat d_0(t)=|\widehat\rho(t)|^2,\qquad
     \widehat h(t)=\widehat\alpha(-t)\widehat\beta(t).
\]

For a square-integrable kernel \(a\), the entries of the matrix of \(T_a\) in the two Fourier bases are its coefficients with one index reversed. For any such matrix \(A_0\),
\[
 \sum_{i,j}|(A_0)_{ij}|^4
 \le\sum_j\|A_0e_j\|^4
 \le\|A_0^*A_0\|_{\mathcal S^2}^2
 =\|A_0\|_{\mathcal S^4}^4 .
\]
The second inequality retains only diagonal entries. Thus \(\|d_0-1\|_2^2\le\|T_\rho-P\|_{\mathcal S^4}^4=o(1)\). Also
\[
 \|\widehat{\beta-\mathbf1_L}\|_{\ell^4}
 \le \|M_{\mathbf1_{L_z}}(T_\rho-P)M_{\mathbf1_{L_w}}\|_{\mathcal S^4}
 \le \|T_\rho-P\|_{\mathcal S^4}=o(1)
\]
by the ideal property. For each scalar component \(\alpha_j\), its autocorrelation \(\int\overline{\alpha_j(x)}\alpha_j(xy)\,dm_2(x)\) is bounded in modulus by \(d_0(y)\). Parseval therefore gives \(\|\widehat\alpha_j\|_{\ell^4}^4\le\|d_0\|_2^2\). Hölder on the coefficient product permits replacing \(\beta\) by \(\mathbf1_L\) in \(h\) at cost \(o(1)\) in Haar second norm.

For fixed \(t\), \(\widehat\alpha(-t)=o(1)\). Indeed replace \(\mathbf1_{H'}\) by \(q_{z,n}q_{w,n}\) at vanishing cost in first mean under \(\mu\), by (MRC4). Eventually \(x^t q_{z,n}q_{w,n}\in A\) with bounded norm by the two delays. Annihilation of \(V\) and \(\|E\|_{L^2(\mu)}\to0\) give the claim. Since \(|\widehat\alpha(-t)|\le1\) and \(\widehat{\mathbf1_L}\in\ell^2\) is fixed, dominated convergence now gives \(\|h\|_{L^2(dm_2)}=o(1)\).

The squared norm of the test is \(\int |g|^2d_0\,dm_2\le1\). Use the **original** \(h\) with \(\beta=\mathbf1_L\rho\) for the bound \(|h|\le d_0\). Hence
\[
 \int |h|^2/d_0\,dm_2
 \le 2\|h\|_{L^2(dm_2)}^2+
            \int_{\{d_0<1/2\}}d_0\,dm_2=o(1).                 \tag{ZSM4}
\]
The exceptional set has Haar mass at most \(4\|d_0-1\|_2^2\). Weighted Cauchy–Schwarz proves (ZSM1) without a uniform lower bound on the ratio density.

The same proof on \(L'\) itself gives vanishing if the aggregate centered fourth norm tends to zero and
\[
                 \|T_{\mathbf1_{L'}\rho}-\mu(L')P\|_{\mathcal S^4}=o(1).
\]
Indeed replace \(\beta\) by \(\mu(L')\) in the Haar second-norm calculation, leaving just \(\widehat\alpha(0)\mu(L')\), and return to the actual \(h\) in (ZSM4). This also covers a fixed finite sum of losing subdensities satisfying these bounds separately.

At the other extreme, \(\|T_\rho-P\|_{\mathcal S^2}=\|\rho-1\|_2\to0\) would be impossible for the singular tests themselves. By analyticity,
\[
 \delta\le |F(0,0)|=\left|\int F\,dm_2\right|
          \le \|\rho-1\|_2+\epsilon ,
\]
since \(V\) has zero mean. Thus the range of exponents in (ZSM2) is maximal.

## 3. Four groups of cells and one mixed frequency

Assume failure and \(s\le1\) throughout the remaining sections. First fix an even \(k=2r\). Use the construction of R307 with the uniform weights \(1/k^2\) and the same two lists of lower and upper indices on both axes. This is possible in §2 there by taking common \(l_i\), choosing the two automorphisms separately, and then taking \(d_i\) sufficiently large for both approximations before advancing \(l_{i+1}\). Write \(b=(i,j')\) for a cell and partition the cells into
\[
 H=\{i>r,\ j'>r\},\quad L_0=\{i\le r,\ j'\le r\},\quad
 M=\{i>r,\ j'\le r\},\quad C=\{i\le r,\ j'>r\}.
\]
Each group has mass \(1/4\) under this index law.

Stop R307 §3 **before** its last composition by \(\pi_T=(z^T w,zw^T)\). Denote the current row and cell densities by \(F^0,\rho_b^0,V_b^0\). Put \(\lambda=1/C_*\to0\) as in R307, and use conditional errors of order \(\lambda\) there. We use two details of the proof.

1. Uniformly in the cells, \(|V_b^0|/\rho_b^0\le1+o(1)\). Before the bracket approximations in R307, the row weight has modulus at most \(1+\lambda\), so \(|R_{ij}|\le(1+\lambda)P_{ij}\) there, also after admixture of \((1,0)\). The finite collection of positive minima is fixed before the uniform approximation errors are chosen.
2. There is a bound \(B=1+\max_{ij}\|P_{ij}\|_\infty\ge1\) fixed before choosing the line dispersion in R307. We can ensure \(\|\rho_b^0\|_\infty\le B\) and make the sum of absolute Fourier coefficients on **each affine line** at most \(\xi\), simultaneously for \(\rho_b^0-1\) and every component of \(V_b^0\). Indeed the old row has zero constant, and the list used in R307 includes its nonconstant frequencies. We may take \(\xi B^h\to0\) for each fixed \(h\) by a diagonal over finite lists. We can require \(\xi\to0\) as well.

For \(b=(i,j')\in H\), put
\[
 W_b=\frac14-\frac{(i-r-1)r}{k^2},\qquad
 0\le W_b\le\frac14,\qquad
 \frac1{k^2}\sum_{b\in H}W_b=\frac{r+1}{32r}.                 \tag{ZSM5}
\]
The sum follows by adding \(i-r-1=0,\ldots,r-1\) for each of \(r\) second indices. As an independent count for \(k=2,4,6,20,50\), enumerate all \((i,j')\in H\), then all \(1\le u<i,\ 1\le v\le r\). Add \(+1\) for \(u\le r\) and \(-1\) otherwise. The resulting integers multiplied by \(32r\) agreed exactly with \((r+1)k^4\) in all five cases. Choose \(j\) maximizing the weighted sum of energies
\[
 E_{bj}=\int |F^0_j|^2\rho_b^0\,dm_2,\qquad
 \frac1{k^2}\sum_{b\in H} W_b E_{bj}
    \ \ge\ \frac{\delta^2}{m k^2}\sum_{b\in H}W_b .
\]
Use this component for the entire construction. On \(H\) choose trigonometric polynomials \(A_b\) uniformly approximating \(\overline{V_{b,j}^0}/\rho_b^0\) within \(\xi/B\), possible by positivity and continuity on the torus for the individual data. On \(L_0,M,C\) respectively put \(A_b=1,-1,0\). With a positive integer \(D\) write
\[
 Z_0=(z/w)^D,\qquad R_b^0=1+\tfrac34\Re(Z_0 A_b).
\]
For all sufficiently late inputs \(1/8\le R_b^0\le2\). Choose \(D\) arbitrarily large **after** fixing the preceding data. Each added term of \(\rho_b^0 R_b^0\) and \(V_b^0 R_b^0\) then has strictly mixed Fourier signs in the two coordinates. We will also impose finite integral tolerances on \(D\) in §5.

Now take \(T\) sufficiently large for **all** conditions of R307 §3 on the unmodulated data, and so large that the mixed signs on all added terms survive the map \((a,b')\mapsto(Ta+b',a+Tb')\). Require both degrees of every new probability density after composition to be less than \(T^2-1\). This is possible since each fixed finite frequency grows at most linearly in \(T\). Set
\[
 F=F^0\circ\pi_T,\quad Z=Z_0\circ\pi_T=(z/w)^{D(T-1)},\quad
 (\rho_b,V_b,R_b)=(\rho_b^0,V_b^0,R_b^0)\circ\pi_T ,
\]
where the last composition acts on each function. Call \(\rho_b,V_b\) the old cell data. The **new** law \(\mu=\rho\,dm_2\) and annihilator are given by
\[
    \widetilde\rho_b=\rho_b R_b,\quad \widetilde V_b=V_b R_b,
 \qquad
    \rho=k^{-2}\sum_b\widetilde\rho_b,\qquad
    V=k^{-2}\sum_b\widetilde V_b.                              \tag{ZSM6}
\]
All densities are trigonometric polynomials, with strictly positive probability densities. Each cell still has Haar marginals, and each new row still annihilates analytic columns by the strict mixed signs. The new cell errors are exactly the old \(F-V_b/\rho_b\). Their conditional second norms under the new cells are bounded by \(\sqrt2\) times the old bounds in (JL2). Conditional Jensen for the mixture proves (MRC1) with \(\epsilon=O(\lambda)\). The same length and gap hold by the substitutions of R307. In particular all uses of the gap are on actual parents. The final substitution preserves integrals against product Haar, since the integer matrix of \(\pi_T\) is invertible over the reals and takes every nonzero Fourier index to a nonzero index.

### The centered conditional operator

Before composition, the change to the mixture density is \(\tfrac34\Re(Z_0 K)\), where
\[
 K=k^{-2}\left(
  \sum_{b\in H}\rho_b^0 A_b+
  \sum_{b\in L_0}(\rho_b^0-1)-
  \sum_{b\in M}(\rho_b^0-1)\right).
\]
The constant cancellations use \(|L_0|=|M|\). Up to uniform error at most \(\xi\) we may replace each high summand by \(\overline{V_{b,j}^0}\). The affine-line sums of the resulting kernel are at most \(\xi\) by the triangle inequality. This remains so upon translating the frequencies by \(Z_0\), taking the real part and composing with \(\pi_T\), because affine lines pull back to affine lines under the invertible real transformation. Thus absolute row and column sums of the resulting Fourier matrix are bounded by \(\xi\), giving the same operator bound by the Schur test. The uniform approximation error contributes at most \(\xi\) in Hilbert–Schmidt norm. The old centered mixture has the line bound as well. This proves \(\|T_\rho-P\|\le3\xi\). Since \(\|\rho\|_\infty\le2B\) and
\[
 \|T_\rho-P\|_{\mathcal S^q}^q
 \le \|T_\rho-P\|^{q-2}\|\rho-1\|_2^2
 \le (3\xi)^{q-2}\,2B \qquad(q>2),
\]
we get (ZSM2). In particular the exponent \(q\) may be arbitrarily close to two after the sequence has been chosen.

## 4. Identification with both physical orders

On the enlarged space choose the cell uniformly, then sample from \(\widetilde\rho_b\,dm_2\). We require comparisons with **physical** functions of the sample, since one cannot use the cell index as an analytic variable.

Use (MRC3) with the uniform budget chosen slowly so that \(\lambda\sup_{u,n}\|J_{u,n}\|_\infty=o(1)\), available by \(s\le1\) and its symmetric form. Fix \(1\le a<k\) and \(t=a/k\). In the first coordinate let \(e=\mathbf1_{\{i\le a\}}\). For the old cells the common indices \(D_a,L_{a+1}\) from (JL8) satisfy \(D_a/L_{a+1}\to0\). Uniformly for \(D_a<n\le L_{a+1}\), (JL9) gives \(1-q_{z,n}=e+o_{L^2}(1)\) on the enlarged old law. This uses only the old degree and shifted row assertions. By \(R_b\le2\) it holds on the enlarged new law as well. In particular the same high indicator at that cut agrees with \(1-e\) up to vanishing mass.

For \(H_\mu=\overline A^{L^2(\mu)}\), now on the **new** physical law, we obtain
\[
 W_n=P_{H_\mu\ominus z^n H_\mu}1
          =1-q_{z,n}+o_{L^2}(1)=e+o_{L^2}(1)                   \tag{ZSM7}
\]
on the enlarged new space. Indeed \(q_{z,n}\in z^n H_\mu\). Testing \(1-\bar q_{z,n}\) against \(z^n g\) by bilinear integration for analytic \(g\) of second norm one costs at most \(2\|\Im q_{z,n}\|_\infty+\epsilon\|J_{z,n}\|_\infty\), by replacing \(\bar q\) with \(q\) and using the lift. Density proves the projection assertion, as in (MRC4). No orthogonality of the cell indicator to the shifted space for the new law has been assumed.

For clarity we give the radial argument on this law. Write \(1=\sum_l z^l X_l\) with \(X_l\) physical wandering functions. This Wold expansion is finite through the first degree of \(\rho\), by testing against \(z^n A\) beyond that degree. Purity follows by equivalence with the usual Hardy norm for each individual positive continuous density. The translations \((z,w)\mapsto(\alpha z,\alpha^{-T}w)\) for \(\alpha^{T^2-1}=1\) leave the density invariant by (ZSM6). They preserve the wandering space, and uniqueness of the expansion gives character \(\alpha^{-l}\) on \(X_l\). All appearing characters are distinct by the choice of \(T\). Thus the \(X_l\) themselves are orthogonal, in addition to the usual orthogonality of \(z^l X_l\). The R180 profile is
\[
 x(c)=\left\|\sum_l c^l X_l\right\|^2=\sum_l b_l|c|^{2l},
 \qquad b_l=\|X_l\|^2,\quad \sum_l b_l=1 .
\]
Since \(W_n=\sum_{l<n}z^l X_l\), (ZSM7) implies that both partial sums of \(b_l\) through \(D_a\) and through \(L_{a+1}-1\) tend to \(t\). Put \(r_0=\exp(-1/\sqrt{D_a L_{a+1}})\). Then
\[
    \sum_l b_l |r_0^{2l}-\mathbf1_{\{l\le D_a\}}|=o(1).
\]
On the low block use \(1-r_0^{2D_a}\to0\), on the middle block its vanishing mass, and on the high block \(r_0^{2L_{a+1}}\to0\). As \(x(0)=o(1)\) by (OSF3) and \(x(1)=1\), eventually the first hit of level \(t\) is on a circle of radius \(r_t\). Replacing \(r_0\) by \(r_t\) in the sum costs at most \(|x(r_0)-t|=o(1)\) by monotonicity.

The unconditional hit is uniform on this circle. Given the physical sample \((z,w)\) its law has weight \(P_c(z)\) by (OSF4). Thus by the Poisson formula the conditional mean of the physical wandering function \(\sum_l c^l X_l\) at the hit is \(\sum_l r_t^{2l}z^l X_l\). By (OSF6) and conditional Jensen this is within \(o(1)\) in second norm of \(\mathbf1_{\{U_z\le t\}}\), conjugating the comparison there if needed. By orthogonality of the shifted summands it is also within \(o(1)\) of \(W_{D_a+1}\), since the squares of the weight errors are bounded by their absolute values. Together with (ZSM7) this gives
\[
 \mathbf1_{\{U_z\le a/k\}}=\mathbf1_{\{i\le a\}}+o_{L^2}(1),
 \qquad
 \mathbf1_{\{U_w\le a/k\}}=\mathbf1_{\{j'\le a\}}+o_{L^2}(1).    \tag{ZSM8}
\]
The second proof interchanges coordinates. This uses only fixed rational levels at fixed \(k\). In particular one may take \(n=D_r+1\) on **both** axes, tending to infinity by choice of the final substitution. The high and low events at this cut and at the half-level correspond to \(H,L_0\), respectively, up to vanishing mass.

## 5. The one-monomial pairing

Take \(G=e_j\overline{Z(x_1)}Z(x_2)\) with the component already chosen in (ZSM5). For a sample from new cell \(b\), the two factors are
\[
 \begin{split}
 A_b^{(1)}
    &=\int F_j\bar Z\,\widetilde\rho_b\,dm_2
      =\tfrac38\mathbf1_H(b) E_{bj}+o(1),\\
 A_b^{(2)}
    &=\int Z\,\widetilde\rho_b\,dm_2
      =\tfrac38\big(\mathbf1_{L_0}(b)-\mathbf1_M(b)\big)+o(1).
 \end{split}                                                     \tag{ZSM9}
\]
Indeed calculate before \(\pi_T\) by preservation of Haar. Expand \(R_b^0=1+\tfrac38(Z_0 A_b+\bar Z_0\bar A_b)\). In the first factor only the term with \(Z_0 A_b\) survives as \(D\to\infty\), by the Riemann–Lebesgue lemma at fixed input. On \(H\) its unscaled integral differs from \(\int F_j^0\overline{V_{b,j}^0}\,dm_2\) by at most \(\xi\). This latter integral differs from \(E_{bj}\) by \(O(\lambda)\) using (JL2) and Haar preservation by \(\pi_T\) on the old data. On \(L_0,M\) the unscaled integral is up to sign \(\int F_j^0\rho_b^0\,dm_2=O(\lambda)\) by the same estimate and zero mean of \(V_{b,j}^0\). On \(C\) it vanishes. In the second factor the matched term is \(\bar Z_0\bar A_b\), giving integral zero up to \(\xi\) on \(H\) by zero mean of \(V_{b,j}^0\), and the indicated constants on the other groups. The errors from unmatched terms may all be made arbitrarily small by one \(D\) before taking \(T\).

Independence gives the product of the factors in (ZSM9) for each pair of cells. Changing the event by probability \(\theta\) costs at most \(\theta\) here since the integrand is bounded by one. For either half-cut event in (ZSM3) the resulting real pairing equals
\[
      \frac9{64}\frac1{k^2}\sum_{b\in H}\frac14 E_{bj}+o(1).
\]
For \(\mathcal O_>\), the two cell indices in an axis agree with probability \(1/k\). Outside these ties and the errors of (ZSM8), the event is given exactly by strict comparison of both indices. The contribution with ties is bounded by \(2/k\). For a first cell \(b=(i,j')\in H\), every cell in \(L_0\) loses both comparisons, and exactly \((i-r-1)r\) cells of \(M\) lose both. Thus the signed mass in (ZSM9) is \(W_b\). The real pairing for the strict comparisons is at least
\[
       \frac9{64}\frac1{k^2}\sum_{b\in H} W_b E_{bj}
                       -2/k-o(1).
\]
The weighted sum is bounded below in (ZSM5) and is no greater than its counterpart with \(1/4\) in the half-cut formula. This yields (ZSM3) by a diagonal with even \(k\to\infty\).

In detail, at each fixed grid use the R307 choices for a sequence of parents with \(C_*\to\infty\). Set the old input data and \(B\) before the dispersion accuracy, then approximate the high-cell ratios, then choose \(D\), then \(T\). The mask accuracies can tend to zero slowly relative to \(\lambda\) independently of the cut. At diagonal step \(l\) include the first \(l\) interior rationals in an enumeration in addition to the grid levels in R180. Take a sufficiently late input for that fixed grid to have vanishing total grid comparison errors, the (OSF6) comparisons on this finite list to error at most \(1/l\), the errors in (ZSM9) at most \(1/l\), and \(\xi B^h\le 1/l\) through \(h=l\). This yields the genuine R180 labels on the diagonal. Any other choice satisfying (OSF6) for each fixed rational level agrees in probability up to a difference tending to zero, by comparison on arbitrarily fine fixed rational grids. For independent samples the strict-comparison events then also agree up to vanishing probability by uniform marginals.

## 6. Scope and next test

The negative modulation of the cross group cancels the low group's large mixed coefficient in the aggregate density. Its contribution to ordered pairs is smaller because fewer cross cells lose both comparisons. This proves a conditional obstruction to vanishing in the original cycle class even for one unit monomial. The argument provides no small conditional operator bound on a law restricted to the low event itself. In fact (ZSM9) gives a nonvanishing mixed coefficient there.

Modulation places terms of the low densities above their previous degree cutoffs. Consequently the proof does not refute a comparison on the positive rectangles of [R306 (SFR2)–(SFR4)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md), nor does it preserve the per-cell bounds of [R312](2026-12-27-r312-shared-circle-variables-on-simple-graphs.md). For a fixed number of losing cells satisfying the separate fourth-norm bounds, §2 settles zero sums. A next test is whether the same bounds together with the degree cutoffs suffice for positive power sums on separated rectangles when both sums can grow with the degrees. The present estimates neither prove failure nor give a strict gain or a solution to the uniform division problem.
