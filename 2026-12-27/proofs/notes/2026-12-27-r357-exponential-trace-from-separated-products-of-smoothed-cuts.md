# R357. Exponential trace bound from separated products of smoothed cuts

27 December 2026, endpoint. Working proof. This removes the exponent restriction in [R279 (SLQ2)](2026-12-27-r279-short-and-long-shifts-in-the-spectral-comparison.md) for exponential decay in the reciprocal of the singular value. We use a fixed finite number of moments of a smoothed spectral multiplier. The argument concerns a normalized trace. It leaves the uniform lower singular value problem open.

## 1. Statement

For fixed \(m\ge1,\ 0<\delta<1\), take all algebra rows \(F\in A(\mathbb D^2)^{1\times m}\) satisfying \(\delta\le |F|\le1\) on the **closed bidisk**, and all commuting contractions \(S_1,S_2\) on an \(n\)-dimensional Hilbert space \(\mathcal X,\ n\ge1\). Use the Euclidean norm and set
\[
 R=F(S_1,S_2),\quad A=RR^*,\quad P_h=\mathbf1_{[0,h^2]}(A),
 \qquad d(h)=\operatorname{rank}P_h,\quad q(h)=d(h)/n .
\]
As in R279, \(0<A\le I\) by individual algebra division and the commuting dilation calculus. There exist \(c,C>0\), depending only on \(m,\delta\), such that
\[
 \boxed{\quad q(h)\le C e^{-c/h}\quad(0<h\le1),\qquad
       n^{-1}\operatorname{tr}\exp(c A^{-1/2})\le C.\quad}          \tag{SPC1}
\]
In particular the smallest singular value of \(R^*\) is at least \(c'/(1+\log n)\).

Use any fixed \(0<\gamma<1\) in R279 (SLQ1), namely
\[
 z^u=F G+z^v b,\quad \|b\|_\infty\le M,\quad
 \|G\|_\infty\le C(1+\log(1+v/(u+1)))^\gamma
                      \qquad(v>u\ge0,\ u,v\text{ integers}).
\]
Such an exponent is unconditional by [R276 §1](2026-12-27-r276-quantitative-cuts-and-stretched-exponential-traces.md) from Fractional kernels (19), or by [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) when \(S_z\ge1\), with uniform inversion already sufficient if \(S_z<1\). We need no bound uniform as \(\gamma\) changes. Fix a positive integer \(p\ge2\). For \(0<h\le1,\ d=d(h)>0,\ q=q(h)\), put
\[
 x=1+\log(1/(q h^2)),\qquad e=h x^\gamma,\qquad t=h+e^p .
\]
We prove for constants depending also on the chosen power bound and on \(p\)
\[
 \boxed{\quad t\le t_0\quad\Longrightarrow\quad
       d((1+D_*t)h)\ge (1+1/288)d(h).\quad}                       \tag{SPC2}
\]
Fixing \(p\) with \(p(1-\gamma)\ge1\) will give (SPC1).

## 2. A smoothing multiplier with finitely many metric tests

Let \(N=S_1^*\), so \(N^*AN\le A\) by commutation with the entries of \(R^*\). Put
\[
 \phi(v)=\int_1^2\frac{ds}{v+s}=\log\frac{v+2}{v+1},\qquad
 D=\phi(A/h^2).
\]
We have \(0<D\le I\), \(\|R^*D\|\le C h\). For every integer \(j\ge1\) there is a real integrable signed density \(w_j\) on \((1,2)\) such that
\[
 \phi(v)^j=\int_1^2\frac{w_j(s)}{v+s}\,ds\qquad(v\ge0).
                                                                    \tag{SPC3}
\]
Indeed the analytic continuation defined by the integral off \([-2,-1]\) has upper and lower boundary values at \(-s\) equal to \(\log((2-s)/(s-1))\mp i\pi\). Use the lower minus upper values of the power, divided by \(2\pi i\), for \(w_j\). This follows by the Cauchy integral formula around the slit, since the power decays at infinity and the endpoint circle terms are \(O_j(r(1+|\log r|)^j)\). On the straight sides the logarithms are dominated in absolute value by \(C+|\log(s-1)|+|\log(2-s)|\), allowing integration in the limit.

Consequently \(D^j\) is a real linear combination with finite total variation of the metrics
\[
       I,\qquad M_s=I+A(A+s h^2 I)^{-1},\quad 1\le s\le2,
\]
because \((v+s)^{-1}=s^{-1}(2-(1+v/(v+s)))\). These metrics lie between \(I\) and \(2I\) and make \(N\) a contraction by the infimum formula in R279 §2. Use the ordinary metric and the metrics \(M_s\) with the finite positive measure
\[
           \omega=\delta_I+\left(1+\sum_{j=1}^{4p+4}|w_j(s)|\right)ds .
\]
Here the first summand is at the ordinary metric, separately indexed. All coefficients just needed through order \(4p+4\) have bounded densities against this measure, with constants allowed to depend on \(p\).

## 3. Families, delayed shifts and the two types of errors

Use \(i\in\mathcal I=\{0,1,2,4,8,\ldots\},\ l_i=\max(1,i),\ i^+=\max(1,2i)\) as in R279. All family operators below act separately at each \(i\), with multiplication and adjoints taken at that index. A constant operator acts at every index. Write
\[
 \|U\|_\Sigma^2=\sum_i\|U_i\|_{\rm HS}^2,\qquad
 \|U\|_{\rm sup}=\sup_i\|U_i\|.
\]
For \(h\le a\le1\) write \(J=O_\circ(a)\) to mean there is a decomposition \(J=J_0+J_1\) with
\[
            \|J_0\|_{\rm sup}\le C a,\qquad
            \|J_1\|_\Sigma\le C h\sqrt d .
\]
All families so denoted will themselves have bounded sup norm. The estimates are preserved by adjoints, finite sums and multiplication on either side by families of bounded sup norm. In particular if \(J=O_\circ(e)\) and \(e\le1\), then \(J^p=O_\circ(h+e^p)\) when \(t\le1\), by telescoping against \(J_0^p\). On a family \(U\) with \(\|U\|_{\rm sup}\le1,\ \|U\|_\Sigma\le\sqrt d\), one has \(\|JU\|_\Sigma\le C'a\sqrt d\).

Use R279 §2 with \(K=\lceil1/(qh^2)\rceil\). For \(1\le k\le2K\) use the power input at \(u=i,\ v=i+kl_i\), with coefficients \(G_{ik},b_{ik}\), and set
\[
 L_{ik}=N^{k l_i} b_{ik}(S_1,S_2)^*,\quad
 T_0=I,\quad T_i=L_{i1}\ (i>0),\quad
 C_i=L_{i,k_i}\ (K\le k_i\le2K),\qquad V_i=I-T_i .
\]
These are bounded families, and
\(N^i(I-L_{ik})=G_{ik}(S_1,S_2)^*R^*\).
For each metric \(M\) use R279's isometric dilation with embedding \(J_M\), tail projections \(E_i^M\) and \(\|E_i^M J_M y\|=\|M^{1/2}N^iy\|\). Choose the \(k_i\) so that
\[
 \int\sum_i\|(I-E_{i^+}^M)J_M C_i\|_{\rm HS}^2\,d\omega(M)
                         \le C n/K\le C h^2d.                     \tag{SPC4}
\]
For fixed \(M\) the sum over \(i\) and all \(K\le k\le2K\) with \(L_{ik}\) in place of \(C_i\) is at most \(14M_0^2 n\) by the interval overlap in R279 (SLQ5), where \(M_0\) denotes the scalar bound on the delayed coefficients. Integrate this and minimize the integrated cost separately for each \(i\). The squared norms are traces of forms using \(M-N^{*i^+}MN^{i^+}\), so measurability requires no common choice of dilations.

In the ordinary dilation identify \(\mathcal X\) with its embedded copy, and write \(E_i=E_i^I,\ L_i=I-E_i\). Here \(L_i\) is a projection, distinct from the double-index operators \(L_{ik}\). We have
\[
 \|(T-C)D\|_{\rm sup}\le C'e,\quad
 \|E V D\|_{\rm sup}\le C'h,\quad \|E(I-C)D\|_{\rm sup}\le C'e,
 \qquad CD-ED=O_\circ(e),\quad VD-LD=O_\circ(e).                  \tag{SPC5}
\]
Indeed apply the power input and \(\|R^*D\|\le C'h\). For the first bound use \(T-C=T(I-C)-C(I-T)\) and commute the available \(N^i\) onto each following factor, using \(T_0=I\) at zero. The last two estimates follow by (SPC4) for \(I\) and the first three bounds.

The following products have the smaller error for \(0\le j\le 4p+4\):
\[
                         C^*D^j V D=O_\circ(h).                 \tag{SPC6}
\]
For an individual metric write \(C_i^* M V_iD=(J_M C_i)^*J_M V_iD\), and split at \(E_i^M\). The high part has sup norm \(O(h)\) by the short power equation for \(N^i V_i D\). The other part has squared \(\Sigma\) norm with integral at most \(C h^2 d\) by (SPC4). Both parts are expressible by the metric and powers of \(N\). Integrate against the signed metric representation above, using Cauchy–Schwarz for the second part. This proves (SPC6), with the ordinary metric alone at zero.

## 4. Separating two positive operators by taking a power

Work on \(\mathcal X\). Set
\[
   J=D C D,\quad H=D V D,\quad
   X=JJ^*,\quad Y=HH^*,\quad B=D^4,\qquad Z=B-X-Y .
\]
Then
\[
 \begin{aligned}
 J-J^*,\ H-H^*,\ J+H-D^2 &= O_\circ(e),\\
 X B^j Y &= O_\circ(h)\qquad (0\le j\le p),\\
 Z &= O_\circ(e).
 \end{aligned}                                                     \tag{SPC7}
\]
For the first line, (SPC5) compares \(J,H\) with the selfadjoint compressions \(D E D,D L D\), extending \(D\) by zero off \(\mathcal X\). The middle line uses
\(J^*B^jH=D C^*D^{4j+2}V D\) and (SPC6). Finally expand \(B\) using \((J+H)(J+H)^*\) up to \(O_\circ(e)\). The cross product \(JH^*\) differs from \(J^*H\) by \(O_\circ(e)\), and \(J^*H=O_\circ(h)\). The adjoint has the same estimate. This proves the last line without a bound on \([D,C]\) in operator norm.

Consider the selfadjoint family
\[
                             W=(B-X)^p=(Y+Z)^p .
\]
We claim
\[
                       [B,W]=O_\circ(h+e^p).                    \tag{SPC8}
\]
Indeed \(X Z^j Y=O_\circ(h)\) for \(0\le j\le p\), since on expanding \(Z=B-X-Y\) each word between the outside letters contains a consecutive string \(X B^r Y\) with \(0\le r\le j\). Take the first \(Y\) and the last \(X\) before it. Now \([B,W]=[X,W]\). In \(X(Y+Z)^p\), all words containing a \(Y\) contribute \(O_\circ(h)\) by the preceding observation applied at that first \(Y\). The exceptional term \(XZ^p\) is \(O_\circ(h+e^p)\) by (SPC7) and the family decomposition. Take adjoints for the other product. This argument only uses a fixed finite number of signed metric representations.

## 5. What the power represents at the bottom of the spectrum

Here we only need an estimate tending to zero. For any family \(U\) with \(\|U\|_{\rm sup}\le1,\ \|U\|_\Sigma\le\sqrt d\), one has
\[
                 \|[D,C]D U\|_\Sigma\le C(\sqrt h+e)\sqrt d .
                                                                    \tag{SPC9}
\]
Let \(J'=D C D-C D^2\). Pair \(J'U\) with itself using the second expression
\[
 J'=V D^2-D V D-D(T-C)D+(T-C)D^2 .
\]
The terms with \(V\) paired with the original expression cost \(O(hd)\) by (SPC6) with \(j=0,1,2\), moving the left powers of \(D\) across the pairing. The remaining terms cost \(C e\sqrt d\,\|J'U\|_\Sigma\) by (SPC5). This gives (SPC9).

Write \(\epsilon_0=\sqrt h+e\). Since \(J^*\) may be replaced by \(J\) at error \(O_\circ(e)\), and \(JH=O_\circ(e)\) by (SPC7) and (SPC6), we obtain
\[
            X=J D^2+O_\circ(e),\qquad
            \|(X-C B)U\|_\Sigma\le C\epsilon_0\sqrt d             \tag{SPC10}
\]
by (SPC9) with \(D^2 U\). The same comparison can be iterated as follows. Put \(G=B-X\). We have
\[
       \|(G-VB)U\|_\Sigma\le C\epsilon_0\sqrt d,\qquad
       \|([B,V]D)U\|_\Sigma\le C\epsilon_0\sqrt d .
\]
For the second inequality use \(V=I-C-(T-C)\) and (SPC5), (SPC9), expanding the commutator of the fourth power. Moreover \(\|(V^2-V)D\|_{\rm sup}\le C h\), since \(V^2-V=-T(I-T)\) and the short equation applies for \(i>0\), with zero at \(i=0\). All these estimates apply also to inputs satisfying the family bounds with fixed factors. Inductively \(G^jU\) differs from \(V B^j U\) by at most \(C_j\epsilon_0\sqrt d\) in \(\Sigma\) norm for \(1\le j\le p\). Indeed replace \(G^j\) in \(G G^j U\) by \(V B^j\), replace the first \(G\) by \(V B\) on that bounded family, commute \(B\) past \(V\) on \(B^jU\) and reduce \(V^2\). Thus by (SPC5)
\[
                   \|(W-L B^p)U\|_\Sigma
                              \le C_p\epsilon_0\sqrt d .         \tag{SPC11}
\]
This comparison takes place in the ordinary dilation space. In particular it includes the component off \(\mathcal X\).

## 6. Spectral gap comparison and completion

Put \(P=P_h,\ Q=I_{\mathcal X}-P_{bh}\), \(1<b\le2\). On the range of \(P\) we have \(B\ge a I,\ a=\phi(1)^4>0\), while on the range of \(Q\) we have \(B\le a_b I,\ a_b=\phi(b^2)^4\). The gap \(a-a_b\ge c_0(b-1)\) follows from the strictly negative derivative on \([1,4]\). Hence
\[
                   \|Q W P U\|_\Sigma
                         \le C\frac{t}{b-1}\sqrt d .
\]
Indeed expand \(QWP\) as the sum of \(Q B^j[W,B] B^{-j-1}P\) over \(j\ge0\). The remainder goes to zero in sup norm by the ratio \(a_b/a\). Applied to \(U\), each term has \(\Sigma\) norm bounded by \(C t\sqrt d\,a_b^j a^{-j-1}\) by (SPC8). Apply this result and (SPC11) to \(B^{-p}P U\), for which the family bounds hold with factor \(a^{-p}\). With \(P_{bh}\) extended by zero one gets
\[
          \|(I-P_{bh})L P U\|_\Sigma
                      \le C_p\left(\epsilon_0+\frac{t}{b-1}\right)\sqrt d.
                                                                    \tag{SPC12}
\]
Also for \(D_i'=E_i-E_{i^+}\), (SPC4)–(SPC5) give
\(\|(D_i' P U_i)_i\|_\Sigma\le C e\sqrt d\). In detail insert \(D D^{-1}P\), replace \(D\) by \(CD\) after applying \(D_i'\le E_i\), and use \(D_i'\le I-E_{i^+}\) on \(CD\).

For \(\|S_1\|<1\), use the rank calculation of R279 §5 with \(M_i=P D_i'P,\ K_i=P L_iP\) on the range of \(P\), and \(U_i=M_i^{1/2}\). These satisfy our family bounds since \(\sum M_i=I\) there. The last estimate gives \(\sum\operatorname{tr}M_i^2\le C e^2 d\). Telescoping the trace of \(K_i^2/2-K_i^3/3\) and applying (SPC12) gives, for \(P'=P_{bh}-P\),
\[
 \left(\tfrac16-C_p\left(h+e^2+\frac{t^2}{(b-1)^2}\right)\right)d
 \le\sum_i\|D_i'P L_i P'\|_{\rm HS}^2
 \le\sqrt{2d\,\operatorname{rank}P'} .
\]
The last bound is R279 (SLQ12), using the triangular sum \(\sum_i D_i'P L_i\). All estimates are valid by finite partial sums. Choose \(D_*\) large and then \(t_0\) small so at \(b=1+D_* t,\ t\le2t_0\) the left coefficient is at least \(1/12\) and \(b\le2\). Here \(e^2\le t^{2/p}\) suffices. This gives (SPC2) with slack. For arbitrary \(S_1\) apply the strict case to \(rS_1\) as \(r\uparrow1\), at slightly larger \(h'>h\) for which the count is eventually \(d(h)\) and \(t(h',q)<2t_0\). Norm continuity by polynomial approximation and the closed upper threshold give the result on taking the limit and then \(h'\downarrow h\), exactly as in R279 §5.

Finally, for \(0<h\le1/2\) with \(q(h)>0\), throughout \([h,2h]\) the value of \(t\) is bounded by \(2^p t(h,q(h))\). When this exceeds \(t_0\) we have \(xt\ge c_p\) directly. Otherwise the count grows by the fixed factor in (SPC2) at each step and so there are at most \(C x\) steps before doubling the cutoff. The step factor is at most \(1+D_*2^p t\), giving \(x t\ge c_p\) also in this case. Thus
\[
                  h x+h^p x^{1+p\gamma}\ge c_p.
\]
For \(p(1-\gamma)\ge1\) this implies \(x\ge c'_p/h\) by considering each term separately. Subtract \(1+2\log(1/h)\) and adjust constants. Integration of the resulting exponential tail at a smaller exponent proves (SPC1).

The linear \(h\) in (SPC8) comes from the high part of \(V D\) in (SPC6). Even if a smaller term were available there, passing from normalized trace to a bound on every singular value would be a separate issue. The argument does not control the spectral weight of the particular vector in the semigroup test R132.

**Numerical sign checks only.** For (SPC3), use \(s=1+(1+e^{-u})^{-1}\), density \(\Im(-u+i\pi)^j/\pi\), Jacobian \((2+2\cosh u)^{-1}\). Sum with mesh \(1/64\) including both endpoints on \([-70,70]\), for \(v=0,0.2,1,5\) and \(1\le j\le6\). The largest absolute discrepancy in double precision was below \(3\cdot10^{-14}\). Truncation at 25 had errors near \(5\cdot10^{-4}\) at order six. For the second expression for \(J'\) in Section 5 take NumPy default_rng(357), eight uniform [0,1) values on the diagonal of \(D\), then two independent standard normal arrays of size eight square for \(T,C\) in that order. The difference in Hilbert–Schmidt norm was below \(3\cdot10^{-16}\). These tests check signs and are unnecessary for the estimates.
