# R359. A localized rank estimate at the reciprocal power-transfer exponent

27 December 2026, endpoint. Working proof. We use the metric calculation of [R357](2026-12-27-r357-exponential-trace-from-separated-products-of-smoothed-cuts.md) and the idea from [R358](2026-12-27-r358-all-exponential-rates-at-the-non-strict-endpoint.md) of changing just one factor in its separated products. The new corrections act on finite Hilbert spaces. They need not be algebra multipliers. The rank used to choose the long shifts is a local spectral count.

## 1. Setting and results

Fix row length \(m\ge1\) and \(0<\delta<1\). Take all \(F\in A(\mathbb D^2)^{1\times m}\) with \(\delta\le|F|\le1\) throughout the **closed bidisk**, with Euclidean norms, and all commuting contractions \(S_1,S_2\) on a Hilbert space \(\mathcal X\) of finite dimension \(n>0\). Write
\[
 R=F(S_1,S_2),\qquad A=RR^*,\qquad P_h=\mathbf1_{[0,h^2]}(A),
 \qquad d(h)=\operatorname{rank}P_h .
\]
We have \(0<A\le I\) by individual algebra inversion and the two-contraction matrix calculus of [R270 §3](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md).

Fix any available \(\gamma>0\) and constants \(M,M_1\ge1\) in the following power estimate for all these parents and all integers \(v>u\ge0\):
\[
 z^u=F G+z^v b,\qquad \|b\|_\infty\le M,\qquad
 \|G\|_\infty\le M_1(1+\log(1+v/(u+1)))^\gamma .             \tag{LRC1}
\]
Use algebra coefficients. See [R276 §1](2026-12-27-r276-quantitative-cuts-and-stretched-exponential-traces.md) for the unconditional availability of some \(\gamma<1\) and [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) for every \(\gamma>1-(2/\pi)\arcsin(1/S_z)\) when \(S_z\ge1\). For \(S_z<1\) uniform inversion already supplies (LRC1) with any positive exponent.

We claim that for constants \(L>2,\ c,C>0\) depending only on these fixed data,
\[
 \boxed{\displaystyle d(h)\le C\exp(-c h^{-1/\gamma})\,d(Lh)
                  \qquad(0<h\le1).}                            \tag{LRC2}
\]
In particular, decreasing \(c\) if necessary,
\[
 \boxed{\displaystyle
  \frac1n\operatorname{tr}\exp(c A^{-1/(2\gamma)})\le C,\qquad
  \|A^{-1/2}\|\le C (1+\log n)^\gamma .}                       \tag{LRC3}
\]
Under \(S_z\le1\) this gives every fixed power of the reciprocal singular value in an exponential trace, each with its own constants. The estimate still permits a single small singular value in large dimension.

We first work with \(\|S_1\|<1\). Fix \(\sigma>1/\gamma\). For sufficiently small \(h>0\) with \(d=d(h)>0\), and \(H\ge h\), put
\[
       p=\lceil(\sigma+2)\log(1/h)\rceil,\quad
       K=\lceil e^{p^2}d(H)/d\rceil,\qquad
       \epsilon=h(1+\log(1+2K))^\gamma+h/H .
\]
For a fixed \(\epsilon_*>0\) small enough, we will prove
\[
      \epsilon\le\epsilon_*
        \quad\Longrightarrow\quad
        d((1+h^\sigma)h)\ge(1+1/288)d .                         \tag{LRC4}
\]
The smallness threshold on \(h\) and \(\epsilon_*\) are uniform in \(H\), the row and the operators. All constants below may depend on the fixed data and on \(\sigma\).

## 2. Delays with a local input space

