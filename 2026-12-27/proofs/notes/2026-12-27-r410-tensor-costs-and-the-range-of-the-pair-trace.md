# R410. Tensor inverse costs and the range of the pair trace

27 December 2026. Endpoint. Working proof. Under hypothetical failure for pairs, a spectral hole in the corrected trace forces a lower bound on the cost of **every** tensor power of order at least two. At the limiting radius of [R399](2026-12-27-r399-the-inverse-law-and-two-shifts-of-the-pair-trace.md), the bound is twice the one obtained from symmetrization alone. At the other extreme, if the elementary bound is approached at orders going to infinity, the exact phase and the pair have a prescribed product law in the limit. No slice assumption is made.

## 1. Setup and conclusions

Use the selected pairs of [R199 (SAP1)](2026-12-26-stability-under-analytic-row-perturbations.md) with any fixed gap \(\delta>0\) strictly below the starting gap. Eventually \(\delta\le |F|\le1\) on the entire closed bidisk. Let \(M_n\) be the infimum algebra inverse cost of the full ordered tensor row \(F^{\otimes n}\), with Hilbert tensor norms, as in [R409 (HST2), (HST9)](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md). Write \(M=M_1\to\infty,\ \lambda=1/M\). Use the law \(\mu\), integration \(\ell\), \(H=\overline{A(\mathbb D^2)}^{L^2(\mu)}\), \(P=P_H,\ Q=I-P\), phase \(h\), trace \(T\) and distance \(D\) of [R229 §1](2026-12-26-the-phase-in-operator-norm.md) and [A045 §§1–3](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex). In particular \(|h|=1,\ h\perp H\). Use the polylogarithmic bound \(\Lambda=C_\delta(1+\log M)(1+\log(1+\log M))^2\) of R229, increased by a fixed factor as needed. Put
\[
          K_n=\frac{M_n}{\sqrt n\,M D},\qquad n\ge2.
\]
We have \(D\ge\sqrt{1-\lambda^2/\delta^2}\) on a tail. In fact for every algebra scalar \(a'\) the row \(U-a'F\) in A045 has supremum norm at least one, by rotation and the definition of \(M\). On the torus its squared norm is at most \(\|h_0-a'\|_\infty^2+\lambda^2/\delta^2\), by orthogonality of \(R_0\) to \(F\). Take the infimum and use the maximum principle.

Fix \(0\le\beta<1\). Suppose
\[
     Tg=d+F Y,\qquad g\in H\cap L^\infty(\mu),\
      \|g\|_\infty\le1,\quad Y\in H\oplus H,\quad
      \|Y\|_2\le M^\beta,\qquad d\ge0.                           \tag{TCR1}
\]
For the spectral test of [R407 §1](2026-12-27-r407-angular-resolvents-and-the-first-missing-phase-moment.md), take \(B=T+F D_1\) with the allowed budget \(M^\beta\), let \(d\) be the distance of zero from its spectrum in \(H\cap L^\infty\), and use \(g=d B^{-1},\ Y=-D_1g\) when \(d>0\). These satisfy (TCR1) by the spectral norm identity of R399 §1. At \(d=0\) the zero choice works. No common bound on \(B\) is needed.

For all sufficiently late pairs \(d\le 0.6\). Write
\[
   t=\frac d{1-d^2},\qquad \tau=\min(t,1/2),\qquad
     A(\tau)=\frac{2}{1+\sqrt{1-4\tau^2}} .
\]
Then simultaneously, uniformly in the choices at each row,
\[
 \boxed{\qquad
    K_n\ge1,\qquad
    K_n\ge A(\tau)-C_{\beta,\delta}\frac{\log\Lambda}{\log M}
                       \quad(n\ge2).
 \qquad}                                                        \tag{TCR2}
\]
At any fixed limiting \(0<d< x_*=\sqrt2-1\), the limiting lower bound \(A(t)\) is **strict**, with explicit slack in §4. In particular for \(s\downarrow0,\ (\log\Lambda/\log M)^2=o(s)\), the mean-distance hypothesis of R407 (ARM1) forces
\[
       \boxed{\qquad M_n\ge(2-O(\sqrt s))\sqrt n\, M D
                     \qquad\text{for every }n\ge2 .\qquad}       \tag{TCR3}
\]
Indeed the pointwise supremum of the distances is 1-Lipschitz in the center, so at the origin a near-maximizer gives \(d\ge x_*-O(s)\). This use of the mean does not need the angular coefficient estimates of R407.

In the opposite direction, if \(\inf_{n\ge2}K_n\to1\), the origin supremum tends to zero at every fixed \(\beta<1\), and the power defects of [R394 (PCT3)](2026-12-27-r394-the-pair-phase-and-the-positive-part-of-a-compressed-commutator.md) vanish as in §5 below. If in fact \(K_n\to1\) along some orders \(n\to\infty\), then
\[
 \boxed{\qquad
     (F,h)_*\mu\ \longrightarrow\
        \sigma_{S^3}\otimes m_{\mathbb T},\qquad
      \|Q(h^k p(F,\bar F))\|_2\longrightarrow0\quad(k\ge2)
       \quad}                                                   \tag{TCR4}
\]
for each fixed \(k\) and polynomial \(p\). Here \(S^3\subset\mathbb C^2\) has uniform probability, \(m_{\mathbb T}\) is normalized Haar measure, and the convergence of probabilities is weak. The statement is on the R229 law itself.

## 2. Extracting a trace correction from a symmetric inverse

For a symmetric algebra tensor \(C_n\) satisfying \(F^{\otimes n}C_n=1\) define its contractions
\[
      C_j=F^{\otimes(n-j)}\mathbin{\lrcorner} C_n
                 \quad(1\le j\le n),\qquad
       K=\lambda\|C_n\|_\infty/(\sqrt n D).
\]
The remaining indices stay symmetric. Any algebra inverse can first be symmetrized orthogonally without increasing the norm. Pointwise let \(r=|F|,\ e=F^*/r,\ k=(-f_2,f_1)^t/r\), an orthonormal basis for the column space. In the orthonormal symmetric basis indexed by the number \(l\) of \(k\) slots, the corresponding coefficient of \(C_j\) is that of \(C_n\) times
\[
                  r^{n-j}\sqrt{\binom jl/\binom nl}
                       \quad(0\le l\le j).
\]
Indeed only words with all contracted slots of type \(e\) survive. The coefficient at \(l=0\) in \(C_j\) is exactly \(r^{-j}\). Thus, for any row length by grouping all tensors according to the number of slots perpendicular to \(e\),
\[
  |C_j|^2\le r^{-2j}+\frac jn r^{2(n-j)}
                                        (|C_n|^2-r^{-2n}).
                                                                    \tag{TCR5}
\]
In particular the infimum of
\(\|C_n-(F^*/|F|^2)^{\otimes n}\|_\infty/\sqrt n\)
over symmetric algebra inverses is nondecreasing with \(n\), even with a common scalar weight in that norm. The subtracted tensor is a continuous pointwise inverse. No analyticity is needed for this subtraction.

For pairs use \(J=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)\), and identify \(C_2\) with its symmetric matrix. Put
\[
        U_n=\lambda C_1^t J=\lambda F C_2 J,\qquad
        h_n=U_n F^*/r^2.
\]
Then \(F\wedge U_n=\lambda\) and \(U_n=h_n F+R_0\) with **the same** perpendicular remainder as \(U\) of A045. By the \(l=1\) coefficient at \(j=1\),
\[
              |h_n|\le D K\, r^{n-2}.                           \tag{TCR6}
\]
There is an algebra scalar \(a_n\) with \(U-U_n=a_n F\). This follows by dividing locally by a nonvanishing entry, using the wedge equality and the closed gap. On the law set \(T_n=(a_n-a)/D\) with \(a\) of R229, and put
\[
        Z=\bar h\,h_n/D=1-\bar h T_n .
\]
In particular \(\ell(Z)=1,\ |Z|\le K r^{n-2}\), proving \(K\ge1\).

