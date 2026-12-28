# R609. A Carleson completion and a moving-center bound

28 December 2026. Endpoint. Working proof. We allow the squared energies in R607 to accumulate on exceptional arcs. The sufficient condition is now a Carleson bound in \(z\). As a consequence one obtains (OC1) for separated \(z\)-bands with decreasing or repeated \(w\)-powers, using just product laws at moving centers.

## 1. Two estimates

Use scalar Laurent polynomials \(u_j\) on the torus with frequencies in
\[
   [-P_j,-R_j]\times[D_j,S_j],\qquad
   1\le R_j\le P_j,\quad 0\le D_j\le S_j,\qquad
           R_j\ge 6P_{j-1},\quad S_j\le D_{j-1}\quad(j\ge2).
\]
Let \(R=\sum_{j=1}^n u_j\), \(U_j(z)=\sup_{|w|=1}|u_j(z,w)|^2\).
With the norm of R608 and a zero term for the empty list,
\[
 \boxed{\quad \operatorname{dist}(R,A)^2
       \le C\left(\|u_1\|_\infty^2+
                     \|(U_j)_{j\ge2}\|_{\mathcal C}\right).\quad} \tag{CM1}
\]
Here \(A\) is the bidisk algebra. In particular take
\[
 u_j=\overline{f_j(z)}w^{q_j},\quad q_1\ge q_2\ge\cdots\ge q_n\ge0,
 \qquad \operatorname{spec} f_j\subset [R_j,P_j],\quad P_j\le B R_j .
\]
We obtain
\[
 \boxed{\quad \operatorname{dist}(R,A)
  \le C_B \sup_{b\in\mathbb D}
       \inf_{a\in A}\|R-a\|_{L^2(P_b(z)dm(z)dm(w))}
  \le C_B\,d(R) .\quad}                                        \tag{CM2}
\]
Constants do not depend on any \(q_j\), the number of terms, or the gaps between scales. The full expression in the middle before the factor \(C_B\) is also bounded above by the uniform distance. For (CM1) the \(w\)-rectangles can have arbitrary widths. We use no lower comparison of the cost there with \(d\) on arbitrary rectangles.

## 2. The choice of damping factor

Prove (CM1) by scaling. It suffices to show distance at most one if the right side inside the parentheses is at most a sufficiently small absolute \(\sigma>0\). Take \(n\ge2\), since a single term needs no construction. Use R608 (SE6) for \((U_j)_{j\ge2}\), with a fixed large \(L\) to be specified by absolute inequalities, and then \(\sigma\) sufficiently small. Write \(H,A_j,d_j,B_j,Q_j\) as there and set
\[
            p_j=1+2A_j,\qquad m_j=p_j^{-1/2}.
\]
In particular \(|p_j-1|\le C L\sigma\) by (SE1), \(\deg p_j<4P_j\) in \(z\), and \(p_n=1\). We can assume \(|p_j-1|\le1/10\). At step \(j\ge2\) write \(P=P_{j-1}\) and put
\[
   f=(d_j+H_j)/p_{j-1},\qquad s=J_P*f,\qquad v=f-s .
\]
There are no frequencies of magnitude at most \(P\) in \(v\). Crucially,
\[
                      |s|\le C Q_j(H) .                        \tag{CM3}
\]
Indeed, by (SE2) we can replace \(1/p_{j-1}(t)\) inside the convolution at \(z\) by \(1/p_{j-1}(t)-1/p_{j-1}(z)\). Bound the difference by \(C|A_{j-1}(t)-A_{j-1}(z)|\), use \(|J_P|\le3 B_j\), and twice the product is bounded by the sum of the squares. This proves (CM3) including when the oscillation term vanishes.

