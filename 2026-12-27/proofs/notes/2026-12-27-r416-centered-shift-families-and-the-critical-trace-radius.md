# R416. Centered shift families and the critical trace radius

27 December 2026. Endpoint. Working proof, conditional on pair failure. The first-order relative cost of a holomorphic shift family is bounded below by **three times** the radial lower bound if the corrected trace has a hole approaching the limit in [R410](2026-12-27-r410-tensor-costs-and-the-range-of-the-pair-trace.md) and the center is sufficiently close to minimal. Away from the coordinate axes there is a further strict gain. We use the unsymmetrized coefficients as well as the symmetric tensors from [R409 §4](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md). The center condition matters. This is a test on a lift, not an assertion that the infimum in [R413](2026-12-27-r413-two-exponents-and-a-fixed-tensor-replacement.md) has such a center.

## 1. Two choices of norming law

Let \(F\) be selected pairs as in [R199](2026-12-26-stability-under-analytic-row-perturbations.md), with \(M\to\infty\) the infimum inverse cost, \(\lambda=1/M\), and \(\delta\le r=|F|\le1\) on the whole closed bidisk for a fixed \(\delta>0\) below the original gap. Write \(q=(1+\log M)(1+\log(1+\log M))^2,\ \Lambda=C_\delta q\). In both versions below use the row \(U\) and half-trace \(T_*\) of [A045 (7)–(8)](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex), with \(F\wedge U=\lambda\), and set \(J=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)\). Thus if \(F Y=\lambda\) for a column, its rotated row \(Y^tJ\) has this same wedge. Put \(h_0=UF^*/r^2,\ R_0=U-h_0F\). Use either of the following laws \(\mu\), with \(\ell\) denoting integration, \(H\) the second norm closure of the algebra and \(\mathcal B=H\cap L^\infty(\mu)\).

* In the **phase version**, use [R229 §1](2026-12-26-the-phase-in-operator-norm.md) with exactly its \(a,D,h,T,\mu\). Set the weight \(b=D r\).
* In the **ordinary inverse version**, use any exact norming law \(\mu\) of [R099 (EN1)–(EN2)](2026-12-26-exact-norming-law-and-defects.md), with its minimizing column \(G\). Put \(D=1,\ b=1\), and \(U-aF=G^t J\). This defines \(a\in\mathcal B\) by the wedge identity and gap, by first using the approximants of (EN1). Set \(h=h_0-a,\ T=T_*-a\).

In either version
\[
 h=(h_0-a)/D,\quad T=(T_*-a)/D,\quad
        |h|D r=b(1+O_\delta(\lambda^2)),\qquad
    |\ell(y/h)|\le C_\delta\lambda^2\|y\|_2\quad(y\in H).          \tag{CSF1}
\]
Indeed the phase version has \(|h|=1\) and exact annihilation. In the ordinary version \(|h|^2 r^2=1-\lambda^2/r^2\), by \(|G|=1\) and \(|R_0|=\lambda/r\). Also \(\ell(\bar h r^2 y)=0\) by orthogonality of \(G\) to the kernel columns \((FJ)^t y\), which proves (CSF1). Both \(h\) and \(1/h\) are uniformly bounded.

The extra trace hypothesis is
\[
  Tg=d+F Y',\quad g\in\mathcal B,\quad |hg|\le1,\qquad
   Y'\in H\oplus H,\quad \|Y'\|_2\le M^\beta,\quad
   d\longrightarrow x_*=\sqrt2-1,\quad 0\le\beta<1.               \tag{CSF2}
\]
Here \(d\) is real. In the phase version this includes (TCR1) of R410 at the critical limit, in particular under the mean-distance hypothesis of [R407 §1](2026-12-27-r407-angular-resolvents-and-the-first-missing-phase-moment.md). In the ordinary version the different \(|h|\) must be used. For instance it suffices there to have \(\|g\|_\infty\le\delta\), together with the rest of (CSF2).

## 2. The estimate

