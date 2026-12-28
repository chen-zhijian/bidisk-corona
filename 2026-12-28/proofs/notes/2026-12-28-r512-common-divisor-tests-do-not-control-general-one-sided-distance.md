# R512. Common divisor tests do not control general one-sided distance

28 December 2026. Endpoint. This answers the general-symbol question after R504, even using the extra tests in R505 with arbitrary finite lists. The input is the construction of R070, used here only for its derivative estimates and its discrepancy against origin measures. The obstruction concerns the extension of a proposed estimate to **all** one-sided symbols. It gives no lower bound for the inverse problem on gapped rows.

## 1. Statement

Write \(A=A(\mathbb D^2),\ A_1=A(\mathbb D)\), \(X=C(\mathbb T_z,A_1(w))\). There are Laurent polynomials \(R\in X\) with
\[
                    \operatorname{dist}_X(R,A)\to\infty        \tag{CD1}
\]
satisfying all of the following tests with a single finite constant \(C\). Let \(B\) be any finite Blaschke product, including constants. Take any finite list of disk algebra maps \(\Gamma_i=(\phi_i,\psi_i)\) into the closed bidisk, with \(|\phi_i|=1\) on the circle, satisfying \(\Gamma_i-\Gamma_1\in B A_1^2\). Take \(h_i\in A_1\) with \(\sum_i|h_i|\le1,\ \sum_i h_i\in B A_1\). Then
\[
  \boxed{\quad
       \operatorname{dist}_{C(\mathbb T)}
       \left(\bar B\sum_i h_i R(\Gamma_i), A_1\right)\le C .
       \quad}                                                   \tag{CD2}
\]
This includes single disks, all jointly congruent graphs, and the corresponding differences with common divisor, up to normalization. Even the first coordinates can vary. Actual \(R=G\wedge J\) for pairs satisfy (CD2) at any fixed gap and bounded frozen inverse cost by the proof of R505 §3: choose one disk inverse \(U_1\), and on every other disk use \(U_1+U_i(1-F_i U_1)\). Their wedges with the restricted \(J\)'s agree modulo \(B\), and the remainders are bounded separately.

## 2. Input and checks

From [R070 (SC1), (SC7)–(SC12)](2026-12-26-small-analytic-components.md) take a polynomial column \(A_0\) of variable finite length, \(g=|A_0|^2\) and a smooth plurisubharmonic \(\Psi\), with
\[
 \begin{split}
 &0\le\Psi\le1,\qquad \mathcal L g\le\mathcal L\Psi,\qquad
                       |\partial g|^2\le\mathcal L\Psi,\\
 &\int g\,dm_2\le1,\qquad \int g\,\rho\,dm_2\to\infty,          \tag{CD3}
 \end{split}
\]
where \(m_2\) is product Haar and \(\rho\,dm_2\) represents zero. The inequalities on forms are in every complex direction. In particular the difference of the two probabilities annihilates \(A\).

Here are the specific parts of that construction used in (CD3). Fix \(0<p<q<1\). [R068 §2](2026-12-26-fractional-means.md) gives \(a-1\in zw A\) polynomial and a smooth polynomial origin law with \(\int|a|^q<1\). In the one-variable calculation the cubic coefficient in (FM5) is \((q^3-q)/6\), and on \((t^3,t^4)\) the powers \(z^2w,zw^3\) are \(t^{10},t^{15}\) while 5 is missing. Positive smoothing preserves the strict inequality with a sufficiently small positive floor. No interpolation or signed-hull conclusion of R068 is needed. In R070 use \(n=\lfloor\eta^{-(p+q)/2}\rfloor\). The stopping calculation (SC4) costs \(O(n\eta^q)=o(1)\), whereas the mean in (SC7) is at least \(3n\eta^p/4\to\infty\). The separation of powers used to clear the cutoffs is valid since both exponents in every nonconstant term of \(a\) are positive. The strictly mixed frequencies in each density preserve the origin law after the same separation. In (SC9) both coordinates are within \(1/N_i\) of the circle on the complement of \(E_i\), giving the lower derivative bound from the two diagonal powers. On \(E_i\) the carrier and its analytic product are close in first derivatives, as the next powers can be increased after fixing \(N_i\). These are exactly the two regions for (SC11) and (SC12). The rescaling is by fixed constants only. The Haar bound follows by submeans for \(\Psi-g\) since \(g(0)=0\).

## 3. Two uniform disk estimates

For **any** disk algebra map \(\Gamma\) to the closed bidisk put \(Y=A_0\circ\Gamma,\ G=|Y|^2,\ U=\Psi\circ\Gamma\). Thus
\[
              |Y'|^2=G_{t\bar t}\le U_{t\bar t},\qquad
                        |G_t|^2\le U_{t\bar t}.
\]
There is \(L\in A_1\) with \(\|G-L\|_{\mathbb T}\le C_0\), and
\[
       \|P_+(Yq)\|_2\le C_0\|q\|_2
                   \qquad(q\in L^2\ominus H^2).                \tag{CD4}
\]
Here \(P_+\) keeps nonnegative frequencies. These bounds are independent of the length of the column, the power degrees and the disk.