Initially use polynomial \(U_j\) in the construction. General continuous nonnegative \(U_j\) admit uniform approximations from above by nonnegative trigonometric polynomials. Since the list is finite for each instance, decrease the initial smallness allowance by a factor two and use these majorants with total norm at most \(\sigma\). Then \(H_j\) are polynomials by (SE6). The function \(f\) is rational on the circle with no pole there, so \(v\) has absolutely summable Fourier coefficients. Double its positive coefficients to make \(V\) in the disk algebra with \(\Re V=v\), supported above \(P\). We have \(|v|\le C L\sigma\) from the direct definition. Thus \(c=1/(1+V)\) belongs to the disk algebra, \(\|c\|\le2\), and \(c-1\) is supported above \(P\). No uniform upper bound for the imaginary part of \(V\) is used.

For these choices the following pointwise estimate holds with an absolute constant \(C_1\):
\[
     |c|^2+\tfrac12|1-c|^2
        \le \frac{p_{j-1}}{p_j}-H_j+C_1 Q_j(H).                \tag{CM4}
\]
To check it, for \(|v|\le1/10\),
\[
 \frac{1+|V|^2/2}{1+2v+|V|^2}
   \le\frac{1+v^2/2}{(1+v)^2}
   \le 1-2v+C v^2 .
\]
The left fraction decreases with \((\Im V)^2\), and the last inequality follows by multiplication by \((1+v)^2\). Substitute the value of \(v\), using \(v^2\le C(d_j^2+H_j^2+s^2)\). The errors other than \(C H_j^2\) are at most \(C Q_j\) by (CM3), the uniform bound on \(s\), and the definition of \(Q_j\). The term \(C H_j^2\) is absorbed in \(2H_j/p_{j-1}\) leaving \(H_j\), by smallness of \(\sigma\) after \(L\) is fixed. Finally \(1-2d_j/p_{j-1}\le p_{j-1}/p_j\) by the tangent bound for the reciprocal at one. This proves (CM4).

## 3. The completion

Keep \(g_1=u_1\) and use
\[
         g_j=u_j+\frac{c\,g_{j-1}}
                              {1+\overline{u_j}g_{j-1}p_{j-1}} . \tag{CM5}
\]
We prove \(|g_j|\le m_j\). The first step is immediate from smallness. Put \(x=g_{j-1}/m_{j-1},\ y=u_j/m_{j-1}\), and \(r=p_{j-1}/p_j\). Then \(|x|\le1,\ |y|\le1/10,\ 1/2<r<2\). The normalized output \(g_j/m_{j-1}\) is \(y+cx/(1+\bar y x)\). On \(|x|=1\), the squared numerator minus \(r\) times the squared denominator is
\[
  \big|c+|y|^2\big|^2-r+(1-r)|y|^2
                     +2\Re\{\bar y x(c+|y|^2-r)\}.
\]
It is bounded above by
\[
      |c|^2+\tfrac12|1-c|^2-r+C_2(|u_j|^2+d_j^2).
\]
Use \(2|y||1-c|\le2|y|^2+|1-c|^2/2\) and \(|1-r|\le C|d_j|\), with the uniform bounds on \(c,p_{j-1}\). This is at most
\(-H_j+(C_1+C_2)Q_j+C_2 U_j\).
Choose \(L>1+C_1+C_2\) and then the smallness above. The constants came from estimates on fixed neighborhoods of one and zero, independently of \(L\). By (SE6) the expression is nonpositive. The maximum principle in \(x\) proves the induction.

The increment \(\overline{u_j}g_{j-1}p_{j-1}\) has uniform norm below one. Given that \(g_{j-1}\) is supported in \([-P,\infty)\times[D_{j-1},\infty)\), the increment is supported in
\[
      [R_j-P-4P,\infty)\times[D_{j-1}-S_j,\infty)
                      \ \subset\ [P,\infty)\times[0,\infty).
\]
The term \((c-1)g_{j-1}\) belongs to \(A\), and every positive power of the increment times \(c g_{j-1}\) belongs to \(A\). Moreover all these terms have second frequencies at least \(D_j\). Expanding the denominator proves \(g_j-u_j-g_{j-1}\in A\) and the asserted support with \(P_j,D_j\). This explains the use of \(p_{j-1}\) in (CM5). Since \(m_n=1\), (CM1) follows by homogeneity, including zero inputs.

## 4. Detecting the Carleson condition

