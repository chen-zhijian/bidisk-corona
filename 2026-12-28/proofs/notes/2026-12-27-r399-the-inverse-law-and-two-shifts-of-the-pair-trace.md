# R399. The inverse law and distances at two shifts of the pair trace

27 December 2026. Endpoint. Working proof conditional on failure for pairs, with no slice assumption. We use the exact law of [R229 (NPO1)–(NPO3)](2026-12-26-the-phase-in-operator-norm.md) and [R394 §§1, 5–6](2026-12-27-r394-the-pair-phase-and-the-positive-part-of-a-compressed-commutator.md). The range problem motivating the estimates is [A045 §6 (25)](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex). Here the constant at the origin is positive. We get a second-order upper bound at a single moving center and a first-order **decrease** averaged over two opposite centers. We also obtain polynomial conditions on every conditional moment at equality in the inverse estimate and give an abstract example with nonzero third moment.

## 1. Statements and order of limits

Use the selected pairs \(F\) with infimum algebra inverse cost \(M\to\infty\), and the probability \(\mu\), unimodular \(h\), trace \(T\) and analytic closure \(H\) of R229. Write \(\ell(y)=\int y\,d\mu\), \(dm\) for normalized circle Haar measure, and put
\[
             x_*=\sqrt2-1,\qquad R_*=1/x_*=1+\sqrt2.
\]
All function norms below are on \(\mu\) unless specified. The multiplier algebra is \(\mathcal B=H\cap L^\infty(\mu)\) with the essential supremum norm. Indeed each bounded member acts on \(H\) by testing on algebra elements and then using density. This is a unital closed subalgebra of \(L^\infty\).

Fix \(0\le\beta<1\). Take any
\[
       B=T+F D_1\in\mathcal B,\qquad
                    D_1\in H^2_{\rm col},\qquad \|D_1\|_2\le M^\beta,
\]
where \(H^2_{\rm col}=H\oplus H\). Set \(\Omega=\operatorname{spec}_{\mathcal B}(B)\) and \(d(\lambda)=\operatorname{dist}(\lambda,\Omega)\). If \(d(\lambda)>0\), then \(a=(B-\lambda)^{-1}\in\mathcal B\) has \(\|a\|_\infty=1/d(\lambda)\). In fact the spectrum contains the essential range and the Neumann series gives the other inequality. No common bound on \(\|B\|_\infty\) is assumed.

The origin bound \(\limsup_M\sup_{D_1}d(0)\le x_*\) follows from R394 (PCT15). We prove
\[
 \begin{split}
 \limsup_{s\downarrow0}\ \limsup_M\
       \sup_{D_1,\,|\lambda|=s}
     \frac{d(\lambda)-x_*}{s^2}&\le1,\\
 \limsup_{s\downarrow0}\ \limsup_M\
       \sup_{D_1,\,|\lambda|=s}
     \frac{(d(\lambda)+d(-\lambda))/2-x_*}{s}
                        &\le -c_0,\qquad
 c_0=\frac12+\frac1{\sqrt2}\left(\frac2\pi-\frac12\right).
 \end{split}                                                       \tag{ITL1}
\]
The same correction must serve both centers in the second estimate. Here \(M\) indexes the selected sequence and all choices of exact laws allowed in R229 can vary. In particular these statements give no rate on scales \(s=s(M)\) chosen before taking the inner limit.

When \(d(0)\to x_*\) along one sequence, a stronger conclusion holds there. The laws of \(B\) have subsequential limits on \(x_*\mathbb T\), each with density between \(1/\sqrt2\) and \(\sqrt2\) relative to normalized length. In particular
\[
       \sup_{\zeta\in x_*\mathbb T}
              \operatorname{dist}(\zeta,\operatorname{ess\,ran} B)
                     \longrightarrow0,\qquad
       d(\lambda)\le\big||\lambda|-x_*\big|+o(1)                 \tag{ITL2}
\]
uniformly in \(\lambda\). Such \(B\) cannot even be uniformly integrable in first norm.

