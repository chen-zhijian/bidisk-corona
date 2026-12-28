# R441. Negative pluriharmonic part of a relative norming law

28 December 2026. Endpoint, relaxed moments. This result uses a **relative** analytic pairing bound, available in particular on an exact inverse norming law. It concerns all scales of a positive pluriharmonic measure and any other law with the same analytic moments. Unlike the tests in [R440](2026-12-28-r440-same-parent-exclusion-for-analytic-poisson-models.md), the selected test may have arbitrarily small absolute integral.

## 1. Quantitative obstruction

Use \(A=A(\mathbb D^2)\), normalized product Haar \(m_2\), all \(F\in A^{1\times m}\) with \(0<\delta\le|F|\le1\) on the whole closed bidisk. Let \(\sigma\) be any torus probability such that
\[
    \left|\int FJ\,d\sigma\right|\le h\int |J|\,d\sigma
                       \qquad(J\in A^m).                          \tag{NPL1}
\]
Write
\[
   C_\sigma(z,w)=\int\frac{1}{(1-z\bar\zeta)(1-w\bar\omega)}
                              d\sigma(\zeta,\omega),\qquad
   q_\sigma=2\Re C_\sigma-1\quad \text{in }\mathbb D^2 .
\]
If \(q_\sigma\ge-D\) for \(D\ge0\), then
\[
        \boxed{\qquad h\ge c_{m,\delta}/\log^2(2+D).\qquad}        \tag{NPL2}
\]
For example, when the moments are those of a positive measure with no strictly mixed frequencies, its product Poisson extension equals \(q_\sigma\) and \(D=0\) works. This includes arbitrary mixtures of such measures. Smoothness, absolute continuity, degree bounds and a bound on the number of concentration scales are unnecessary. For an exact inverse norming law, (NPL1) holds with \(h=1/C_F\) by the zero-ideal duality used in [R213 §3](2026-12-26-quadratic-moment-tolerance-on-the-semigroup.md). In particular along a failing sequence either the negative part is unbounded or it must reach size at least \(\exp(c\sqrt{C_F})-2\). The statement is invariant under testing the premise anew in any pair of disk automorphism coordinates, since the transformed row and transformed law obey the same (NPL1).

It suffices to work with smooth laws. Average simultaneous rotations of the law by a smooth probability kernel supported in a sufficiently small neighborhood of the identity in \(\mathbb T^2\). Apply (NPL1) before averaging to the rotated columns and replace the row by its rotated version at cost at most \(\eta\int |J|\,d\sigma_{\rm new}\) by uniform continuity for this fixed row. The new relative error is at most \(h+\eta\), and the lower bound on \(q\) persists by rotation and averaging. After proving the estimate with these constants let \(\eta\downarrow0\). No norm equivalence between the old and new second norms is used.

In the smooth case \(q=q_\sigma|_{\mathbb T^2}\) is a real signed density with the analytic moments of \(\sigma\) by Fourier coefficients. Put \(A_*=1+D\) and
\[
    g=(2C_\sigma-1+D)/A_*,\qquad
    \rho=\Re g,\qquad q=A_*\rho-D .
\]
Thus \(g\in A,\ g(0,0)=1,\ \rho\ge0,\ \int\rho\,dm_2=1\). All unmarked density integrals below are against \(m_2\). We have \(\int a\,d\sigma=\int a q\) only for analytic tests, with the corresponding real-part identity. In particular \(\sigma\) need not have density \(q\).

## 2. Selecting a scale and controlling the Haar measure there

For \(\lambda\in 2^{\mathbb Z}\) let
\[
 m_\lambda=\int_{\lambda\le |g|<2\lambda}\rho .
\]
Use \(\alpha=1/4\). Choose \(\lambda\) maximizing \(\lambda^\alpha m_\lambda\) and write \(m_*=m_\lambda\). A maximum exists by boundedness of \(g\), and the maximum is bounded below by an absolute positive constant. Indeed at most half the mass lies on \(|g|<1/2\), and \(\sum_{\lambda\ge1/2}\lambda^{-\alpha}<\infty\) over dyadic values. Thus
\[
    m_{2^j\lambda}\le 2^{-\alpha j}m_* \quad(j\in\mathbb Z),\qquad
                      \lambda^\alpha m_*\ge c .                  \tag{NPL3}
\]

Put \(b=\lambda g/(\lambda+g)^2\). For \(x=g/\lambda,\ \Re x\ge0\),
\[
 |b|\le\min(|x|,1/|x|),\qquad
 \Re b=\frac{\Re x(1+|x|^2)+2|x|^2}{|1+x|^4}.
\]
Hence \(\Re b\ge c_0>0\) on the chosen shell and \(\Re b\ge0\) everywhere. In particular
\[
 \int \Re b\,\rho\ge c_0m_*,\quad
 \int |b|^{1/2}\rho\le C m_*,\quad
 \int |b|\,d\sigma\le C A_*m_* .                                 \tag{NPL4}
\]
The second bound sums the geometric series in (NPL3) in both directions. For the last, \(|b|\le1,\ |b|^{1/2}\le\sqrt2\Re\sqrt b\) with the principal square root, continuous also at zero. Transfer \(\Re\sqrt b\) by analytic moments, and drop the nonpositive contribution \(-D\Re\sqrt{b(0,0)}\). This is the needed relative estimate on the **original** law.