Set \(N=S_1^*\) and
\[
 \phi(v)=\int_1^2(v+s)^{-1}\,ds,\qquad D=\phi(A/h^2),\quad
 B=D^4,\qquad a=\phi(1)^4>0 .
\]
Thus \(\|D\|\le1,\ \|R^*D\|\le C h\). Use the metrics \(\mathcal M=I\) and \(\mathcal M_s=I+A(A+s h^2 I)^{-1}\) for \(1\le s\le2\). Each lies between \(I\) and \(2I\) and makes \(N\) contractive by \(N^*AN\le A\) and the infimum formula in [R279 §2](2026-12-27-r279-short-and-long-shifts-in-the-spectral-comparison.md). There are isometric dilations with embeddings \(J_{\mathcal M}\) and nested tail projections \(E_l^{\mathcal M}\) as there. In particular
\[
 (J_{\mathcal M})^* E_l^{\mathcal M} J_{\mathcal M}
                =N^{*l}\mathcal M N^l .
\]
Identify \(\mathcal X\) with its copy for the ordinary metric and drop the metric label in that dilation.

Here is the quantitative issue for the growing order of metric tests. By R357 (SPC3), \(D^j\), \(1\le j\le m_0\), is an integral of the metrics with signed coefficients. The jump formula is
\[
 \phi(v)^j=\int_1^2\frac{w_j(s)}{v+s}\,ds,\qquad
 w_j(s)=\pi^{-1}\Im\left(\log\frac{2-s}{s-1}+i\pi\right)^j .
\]
The formula follows by taking the jump of the analytic continuation across the slit \([-2,-1]\), with vanishing endpoint circles as in R357. The absolute integral of \(w_j\) is at most \((C j)^j\), by \(\int_0^1|\log t|^j\,dt=j!\). Use
\[
        \omega=\delta_I+\left(1+\sum_{j=1}^{m_0}|w_j(s)|\right)ds .
\]
Since \((A/h^2+sI)^{-1}=(2I-\mathcal M_s)/s\), the mass of \(\omega\) and the densities in absolute value for \(I,D,\ldots,D^{m_0}\) against \(\omega\) are at most \(\exp(C m_0\log(2+m_0))\). We take \(m_0=4p+2+m_1\), with \(m_1\) a fixed integer chosen later. Throughout, factors \(\exp(O_{m_1}(p\log(2+p)))\) are harmless against \(e^{-p^2/2}\). We only use that allowance for errors already carrying the latter factor.

Use \(i\in\mathcal I=\{0,1,2,4,8,\ldots\}\), \(l_i=\max(1,i),\ i^+=\max(1,2i)\). For \(1\le k\le2K\), take coefficients at \(u=i,\ v=i+k l_i\) in (LRC1) and use hats for adjoints of the evaluated coefficients. Thus
\[
       N^i(I-N^{k l_i}\widehat b_{ik})=\widehat G_{ik}R^* .
\]
Write \(T_i=N^i\widehat b_{i1}\) for \(i>0,\ T_0=I,\ V_i=I-T_i\), with \(\|N^i V_i D\|\le C h\). Introduce
\[
             C_{ik}=N^{k l_i}P_H\widehat b_{ik} .
\]
The unindexed \(C\) denotes the family \((C_i)_i\) in operator products and a positive constant in bounds. For every fixed positive integer \(J_0\), choose \(K\le k_i\le2K,\ C_i=C_{i k_i}\) so that
\[
 \int\sum_i
  \|(I-E_{2^{J_0}l_i}^{\mathcal M})J_{\mathcal M} C_i\|_{\rm HS}^2
              \,d\omega(\mathcal M)
       \le C_{J_0} M^2\|\omega\|\, d(H)/K .           \tag{LRC5}
\]
Indeed for fixed metric the squared cost with \(C_{ik}\) is at most \(M^2\) times
\[
 \|(E_{k l_i}^{\mathcal M}-E_{(k+2^{J_0})l_i}^{\mathcal M})
                           J_{\mathcal M}P_H\|_{\rm HS}^2
\]
by the shift identity of R279 (SLQ5). For \(K\ge2^{J_0}\), positive slots in those intervals admit at most three positive dyadic choices of \(i\), and \(i=0\) adds one. Each permits at most \(2^{J_0}\) choices of \(k\). Sum and use \(\|J_{\mathcal M}P_H\|_{\rm HS}^2\le2d(H)\), then integrate and minimize over \(k\) at each index. Measurability follows from the displayed compression formula for the projections. This proves (LRC5).