For details, work first with radial dilations of the map. Use the Green measure \(d\omega=(2/\pi)\log(1/|t|)\,dx\,dy\) for the complex second derivative and normalized circle means. For any analytic polynomial scalar or vector \(v\),
\[
       \int |v|^2 U_{t\bar t}d\omega\le e\|v\|_2^2,\qquad
       \int |v'|^2d\omega\le\|v\|_2^2
\]
by differentiating \(e^U|v|^2\) and \(|v|^2\), then also for Hardy vectors by approximation and Fatou. For analytic scalar \(b\) with zero constant coefficient, Green applied to \(bG\) integrates \(bG_{t\bar t}+b'G_{\bar t}\). For polynomial \(b\), factor \(b=rs\) in Hardy space with \(s(0)=0\), \(\|r\|_2\|s\|_2=\|b\|_1\) by splitting the outer factor. Cauchy–Schwarz in the last display bounds the integral by \(C\|b\|_1\), as in [R069 (ST4)](2026-12-26-signed-process-tests.md). This gives the distance assertion by Hahn–Banach: convolving any unit annihilating measure for \(A_1\) with Fejér kernels gives just such zero-constant analytic polynomials in the bilinear pairing. Allow unit slack in choosing \(L\).

For the second bound write \(q=\bar s,\ s\in H^2,\ s(0)=0\), and pair \(Y\) with \(s v\) for an analytic vector \(v\). Green now integrates the pairing of \(Y'\) with \(s'v+sv'\). The two estimates above and \(|Y'|^2\le U_{t\bar t}\) give \(C\|s\|_2\|v\|_2\) by Cauchy–Schwarz. Use polynomial tests first and pass to the limit. Both conclusions follow on the original disk by uniform convergence of its dilations (take the distance before choosing \(L\)).

## 4. A common compressed operator

Write \(K_B=H^2\ominus BH^2\), and \(T(a)=P_{K_B}M_a|_{K_B}\) for analytic symbols, also componentwise. These compressions multiply by invariance of \(BH^2\), and are contractive on matrix functions. If \(C_i=T(Y_i)\), where subscripts denote composition with \(\Gamma_i\), then all \(C_i\) are identical since \(A_0\) is polynomial. Moreover
\[
   \|T(L_i)-C_i^* C_i\|\le C_0+C_0^2 .                          \tag{CD5}
\]
Indeed the compression of the Toeplitz form of \(G_i\) is the Gram form of multiplication by \(Y_i\) on \(K_B\). Its difference from \(C_i^*C_i\) is the Gram form of the tail in \(BH^2\). For \(x\in K_B\) this tail has norm \(\|P_+(Y_i\bar B x)\|_2\le C_0\|x\|_2\) by (CD4), since \(\bar B x\) has only strictly negative frequencies. The scalar distance accounts for the remaining \(C_0\). In particular all \(T(L_i)-T(L_1)\) have norm bounded by twice the right side, regardless of the size of \(T(L_1)\).

One has
\[
      \left\|T\left(\sum_i h_i L_i\right)\right\|\le
                                      2(C_0+C_0^2).             \tag{CD6}
\]
Discard zero weights. Write \(h_i=r_i s_i\) with bounded analytic factors of equal boundary modulus, using disk inner-outer factorization, or first take disk algebra factors with \(|r_i|^2\) a positive polynomial majorant of \(|h_i|\) within \(\epsilon\) and \(s_i=h_i/r_i\). For the latter use an invertible outer polynomial and take \(\epsilon\downarrow0\) for the fixed finite list. The row of the \(r_i\) and column of the \(s_i\) have limiting norm at most one. Put the block diagonal matrix of differences \(T(L_i)-T(L_1)\) between the compressed row and column. The omitted term vanishes by \(\sum_i h_i\in BA_1\). This verifies (CD6) without a factor for the number of maps.

For analytic \(a\in A_1\) the distance of \(\bar B a\) to \(A_1\) is at most \(\|T(a)\|\). In the polynomial annihilator test above use \(b=rs,\ s(0)=0\), and pair \(a r\) against \(B\bar s\). The latter is orthogonal to \(BH^2\), so only \(T(a)P_{K_B}r\) contributes. Thus (CD6) and \(\|L_i-G_i\|\le C_0\) prove (CD2) for \(g\) itself.

## 5. Returning to the one-sided question

For each fixed \(|z|=1\), use the first bound of §3 on \(\Gamma(t)=(z,t)\). These approximations to \(g(z,\cdot)\) persist with unit extra slack on neighborhoods in the first circle. Take a finite partition of unity there to get a uniformly close member of \(X\), and approximate by a Laurent polynomial \(R\) in \(X\) within one by product Fejér means. Thus \(\|R-g\|\le C_0+2\) on the full first circle times closed second disk. This preserves (CD2) by the absolute sum bound. It preserves divergence in (CD1) by (CD3) and the annihilator of variation at most two. This proves the claim.

Consequently common agreement of all the restricted analytic multipliers is a serious restriction on a test. The general cancellation in R506 need only hold after **summing** the weighted restrictions of each monomial. Under that weaker condition the compressed Gram forms in (CD5) need not agree. A next test is to characterize the off-diagonal operator between the generated invariant subspace and its orthogonal complement in that case, keeping the further constraint supplied by actual gapped rows.