Let \(\rho\to0\) with \(M\rho/\Lambda^p\to\infty\) for every fixed \(p>0\). This includes \(\rho\asymp 1/q\) and \(\rho=M^{-\gamma}\) for any fixed \(0<\gamma<1\). Choose any constant unitary \(2\times2\) matrix \(Q\), allowed to vary with the row. Let \(Y(t)\) be a joint algebra column, with \(t\in\overline{\mathbb D}^2\) the extra parameters, satisfying
\[
 (F-\rho t^t Q^*)Y(t)=\lambda,\qquad
    \sup_{x\in\mathbb T^2}|Y(0)(x)|/b(x)\le1+o(\rho),\qquad
    C=\sup_{x,t}|Y(t)(x)|/b(x) .                                 \tag{CSF3}
\]
The last supremum uses the base torus and closed parameter polydisk. In the ordinary version this is exactly the joint algebra norm. The weighted convention in the phase version uses \(b\) at the unperturbed base. For the ordinary version the centered columns may be chosen from (EN1). For the phase version one may rotate back the algebra rows \(U-a_l F\) approximating the extremizer in R229, since their weighted norms are at most \(1+O_\delta(\lambda^2)+o_l(1)\). These facts concern the center only.

Define \(\kappa(v)=(1-v)/(1+v)\) and \(v=|FQ|_\infty=\max_i|(FQ)_i|\). Pass to a subsequence with \((C-1)/\rho\to\alpha<\infty\), and take joint weak limits of the variables used below. Then without (CSF2),
\[
                \alpha\left(1-\lim\ell(\kappa(v))\right)\ge1 .   \tag{CSF4}
\]
Under (CSF2), set \(z=hg,\ w=(z-x_*)/(1-x_*z)\). In the limit \(w\) has law \((1+\Re w)\,dm(w)\) on the circle with normalized Haar measure \(m\). Write \(\mathbb E\) for this joint limit with \(v\). The stronger conclusion is
\[
 \boxed{\qquad
 \alpha\left(1-\mathbb E\left[
            \kappa(v)\frac{1-\Re w}{1+\Re w}\right]\right)
                    \ge 3 .
 \qquad}                                                        \tag{CSF5}
\]
The integral uses the limiting law, with a null point at \(-1\). In particular \(C\ge1+(3-o(1))\rho\), and equality to first order requires \(v\to1\) in probability. For a fixed \(Q\) this concentrates \(FQ\) on the two coordinate circles.

Even with \(Q\) selected **before** choosing the lift one gets a strict improvement. At each row choose \(Q\) to maximize the expectation in (CSF5) with the ratio truncated at a fixed level \(L\), before passage to limits. By averaging over unitaries, some such choice forces the bound
\[
  \liminf\frac{C-1}{\rho}\ \ge\
  \frac{3}{\,8\displaystyle\int_{1/\sqrt2}^1 u^2/(1+u)\,du\,}
                                                                  \tag{CSF6}
\]
if \(L\) increases sufficiently slowly. Equivalently the right side with arbitrary fixed slack holds using sufficiently large fixed \(L\). Indeed for fixed \(F\), \(v\) under Haar rotation has the law of \(r\max(\sqrt X,\sqrt{1-X})\) with \(X\) uniform on \([0,1]\), by normalizing two independent complex Gaussians. Since \(r\le1\), its mean \(\kappa\) is bounded below by the value at \(r=1\). The denominator in (CSF6) is the mean of \(1-\kappa\) there. The truncated ratio has limiting mean tending to one as \(L\) increases. For slowly increasing \(L\) one can instead maximize the **untruncated limiting integral** over constant \(Q\) after taking the joint limit of \((F,w)\). To justify the full-sequence bound without any uniform integrability in the prelimit, the following selection works. For each integer \(j\) choose a continuous truncation \(a_j\) of the ratio on the closed disk (cap at \(j\), including the value \(j\) at \(-1\)). For fixed \(j\) the integrals of \(a_j(w)\kappa(v)\) converge along any joint limit. Their tails in the limit are bounded by \(\mathbb E[(a_\infty(w)-a_j(w))]\to0\), independently of \(Q\). Choose \(L\to\infty\) so slowly that for every fixed \(j\) the prelimit integrals of \(a_L(w)-a_j(w)\) tend to this same tail mean, by diagonal convergence of \(\ell(a_L)\) to one. This proves (CSF6) using (CSF5) and then \(j\to\infty\). Without (CSF2) the same denominator with numerator one follows by maximizing \(\ell(\kappa(v))\) in (CSF4).