For a family of operators write \(\|U\|_\Sigma^2=\sum_i\|U_i\|_{\rm HS}^2,\ \|U\|_{\rm sup}=\sup_i\|U_i\|\). In what follows, call a family negligible if its \(\Sigma\) norm is at most
\[
     \sqrt d\exp(-p^2/2+O(p\log(2+p))) .
\]
The implicit constant can depend on any fixed polynomial or integer in the construction. This bound persists under sums of at most exponential length in \(p\), products with \(O(p)\) uniformly bounded factors, or integration with the above densities when the input bound holds in the integrated second norm. These statements follow from the triangle inequality, the ideal property of the Hilbert–Schmidt norm and Cauchy–Schwarz. We say that a family has size \(u\) up to negligible error if it is a sum of a family of sup norm at most \(u\) and a negligible one.

For the cut without \(P_H\) we have the sup estimates of R357 (SPC5) with error \(O(h(1+\log(1+2K))^\gamma)\). Inserting \(P_H\) costs at most \(C h/H\) on input \(D\) since
\[
 \|(I-P_H)\widehat b_{ik} D\|
       \le H^{-1}\|R^*\widehat b_{ik} D\|
       \le C h/H .
\]
The last step uses commutation with every component of \(R^*\) before the insertion. In particular for \(L_i=I-E_i\), in the ordinary dilation,
\[
 \begin{split}
   \|(T-C)D\|_{\rm sup}+\|E(I-C)D\|_{\rm sup}&\le C\epsilon ,\\
   CD-ED,\quad VD-LD&\text{ have size } C\epsilon
                   \text{ up to negligible error}.             \tag{LRC6}
 \end{split}
\]
Indeed use (LRC5) on the low part of \(C\), and \(E_i\) is measured by \(N^i\). To check the first bound directly before insertion, for \(C_i^0=N^{k_i l_i}\widehat b_{ik_i}\) use \(T_i-C_i^0=T_i(I-C_i^0)-C_i^0(I-T_i)\). At \(i>0\) both left factors supply a commuting \(N^i\), and at zero \(T_0=I\). No commutation of \(C_i\) is asserted.

A second consequence of (LRC5) will be used repeatedly. Given integers \(0\le u_i\le v_i\le 2^{J_0}l_i\) and any uniformly bounded family \(Z_i\), we may replace
\[
      (N^{u_i}C_i)^* D^j Z_i
          \quad\text{by}\quad
      (N^{v_i}C_i)^* D^j N^{v_i-u_i} Z_i                      \tag{LRC7}
\]
up to negligible error, for \(0\le j\le m_0\). For a single metric in place of \(D^j\) the difference is
\[
    (J_{\mathcal M}C_i)^*(E_{u_i}^{\mathcal M}-E_{v_i}^{\mathcal M})
                              V_{\mathcal M}^{u_i}J_{\mathcal M} Z_i .
\]
This follows from \(V_{\mathcal M}^{*u}J_{\mathcal M}=J_{\mathcal M}N^u\) and \(V_{\mathcal M}^u(I-E_{v-u}^{\mathcal M})V_{\mathcal M}^{*u}=E_u^{\mathcal M}-E_v^{\mathcal M}\), where \(V_{\mathcal M}\) denotes that isometry. Hence (LRC5) controls its integrated squared \(\Sigma\) norm. Integrate the signed representation, keeping the two principal terms together for each power. In particular \(C^* D^j V D\) has size \(C h\) up to negligible error, by \(u_i=0,\ v_i=i,\ \|N^i V_i D\|\le C h\). The constant here is independent of \(j\), since the principal term uses \(D^j\) itself.

## 3. Correcting the short side after each shift

