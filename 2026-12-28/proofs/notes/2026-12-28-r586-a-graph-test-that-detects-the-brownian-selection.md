# R586. A graph test that detects the Brownian selection

28 December 2026. Endpoint. Working proof of an obstruction to one use of R584. The examples have a constant algebra inverse. They test the specific selected inverse, including its nonlinear dependence on the row.

## 1. Statement

Fix \(m=2,\ 0<\delta<1\) and fix any sufficiently large finite ball parameter \(M\) in R584 (BS3). There is a number \(b>0\), depending on this choice and the gap, with the following property. For each real \(D\ge1\) there is a polynomial row \(F\) on the bidisk, \(\delta\le |F|\le1\), such that
\[
 \inf_{V} \sup_{|t|<1,\ |\lambda|=1}
          |Y_{F(\cdot,\lambda\cdot)}(t)-V(t,\lambda)|\ge b,    \tag{GT1}
\]
where \(V\) is bounded, holomorphic in \(t\), continuous in \(\lambda\) for \(|t|<1\), with all frequencies \(t^n\lambda^j\) satisfying \(|j|\le D n\). We do not even require \(V\) to solve a division equation. This excludes a uniform approximation of this selection by spaces of increasing linear allowance. It does not exclude a bounded inverse in any such space.

Choose \(\delta<a<1\), an integer \(L>D\) sufficiently large, \(J=L\) and \(n_i=R^i\) for a fixed large integer \(R\) to be specified. Set \(N_i=4L n_i\) and use the profile from R125,
\[
 h_n(q)=\frac{(1-q^n)^2}{n(1-q)},\qquad
 B(t,\lambda)=\sum_{i=1}^J t^{N_i} h_{n_i}(t\lambda^L),
 \qquad F(t,t\lambda)=(a+\epsilon B,\epsilon B).              \tag{GT2}
\]
This is a bidisk polynomial since \(N_i-(L-1)r\ge0\) for \(0\le r<2n_i\). On the circle \(|h_n(q)|\le\min(n|1-q|,4/(n|1-q|))\), so \(B\) is uniformly bounded on the two-torus by two geometric sums. The same bound holds inside the bidisk by maximum modulus. Choose \(\epsilon>0\) sufficiently small independently of \(L\). The gap and upper bound hold, and \((1/a,-1/a)^t\) is an inverse.

Put \(\xi=\bar\lambda^L\). Every admissible \(V\) has mean \(V(0)\) on \(t=r\xi\), \(\lambda\) Haar, at every \(0<r<1\). Indeed all nonconstant radial terms have angular indices \(j-Ln<0\) there. We show the second component of the selected inverse, initially zero, has a positive real boundary value bounded below uniformly at \(t=\xi\) for every \(\lambda\). The mechanism is a second-order term of the equation. It is important to control its remainder uniformly through all \(L\) scales.

## 2. An occupation estimate

In this section keep \(\lambda\) fixed and write \(B(z)=B(z,\lambda)\), \(u=1-|z|,\ d=|\xi-z|\), \(P=P_\xi\) as in (BS4). Set
\[
      H(z)=|B'(z)|^2+|B(z)||B'(z)|/u,\qquad
      G_y(z)=\log\left|\frac{1-\bar y z}{y-z}\right|^2 .
\]
With normalized area \(dA\), there are absolute constants independent of \(L,\lambda\) such that
\[
   \int G_0 P |B'|^2\,dA\ge c>0,\qquad
    \sup_{y\in\mathbb D}\int G_y(z)\frac{P(z)}{P(y)}
                                  H(z)\,dA(z)\le C .           \tag{GT3}
\]
The Green kernel is in the normalization of R584, including for a process starting at \(y\), by the disk Green formula.

For the upper bound let \(A_n=\min(nd,(nd)^{-1})\) and \(b_n=\min((nd)^2,(nd)^{-1})\). A single summand of \(B\) is bounded by \(C e^{-N_i u} A_{n_i}\) and its derivative by
\[
             C e^{-N_i u/2} (N_i+1/d) A_{n_i}.
\]
Indeed for \(nd\le1\) use the polynomial form of \(h_n\) and its derivative bound \(C n\), and for \(nd\ge1\) differentiate the fraction. Group products by their larger index \(i\) and use
\(\sum_{j\le i} A_{n_j}\le C\min(1,n_i d)\). Then
\[
 H\le C\sum_{i=1}^J e^{-N_i u/2} b_{n_i}
           \left((N_i+1/d)^2+(N_i+1/d)/u\right).
\]
In particular
\[
                  \int \frac{u^2}{d^2} H\,dA\le C J/L .
\]
For each term use \(u/d\le1\) and \(\int_{\mathbb T}b_n/d^2\,dm\le C n\) at fixed radius, by \(d\asymp u+|\arg(z/\xi)|\), then integrate \((1+N_i u)^2 e^{-N_i u/2}\) in \(u\).