There is a limited connection to continuous representatives. Fix a row and its law first, take an algebra \(D_1\), and use the uniformly bounded at that row algebra approximants \(T_l\to T\) almost everywhere from R229. Then
\[
 \limsup_l\operatorname{dist}\big(\lambda,(T_l+FD_1)
                          (\overline{\mathbb D}^2)\big)\le d(\lambda).
\]
Indeed along a subsequence with distances bounded below by \(c>0\), the inverses at \(\lambda\) are algebra functions of norm at most \(1/c\). Dominated convergence gives a multiplier inverse with this bound. This argument also works at each of two centers for a fixed correction. It does not permit choosing a different correction at each approximant and passing to the limit in the product.

## 2. Conditional moment polynomials

For this section use the weaker hypothesis of R394
\[
         Ta=1+FD+e,\quad a\in\mathcal B,\quad
          \|a\|_\infty\to R_*,\quad D\in H^2_{\rm col},\quad
               \|D\|_2\le M^\beta,\quad \|e\|_2=o(1).           \tag{ITL3}
\]
A constant factor on \(M^\beta\) can be absorbed by increasing \(\beta<1\). Write \(x=x_*\) in this section. Take any joint weak limit of
\[
                    g=xa,\qquad z=gh,\qquad h .
\]
Use \(\mathbb E\) for this limit. All three coordinates are unimodular by (PCT16). The \(z\) marginal has density
\[
          f(z)=2\Re(1-xz)^{-2}-1
               =\frac{2x^3|1+z|^2}{|1-xz|^4}                   \tag{ITL4}
\]
on the circle, by \(1-x^2=2x\). For each \(k\ge1\) there is an ordinary polynomial \(P_k\) with
\[
 \boxed{\quad
 \mathbb E[g^k\mid z]=P_k(z),\quad
   \deg P_k\le k,\quad P_k(0)=0,\qquad
       P_k'(x)=P_k'(1/x)=0,\qquad
           \mathbb E[g^k]=P_k(x).
 \quad}                                                         \tag{ITL5}
\]
Thus \(P_1=P_2=0\). Section 6 shows the possibility of \(P_3\ne0\) for the limiting identities alone.

Here are details. Put \(m_k=\mathbb E[g^k]\) and \(\tau_k=\mathbb E[h^k]/(k+1)\). The moment calculation from R394, for all **fixed** \(j,k\ge0\), gives
\[
 \mathbb E[z^j g^k]=(j+1)x^j m_k,\qquad
 \mathbb E[z^j h^k]=(j+k+1)x^j\tau_k .                            \tag{ITL6}
\]
For clarity, (NPO2) gives \(\ell(h^l y)=(l+1)\ell(T^l y)+o(1)\) on bounded second-norm inputs \(y\in H\) at fixed \(l\), so \(\ell(T^k)\to\tau_k\). Apply the identity at \(l=j\) and \(l=j+k\), respectively. To replace \((Ta)^j\) by 1 under the integral, expand its difference from 1 into \(T^i a^i(FD+e)\) for \(0\le i<j\), with extra factor \(g^k\) or \(T^k\). For the row terms use \(|\ell(FY)|\le C M^{-1}\|Y\|_2\) on analytic columns, by R394 (PCT4). The cost is \(O_{j,k}(M^{\beta-1}\Lambda^{j+k})=o(1)\), with the polylogarithmic \(\Lambda\) of R229. For the error terms use \(\|J M_T^l\|\le 1/(l+1)+o(1)\) at the fixed powers and \(Jv=P_H\bar v\). Here \(e\in H\) by the identity, so no rate on its second norm is needed.