For (CM2) let \(d_*\) denote the displayed product test without the factor \(C_B\). For each \(q\) put \(F_q=\sum_{q_j=q}f_j\). Orthogonal projection in \(w\) gives exactly
\[
       d_*^2=\sup_{b\in\mathbb D}\sum_q
                 \int |F_q(z)-F_q(b)|^2 P_b(z)\,dm(z).
\]
In fact \(\overline{F_q(z)-F_q(b)}\) is orthogonal to analytic functions in \(L^2(P_bdm)\), by evaluation of analytic products, and the constants can be subtracted simultaneously with their corresponding \(w\)-powers.

Let \(I\) be an arc of length \(\ell\ge1/P_{k-1}\), \(k\ge2\), and center \(\zeta\). Use \(a=\max(1,\lfloor1/\ell\rfloor)\) and \(b=(1-1/a)\zeta\). Then \(F_a^{\rm ker}(z\bar\zeta)\), meaning the Fejér kernel \(F_a\) of R607, is at most \(C P_b(z)\), and at least \(c/\ell\) on \(I\). These follow from the geometric sum upper bound and the sine lower bound for distance at most \(1/(2a)\), including \(a=1\). This weight of degree \(a-1<P_{k-1}\) makes all the bands indexed by \(j\ge k\) mutually orthogonal, and orthogonal to every lower band and constant. Indeed the intervening distances are at least \(5P_{k-1}\). Thus
\[
              \frac1{|I|}\int_I\sum_{j\ge k}|f_j|^2dm
                          \le C d_*^2 .                         \tag{CM6}
\]
This use of positivity does not require separating the equal \(q_j\)'s by data in the other coordinate.

For the uniform bound on any individual \(f_j\) take instead \(a=\max(1,\lfloor R_j/2\rfloor)\) and let \(\zeta\) be a maximizer of its modulus. The same orthogonality separates this band from every other and from constants, since \(a-1<R_j-P_{j-1}\) with \(P_0=0\). By the circle Bernstein inequality the modulus stays at least half the maximum on an arc about \(\zeta\) of length \(c/P_j\), on which the centered kernel is at least \(c'a\). Thus \(\|f_j\|_\infty^2\le C(P_j/a)d_*^2\le C'B d_*^2\). Together with (CM6) and (CM1) this proves (CM2).

The family at the end of R607 has a bounded distance despite unbounded pointwise energy. It meets the ratio condition in (CM2) after splitting into the two parities of \(j\), and its Carleson condition also follows directly by bounding the integral of \(|a_{h_j}|^2\) by \(1/h_j\) and summing a geometric tail. Thus the change of budget matters. For a general \(w\)-band it is the squared supremum over \(w\) inside the local integral in (CM1) which is not yet controlled by (OC1). Also the frequency ordering itself is a restriction. A next test is whether the product-law bound extends to arbitrary assignments of a single \(w\)-power per separated \(z\)-band.

## 5. Ordering check and stopping point

The product-law question at the end of §4 has a negative answer already for increasing powers. Set \(h_j=8^j\) and \(R=\sum_{j\le n}\bar z^{h_j}w^{h_j}\). The product quantity \(d_*^2\) is \(\sup_b\sum_j(1-|b|^{2h_j})=n\) by the formula of §4, which needs no ordering for this identity. But the graph law \(w=z\) with Haar \(z\), and product Haar, both represent the origin. The integrals of \(R\) are \(n\) and zero respectively. Thus the common-subtraction \(d_0\) of R606, and also the uniform distance, are at least \(n/2\). This rules out dropping the monotonicity in (CM2) while keeping its middle product test. It does not contradict the question with all the laws in (OC1).

The support calculation in §3 permits \(q_{j-1}=q_j\), including zero. The direct check above fails exactly in the opposite direction of the second-frequency inequality for the denominator. Neither (CM1) nor (CM2) establishes a uniform bound for the actual inverse symbols. If research is resumed, one possible check is the full-law inequality for coupled blocks with nonmonotone powers. The full bidisk corona problem remains unresolved in this record.