## 3. Coefficients of a radial substitution

Work on a subsequence with bounded upper slope. Set
\[
   H(\zeta)=\frac{Y(t)^t J F^*}{D r^2 h},\qquad
                   t^t=\zeta FQ,\quad |\zeta|\le1 .
\]
Here the letter \(H\) with argument denotes a scalar function, distinct from the space \(H\). It satisfies \(|H|\le C'=C(1+O_\delta(\lambda^2))\), with the constant chosen for an upper bound. The same estimate with the central bound gives \(|H(0)|\le1+o(\rho)\). For every \(\zeta\) the rotated row differs from \((1-\rho\zeta)^{-1}U\) by an algebra multiple of \(F\), uniformly bounded by the gap. Hence (CSF1) gives
\[
        \ell H(\zeta)=(1-\rho\zeta)^{-1}+O_\delta(\lambda^2),\qquad
     \|H(0)-1\|_2=o(\sqrt\rho),\quad
     \|1-\Re H(0)\|_1=o(\rho).                                  \tag{CSF7}
\]
In particular \(\alpha\ge1\). These comparisons use only bounded multipliers. The last two follow by integrating the uniform center estimate and using the first one at zero.

Write \(H(\zeta)=\sum_{k\ge0}H_k\zeta^k\). We claim, under (CSF2), for every fixed polynomial \(p\) and fixed \(k\ge1\),
\[
 \begin{split}
    \ell(p(w))&\longrightarrow p(0)+\tfrac12 p'(0),\\
    \ell((H_k/\rho)p(w))&\longrightarrow
          \mathbf1_{k=1}\left(p(0)-\tfrac12p'(0)\right).
 \end{split}                                                     \tag{CSF8}
\]
The vanishing at \(k\ge2\) uses the relations between consecutive orders.

First the estimates of R229 and [R394 (PCT4)](2026-12-27-r394-the-pair-phase-and-the-positive-part-of-a-compressed-commutator.md) used here hold also in the ordinary version, in the following form for each fixed \(j\):
\[
 \left|\ell(h^j y)-(j+1)\ell(T^j y)\right|
    \le C_j\lambda\Lambda^{j+3}\|y\|_2,\qquad
     |\ell(FX)|\le C_\delta\lambda\|X\|_2 .                      \tag{CSF9}
\]
The last estimate in the ordinary version is (EN2). For the first one use the polynomial identity A045 (11), dividing by \(h\), multiplying by \(y\in H\) and integrating. In detail, \(h^{j+1}-(j+1)hT^j+jT^{j+1}\) differs from an analytic multiplier by at most \(C_j\lambda\Lambda^{j+2}\), and that multiplier is bounded by \(C_j\Lambda^{j+2}\). The proof via (8)–(10) there uses only the fixed bounds on \(a,D^{-1},h\), the trace-zero matrix, and the perpendicular error, so holds with the present \(a,D\) as well. Equivalently substitute the bounded approximants to \(a\) from (EN1) into those polynomial identities at each row and take an almost everywhere limit. The extra terms divided by \(h\) are bounded after integration by (CSF1).

Consequently \(\ell(z^j)\to(j+1)x_*^j\), by replacing \(Tg\) by \(d\) through telescoping inside (CSF9) with \(y=g^j\). The row error is \(O_j(\lambda M^\beta\Lambda^{j+2})\). On applying the fixed disk automorphism to \(z\) this gives the first line of (CSF8), by uniform polynomial approximation and the functional \(p(x_*)+x_*p'(x_*)\). For a limiting law of \(w\), replacing each value by its Poisson probability, with a point mass at the boundary, therefore yields density \(1+\Re w\). This forces the law itself to be on the circle, since positive mass on any smaller closed disk would give a uniform positive density lower bound. This also proves the marginal assertion in §2.

To handle the second line, expand \(Y(t)\) in the variables \(u^t=t^t Q^*\) near zero as \(\sum_{k\ge0}\rho^k V_k(u)\) with \(V_k\) homogeneous of degree \(k\). Then
\[
    F V_0=\lambda,\quad F V_k(u)=u^t V_{k-1}(u),\qquad
              F V_k(F^t)=\lambda .
\]
Use the fully symmetric tensor \(C_{k+1}\) of the polynomial \(u^t V_k(u)\), in the convention of R409 (HST7)–(HST8). It satisfies \(F^{\otimes(k+1)}C_{k+1}=\lambda\), and for fixed \(k\) its norm is \(O_{k,\delta}(\rho^{-k})\) by Cauchy on the \(u\)-polydisk of radius \(1/2\). Put
\[
     X_{k+1}=F^{\otimes k}\mathbin{\lrcorner} C_{k+1},\qquad
     Z_{k+1}=\frac{X_{k+1}^t J F^*}{D r^2 h}.
\]
Differentiating the homogeneous polynomial at \(F^t\) gives
\[
      (k+1)X_{k+1}=V_k(F^t)+k X_k\quad(k\ge1).
\]
Indeed the term differentiating \(V_k\) there is the gradient of \(F V_k(u)=u^tV_{k-1}(u)\). Thus \(Z_1=H_0\) and
\[
        H_k/\rho=\rho^{k-1}((k+1)Z_{k+1}-k Z_k).                \tag{CSF10}
\]
This uses only homogeneous polynomials at \(F^t\), even when the Taylor series there is outside its domain of convergence in the rotated variables. Equality of the scalar Taylor coefficients follows near \(\zeta=0\).

For \(l\ge2\), exactly as in R410 (TCR7), one has
\[
    Z_l=1-T_l/h,\qquad T_l=T+F L_l,\qquad
       \|T_l\|_\infty+\|L_l\|_\infty
                 \le C_{l,\delta}(\Lambda+\rho^{1-l}).
\]
For clarity, contract \(C_l\) down to the symmetric matrix \(E_l\) using \(l-2\) copies of \(F\). Write \(U-X_l^t J=a_l F\) and \(T_l=(a_l-a)/D\). The matrix \(\operatorname{adj}N-E_lJ-a_l I\), using A045 (8), has both columns in the algebra kernel of \(F\), hence multiples of \((FJ)^t\) with bounds from the gap. Its trace is \(2(T_*-a_l)\) since \(E_l\) is symmetric. This proves the asserted correction estimate.

For fixed \(l\ge2,\ j\ge0\) it follows that
\[
 \ell(Z_l z^j)=d^j+
 O_{l,j,\delta}\big(\lambda\Lambda^{2j+6}
                         (M^\beta+\rho^{1-l})\big).              \tag{CSF11}
\]
At zero use (CSF1). Otherwise subtract \(\ell(h^{j-1}T_l g^j)\) from \(\ell(z^j)\). In this subtracted integral use (CSF9), then replace \(T_l\) by \(T\) using the row bound, **before** telescoping the factors \(Tg\). Hence the two growing budgets in (CSF11) are additive. In (CSF10) these errors vanish since \(\lambda\Lambda^{2j+6}/\rho\to0\). For \(k=1\) also use (CSF7) on \(Z_1\). This proves the required comparison on polynomial tests in \(z\). To use \(p(w)\), note that \(|H_k|\le 2(C'-\Re H_0)\) pointwise for \(k\ge1\), by taking a Fourier coefficient of the nonnegative function \(C'-\Re H\) on the parameter circle. Thus the first norms of \(H_k/\rho\) are bounded, and uniform polynomial approximation in \(z\) is legitimate. This proves (CSF8).

## 4. A positive measure from the shift family

On the product of the base law and the parameter circle take the positive measure
\[
                  \frac{C'-\Re H(\zeta)}{\rho}\,d\mu\,dm(\zeta).
\]
Its base marginal differs in variation from \(\alpha\,\mu\) by \(o(1)\), by (CSF7). Its angular marginal tends uniformly in density to \((\alpha-\Re\zeta)\,dm(\zeta)\). Pointwise the density relative to the product probability is at least
\[
                    \kappa(v)\frac{C'-\Re H(0)}{\rho}.             \tag{CSF12}
\]
For \(v<1\) this is the disk Harnack inequality on the line of parameters through \(FQ/v\), using \(C'\) as an upper bound on the entire parameter polydisk in the scalar expression for \(H\). When \(v=1\) the claim is positivity. Integrate and use the angular marginal at \(\zeta=1\) to prove (CSF4).

Under (CSF2), push the measures to \((w,\zeta)\) and take a weak limit \(\nu\). Its \(w\) marginal is \(\alpha f(w)\,dm(w)\) with \(f(w)=1+\Re w\). By (CSF12) it dominates
\[
       \alpha\,B(w) f(w)\,dm(w)\,dm(\zeta),\qquad
                   B(w)=\mathbb E[\kappa(v)\mid w].
\]
For any analytic polynomial \(p\), (CSF8) gives
\[
       \int \bar\zeta^k p(w)\,d\nu
           =-\tfrac12\mathbf1_{k=1}\left(p(0)-\tfrac12p'(0)\right)
                                       \quad(k\ge1).             \tag{CSF13}
\]
Indeed the conjugate half of \(\Re H\) gives zero at these frequencies. The variables are on the two circles in this limit.

For real \(-1<\xi<0\) let \(G_\xi(w)\) be the conditional mean under \(\nu\) of \((1+\xi\bar\zeta)/(1-\xi\bar\zeta)\) given \(w\), using the conditional probability. It is bounded for each fixed \(\xi\), and \(\Re G_\xi\ge B\) by the domination above and the Poisson integral of one. By summing (CSF13),
\[
    \int p(w) f(w)G_\xi(w)\,dm(w)
        =(1-\xi/\alpha)p(0)+\tfrac12(1+\xi/\alpha)p'(0).
\]
In fact \(G_\xi\) has no negative Fourier modes. First
\(2w f G_\xi=(1+w)^2 G_\xi\) has none, by testing on powers of degree at least two. Divide by \((1+t w)^2\) for \(0<t<1\), retaining this support, and let \(t\uparrow1\). The ratios are bounded by \(1/t\) in modulus, so the support passes by dominated convergence. The constant and first analytic coefficients of \(G_\xi\) are consequently \(1+\xi/\alpha\) and \(-4\xi/\alpha\), by comparing those of \(2w f G_\xi\). Therefore
\[
   1+\frac{3\xi}{\alpha}
       =\int (1-\Re w)\Re G_\xi\,dm(w)
       \ge\int (1-\Re w) B(w)\,dm(w).
\]
Letting \(\xi\downarrow-1\) in this numerical inequality proves (CSF5). No convergence of the conditional functions at the last parameter was assumed.

## 5. What the center condition buys

The coefficient three cannot be improved by just (CSF13), the two prescribed marginals and positivity when the extra term of (CSF5) vanishes. Indeed at \(\alpha=3\) take
\[
   d\nu=f(w)\,dm(w)\left[(1+\Re\zeta)\,dm(\zeta)
                                      +2\,d\delta_{-\bar w}(\zeta)\right].
\]
The \(w\) marginal is \(3f\,dm\). The angular marginal is \((3-\Re\zeta)\,dm\) by changing variables. In the \(k=1\) moment the two contributions are
\(\tfrac12(p(0)+p'(0)/2)\) and \(-p(0)\), since
\(\int w p f\,dm=p(0)/2\). At \(k\ge2\) both vanish.

If the center condition is dropped and the upper slope is bounded, (CSF7) still gives \(H_0\to1\) in second norm, so the polynomial moment calculation (CSF8) remains valid. But the base marginal of the positive measure need no longer approach \(\alpha\,\mu\) in variation. At the level of the formal angular marginal and (CSF13) alone, even
\[
             (1-\Re w)(1-\Re\zeta)\,dm(w)\,dm(\zeta)
\]
is a solution at \(\alpha=1\), by direct integration. Neither formal example asserts realizability by bidisk pairs. In particular, any lift with slope strictly below three along the critical regime must have a central cost exceeding one by at least a positive multiple of \(\rho\) on a tail, by taking subsequences in (CSF3)–(CSF5).

[The enlarged-row descent of R414](2026-12-27-r414-descent-in-the-parameter-radius-and-the-first-adjoint.md) provides a common lift for each added radius but need not provide this central accuracy on the base. Even an upper bound \(1+C q\rho\) permits a diverging slope as \(M\to\infty\). A further test is whether an excess central cost can be moved into an analytic correction of the trace at acceptable budget, or whether near-minimal choices for nested parameter disks can constrain the missing base marginal. Neither the critical trace hypothesis nor a sufficiently sharp upper bound for these centered lifts has been derived from failure alone.