For fixed \(k\ge1\), the complex \(z\) law weighted by \(g^k\) has a density \(w_k\) with \(|w_k|\le f\). Its integrals against \(z^j\), \(j\ge0\), are given by (ITL6). Against \(z^{-l}\), \(l\ge k\), they are \((l+1)x^{l-k}\bar\tau_k\), by \(g^k\bar z^l=\bar h^k\bar z^{l-k}\). Thus for constants \(c_l\)
\[
 w_k(z)=\frac{m_k z^2}{(z-x)^2}
     +\sum_{1\le l<k}c_l z^l
     +\bar\tau_k z^k\frac{k+1-kxz}{(1-xz)^2}.                   \tag{ITL7}
\]
For \(k>1\), \(c_1=0\) by \(\ell(\bar h g^{k-1})=0\) before the limit, using concentration of \(|g|\) at 1. For \(k=1\), \(\tau_1=0\) by \(h\perp H\). The Fourier series converge absolutely, hence the pointwise domination holds everywhere. Multiply by \((z-x)^2(1-xz)^2\). The resulting polynomial of degree at most \(k+3\) is divisible by \(z^2\), and by \((1+z)^2\) due to the double zero of \(f\) and the domination. In the same denominator the numerator of \(f\) is \(2x^3 z(1+z)^2\). It follows that \(P_k=w_k/f\) is a polynomial of degree at most \(k\) vanishing at zero.

The functional of \(f\) on analytic polynomials \(p\) is \(p(x)+xp'(x)\). Applying this to \(z^j P_k\) and comparing (ITL6) gives \(P_k(x)=m_k,\ P_k'(x)=0\). Now \(V_k(z)=z^k\overline{P_k(1/\bar z)}\) is the conditional moment of \(h^k\) on the circle. The same comparison using the second formula gives \(V_k(x)=\tau_k,\ x V_k'(x)=k\tau_k\), which is exactly \(P_k'(1/x)=0\).

## 3. Density bounds and a weighted identity

Let \(\nu\) be the \(g\) marginal in §2. We claim
\[
 \boxed{\qquad
       \frac1{\sqrt2}dm\le d\nu\le\sqrt2\,dm,\qquad
 \mathbb E\!\left[\frac{\psi(g)}{|1+z|^2}\right]
       = c_* \int\psi\,d\nu,\qquad c_*=\frac{1+x^2}{4}.
 \qquad}                                                        \tag{ITL8}
\]
The second assertion holds for continuous functions on the circle. First take a nonnegative trigonometric polynomial \(p\) on the \(g\) circle. Its conditional mean on the \(z\) circle extends to a nonnegative harmonic polynomial \(U\) using (ITL5) and conjugates. Continuity and positivity almost everywhere for \(f\,dm\) suffice. Then
\[
     U(0)=\int p\,dm,\qquad
     U(x)=\int p\,d\nu,\qquad \nabla U(x)=0 .
\]
When \(U\) is positive take an analytic function with real part \(U\), normalized to be real at \(x\). Map the right half-plane to the disk sending \(U(x)\) to 0. The resulting function has a double zero at \(x\), so Schwarz's lemma after a disk automorphism gives
\(\big|U(0)-U(x)\big|/(U(0)+U(x))\le x^2\).
The identically zero case is trivial. The ratio \((1+x^2)/(1-x^2)\) is \(\sqrt2\). This proves the density bounds by positive trigonometric approximation.

For the weighted identity the measure in \(z\) has density \(2x^3/|1-xz|^4\) after division by \(|1+z|^2\). Its \(j\)-th analytic moment is
\[
 \frac{2x^3}{(1-x^2)^3}x^j\big(1+x^2+j(1-x^2)\big),\qquad j\ge0,
\]
by multiplying the two geometric derivative series. On \(P_k\) the derivative term vanishes. This gives \(c_* P_k(x)\) as required, and the conjugate moments and uniform approximation finish the proof.

For (ITL2) take \(a=B^{-1}\) and \(D=-aD_1\). The limits of \(B\) are the images of \(\nu\) by \(g\mapsto x_*\bar g\), since the limit of \(g\) has no mass at zero. The positive density lower bound gives the first assertion by compactness of the circle and the second by the triangle inequality. If \(B\) were uniformly integrable, \(\ell(\bar h B)=0\) would pass to the limit, since \(\bar h B=x_*/z\) before passage to the limit. The limit is \(2x_*^2>0\), a contradiction.