There is a controlled algebra column \(L_n\) such that
\[
       T_n=T+F L_n,\qquad
           \|L_n\|_\infty\le C_\delta(\Lambda+K).                \tag{TCR7}
\]
Indeed \(U=F\operatorname{adj}N\) for the derivative matrix of A045 (7)–(8), with \(\|N\|_\infty\le C_\delta\Lambda\) and \(\operatorname{tr}N=2T_*\). The matrix
\(\operatorname{adj}N-\lambda C_2J-a_n I\)
has each column killed by \(F\), hence each column is an algebra multiple of \((-f_2,f_1)^t\). The multipliers are bounded by \(C_\delta(\Lambda+K)\) by the gap, (TCR5) at \(j=2\), and the defining identity of \(a_n\). Take traces. The term \(C_2J\) has trace zero by symmetry, so \(2(T_*-a_n)\) is \(F\) times a column of the indicated size. This proves (TCR7). The order \(n=1\) alone does not give such a symmetric matrix.

## 3. The weighted moment bound

It suffices for (TCR2) to consider \(K\le3\). We use R229 (NPO2) and R394 (PCT4), which give
\[
 \big|\ell(h^j y)-(j+1)\ell(T^j y)\big|
   \le M^{-1}\Lambda^{j+2}\|y\|_2,\qquad
 |\ell(FX)|\le C M^{-1}\|X\|_2
\]
for analytic second norm inputs. At \(j=1,\ y=g\) these imply \(d\le1/2+o(1)\) independently of \(K\). Set \(z=hg\), so \(|z|\le1\). For integers \(j\ge1\),
\[
 \begin{split}
   \ell(z^j)&=(j+1)d^j+
                     O((j+1)^2 M^{\beta-1}\Lambda^{j+3}),\\
   \ell(Z z^j)&=d^j+
                     O((j+1)^2 M^{\beta-1}\Lambda^{j+3}),\\
   \ell(Z^2 z)&=o(1).
 \end{split}                                                     \tag{TCR8}
\]
For the first identity replace \((Tg)^j\) by \(d^j\) under the integral by telescoping, using (TCR1) and the row bound. For the second subtract \(\ell(h^{j-1}T_n g^j)\) from the first integral. The subtracted quantity is \(j\ell(T^{j-1}T_n g^j)\) up to the trace error, with \(\|T_n\|_\infty\le1+K\). Replace \(T_n\) by \(T\) by (TCR7), then telescope again. For the third expand the square. The last term \(\ell(\bar h T_n^2 g)\) vanishes exactly by orthogonality. Both of the first two identities at \(j=0\) are exact.

