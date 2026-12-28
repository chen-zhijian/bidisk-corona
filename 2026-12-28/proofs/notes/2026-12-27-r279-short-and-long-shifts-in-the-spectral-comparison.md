# R279. Short and long shifts in the spectral comparison

27 December 2026, endpoint. Working proof. We improve the exponent in [R276 (QT1)](2026-12-27-r276-quantitative-cuts-and-stretched-exponential-traces.md). The new estimate uses three Hilbert norms and a positive square built from the longer shift. It reaches exponential decay in the reciprocal singular value if the power estimate is available at exponent \(1/2\). This includes the conditional setting \(S_z\le1\). Even then the conclusion is a normalized trace bound.

## 1. Quantifiers and input

Fix the length \(m\ge1\) and \(0<\delta<1\). Let \(\mathcal A=A(\mathbb D^2)\), with Euclidean norms for rows and columns. Use all \(F\in\mathcal A^{1\times m}\) with \(\delta\le|F|\le1\) on the **closed bidisk** and all pairs of commuting contractions \(S_1,S_2\) on a finite-dimensional Hilbert space \(X\) of dimension \(n>0\). Set
\[
 R=F(S_1,S_2),\quad A=RR^*,\quad
 P_h=\mathbf1_{[0,h^2]}(A),\quad d(h)=\operatorname{rank}P_h,
 \quad q(h)=d(h)/n .
\]
Use the isometric dilation and contractive matrix calculus of [R270 §3](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md). We have \(0<A\le I\) by the algebra inverse for the individual row and the matrix norm bound.

Take any fixed \(\gamma>0\) for which the following statement holds with constants \(M\ge1\) and \(C_{\rm p}\) independent of \(F,u,v\). For every pair of integers \(v>u\ge0\) there are \(G\in\mathcal A^m,\ b\in\mathcal A\) such that
\[
 z^u=F G+z^v b,\qquad \|b\|_\infty\le M,\quad
 \|G\|_\infty\le C_{\rm p}(1+\log(1+v/(u+1)))^\gamma .                \tag{SLQ1}
\]
This is R276 (QT4). Its short unconditional proof at \(\gamma=1\) is in R276 §2, from [R272 (OT3)](2026-12-27-r272-an-unconditional-inverse-moment-for-finite-commuting-pairs.md) by summing neighboring lifts. The [fractional kernel estimate (19)](../../output/pdf/fractional-kernels-and-hyperbolic-disk-images.tex) gives some \(0<\gamma<1\) with \(\Phi(t)=t,\ p=z\), as detailed in R276 §1. The bounded analytic coefficients there can be dilated and the small equation error for fixed data corrected by an individual algebra inverse. Under \(S_z\le1\), [P01 Proposition 4, (16)–(18)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) and the [power transfer argument](2026-12-24-power-transfer.md) give every fixed \(\gamma>0\). Here \(S_z\) is the limiting worst uniform error with a uniform column budget increasing to infinity and the residual constrained to \(z\mathcal A\), for these same parameters.

Put
\[
                \rho=\min\left(1,\frac{2}{1+2\gamma}\right).
\]
We prove, with positive constants depending only on the fixed parameters and bounds in (SLQ1),
\[
 \boxed{\quad q(h)\le C\exp(-c h^{-\rho})\quad(0<h\le1),
       \qquad \frac1n\operatorname{tr}\exp(c A^{-\rho/2})\le C .\quad}
                                                                    \tag{SLQ2}
\]
Constants may change in consecutive estimates. In particular the short power argument gives \(\rho=2/3\), the fractional kernel input gives \(\rho>2/3\), and under \(S_z\le1\) we can take \(\rho=1\) using just \(\gamma=1/2\). No unconditional power estimate with \(\gamma\le1/2\) is assumed available.