Let \(r\ge1\) be a fixed integer, as large as needed later, and use \(J_0=2r\). Write \(P_0'=P_{\sqrt h},\ Q_0'=I-P_0'\). At each positive \(i\) put \(a_l=2^l i\) and recursively set
\[
 \begin{split}
  g_0 &= N^i V_i D,\\
  g_{l+1}&=N^{a_l}(I-T_{a_l})P_0'g_l
         =\widehat G_{a_l,1} R^* P_0' g_l\qquad(0\le l<J_0),\\
  U'_i &= V_i D-\sum_{l=0}^{J_0-1}\widehat b_{a_l,1} P_0' g_l .
 \end{split}                                                    \tag{LRC8}
\]
Set \(U'_0=0\). At each positive index the norm of \(g_l\) is at most \(C h(C\sqrt h)^l\), since the short lifts cost a fixed constant and \(\|R^*P_0'\|\le\sqrt h\). In particular \(\|U'-VD\|_{\rm sup}\le C h\) with constant independent of \(r\) for sufficiently small \(h\).

Choose any \(\eta>0\) fixed. There is a fixed real polynomial \(f\) of degree \(m_1\), with \(0\le f(t)\le1\) on \([0,1]\), vanishing to order at least \(r\) at zero, and
\[
              \sup_{0\le t\le1} t(1-f(t))\le\eta .
\]
For example take \(f(t)=(1-(1-t)^b)^r\), since \(t(1-f(t))\le rt(1-t)^b\le r/(b+1)\). Fix such a positive integer \(b\). We have
\[
 \boxed{\displaystyle
     C^* D^j f(D) U'
       \text{ has size } C_{r,\eta} h^{r+1}
       \text{ up to negligible error},\quad 0\le j\le4p+2 .}    \tag{LRC9}
\]
In particular the constant multiplying \(h^{r+1}\) does not grow with \(p\).

To see this, write \(M'=D^j f(D)\). Formula (LRC7) applies by linearity. At \(i>0\), shift the original term with \(V_iD\) forward by \(i\), obtaining \((N^i C_i)^*M' g_0\). Shift the \(l\)-th correction forward by \(a_l\), obtaining
\((N^{a_l} C_i)^*M' T_{a_l}P_0'g_l\), before the minus sign. Pairing with the current term gives
\[
   (N^{a_l} C_i)^*M'\big(Q_0'g_l+(I-T_{a_l})P_0'g_l\big).
\]
Leave the first summand in place and shift the second from \(a_l\) to \(2a_l\) by (LRC7). This gives the next term \((N^{a_{l+1}} C_i)^*M'g_{l+1}\). Thus the sum up to negligible error is exactly
\[
 \sum_{l=0}^{J_0-1}(N^{a_l} C_i)^* M' Q_0'g_l
                 +(N^{a_{J_0}} C_i)^*M' g_{J_0}.
\]
All shifts are within the range in (LRC5). On \(Q_0'\) the norm of \(D\) is at most \(h\), by its defining integral. Therefore \(\|M'Q_0'\|\le b^r h^r\), uniformly in \(j\). The last \(g_{J_0}\) costs \(O_r(h^{1+r})\). This proves (LRC9), also at zero where the product vanishes. The signed integrals in (LRC7) have already been taken before using the spectral smallness of \(M' Q_0'\).

## 4. A spectral projection in place of the power

On \(\mathcal X\) introduce the families
\[
   J=D C D,\quad U=D V D,\quad U''=D f(D) U',\quad
   X=JJ^*,\quad Y=U''U''^*,\quad G=B-X,\quad Z=G-Y .
\]
All are uniformly bounded in sup norm with bounds independent of \(r,\eta,p\) for sufficiently small \(h\), and \(\|U''-U\|_{\rm sup}\le C(\eta+h)\). From (LRC6), \(J-J^*, U-U^*, J+U-D^2\) have size \(C\epsilon\) up to negligible error. Here compress the ordinary dilation projections between copies of \(D\) for the adjoint comparisons. We have \(J^* U=D C^* D^2 V D\) of size \(C h\) by (LRC7), up to negligible error. Thus expanding \((J+U)(J+U)^*\) as in R357 (SPC7) gives
\[
 \begin{split}
     Z&\text{ has size } C(\epsilon+\eta)
                                  \text{ up to negligible error},\\
     X B^j Y&\text{ has size } C_{r,\eta} h^{r+1}
               \text{ up to negligible error}\qquad(0\le j\le p).
 \end{split}                                                    \tag{LRC10}
\]
The second estimate uses \(J^*B^j U''=D C^* D^{4j+2} f(D) U'\) and (LRC9). Choose \(\eta\) and the initial bound \(\epsilon_*\) so that \(Z=Z_0+Z_1\) with \(\|Z_0\|_{\rm sup}\le a/(2e_{\rm nat})\), \(Z_1\) negligible, where \(e_{\rm nat}\) is the base of natural logarithms.

Define the orthogonal projection \(W_i=\mathbf1_{[a/2,\infty)}(G_i)\) at each index. We claim
\[
                     [B,W]\text{ has size } C h^{\sigma+2}
                                     \text{ up to negligible error}. \tag{LRC11}
\]
Indeed telescoping gives
\[
          X G^p=X Z^p+\sum_{l=0}^{p-1} X G^l Y Z^{p-1-l}.
\]
Replacing \(Z^p\) with \(Z_0^p\) costs a negligible error by telescoping with the one factor \(Z_1\). In \(X(B-X)^lY\) every word contains \(X B^j Y\), using the last \(X\) before \(Y\). The exponential number of words and the other uniformly bounded factors cost at most \(C_0^p\) for a constant \(C_0\) independent of \(r,\eta,p\). Multiply on the right by \(G^{-p}W\) understood as zero off \(W\), of norm at most \((2/a)^p\). Consequently \(XW\) has size at most
\[
              C e^{-p}+ C_{r,\eta}(2C_0/a)^p h^{r+1}
\]
up to negligible error. Take the fixed integer \(r\) so large that \(r+1>(\sigma+2)(1+\log(2C_0/a))\), enlarging \(C_0\) to at least one. Both terms are \(O(h^{\sigma+2})\). Since \(W\) commutes with \(G\), \([B,W]=[X,W]\), and taking adjoints finishes (LRC11). Only after \(r,\eta\) are fixed do we need \(h\) sufficiently small to absorb the negligible errors, including those from (LRC5). In particular \(\epsilon_*\) in this argument can still be decreased.

## 5. Identifying the projection on low inputs

Call a family \(Y_0\) of inputs normalized if \(\|Y_0\|_{\rm sup}\le1,\ \|Y_0\|_\Sigma\le\sqrt d\). In this section write \(J_1\approx J_2\) if
\[
     \|(J_1-J_2)Y_0\|_\Sigma\le C(\sqrt h+\epsilon)\sqrt d
\]
for all normalized inputs. This comparison is preserved by multiplication on either side by uniformly bounded families. Negligible errors on such inputs fit inside the right side for small \(h\). Use the **original** \(V\) in this section.

We record the calculation giving
\[
   [D,C]D\approx0,\qquad X\approx CB,\quad
   G\approx VB,\qquad [B,V]D\approx0 .                           \tag{LRC12}
\]
For the first one, pair \((D C D-C D^2)Y_0\) with itself using the alternative expression for the first factor
\[
        V D^2-D V D-D(T-C)D+(T-C)D^2 .
\]
Terms with \(V\) cost \(O(h d)\) by the consequence of (LRC7) for \(C^*D^j V D,\ j=0,1,2\), moving the left factors of \(D\) across the pairing as in R357 (SPC9). The remaining terms cost \(C\epsilon\sqrt d\) times the norm being estimated, by (LRC6). This gives the first comparison. Next \(X\approx J D^2\) since \(J^*\approx J,\ J+U\approx D^2,\ JU\approx J^*U\approx0\). Use the first comparison to obtain \(J D^2\approx CB\). This gives the third comparison using (LRC6), and the last follows by expanding \([D^4,C]\) and using \(V=I-C-(T-C)\). None of these arguments commute the inserted projection with \(N\).

Set \(P=P_h\). Since \(D\) is bounded below on \(P\), (LRC12) gives \([B,V]P\approx0\). Also \((V^2-V)P\approx0\) by the short equation and \(T_i=N^i\widehat b_{i1}\) at \(i>0\), with zero defect at \(i=0\). Therefore
\[
          (GV-VB)P\approx0,\qquad G(I-V)P\approx0 .
\]
Indeed \(GV P\approx V B V P\approx V^2 B P\approx V B P\). Now \(B\ge a\) on \(P\) while \(G\le a/2\) on \(I-W\). Thus \((I-W)VP\approx0\), by applying the preceding comparison in the formula
\[
  (I-W) V P=-\int_0^\infty
    e^{tG}(I-W)(GV-VB)P\,e^{-tB}P\,dt .
\]
This follows by differentiating \(e^{tG}(I-W)V P e^{-tB}P\). At each \(t\) the two spectral factors are bounded by \(e^{at/2}\) and \(e^{-at}\), so testing on normalized families and integrating costs at most \(2/a\). On \(W\) use the bounded inverse of \(G\) to get \(W(I-V)P\approx0\). We conclude, using (LRC6) on \(D^{-1}P\), that in the ordinary dilation
\[
                         W P\approx V P\approx L_i P .          \tag{LRC13}
\]
Here \(L_i P\) denotes the family over \(i\), with no omission of components off \(\mathcal X\). The constants in this comparison are independent of the growing \(p\).

## 6. Rank growth and localization

Take \(b=1+h^\sigma\) and \(Q=I_{\mathcal X}-P_{bh}\). On \(Q\), \(B\le\phi(b^2)^4\le a-c_0 h^\sigma\) for a fixed \(c_0>0\), by differentiating on \([1,4]\). As in the previous separation integral, apply (LRC11) between \(Q\) and \(P\) to get
\[
       \|Q W P Y_0\|_\Sigma\le C h^2\sqrt d
\]
for every normalized \(Y_0\). Explicitly integrate \(e^{tB}Q[W,B]P e^{-tB}P\) from zero to infinity, using the factor \(e^{-c_0 t h^\sigma}\). It follows from (LRC13) that
\[
    \|((I-P_{bh}) L_i P Y_{0,i})_i\|_\Sigma
                \le C(\sqrt h+\epsilon)\sqrt d .                \tag{LRC14}
\]
Extend \(P_{bh}\) by zero outside \(\mathcal X\). Also for \(D_i'=E_i-E_{i^+}\), (LRC5)–(LRC6) show
\[
       \|(D_i' P Y_{0,i})_i\|_\Sigma\le C\epsilon\sqrt d .
\]
Indeed insert \(D D^{-1}P\). Use \(D_i'\le E_i\) on \((I-C_i)D\) and \(D_i'\le I-E_{i^+}\) on \(C_iD\).

For completeness, use the trace argument of R279 §5 on \(P\mathcal X\) with \(M_i=P D_i'P,\ K_i=P L_iP\). By the strictness of \(S_1\), \(K_0=0,\ K_{i^+}=K_i+M_i,\ \sum_i M_i=I_{P\mathcal X}\). Thus \(Y_{0,i}=M_i^{1/2}\) is normalized and \(\sum_i\operatorname{tr} M_i^2\le C\epsilon^2 d\). Telescope the traces of \(g(K_i)=K_i^2/2-K_i^3/3\). By expansion and cyclicity, the error from replacing a difference by \(\operatorname{tr}((K_i-K_i^2)M_i)\) is at most \(3\operatorname{tr} M_i^2\). Use \(K_i-K_i^2=P L_i(I-P)L_iP\), \(P'=P_{bh}-P\), and (LRC14). This gives
\[
 \left(\tfrac16-C(h+\epsilon^2)\right)d
          \le\sum_i\|D_i'P L_iP'\|_{\rm HS}^2
          \le\sqrt{2d\,\operatorname{rank}P'} .
\]
For the last inequality on a finite initial segment take \(T=\sum_i D_i'P L_i\). Then \(\|T\|_{\rm HS}^2\le d\) by orthogonality, and for \(i\le j\) the \(i,j\) block of \(TT^*\) equals that of \(TP\) by \(L_iL_j=L_i\). Hence \(\|TT^*\|_{\rm HS}^2\le2d\). Apply trace Cauchy–Schwarz to \(T^*T\) and \(P'\), then take increasing segments. Choosing \(\epsilon_*\) and the threshold on \(h\) small enough makes the left coefficient at least \(1/12\), proving (LRC4).

Choose a fixed \(L>4\) large enough that \(2/L\le\epsilon_*/2\). If \(h\) is sufficiently small and
\[
               d(h)>0,\qquad \log(d(Lh)/d(h))< c h^{-1/\gamma},
\]
then at every threshold \(u\in[h,2h]\) take \(H=Lh\) unchanged, recomputing \(p,K,\epsilon\) with \(u\) in place of \(h\). Uniformly on that interval,
\[
       \epsilon\le
         2h\left(C_\sigma(1+\log^2(1/h))+c h^{-1/\gamma}\right)^\gamma
                +2/L\le\epsilon_* ,
\]
first choosing \(c>0\) sufficiently small, then \(h\) small. Thus (LRC4) applies at every successive cutoff until it reaches or passes \(2h\). Each step multiplies the threshold by at most \(1+(2h)^\sigma\), so at least \((\log 2)(2h)^{-\sigma}\) steps are needed. They are finite and the last threshold is below \(4h\). This forces \(\log(d(Lh)/d(h))\ge c' h^{-\sigma}\), a contradiction since \(\sigma>1/\gamma\). Adjusting the constant for larger \(h\) proves (LRC2) for strict first contractions.

For general \(S_1\) replace it by \(t S_1\), \(0<t<1\), and pass to \(t\uparrow1\). Row convergence follows from polynomial approximation and the matrix calculus. At every sufficiently close \(h'>h\) the approximating count at \(h'\) is eventually \(d(h)\), by finite spectral continuity. At \(Lh'\) the limsup of the counts is at most the count of the limiting matrix at that closed threshold. Let \(h'\downarrow h\) to obtain (LRC2) for small \(h\), and enlarge the constant for the remaining range. Finally divide by \(n\) and use \(d(Lh)\le n\), integrate the exponential tail at a smaller rate, and use \(d(h)\ge1\) at the minimum. This proves (LRC3).

## 7. Checks and limitation

**Numerical identity check only.** In (LRC8) and the expansion in the proof of (LRC9), take \(i=1,\ J_0=5\), dimension eight, \(P_0'=\operatorname{diag}(0,1,0,1,0,1,0,1)\). With NumPy default_rng(359), use eight independent uniforms on \([0,1)\) for phases divided by \(2\pi\) of the diagonal unitary \(N\), then eight more for the diagonal of \(D\). In order take \(C_i,V_i,\widehat b_{a_l,1}\) for \(0\le l<5\) as complex matrices with a fresh real standard normal array followed by an imaginary one, both divided by six. Form \(T_{a_l}=N^{a_l}\widehat b_{a_l,1}\) and use the first expression for \(g_{l+1}\). With \(M'=D^j,\ 0\le j\le12\), the maximum Hilbert–Schmidt discrepancy of \(C_i^* M'U'_i\) from the expanded sum was below \(2\cdot10^{-15}\). Here (LRC7) is exact because of simultaneous diagonalization of \(N,D\). These matrices test signs and shift indices only. They are not constructed from corona data.

The projection \(P_H\) in (LRC5) acts **before** the long shift and **after** the coefficient on its input. Moving it across the shift would require a commutation that need not hold. The corrected family \(U'\) in (LRC8) is used only in \(Y\) for the mixed products. Using it as a commuting scalar multiplier in the short power equation would be unjustified. The remainders in (LRC7) are controlled by (LRC5) with an order growing like \(\log(1/h)\), while the number of corrective shifts \(2r\) stays fixed. The large metric densities never multiply the principal \(h^{r+1}\) error. The orthogonal projection \(W\) avoids a factor \(a^{-p}\) in (LRC13), where even a small fixed error must remain small.

For comparison, [R276 (QT10)](2026-12-27-r276-quantitative-cuts-and-stretched-exponential-traces.md) has the reciprocal power-transfer exponent for a prescribed fixed loss in one dyadic interval. Here no such loss is assumed. The local rank comparison is still compatible with very large invariant closures of small spectral subspaces, as in the issue raised by [R275](2026-12-27-r275-amplification-at-the-least-singular-value.md). It gives no dimension-free estimate at one prescribed vector. A further test is whether at some intermediate threshold a low spectral direction of large wandering projection forces a smaller choice of input space in (LRC5) than \(P_H\mathcal X\), with the same uniform bound on the discarded part in (LRC6). This step and the full corona bound remain open.