Fix a small absolute \(\eta>0\) and put \(f=g/(\eta\lambda+g)\). Then
\[
 \int |b(1-f)|\rho\le o_{\eta\downarrow0}(1)m_*,
 \qquad
 \|f\|_4^4\le\|f\|_2^2\le C_\eta\,m_*/\lambda .                    \tag{NPL5}
\]
For the first bound multiply the summable shell majorant for \(|b|\) by \(\min(1,\eta 2^{-j})\) on the \(j\)-th shell. For the second, first put \(v=g/(\lambda+g)\). The following calculation controls the region where \(|\Im g|\) may be large even though \(\rho\) is small:
\[
 \begin{split}
 \int |v|^2
   &=\frac1{1+\lambda}-\int\frac{\lambda\rho}{|\lambda+g|^2}\\
   &\le\frac1\lambda\int\rho
                       \left(1-\frac{\lambda^2}{|\lambda+g|^2}\right)
    \le \frac C\lambda\int\rho\min(1,|g|/\lambda)
    \le C m_*/\lambda .
 \end{split}                                                     \tag{NPL6}
\]
The equality integrates \(\Re v\), and the last inequality uses (NPL3), including the entire upper tail. Since \(|f|\le1,\ |f|\le |v|/\eta\) for \(0<\eta\le1\), this proves (NPL5). Simply bounding \(\|v\|_2^2\) by \(1/\lambda\) would lose the desired relative factor on a small shell.

## 3. Large maximizing scale

Choose \(\eta\) in (NPL5) so the first error is at most \(c_0m_*/4\). If \(\lambda\ge L_0\) for a sufficiently large absolute \(L_0\), then
\[
 \Re\int bf\,d\sigma=A_*\Re\int bf\rho-D\Re(bf)(0,0)
                      \ge (c_0/2)A_*m_* .
\]
Indeed \(|(bf)(0,0)|\le1/\lambda=o(m_*)\) by (NPL3). Also
\[
       \|bq\|_2\le C A_*\sqrt{\lambda m_*}.
\]
Use \(|b|\rho\le\lambda,\ \int |b|\rho\le C m_*\) and \(D\|b\|_2\le D\), with \(\lambda m_*\gtrsim1\).

Apply (SPE2) to \(f\) with large fixed truncation parameter \(L\). There is \(J\in A^m\) with \(\|J\|_\infty\le C L\) and \(\|f-FJ\|_2\le C_\eta \sqrt{m_*/\lambda}/L\), including the arbitrarily small dilation error for the current data. Thus
\[
 \left|\int b(f-FJ)d\sigma\right|
   =\left|\int b(f-FJ)q\right|\le C_\eta A_*m_*/L.
\]
Fix \(L\) to make this at most \(c_0 A_*m_*/4\). Apply (NPL1) to \(bJ\) and use (NPL4). This gives \(h\ge c_{m,\delta}>0\) independently even of \(D\) in this case.

## 4. Bounded maximizing scale

When \(\lambda<L_0\), (NPL3) gives \(m_x\le C x^{-\alpha}\) for every dyadic \(x\). Put \(R=(C_1 A_*)^{1/\alpha}\) with sufficiently large absolute \(C_1\) and \(b_0=R/(R+g)\). Summing separately at \(x\le R\) and above,
\[
 \int |1-b_0|\rho\le C R^{-\alpha},\qquad
 \Re\int b_0\,d\sigma\ge1-C A_*R^{-\alpha}\ge 3/4,\qquad
 \|b_0 q\|_2\le C A_*\sqrt R .
\]
The middle estimate uses \(\Re(1-b_0)(0,0)\ge0\), and the last uses \(|b_0|\rho\le R\) and \(|b_0|\le1\).

For clarity, the following quantitative unweighted approximation follows from the same two inputs as (SPE2). For each real \(p\ge4\), Treil–Wick (0.3) and \(1/\sin(\pi/p)\le p/2\) give \(FY=1,\ \|Y\|_p\le C_{m,\delta} p^2=:M_p\). Split at height \(4M_p\). The second norm above this level is at most \(M_p4^{1-p/2}\). Apply the **fixed** \(H^2,H^\infty\) closedness constant componentwise and dilate, obtaining
\[
    J\in A^m,\quad \|J\|_\infty\le C p^2,\qquad
                 \|1-FJ\|_2\le C p^2\,2^{-p}.
\]
Take \(p=C_2\log(2+D)\) with \(C_2\) sufficiently large depending only on \(m,\delta\). It follows that \(|\int b_0(1-FJ)d\sigma|\le1/4\) by transfer to \(b_0 q\). Now (NPL1) with \(b_0 J\) proves (NPL2).

## 5. Tests and limits

For a smooth analytic real part with no moment change and \(D=0\), ordinary \(H^2\) division already controls \(\|P_A \rho\|_2\) relative to \(\|\rho\|_2\), where \(P_A\) is Haar projection onto the analytic frequencies. Indeed (NPL1) and division give \(\|P_A\rho\|_2\le C h\|\rho\|_2\), while the absence of mixed frequencies gives \(\|P_A\rho\|_2\ge\|\rho\|_2/\sqrt2\). This is an independent check in a special case. The preceding proof also permits completely different mixed moments, for which there is no such comparison of the two densities.

For a point mass at \((1,1)\), \(2\Re[(1-z)^{-1}(1-w)^{-1}]-1\) is unbounded below, by taking the two inverse factors equal to \(1+iT\) for large \(T\). The law nevertheless allows no small \(h\) by the pointwise gap. Thus a large negative part is a necessary condition only. The use of \(\int |b|d\sigma\) in the large-scale case cannot be dropped for (SPE1) or for a general sequence with merely small absolute norm on the uniform column ball. No uniform contradiction for unrestricted laws follows. The next question is whether one can replace the lower bound on the canonical real part by a positive correction of bounded **mass**, possibly after changing the analytic weight of the functional.