Write \(w=(z-d)/(1-dz)\). For
\[
             N_0=\left\lfloor\frac{(1-\beta)\log M}
                                          {16\log\Lambda}\right\rfloor
\]
the following estimates hold for \(0\le j\le2N_0\), with errors exponentially small in \(N_0\):
\[
       \ell(w^j)=\mathbf1_{j=0}+t\,\mathbf1_{j=1}
                         +O(e^{-cN_0}),\qquad
       \ell(Z w^j)=\mathbf1_{j=0}+O(e^{-cN_0}).                  \tag{TCR9}
\]
To see this, use (TCR8) through degree \(8N_0\) in \(z\), which costs at most \(O(M^{-(1-\beta)/3})\) per moment on a tail. Each Taylor coefficient of \(w(z)^j\) is bounded by one on the unit disk in the Cauchy estimate. For the tail use the circle of radius \(R=1.1\), on which \(\sup |w|\le (R-d)/(1-Rd)\). Since \(d\le1/2+o(1)\), this is at most \(1.36\) eventually and \(1.36^2<R^8\). Hence even after multiplication of coefficients by \(1+l\) at degree \(l\), the tail is exponentially small. The ideal functionals on analytic polynomials \(p\) are \(p(d)+d p'(d)\) and \(p(d)\), respectively. Their values give (TCR9).

For any real polynomial \(p(w)=\sum_{j=0}^{N_0}c_j w^j\) with \(c_0=1,\ |c_j|\le1\), use the harmonic majorant of \(|p|^2\) with its boundary values and (TCR9):
\[
  1-O(e^{-c'N_0})\le |\ell(Zp(w)^2)|
   \le K\ell(|p(w)|^2)
   \le K\left(\sum c_j^2+2t\sum_{j=0}^{N_0-1}c_j c_{j+1}
                                     +O(e^{-c'N_0})\right).
\]
Take \(a_0\in[0,1]\) given by \(\tau=a_0/(1+a_0^2)\) and
\(c_j=(-a_0)^j(1-j/(N_0+1))\). Since consecutive products are nonpositive, replace \(t\) by \(\tau\) in the upper bound. Setting \(c_{N_0+1}=0\), the resulting quadratic form is
\[
  \frac{1+\sum_{j=1}^{N_0+1}(c_j+a_0 c_{j-1})^2}{1+a_0^2}
                     \le\frac{1+1/(N_0+1)}{1+a_0^2}.
\]
Thus \(K\ge1+a_0^2-O(1/N_0)\). This proves (TCR2) after taking the infimum. It also applies to a growing order with no loss in the errors. The calculation uses only finitely many moments before each limit.

## 4. Strict improvement for a fixed interior radius

Suppose \(d\to d_0\in(0,x_*)\). In this section use \(d=d_0\), \(t=d/(1-d^2)\), \(a_0\in(0,1)\) as above and \(A=1+a_0^2\) for the **limiting** constants. Let \(K\) be any finite subsequential limit of \(K_n\) at any moving orders. Define
\[
   c_d=\frac{(1-a_0^2)^3(a_0-d)}{(1+a_0^2)(1-da_0)},\qquad
   L=\frac{4a_0}{1-a_0}+\frac{1+d}{1-d}.
\]
Here \(a_0>d\) by comparing \(d/(1+d^2)\) and \(t\). Then
\[
 \boxed{\quad
       \frac KA-1\ \ge\
         \frac{K c_d^2}
           {(1+a_0)^2(2\sqrt2+L\sqrt{1-a_0^2}/a_0)^2}>0 .
          \quad}                                                \tag{TCR10}
\]
For bounded \(K\) larger than 3 the moment estimates of §3 at fixed degrees hold unchanged except for constants. Use near-minimal symmetric inverses and a joint weak limit of \(w,Z\). In the limit \(z=(w+d)/(1+dw)\), \(|Z|\le K\), \(\mathbb E Z^2z=0\), and
\[
    \mathbb E p(w)=p(0)+t p'(0),\qquad
    \mathbb E Z p(w)=p(0)
\]
for functions analytic near the closed disk. Let \(u\in\mathbb T\) be conditionally Poisson at \(w\), with a point mass at boundary points. Its law is \((1+2t\Re u)\,dm(u)\) by these moments and \(\mathbb E|u-w|^2=\mathbb E(1-|w|^2)\).

Put \(b(w)=(1+a_0 w)/(1+a_0\bar w)\), of modulus one. For \(\phi(w)=(1+a_0 w)^{-2}\), the harmonic majorant of \(|\phi|\) with equal boundary values is
\[
   H_0(w)=\frac{\Re((1-a_0w)/(1+a_0w))}{1-a_0^2}.
\]
Thus \(\mathbb E H_0=1/A\), by integrating \(H_0(u)\) against the given density, and \(\mathbb E Z\phi=1\). Write \(\Delta=K/A-1\). Subtraction gives
\[
   \Delta=\mathbb E\left[|\phi(w)|
     \left(K-\Re(Z\overline{b(w)})
       +\frac{K a_0^2}{1-a_0^2}(1-|w|^2)\right)\right].
\]
Both terms in parentheses are nonnegative. Consequently
\[
 \mathbb E |Z-K b(w)|^2\le 2K(1+a_0)^2\Delta,\qquad
 \mathbb E|u-w|^2\le(1+a_0)^2(1-a_0^2)\Delta/(K a_0^2).
\]
The function \(b(w)^2 z(w)\) is \(L\)-Lipschitz on the closed disk, by the quotient rule. On the circle,
\[
   \mathbb E[b(u)^2 z(u)]
      =\int_{\mathbb T}
        \frac{u(1+a_0u)^3}{(1+a_0^2)(u+a_0)}
                          \frac{u+d}{1+du}\,dm(u)=-c_d ,
\]
by the residue at \(-a_0\). Compare \(K^2\) times this integral with \(\mathbb E Z^2 z(w)=0\). The absolute difference is bounded by
\(K^2 L(\mathbb E|u-w|^2)^{1/2}+2K(\mathbb E|Z-Kb(w)|^2)^{1/2}\).
This yields (TCR10). In particular the third identity in (TCR8) supplies a strict improvement over the two linear functionals at every fixed interior radius.

## 5. Consequences at the elementary bound

Suppose there are orders \(n\ge2\) and symmetric inverses with \(K\to1\), which is equivalent to \(\inf_{n\ge2}K_n\to1\) when choices can vary. Then
\[
       \|T_n\|_2^2=\ell(|Z|^2)-1\le K^2-1,\qquad
       \|Z-1\|_2=\|T_n\|_2 .
\]
By (TCR7) and R394 (PCT4), for each \(0<b<1\),
\[
 \max_{2\le j\le b\log M/\log\Lambda}\frac{j-1}j\|Q h^j\|_2
                 \le\|T_n\|_2+o(1),\qquad
          \|P\bar h\|_2\le 2\|T_n\|_2+o(1).                     \tag{TCR11}
\]
Indeed in \(C_{j-1}T\) replace \(T\) by \(T_n\), where \(C_i v=Q(h^i v)\) in the notation of R394. The error is \(O(M^{-1}\Lambda^{j+1})\), as is the comparison to \((j-1)C_j1/j\). In \(P\bar T\) use \(\|M_F^*J_0\|\le C/M\) with \(J_0 v=P\bar v\) and the symmetric antilinear pairing of \(J_0\), so replacing \(T\) costs \(O(M^{-1}\Lambda)\). Then apply (PCT4) at 1.

Now assume in addition \(n\to\infty\). By (TCR6) and \(\ell Z=1\), \(r\to1\) in probability. In (TCR5) at a fixed \(j\) the part of \(\lambda C_j/D\) with \(l\ge2\) has norm at most
\[
          K\sqrt{\frac{j(j-1)}{n-1}},
\]
using the contraction coefficients from §2. The part at \(l=0\) has norm \(\lambda r^{-j}/D\). For \(l=1\), the component of \(\lambda C_1/D\) perpendicular to \(e\) is exactly \(-h Z(-f_2,f_1)^t\), by rotating \(U_n\) back. Each free position for this component in \(\lambda C_j/D\) therefore contributes this column with \(j-1\) other slots \(F^*/r^2\), by contraction to \(C_1\). All these expressions are uniformly bounded at fixed \(j\) by the gap. Since \(Z\to1\) in second norm and \(r\to1\), the entries of \(-\lambda C_j/D\) approximate in second norm the functions
\[
       h\sum_{a=1}^j k_{i_a}'\prod_{l\ne a}\bar f_{i_l},
                 \qquad k'=(-f_2,f_1)^t .
\]
The approximants are uniformly bounded algebra functions at every fixed order.

For polynomials in \(x=(x_1,x_2)\) and \(\bar x\), put
\[
        \mathcal L=-x_2\partial_{\bar x_1}
                          +x_1\partial_{\bar x_2}.
\]
The preceding functions, multiplied by analytic monomials, show that \(h(\mathcal L p)(F,\bar F)\) has uniformly bounded analytic approximants in second norm for **every fixed polynomial** \(p\). Orthogonality to \(h\) gives \(\ell((\mathcal L p)(F,\bar F))\to0\). Any limiting probability \(\nu\) of \(F\) on the sphere thus annihilates both \(\mathcal L p\) and the conjugate field applied to \(p\). It is invariant under the flows of \(\mathcal L+\overline{\mathcal L}\) and \(i(\mathcal L-\overline{\mathcal L})\). Indeed the flows are real linear rotations, so the integral of a polynomial along a flow has zero derivative by testing on the composed polynomial. Extend by uniform density. In real coordinates the fields act on \(x\) by \(A x=(-\bar x_2,\bar x_1)\) and \(B x=-i A x\). Both square to \(-I\) and \(AB=-BA=-iI\). Their commutator field also has vanishing integral on all polynomials, by testing each derivative on the other, so the flow of \(AB\) preserves \(\nu\) as well. At any unit \(x\) the three vectors \(Ax,Bx,ABx\) are an orthonormal real tangent frame. The group they generate has open orbits by the inverse function theorem, hence acts transitively by connectedness. Its compact closure consists of orthogonal transformations, so the unique invariant probability is normalized sphere area, by averaging over this compact group.

Finally products of two derivatives span all polynomial restrictions on the sphere. The product rule gives
\[
   2p(\mathcal L q)(\mathcal L r')
    =\mathcal L(pq)\mathcal L r'
        +\mathcal L(pr')\mathcal L q-\mathcal L(qr')\mathcal L p .
\]
Both \(x_1,x_2\) are derivatives up to sign, and
\(1=(x_1\bar x_1+x_2\bar x_2)^2\) on the sphere. This proves the assertion by expansion. Products of any fixed \(k\ge2\) derivatives also span all polynomial restrictions, by repeatedly using \(1=x_1\bar x_1+x_2\bar x_2\) before representing the remaining coefficient with two derivatives. The errors from restriction to the sphere tend to zero in second norm since \(r\to1\). Multiplication of finitely many of the uniformly bounded analytic approximants now proves the projection claim of (TCR4). Pairing with \(h\) gives \(\ell(h^{k-1}p(F,\bar F))\to0\) at every \(k\ge2\). Conjugation gives the negative powers, proving the product law by polynomial density.

## 6. Limits of the result

The new cost obstruction concerns the leading \(\sqrt n M D\) scale. The simultaneous upper estimate of R409 for pairs permits a factor growing like \((C\Lambda)^{n-1}\) over \(M\). In particular it does not imply that any \(K_n\) approaches one or even stays below two. The origin distance test uses (TCR1) on the law, and the argument supplies no uniformly bounded correction attaining a positive distance. The product law is a conditional requirement, with no contradiction to the closed bidisk gap proved. One next test is whether the simultaneous holomorphic family in R409 can reduce \(K_2\) by optimizing the symmetric derivative while allowing the center to vary. Another is to test the tangential approximants of §5 against the scalar bidisk realization at orders where \(K_n\) remains bounded above one. In that regime \(Z\) can be complex, and the vanishing moments against \(\mathcal L p\) with weight \(Z\) alone would not imply spherical invariance.