A quantitative version holds whenever \(\|B^{-1}\|_\infty\to R<\infty\) and, along a subsequence, \(\|B\|_2^2\to L<\infty,\ \|B^{-1}\|_2^2\to A\). We have
\[
       4\le \frac{R^2-2R-1}{(R+1)^2}\,(R^4 L-A-4R).              \tag{ITL9}
\]
In fact set \(u=a h,\ v=1/u=\bar h B\). Then \(\ell(v)=0,\ \ell(u)\to2\), and for \(\rho>R\) the integral of \((\rho^2-|u|^2)/|\rho+u|^2\) tends to \((\rho^2-2\rho-1)/(\rho+1)^2\) by the power series in R394 §5. Apply Cauchy–Schwarz to \(\ell((\rho^2-|u|^2)v)=-\ell(\bar u)\). The other squared factor is the integral of
\((\rho^2-|u|^2)|\rho+u|^2/|u|^2\), tending to \(\rho^4 L-A-4\rho\) by expansion. Now decrease \(\rho\) to \(R\).

## 4. A single shifted center

For a center \(\lambda=s e^{i\theta}\), replace \(B,T,h\) by \(e^{-i\theta}\) times themselves and rotate the correction as well. The moment estimates used here are preserved. We can therefore use \(\lambda=s>0\). First take limits for fixed sufficiently small \(s\), writing \(d(s)\to x\) on a subsequence. For the first assertion of (ITL1) only \(x\ge x_*\) need be considered. By Lipschitz continuity of distance and the origin bound, \(x\le x_*+s\). Take \(s\) small enough that \(x+s<1\).

At each row put \(a=(B-s)^{-1},\ g=d(s)a,\ z=gh\). Thus \(|g|\le1\). In any joint limiting law use \(X=x+s g\) and \(\mathbb E\) as before. For each fixed \(j\),
\[
 \begin{split}
 \mathbb E z^j&=(j+1)\mathbb E X^j,\\
 \mathbb E[\bar h z^j]&=j\,\mathbb E[g X^{j-1}]\qquad(j\ge1),\\
 \mathbb E[h z^j]&=(j+2)W_j,\qquad
     W_0=0,\quad W_j=x W_{j-1}+s\mathbb E X^j\quad(j\ge1).
 \end{split}                                                      \tag{ITL10}
\]
Indeed \(Tg=d(s)+s g-FD_1 g\). Use (NPO2) as in (ITL6), replacing \((Tg)^l\) under the integral by \((d(s)+s g)^l\) by telescoping. Each error contains only one \(D_1\) times bounded factors and fixed powers of \(T\), with the \(M^{-1}\) saving on the row. This also works with an extra \(T\). For the last line \(W_j\) is the limit of \(\ell(T(d(s)+s g)^j)\), which obeys the displayed recursion by substituting \(Tg\) once. In particular \(\ell(T)\to0\) by (NPO2) and \(h\perp H\).

