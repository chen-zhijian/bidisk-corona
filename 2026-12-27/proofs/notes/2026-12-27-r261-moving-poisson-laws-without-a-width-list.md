# R261. Moving Poisson laws without a common width list

27 December 2026, approximation. Working proof using repeated evaluations of one conditional functional. No analytic selection of centers or widths is required.

## 1. Result

Take \(A=A(\mathbb D^2)\), \(F\in A^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk, normalized Haar and Euclidean norms. For an arbitrary torus probability \(\mu\), assume at almost every first coordinate \(\zeta\) that the conditional law is a mixture of at most \(d\ge1\) probabilities, each a circle point mass or the Poisson law at \((1-1/T)u\), \(u\in\mathbb T,\ 1\le T<\infty\). Centers, weights and widths may vary measurably with **no bound on the size of the range of \(T\)**. For \(0<e<1\) there is an algebra column such that
\[
 \|G\|_\infty\le K(m,\delta,d,e),\qquad
            \|1-FG\|_{L^2(\mu)}\le e.                         \tag{MP1}
\]
In particular the budget works on \(q\) disjoint sets of first marginal mass \(1/q\) with \(T=2^j,\ 1\le j\le q\), for every \(q\) and all centers. No rounding or passage to a limit is needed. For measures dominated by a fixed multiple, divide the tolerance by the square root of that multiple. The dependence on \(d\) below is worse than in [R260](2026-12-27-r260-parallel-poisson-corrections.md) when a short global list is known.

## 2. An analytic column in three variables

Let \(U(t)\) be any disk algebra column of norm at most \(M_0\), the uniform disk inverse bound for our fixed class, \(M_0\ge1\). Write \(f(z,t)=F(z,t)U(t)\). For each \(0<\theta<1\) there is a column \(V(z,w,t)\) in the tridisk algebra with
\[
 \begin{split}
 E(z,w,t)&= f(z,t)-F(z,w)V(z,w,t),\\
 \|V\|_\infty&\le L_\theta,\qquad \|E\|_\infty\le C,\\
 \sup_{\zeta\in\mathbb T,\ \pi}
 \|E(\zeta,\cdot,\cdot)\|_{L^2(\pi\otimes\pi)}&\le\theta ,
 \end{split}                                                   \tag{MP2}
\]
where \(\pi\) runs over every **single** component from Section 1. The constant \(C\) is independent of \(\theta\). All unindexed constants in this section may depend on \(m,\delta\).

Approximate \(f\) uniformly to error \(\le\theta/8\) by its Fejér mean \(h\) in \(w\). Apply the unconditional (AS1)–(AS2) of [R168](2026-12-26-angular-sum-on-any-analytic-graph.md) with the trace variable \(t\) left free. The resulting finite identity is
\[
 h(z,w)-h(z,t)=D_0+\sum_{n=2,4,\ldots}D_n,\quad
 D_n\in w^n A(\mathbb D^3),\quad
 |D_0|\le C a,\quad |D_n|\le C\min(na,1/(na)),
 \qquad a=|w-t|.                                                \tag{MP3}
\]
At \(a=0\) take zero. The blocks \(P_n\) in (AS2) start above \(8n\), the tails above \(16n\), and the angular masks have exponents below \(4n\), starting at \(n\) for \(n\ge2\). Both divisions by powers of \(t,w\) cancel in the polynomial ring. The masks telescope coefficientwise. For \(na\le1/8\) the averages are \(1+O(na)\) and the two block values differ by \(O(na)\) by Bernstein. For \(na>1\) use the geometric sum at \(w/t,t/w\) on the circle. In between use the uniform bound. This proves the estimates on the torus needed here. In particular \(\sum|D_n|\le C\) there. The graph and endpoint hypotheses in the later parts of R168 are unused.

For \(n=0,2,4,\ldots\) take \(Y_n\) in [R258](2026-12-26-uniform-local-errors-for-a-delayed-target.md) (UL1) at \(p=4\) and a single \(M\ge2\), and write \(b_n=w^{-n}(w^n-FY_n)\) on the circle. Put
\[
           V=U(w)-\sum_n Y_n(D_n/w^n).
\]
All powers cancel analytically in the indicated quotients. Then \(L_\theta\le C(1+M)\), and \(E\) differs from \(-\sum b_nD_n\) by at most \(\theta/4\). This proves the ambient bounds by the pointwise sum and (UL1).

For two independent samples \(w,t\) from \(\pi=P_{(1-1/T)u}\), the ratio \(w/t\) has Poisson density of radius \((1-1/T)^2\) by its Fourier coefficients. It is bounded by \(C T/(1+T|\varphi|)^2\) in angular coordinates \(-\pi\le\varphi\le\pi\), and \(a\asymp|\varphi|\). Thus
\[
 \|D_0\|_2\le C/\sqrt T,\qquad
 \|D_n\|_2\le C\min\{\sqrt{n/T},\sqrt{T/n}\}.
\]
For \(n\le T\) integrate \(\min(1,n^2\varphi^2)\) below and above \(1/n\). For \(n\ge T\) use the density bound \(CT\) and split at the same place. Assign scale 1 to \(D_0\). For \(A_0>2\) all scales outside \([T/A_0,A_0T]\) together cost \(C/\sqrt{A_0}\) by geometric summation and the ambient bound on \(b_n\). Inside this interval use (UL2) for the first sample and \(\|D_n\|_\infty\le C\), paying \(C(1+\log A_0)\sqrt{A_0} M^{-2}\). Choose \(A_0\), then \(M\), to make the total including \(\theta/4\) at most \(\theta\). For a point mass every \(D_n\) vanishes. This proves (MP2), with \(L_\theta\le C\theta^{-2}\) sufficient.

## 3. Normalization and tensor evaluations

Suppose the infimum of the error at ambient budget \(K\) is greater than \(e/2\). Use [R255](2026-12-26-a-polynomial-budget-for-conditional-points.md) (PB1)–(PB3). There exist \(Y=y\mu\), \(\|y\|_{L^2(\mu)}\le1,\ \Re\int dY>e/2\), and a row measure \(D\) of variation \(\le1/K\) such that \(FY-D\) annihilates all algebra columns. On the singular part of the first projection the contribution to \(\int dY\) has modulus at most \(M_0/K\). The projection after any algebra test is analytic with no constant coefficient by F. and M. Riesz, so all disk tests vanish on that singular part simultaneously by separability. Use the frozen disk inverses there.

Write \(\rho\,dm\) for the absolutely continuous part of the first marginal, and \(D_\zeta\) for disintegration of the absolutely continuous part over Haar, with its density included. For \(0<\xi<1\) take outer \(O\) with
\[
 |O|=1+\rho\|y\|_{L^2(\mu_\zeta)}+\|D_\zeta\|/\xi,\qquad
             \|O\|_1\le2+1/(K\xi).
\]
For every disk column \(P(t)\), division of the projected density by \(O\) gives \(\ell_z(P)\) analytic in \(z\), zero at 0. On almost every first boundary coordinate,
\[
 \ell_\zeta(P)=\frac{\rho\int y F P\,d\mu_\zeta-\int dD_\zeta P}{O},
 \qquad g_\partial=\frac{\rho\int y\,d\mu_\zeta}{O}.
 \tag{MP4}
\]
Thus \(\|\ell_z\|\le1\) throughout by the maximum principle for \(H^1\) functions with bounded boundary values, since \(1/O\) is bounded. For a bidisk algebra input one evaluates its frozen column at \(z\) by the module property, or just by polynomial approximation. A syzygy \(FP=0\) throughout the bidisk gives \(|\ell_z(P)|\le\xi\|P\|_\infty\).

The functional \(\ell_z^{\otimes k}\) acts on a tensor of disk columns, one in each of \(k\) variables, multiplied by any scalar polynomial in these variables. Represent \(\ell_z\) for fixed \(z\) by a row measure of variation \(\le1\), and take its product in all the variables. This bounds the operation by the supremum of the Euclidean tensor norm. Polynomial density shows independence of extensions and analyticity of the output for analytic tensors continuous on the closed polydisk, including \(z\). Its boundary formula uses (MP4) separately in every variable. Uniform approximation first by polynomials and a countable intersection of full-measure sets justify this assertion. There is no integration of arbitrary boundary values of \(H^\infty\) against the singular part of the first marginal.

Take a finite list \(U_i(t)\), of norm at most \(M_0\), such that for every first coordinate \(z\) of the closed disk there is an \(r\) with
\[
         \|1-f_r(z,\cdot)\|_\infty\le\beta,\qquad f_i=FU_i .
\]
Use the gap on the parent, the disk theorem with radial approximation and correction, and compactness. For this \(r\), put \(v_r=\ell_z(U_r)\). On the boundary \(|v_r-g_\partial|\le\beta+M_0\xi\). At any such point, for any disk column \(P\),
\[
 |\ell_z(P)-\ell_z(U_r F(z,\cdot)P)|
       \le (\beta+2M_0\xi)\|P\|_\infty.                         \tag{MP5}
\]
Indeed \(P(FU_r)-U_r(FP)\) is a global syzygy for fixed \(P\). The remaining error uses the fiber estimate on \(f_r\). This argument works on the boundary directly. The same bound can be used in one variable of a tensor contraction by contracting the other variables first at the point in question.

## 4. Products over pairs of samples

For each index \(i\) form \(V_i,E_i\) by (MP2). For \(0\le k\le d+1\), choose arbitrary vertex indices \(i_a,j_a\) for \(1\le a\le k\) and an independent label \(l_{ab}\) for each \(1\le a<b\le k\), all from the same finite list. Suppress \(z\). Write
\[
 C_k(\mathbf t)=\prod_{a<b} E_{l_{ab}}(t_b,t_a),\quad
 P_k=C_k\bigotimes_{a=1}^k U_{i_a}(t_a),\qquad
 h_k=\ell^{\otimes k}\left(P_k\prod_{a=1}^k f_{j_a}(t_a)\right).
 \tag{MP6}
\]
Use \(h_0=1\). The notation includes all label choices. The analytic functions have modulus \(\le C_d\), where \(C_d\) may depend on \(m,\delta,d\) but is independent of \(\theta,\xi,\beta\) and the list size. At size \(d+1\),
\[
                   |h_{d+1}|\le C_d(\theta+\xi).               \tag{MP7}
\]
On the boundary, any term of the tensor expansion using \(D\) costs at most \(C_d\xi\). For the remaining term apply Cauchy–Schwarz against the product of the \(d+1\) copies of \(y\), each normalized by \(\rho/O\). Under the product probability, first select the mixture labels independently. Two are identical. For the corresponding pair use (MP2) and for all other factors use their supremum bounds. This gives (MP7) on the boundary and then throughout by analyticity. It uses no lower bound on any label weight.

For \(k\le d\) introduce the last variable \(w\) and the algebra column
\[
 W_k=\sum_{a=1}^k
  \left(\prod_{b<a}E_{j_b}(w,t_b)\right)V_{j_a}(w,t_a)
  \left(\prod_{b>a}f_{j_b}(t_b)\right),\quad
 N_k=\ell^{\otimes(k+1)}(P_k\otimes W_k).
\]
Take \(W_0=N_0=0\). The norm of \(P_k\otimes W_k\) is bounded by \(C_d L_\theta\). Telescoping gives
\[
 F(w)W_k=\prod_a f_{j_a}(t_a)-\prod_a E_{j_a}(w,t_a).
\]
Apply (MP5) in \(w\) to \(N_k\). The first product gives \(h_k v_r\). The second gives an evaluation at size \(k+1\), with the old pair labels retained, new pair labels \(j_a\), last vertex \(U_r(w)\), and the extra factors \(f\) absent. Put \(f_r\) on **every** vertex as those extra factors. This changes the result by at most \(C_d\beta\) for \(\beta\le1\), since \(\|1-f_r\|\le\beta\) on the whole fiber. In particular, pointwise in the disk and almost everywhere on the boundary,
\[
      |h_k v_r-N_k|\le \max_{\rm labels}|h_{k+1}|
                       +C_d(1+L_\theta)(\beta+\xi).
 \tag{MP8}
\]
For \(k=0\) this just uses \(h_1=\ell(U_r f_r)\) among the choices. The only occurrence of \(r\) is in the comparison at one point.

## 5. Choosing the size

For \(0<s<1/4\) set \(q_k=s^{-k}|h_k|\), taking every label choice, and \(\mathcal Q=\max_{0\le k\le d+1}q_k\), so \(1\le\mathcal Q\le\exp B\) for \(B=1+\log C_d+(d+1)\log(1/s)\), enlarging \(C_d\ge1\) once for all. Take \(\theta\) small, then \(L_\theta\) from (MP2), and then \(\beta,\xi\) small, so that
\[
 C_d(\theta+\xi)\le s^{d+1}/4,\qquad
 C_d(1+L_\theta)(\beta+\xi)\le s^{d+1},\qquad
                   \beta+M_0\xi\le s .
\]
A choice with \(q_k\ge\mathcal Q/\mathrm e\) is eligible. It has \(k\le d\), and (MP8) gives
\[
                   |N_k/h_k-v_r|\le 2\mathrm e\,s.
\]
This includes the empty choice when eligible. Use the maximum in (PB8) of R255, now over these choices, of
\[
        \Re(\lambda O N_k/h_k)+A_1 s B|O|q_k^{1/B},
                    \qquad |\lambda|=1 .
\]
At a threshold of eligibility the bonus for a maximal \(q\) exceeds the threshold bonus by at least \(A_1 s|O|/2\), so for an absolute \(A_1>8\mathrm e+2\) the dropped term cannot win. Locally this is a finite maximum of subharmonic functions with nonvanishing denominators. Its value at zero is \(A_1 s B|O(0)|\) because every positive-size evaluation vanishes. Its modulus is bounded by \((M_0+2\mathrm e s+\mathrm e A_1sB)|O|\). Radial limits of the finite maximum agree with the corresponding boundary maximum by the strict comparison at the switching threshold. The radial means therefore pass by \(H^1\) uniform integrability. The submean inequality, (MP4) and the boundary comparison for \(v_r\), with free phase \(\lambda\), give
\[
             \left|\int dY\right|\le M_0/K+
                        C sB(2+1/(K\xi)).
 \tag{MP9}
\]
Choose \(s\) first so \(3CsB<e/4\), then the parameters in the preceding order, and finally \(K\ge \xi^{-1}+8M_0/e\). This contradicts separation. Approximating the infimum with slack proves (MP1).

## 6. Open step

For \(d=1\), only one pair estimate is needed. The proof for larger \(d\) pays for the complete set of pairs in (MP6) and for the accuracy \(s^{d+1}\). It does not cover an unbounded number of conditional atoms. In particular (MP2) is a statement about two samples from the **same** law of a specified form. For a general conditional law the distance between samples has no given relationship to the local thickness at either sample. Small delayed errors in Haar averages alone do not justify (MP7) for such laws. The next test is to replace the repeated-label argument by a bound on (MP6) for the actual analytic functionals. The unrestricted estimate in P01 (3) and the strict endpoint remain open.