On \(|z-y|\ge|\xi-y|/2\) use \(G_y(z)\le(1-|y|^2)(1-|z|^2)/|y-z|^2\). The kernel \(G_y P/P(y)\) is bounded by \(C u^2/d^2\). On the remaining region write \(D_y=|\xi-y|\), so \(d\asymp D_y,\ u\le 2D_y,\ P/P(y)\le C u/(1-|y|)\). On \(|z|\ge1/2\) the circular mean of \(G_y\) is \(-2\log\max(|y|,|z|)\le C(1-|y|)\). Thus for each \(n=n_i\) its contribution on this region is bounded by \(C\min((nD_y)^2,(nD_y)^{-1})\), since
\[
 \int_0^{2D_y} e^{-N_i u/2}
       \left(u (N_i+1/D_y)^2+(N_i+1/D_y)\right)\,du\le C .
\]
For \(N_iD_y\le1\) bound directly, and otherwise use exponential integration. The resulting sum is bounded. On \(|z|<1/2\) the function \(H\) is uniformly bounded by the polynomial estimates or Cauchy's inequality. The integral of \(G_y P/P(y)\) there is uniformly bounded, using the same circular mean formula and \(P(y)\ge(1-|y|)/2\), splitting at \(|y|=1/2\). This proves the upper bound.