For the local assertion suppose \(0<h\le1,\ d=d(h)>0,\ q=q(h)\). Define
\[
 x=1+\log(1/(q h^2)),\qquad e=h x^\gamma,\qquad t=h+e^2 .
\]
There are constants \(D_*\ge1,\ t_0>0\) depending only on the same data such that
\[
 \boxed{\quad t\le t_0\quad\Longrightarrow\quad
          d((1+D_* t)h)\ge(1+1/288)d(h) .\quad}                \tag{SLQ3}
\]
The term \(e\) in the relative step of R276 (QT3) has been replaced by \(h+e^2\). We only use (SLQ3) for \(t\) small.

## 2. Three metrics and two shifts

Write \(N=S_1^*\). Use
\[
 B=\big(I+A(A+h^2I)^{-1}\big)^{1/2},\qquad
                D\in\{I,B,B^2\}.
\]
Each \(D\) lies between \(I\) and \(2I\) and satisfies \(N^*D N\le D\). In fact \(N^* A N\le A\) since \(R^*N=N^{\oplus m}R^*\). As in [R274 (AM7)](2026-12-27-r274-all-normalized-inverse-moments-for-finite-commuting-pairs.md), the form of \(B^2-I\) at \(y\) is the infimum of \(h^{-2}\langle Au,u\rangle+\|v\|^2\) over \(y=u+v\), by minimizing in each eigendirection. Applying \(N\) to the decomposition gives the contraction for \(B^2\). To get the one for \(B\), apply the scalar three-lines theorem to the matrix coefficients of \(B^z N B^{-z}\) on \(0\le\Re z\le1\). Imaginary powers are unitary, the function is bounded in the strip, and the right edge uses \(\|B N B^{-1}\|\le1\). At \(z=1/2\) we get the required norm bound.

In metric \(D\), use an isometry \(V_D\) and an embedding \(J_D\) into its space with \(J_D^*J_D=D,\ V_D^* J_D=J_D N\), taking adjoints of \(J_D\) with the original norm on \(X\). For example, on \(X\) with the \(D\) norm let \(T\) be the adjoint of \(N\). Embed into the first summand of \(X\oplus\ell^2(\mathbb N;X)\) and use \((y,v_1,v_2,\ldots)\mapsto (Ty,(I-T^*T)^{1/2}y,v_1,v_2,\ldots)\), where this adjoint and square root use that metric. For the tail projections write
\[
              E_a^D=V_D^a V_D^{*a}\quad(a\ge0).
\]
Use the indices
\[
 \mathcal I=\{0,1,2,4,8,\ldots\},\qquad
 l_i=\max(1,i),\qquad i^+=\max(1,2i).
\]
We always use the original norm on operators into \(X\). Write \(\|\cdot\|_2\) for Hilbert–Schmidt norm and, on families with a common domain at each index for a pairing, write
\[
 \|U\|_\Sigma^2=\sum_{i\in\mathcal I}\|U_i\|_2^2,\qquad
       (U,Y)_\Sigma=\sum_i\operatorname{tr}Y_i^*U_i .
\]
Letters acting on a family operate at each index. A constant operator acts at every index. It suffices first to use finitely supported families. We call a family \(U\) into \(X\) normalized if
\[
      \sup_i\|U_i\|\le1,\qquad \|U\|_\Sigma\le\sqrt d,\qquad
                  \|R^*U\|_\Sigma\le h\sqrt d .                 \tag{SLQ4}
\]
Bounds with fixed factors are allowed by homogeneity. In particular \(BU\) satisfies them with factor \(\sqrt2\), since \(B\) commutes with \(A\).