For \(|y|<1\), use the positive kernel \(\Re((1+y z)/(1-y z))\). Let \(y\) tend radially to \(-1\) **after** taking the law limit. Both its integral and its integral with factor \(\bar h\) have absolutely summable moment series up to this radius by (ITL10) and \(x+s<1\). Denote the values by \(F_0,G_0\), respectively, so \(F_0\ge|G_0|\). Put
\[
 p=1+x,\qquad A_0=\mathbb E(1+X)^{-2},\qquad A_1=\mathbb E(1+X)^{-1}.
\]
We obtain
\[
 \begin{split}
 F_0&=2\Re A_0-1,\\
 G_0&=-\mathbb E\frac{g}{(1+X)^2}
        +\frac{s}{p}\left(\overline{A_0}-1+
                                    \frac{\overline{A_1}-1}{p}\right).
 \end{split}                                                      \tag{ITL11}
\]
To check the negative frequencies in the second equation, set \(V(y)=\mathbb E(1-y X)^{-1}\). The recursion gives
\(\sum W_j y^j=s(V(y)-1)/(1-xy)\).
Apply \(y\partial_y+2\), evaluate at \(-1\) using \(V+yV'=A_0\) there, and conjugate.

Now let \(s\downarrow0\) over any such limiting laws. We have \(\mathbb E g,\mathbb E g^2\to0\). Indeed \(d(0)\ge d(s)-s\), and the two normalized inverses at \(0,s\) differ by \(O(s)\) in supremum norm by the resolvent identity and the distance bounds. The zeroth-center distances tend to \(x_*\) in this iterated limit. To justify application of §2 one can choose one row at each \(s\) with the relevant moments and distances arbitrarily close to their fixed-\(s\) limits, and with \(M\) increasing to infinity. Then \(P_1=P_2=0\) applies along this diagonal.

Expanding (ITL11) with \(|g|\le1\) gives
\[
 F_0=2/p^2-1-\frac{4s}{p^3}\Re\mathbb E g+o(s^2),\qquad
 G_0=-\frac{\mathbb E g+s}{p^2}+o(s).
\]
For the first formula the second-order contribution is \(6s^2\Re\mathbb E g^2/p^4\). For the second, the coefficient in parentheses in (ITL11) tends to \(-1/\sqrt2\). Since \(x\ge x_*\), the inequality \(0\le F_0\) first gives \(F_0=o(s)\). Thus \(\mathbb E g=-s+o(s)\) by \(|G_0|\le F_0\). Returning to \(0\le F_0\) yields \(x-x_*\le s^2+o(s^2)\) by the mean value theorem. This proves the first bound including the order of the suprema, as any violating sequence could be treated by these subsequence choices.

## 5. Opposite shifts on a common trace

Rotate as in §4. At each row let
\[
   d=\tfrac12(d(s)+d(-s)),\qquad b=\frac{d(s)-d(-s)}{2s},
      \qquad x^2=d^2-(1-b^2)s^2.
\]
Use the positive square root, restricting to \(d\) close to \(x_*\), as suffices for any violation of the second bound in (ITL1). Indeed \(d\le d(0)+s\), and \(|b|\le1\). For every \(\zeta\in\Omega\) the two inequalities on \(|\zeta\mp s|^2\) give
\[
             |\zeta|^2\ge x^2+2s|\Re\zeta+d b| .
\]
In particular \(d(0)\ge x\). Take \(a=B^{-1},\ g=xa,\ z=gh\), so \(|g|\le1\). Since the essential range is in \(\Omega\), multiplication by \(|a|^2\) gives
\[
       1-|g|^2\ \ge\ \frac{2s}{x}
                  \left|\Re g+\frac{db}{x}|g|^2\right| .         \tag{ITL12}
\]

Pass first to any fixed-\(s\) limits of \(d,b,x\) and the laws, denoted by the same symbols. We have \(x\le x_*\). The formula \(\mathbb E z^j=(j+1)x^j\) follows as in (ITL6), with this normalization, and (ITL12) is preserved. For \(0<t<1\), integrate the real part of \((1-tz)/(1+tz)\). The numerator after taking real parts is \(1-t^2|g|^2\ge1-|g|^2\), so Fatou's lemma as \(t\uparrow1\) gives
\[
  2/(1+x)^2-1\ \ge\ \frac{2s}{x}
     \mathbb E\frac{\left|\Re g+(db/x)|g|^2\right|}{|1+z|^2}.                \tag{ITL13}
\]
One can assign the integrand the lower semicontinuous value 0 at \(z=-1\).

Suppose the proposed estimate fails along \(s\downarrow0\). Then \(d\to x_*,\ x\to x_*\) and, after passing to a subsequence, \(b\to b_0\in[-1,1]\). Take a further joint law limit. It is of the form in §2, by choosing a diagonal of rows approximating the fixed-\(s\) laws weakly and using \(a=B^{-1}\). In particular \(g\) is now unimodular. By the lower semicontinuous integral inequality for weak limits, the liminf of the expectation in (ITL13) is at least
\[
         c_* \int |\Re g+b_0|\,d\nu(g)\ \ge\ c_* c_0 .
\]
The first step uses (ITL8), with no mass at \(z=-1\). For the second, remove \(dm/\sqrt2\) from \(\nu\) and normalize the remaining probability. Its first two moments still vanish by (ITL5). Thus for \(Y=\Re g\) this remainder has mean zero and second moment \(1/2\), whence \(\mathbb E|Y+b_0|\ge\mathbb E[Y(Y+b_0)]=1/2\). The Haar portion gives at least \(2/\pi\) by convexity and symmetry.

Finally \(2 c_*/x_*=\sqrt2\) and the derivative of \(2/(1+x)^2-1\) at \(x_*\) is \(-\sqrt2\). Therefore \(\liminf (x_*-x)/s\ge c_0\). As \(d-x=O(s^2)\), this contradicts the violation. This proves (ITL1). The same \(B\) at the two centers is essential to (ITL12).

## 6. An abstract test of the equality identities

We show that even exact versions of the power identities allow a nonzero third conditional moment. The following example is on a different uniform algebra and its row loses the required interior gap. It tests the limits of the moment argument.

On two circles let \(z\) have density \(f\) of (ITL4). Conditional on \(z\), give \(g\) the density \(1+2\Re(\bar g^3 P_3(z))\) relative to Haar measure, with
\[
      P_3(z)=\epsilon\big(z^3/3-\sqrt2 z^2+z\big),\qquad
                   0<\epsilon\le1/10.
\]
It is positive by the triangle inequality. The only nonzero positive conditional moment is \(P_3\), with \(P_3'(z)=\epsilon(z-x)(z-1/x)\) and \(P_3(x)\ne0\). Put \(h=t=z/g\) and \(x=x_*\) as in §2. Then (ITL6) holds, by applying the functional \(p(x)+xp'(x)\) to \(z^j P_k(z)\) and to \(z^j V_k(z)\), with \(P_0=V_0=1\).

In the coordinates \(z,t\), take the uniform closure of finite sums of \(t^k p(z)\), \(k\in\mathbb Z\), with \(p\) a polynomial divisible by \(z^{\max(0,-k)}\) and
\[
                            k p(x)+x p'(x)=0 .
\]
The product rule gives an algebra. It separates points on the torus, since \((z-x)^2,(z-x)^3,t(z-x)^2\) belong. Let \(H\) be its second-norm closure on this law. Then \(h\perp H\). For \(k\ge1\) this follows by integrating \(t^{k-1}p(z)\) with the second identity in (ITL6). For \(k\le0\) write \(p=z^{-k}q\), so \(q'(x)=0\). The integral of \(\bar t\, t^k p(z)\) is the integral of \(\bar z P_{1-k}(z)q(z)\) against \(f\). As \(P_{1-k}(0)=0\), the functional gives \((P_{1-k}q)'(x)=0\).

Write \(v=z/x-1\). Use
\[
  a=\frac{z}{xt},\quad T=t(1-v),\quad
  F=C^{-1}(v^2,tv^3),\qquad
  B_0=\begin{pmatrix}0&t^2v^2\\1&0\end{pmatrix}.
\]
These entries are in the algebra. Choose \(C\) to normalize the uniform row norm to one. The row has a positive gap on the torus. Here
\[
    Ta=1-v^2,\quad \|a\|_\infty=R_*,\qquad
         F B_0=(h-T)F,\qquad h^j F=F(TI+B_0)^j .
\]
Also \(h^{j+1}-(j+1)hT^j+jT^{j+1}\) is of the form \(t^q v^2 p(v)\) with \(q\ge1\) and \(p\) a polynomial. It belongs to the algebra ideal generated by \(F\). Indeed put
\[
   L_2=(q p(0)+p'(0))t^{q-1}(1-(q-1)v),\qquad
              L_1=t^q p(v)-t v L_2 .
\]
Both entries satisfy the defining derivative condition, and \(v^2 L_1+t v^3 L_2=t^q v^2 p(v)\). Thus (NPO1) holds with zero errors and \(V=hF\), and the corresponding operator identities (NPO2) follow by projection and integration. This gives equality in (ITL3) with a fixed row correction. The inverse here is modulo \(F\). Evaluation at \(z=x,\ |t|=1\) is a bounded character by the disk maximum principle and kills the whole row. In particular there is no realization of the closed-bidisk gap or nonzero inverse determinant by this example.

The first unresolved step toward the trace range assertion is to force \(d(0)\to0\) or to exclude fixed positive \(d(0)<x_*\) by additional estimates. Even exclusion of equality alone needs control beyond the abstract product identities. One concrete test is to bound concentration of \(T+FD_1\) on small sets when its multiplier inverse has norm close to \(R_*\), since §3 requires a failure of uniform integrability. The full endpoint remains open.