For the lower bound take disjoint regions
\[
    1/N_i\le u\le 2/N_i,\qquad
                1/n_i\le\arg(z/\xi)\le 2/n_i .
\]
There \(|h_{n_i}(z/\xi)|\ge c_1\) since \(n_i\arg(z/\xi)\in[1,2]\) and \(n_i d\asymp1\). The carrier derivative in summand \(i\) has magnitude at least \(c_2 N_i\), while the other derivative there costs \(C n_i\). For \(j<i\) the bounds above give total derivative \(O(N_i/R)\), by \(A_{n_j}\le C n_j/n_i\). For \(j>i\) the bound is \(C N_i\sum_{l\ge1}(1+R^l)e^{-R^l/2}\). Choose \(R\) large, and a lower threshold on \(L\), to obtain \(|B'|\ge c_3 N_i\). On each region \(G_0 P\ge c u^2/d^2\), giving a contribution \(\ge c n_i/N_i\). Summing proves (GT3).

## 3. Conditioning the path and changing the column coordinate

Use \(Z,\tau_r\) from R584. On the stopped process change probability by density \(P(Z_{\tau_r})\), of mean one. Denote this expectation by \(\mathbb E_\xi\), suppressing the stopping depth. The laws are consistent up to earlier stopping times. Under this law
\[
        dZ=dW+\bar\partial\log P(Z)\,ds,\qquad
          |\bar\partial\log P|=(1-|Z|^2)^{-1},
\]
with \(W\) a complex continuous martingale up to the stop and the same brackets as in R584. This follows by multiplying the compensated process by \(P(Z)\), applying the product rule and using the bounded stopped coefficients, first on bounded time intervals. Expected occupation integrals are the original ones weighted by \(P(Z_s)\), by optional sampling. Thus (GT3) yields
\[
       \mathbb E_\xi I_r\le C,\quad
       \mathbb E_\xi I_r^2\le 2C^2,\qquad
       I_r=\int_0^{\tau_r} H(Z_s)\,ds .                         \tag{GT4}
\]
Indeed the remaining conditional expected integral at any prior time is bounded by the supremum in (GT3), by the Markov property and positivity. Order the two integration times for the second moment.

Write \(b=\epsilon B(Z)\) locally in this paragraph and use \(C\) for the column process. For \(f=(a+b,b)\) the equation is \(dC=T(b,\bar b,C)\,db\) under the original law, with \(C_0=(1/a,0)^t\). Here \(T\) is (BS3) with derivative row \((1,1)\), smooth in \(b,\bar b\) and polynomial in \(C\) on the fixed bounded range of R584. Define \(T_0(C)=T(0,0,C)\). Use the holomorphic polynomial
\[
      \Phi(b,C)=C-b T_0(C)+\frac{b^2}{2}
               \big((D_C T_0)T_0-\partial_b T(0,0,C)\big).
\]
The transformed process \(U=\Phi(b,C)\) has differential
\[
  dU=\left(A(C)\bar b+O(|b|^2)\right)\,db,\qquad
                A(C)=\partial_{\bar b}T(0,0,C).                \tag{GT5}
\]
The constant and the pure \(b\) terms of \(\Phi_b+\Phi_C T\) cancel, and there is no Itô second derivative since all complex brackets without conjugation vanish. The identity of differentials persists under the stopped change of probability including its drift. The remainders and Lipschitz bounds in this calculation depend only on the fixed \(a,\delta,M\).
At \(C=C_0\),
\[
             A_2(C_0)=-\frac1{a^2}\left(\frac2a+
                                             \frac a{1+a^2}\right)<0 . \tag{GT6}
\]
Indeed \(p_2=\bar b/|f|^2\), \(v=0\) at \(b=0,C=C_0\), and the second component of \(-p(1,1)C+\eta v\) contributes \(-1/a^3-\eta(0)/a^2\), with \(\eta(0)=1/a+a/(1+a^2)\). The quadratic term in \(v\) contributes zero.

The coefficient of \(dZ\) in (GT5) is bounded by \(C_1\epsilon^2 |B||B'|\). Under \(\mathbb E_\xi\) its compensated martingale part has expected squared maximum \(\le C_2\epsilon^4\) by the second-moment maximal inequality, boundedness of \(B\) and (GT4). Its drift has total variation at most \(C_3\epsilon^2 I_r\). Hence
\[
    \mathbb E_\xi\sup_{s\le\tau_r}|U_s-C_0|^2\le C_4\epsilon^4,\qquad
    \mathbb E_\xi\sup_{s\le\tau_r}|C_s-C_0|^2\le C_5\epsilon^2,  \tag{GT7}
\]
the last inequality by the polynomial change of coordinate. In particular (GT4), (GT5), Cauchy–Schwarz and (GT7) give
\[
 \mathbb E_\xi (U_{\tau_r}-C_0)
    =\epsilon^2 A(C_0)\mathbb E_\xi
          \int_0^{\tau_r}\overline B B'\bar\partial\log P\,ds
                                      +O(\epsilon^3).          \tag{GT8}
\]
For the error, multiply the bounded coefficient times \(\epsilon^2 I_r\) by \(\sup |C-C_0|+\epsilon\), then take expectations. This avoids a sum of one uniform error for each band.

## 4. Boundary values

Itô's formula for \(|B(Z)|^2\) under the weighted law, with \(B(0)=0\), gives
\[
 2\Re\mathbb E_\xi\int_0^{\tau_r}\overline B B'
                 \bar\partial\log P\,ds
      =\mathbb E_\xi |B(Z_{\tau_r})|^2
                        -\mathbb E_\xi\int_0^{\tau_r}|B'|^2\,ds .
\]
At fixed \(L,\lambda\) the first term tends to zero as \(r\downarrow0\): the angle has Poisson law of radius \(1-r\) centered at \(\xi\) and \(B(\xi)=0\). This also shows that \(\mathbb E_\xi(U_{\tau_r}-C_{\tau_r})\to0\) by the formula for \(\Phi\). The second term with its minus sign tends to \(-\int G_0 P |B'|^2\,dA\) by monotone convergence in the original probability.

To identify \(\lim_r\mathbb E_\xi C_{\tau_r}\), denote by \(V_s\) the \(dZ\) coefficient of \(C\) under the original law. It is bounded for each fixed polynomial and independent of the stopping depth. The product rule gives
\[
  \mathbb E_\xi C_{\tau_r}
      = C_0+\mathbb E\int_0^{\tau_r} V_s\bar\partial P(Z_s)\,ds .
\]
The limit equals the radial boundary value of the selected inverse at \(\xi\). In fact the formula with \(K_{s'\xi}\) of R584 in place of \(P\), first taking \(r\downarrow0\) at fixed \(s'<1\), gives its value at \(s'\xi\). For \(1/2\le s'<1\) the derivatives of the kernels are bounded by \(C/|\xi-z|^2\) and converge to \(\bar\partial P\). The dominating function is integrable for the Green measure \(G_0\,dA\). This proves the identification at every tested point without using almost-everywhere radial limits on a moving graph.

By (GT3), (GT6) and (GT8) the real part of the second boundary component is at least \(c_4\epsilon^2-C_6\epsilon^3\). Choose \(\epsilon\) small enough for a positive lower bound and the parent gap. The constants are independent of \(L,\lambda\). Integrate in \(\lambda\) using bounded convergence and compare with the value at zero. For every admissible \(V\) this difference is zero, so twice the distance in (GT1) bounds the positive quantity from below. This proves (GT1).

The obstruction is already visible for parents with a direction of constant inversion. The tilted path calculation applies whenever the first antiholomorphic derivative of the lifted coefficient at the initial column is nonzero in the tested direction. A next test is whether changing the initial column or the rule can remove the effect on all such graphs while retaining exact division and a uniform norm bound.