Set \(K=\lceil1/(qh^2)\rceil\). For \(i\in\mathcal I,\ 1\le k\le2K\), fix (SLQ1) at \(u=i,\ v=i+k l_i\) and denote the coefficients by \(G_{ik}, b_{ik}\). Put \(L_{ik}=N^{k l_i} b_{ik}(S_1,S_2)^*\). Thus
\[
 N^i(I-L_{ik})=G_{ik}(S_1,S_2)^*R^*,\quad
 \|G_{ik}\|_\infty\le C(1+\log(1+k))^\gamma,\quad
 \|L_{ik}\|\le M .
\]
All scalar adjoints commute with one another and with the entries of \(R^*\). Define the short operators \(T_0=I,\ T_i=L_{i1}\) for \(i>0\). We now choose longer ones \(C_i=L_{i,k_i}\) with \(K\le k_i\le2K\) satisfying
\[
 \sum_{D\in\{I,B,B^2\}}\sum_{i\in\mathcal I}
       \|(I-E_{i^+}^D)J_D C_i\|_2^2
                \le C n/K\le C h^2 d .                          \tag{SLQ5}
\]
Here the norm is for the whole input space \(X\).

Indeed, the Hilbert–Schmidt norm of \((I-E_{i^+}^D)J_D L_{ik}\) is at most \(M\) times that of \((E_{kl_i}^D-E_{kl_i+i^+}^D)J_D\). This follows by \(V_D^{*kl_i}J_D=J_D N^{kl_i}\) and the shift identity
\(V_D^a(I-E_b^D)V_D^{*a}=E_a^D-E_{a+b}^D\).
For \(K\le k\le2K\) the intervals \([kl_i,kl_i+i^+)\) have bounded multiplicity over both indices. For a positive slot \(v\), a positive \(i\) must satisfy \(v/(2K+2)<i\le v/K\), allowing at most three dyadic choices. There are at most two \(k\)'s for each such \(i\) and one more possibility at \(i=0\). Slot zero is absent. The resulting sum of projections is bounded by \(7I\), so the sum of squared norms for one metric is at most \(7 M^2\operatorname{tr}D\le14 M^2 n\). For each \(i\) minimize the sum for the three metrics over \(k\) in the indicated range. Averaging proves (SLQ5). These choices do not depend on the families in (SLQ4).

## 3. An estimate on a positive square

Let \(\Delta_i=T_i-C_i\). For normalized \(U\) and any of the three metrics,
\[
 \begin{aligned}
 \|(E_i^D J_D(I-T_i)U_i)_i\|_\Sigma&\le C h\sqrt d,\\
 \|(E_i^D J_D(I-C_i)U_i)_i\|_\Sigma&\le C e\sqrt d,\\
                         \|\Delta U\|_\Sigma&\le C e\sqrt d .
 \end{aligned}                                                   \tag{SLQ6}
\]
The first two use \(\|E_i^D J_D y\|=\|J_D N^i y\|\) and the power equations, since \(1+\log(1+2K)\le Cx\). At zero the short error vanishes. For the third, use
\[
              T_i-C_i=T_i(I-C_i)-C_i(I-T_i).
\]
For \(i>0\) each left factor in the products contains \(N^i\) and the remaining factor after removing that power has norm at most \(M\). Move the power next to the following parenthesis by commutation. At \(i=0\) use \(I-C_0\) directly.

For any normalized families \(U,Y\), (SLQ5) and the first line of (SLQ6) give
\[
          |(B^j C U,(I-T)Y)_\Sigma|\le C' h d
                           \qquad (j=0,1,2).                     \tag{SLQ7}
\]
To see this, put \(D=B^j\) and pair the embedded families. In the part \(I-E_i^D\) the embedded \(C U\) costs \(O(h\sqrt d)\), using \(I-E_i^D\le I-E_{i^+}^D\) and the individual operator bounds on \(U_i\). In \(E_i^D\) the embedded \((I-T)Y\) costs \(O(h\sqrt d)\). The other norms in these pairings are \(O(\sqrt d)\).

With \([B,C]_i=BC_i-C_i B\), put \(Z=[B,C]U\). We claim the full norm estimate
\[
                    \|Z\|_\Sigma\le C'(\sqrt h+e)\sqrt d .
                                                                    \tag{SLQ8}
\]
Use both expressions
\[
 Z=BCU-CBU
    =(I-T)BU-B(I-T)U+\Delta BU-B\Delta U .
\]
Pair the second expression with the first. The first two terms of the second expression contribute \(O(hd)\) by (SLQ7), moving \(B\) across each pairing as needed. The powers on the \(C\) side are precisely \(0,1,2\). The other terms contribute \(O(e\sqrt d\,\|Z\|_\Sigma)\) by (SLQ6). Solving the resulting quadratic proves (SLQ8).

Define \(H_i=I-C_i\) on \(X\) and \(W_i=H_i^*H_i\). Then
\[
        \boxed{\quad |([B,W]U,Y)_\Sigma|\le C' (h+e^2)d .\quad}  \tag{SLQ9}
\]
In fact \(|([B,C]U,HY)_\Sigma|\le C'(h+e^2)d\). Write \(H=I-T+\Delta\). The \(I-T\) term uses (SLQ7) on \(BCU-CBU\). The other term uses (SLQ8), the third bound of (SLQ6), and \(e\sqrt h\le(e^2+h)/2\). Finally,
\([B,W]=H^*[B,H]-[B,H]^*H\), with \([B,H]=-[B,C]\), so the same bound with \(U,Y\) interchanged finishes the proof.

In particular we have gained a power of \(e\) in the tested commutator for \(W\), with a separate cost \(h\). The proof gives no such bound for the commutator with \(C\) itself.

**Numerical check of the signs only.** For \(k=0,\ldots,99\) form real matrices of size four with indices \(a,b=0,\ldots,3\), taking \(B=\operatorname{diag}(1+a/8)\), \(C_{ab}=\sin(2a+5b+k)\), \(T_{ab}=\cos(a+3b-k/10)\). Set \(H=I-C,\ W=H^*H,\ \Delta=T-C\). With ordinary double precision the largest Hilbert–Schmidt discrepancy in the expansion of \([B,C]\) in (SLQ8) and the product identity for \([B,W]\) after (SLQ9) was below \(2\cdot10^{-15}\). These arbitrary matrices test the two algebraic identities only.

## 4. Spectral comparison

Identify \(X\) with its copy in the ordinary dilation \(D=I\). Let
\[
              E_i=E_i^I,\qquad L_i=I-E_i,\qquad
                       D_i=E_i-E_{i^+}.
\]
The projections \(D_i\) are unrelated to the metric letter \(D\). For every normalized family \(U\),
\[
  \|(D_i U_i)_i\|_\Sigma+
  \|(H_i U_i-L_i U_i)_i\|_\Sigma+
  \|((W_i-H_i)U_i)_i\|_\Sigma\ \le\ C' e\sqrt d .                \tag{SLQ10}
\]
The \(D_i\) estimate follows from \(D_i\le E_i,\ D_i\le I-E_{i^+}\) by splitting \(U_i=H_i U_i+C_i U_i\) and using (SLQ5)–(SLQ6). The same bounds on \(E_i H_i U_i\) and \(L_i C_i U_i\) prove the middle term. For the last term, extend \(C_i:X\to X\) as a map into the ordinary dilation and take the adjoint from there. Then \(W_i-H_i=-C_i^*H_i\) on \(X\). Replacing \(H_i U_i\) by \(L_i U_i\) costs \(O(e\sqrt d)\) in this estimate. Furthermore
\[
     \sum_i\|C_i^* L_i U_i\|_2^2
            \le\sum_i\|L_i C_i\|_2^2\le C' h^2 d
\]
by the global Hilbert–Schmidt estimate (SLQ5) for the ordinary metric. This use of the whole input space is important for the adjoint.

Suppose now the range of each \(U_i\) lies in \(P X\), \(P=P_h\), and the first two bounds of (SLQ4) hold. The third follows. Fix \(1<b\le2\), let \(Q=I_X-P_{bh}\) on \(X\), and take \(Y_i=Q H_i U_i\). This family satisfies (SLQ4) with factor \(1+M\), since \(Q\) commutes with \(A\) and all the entries of \(R^*\) commute with \(H_i\). More explicitly
\[
 \|R^*Q H_i U_i\|_2\le\|R^* H_i U_i\|_2
     \le(1+M)\|R^*U_i\|_2 .
\]
This is why \(H_i\) is used in the choice of the test family even though (SLQ9) involves \(W_i\).

Let \(a=\sqrt{3/2},\ c_b=\sqrt{1+b^2/(1+b^2)}\), so \(B\le a I\) on \(PX\) and \(B\ge c_b I\) on \(QX\). For each \(j\ge0\), (SLQ9) applies with the same fixed factors to
\[
                (B/a)^j U,\qquad (c_b B^{-1})^{j+1}Y ,
\]
by the respective spectral supports and commutation with \(A\). Thus
\[
 |(B^{-j-1}[B,W]B^j U,Y)_\Sigma|
                   \le C' t d\,a^j c_b^{-j-1}.
\]
The sum before absolute values telescopes to \((W U,Y)_\Sigma\), since the remainder at depth \(l\) has modulus at most \((1+M)^3 d (a/c_b)^l\). Hence
\[
 \|Y\|_\Sigma^2=(H U,Y)_\Sigma
     \le C'td/(c_b-a)+C'e\sqrt d\,\|Y\|_\Sigma
\]
by (SLQ10), taking real parts. As \(c_b-a\ge c'(b-1)\) throughout this interval, we conclude by absorption and (SLQ10) that
\[
        \sum_i\|(I-P_{bh})L_i U_i\|_2^2
             \le C'\left(e^2+\frac{t}{b-1}\right)d .           \tag{SLQ11}
\]
Here \(P_{bh}\) is extended by zero off \(X\), so the errors include the parts outside \(X\). The limits over \(j\) at each fixed \(b>1\) cost exactly the displayed geometric factor.

## 5. From the comparison to ranks

First assume \(\|S_1\|<1\). Define on \(PX\) the compressions \(M_i=P D_iP,\ K_i=P L_iP\). Then \(K_0=0,\ K_{i^+}=K_i+M_i\) and \(\sum_i M_i=I_{PX}\), since \(\|E_i y\|=\|N^i y\|\to0\) for \(y\in X\). Take \(U_i=M_i^{1/2}\) with range viewed in \(PX\). These satisfy (SLQ4), by summing the traces of \(M_i\). All the family bounds used here hold for these infinite families by finite partial sums. In particular
\[
  \sum_i\operatorname{tr} M_i^2
    =\sum_i\|D_i U_i\|_2^2\le C'e^2 d .
\]
Use \(g(s)=s^2/2-s^3/3\). By expansion and cyclicity the difference of
\(\operatorname{tr}(g(K_i+M_i)-g(K_i))\) from
\(\operatorname{tr}((K_i-K_i^2)M_i)\) has modulus at most \(3\operatorname{tr}M_i^2\), since \(K_i,M_i\) are positive contractions. Telescope, using \(g(1)=1/6\) and
\(K_i-K_i^2=P L_i(I-P)L_iP\). With \(P'=P_{bh}-P\) this yields, by (SLQ11),
\[
 \left(\frac16-C_*\left(e^2+\frac{t}{b-1}\right)\right)d
      \le\sum_i\|D_iP L_i P'\|_2^2
      \le\sqrt{2d\,\operatorname{rank}P'} .                    \tag{SLQ12}
\]
The equality of the terms from \(\|P'L_i U_i\|_2^2\) with the middle terms uses \(U_i U_i^*=P D_iP\).

For the upper bound, apply the triangular calculation of R270 §2. On a finite initial segment take \(V=\sum_i D_i P L_i\). Then \(\|V\|_2^2\le d\), by the orthogonality of the ranges and \(\sum_i\|D_i P\|_2^2\le d\). For \(i\le j\) in the segment the \(i,j\) block of \(VV^*\) is \(D_i P L_iP D_j\), the same block as that of \(VP\). By symmetry and orthogonality \(\|VV^*\|_2^2\le2\|VP\|_2^2\le2d\). Trace Cauchy–Schwarz gives \(\|V P'\|_2^2\le\sqrt{2d\,\operatorname{rank}P'}\). Increase the segment to obtain (SLQ12).

Choose \(D_*\ge1\) with \(C_*/D_*\le1/24\). Then choose \(t_0>0\) so \(2C_*t_0\le1/24,\ 2D_*t_0\le1\). For \(t\le2t_0\) use \(b=1+D_* t\). As \(e^2\le t\), we have \(\operatorname{rank}P'\ge d/288\), giving (SLQ3) with room for approximation.

For a general \(S_1\) with \(t\le t_0\), replace it by \(r S_1,\ 0<r<1\), tending to \(S_1\). Norm convergence of the row follows by uniform polynomial approximation and the dilation bound. At every sufficiently close \(h'>h\), the approximating count at \(h'\) eventually equals \(d(h)\) by finite-dimensional spectral continuity, and \(h'<1\) with \(t(h',q)<2t_0\). Apply the strict case at \(h'\). The limiting count at the closed upper threshold \((1+D_* t(h',q))h'\) is at least the limsup of the approximating counts. Let \(h'\downarrow h\) and use the same closed-threshold property at the limit. This proves (SLQ3).

## 6. Tail estimate and remaining question

Take \(0<h\le1/2\) with \(q=q(h)>0\). Throughout \([h,2h]\), \(q(s)\ge q\), hence \(t(s,q(s))\le4t\). If \(4t>t_0\), then \(x t> t_0/4\). Otherwise iterate (SLQ3) until reaching or passing \(2h\). There must be a finite number \(j\) of steps because the positive count grows by a factor at least \(1+1/288\) and is bounded by \(n\). The cutoff grows by a factor at most \(1+4D_* t\) at each step. Therefore
\[
       \frac{\log 2}{4D_*t}\le j
         \le\frac{\log(1/q)}{\log(1+1/288)}
         \le\frac{x}{\log(1+1/288)} .
\]
In either case \(h x+h^2 x^{1+2\gamma}=xt\ge c'>0\). At least one summand is at least \(c'/2\), giving \(x\ge c h^{-\rho}\). Subtract \(1+2\log(1/h)\), negligible at this rate, and adjust constants for larger \(h\). This proves the first estimate of (SLQ2), including the trivial case \(q=0\). With the uniform probability on the singular values of \(R^*\), let \(v\) be the reciprocal singular value to power \(\rho\). Then \(\Pr(v\ge s)\le C\exp(-cs)\) for \(s\ge1\). Integration against \((c/2)\exp(cs/2)\) gives the second estimate after decreasing \(c\).

For comparison with a single vector, (SLQ2) implies only
\[
               \inf_{\|y\|=1}\|R^*y\|
                    \ge c'(1+\log n)^{-1/\rho}.
\]
Indeed \(q(h)\ge1/n\) at the smallest singular value. This applies to the semigroup compressions of [R266](2026-12-27-r266-amplifying-the-wandering-spectral-test.md) with arbitrary strictly positive polynomial weight, by using their commuting contractions. There is no estimate independent of \(n\) here, even under the non-strict slice hypothesis. No solution of the uniform approximation or strict endpoint problem follows from this argument.

The first remaining loss in (SLQ9) comes from the pairing of \([B,C]U\) with \(\Delta Y\), controlled by \(O((\sqrt h+e)e d)\). A bound \(O(hd)\) for that pairing on the specific spectral families of Section 4, with its geometric factors preserved, would give reciprocal exponential decay whenever \(0<\gamma<1\). Indeed at \(x\le1/h\) the separate \(e^2\) term in (SLQ12) then tends to zero, while the relative step could be chosen of order \(h\). This stronger pairing estimate is open here. Replacing an outer \(C\) by the identity in a commutator calculation without retaining the term \(\Delta Y\) would drop exactly the error that still needs control.
