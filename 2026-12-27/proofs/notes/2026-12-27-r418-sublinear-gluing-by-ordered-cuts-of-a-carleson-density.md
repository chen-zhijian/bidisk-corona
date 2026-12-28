# R418. Sublinear gluing by ordered cuts of a Carleson density

27 December 2026. Endpoint. Working proof. The cost of gluing in one coordinate can be made strictly sublinear in the Carleson norm when the local bounds are fixed. We first apply this to scalar graph division. The result uses the charts of [R412 §§5–6](2026-12-27-r412-projective-evaluation-and-the-cost-of-graph-localization.md), whose gradient cost can have a matching obstruction. The improvement comes **after** the charts have been chosen. It uses ordered weights from [R353 §§2–4](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) with a change that permits transitions where the diagonal products need not have controlled lifts.

## 1. Graph bound

Fix \(m\ge1,\ 0<\delta<1\), use Euclidean norms, and let \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), have \(\delta\le|F|\le1\) on the **closed** bidisk. Use \(x,y\) in either coordinate order. Let \(B(x)\) be a nonconstant finite Blaschke product and \(t(y)\) any disk algebra contraction. For the zero-free outer factor \(O_B\) of \(B'\), use
\[
 L_B(x)=\frac{1-|B(x)|^2}{(1-|x|^2)|O_B(x)|},\qquad
 M_B=1+\log(1/\inf L_B).
\]
As in R412 (PLG1), \(L_B\) is positive, smooth up to the circle and at most one.

**Claim.** There exist \(0<\gamma<1,\ C<\infty\) depending only on \(m,\delta\) such that for \(0<p\le1,\ f\in A,\ |f(x,y)|\le L_B(x)^p\), one can find \(G\in A^m,\ H\in A(\mathbb D^3)\), the latter polynomial in its last variable, with
\[
 \boxed{\quad
 f=FG+H(x,y,t(y))-H(x,y,B(x)),\qquad
 \|G\|_\infty+\|H\|_\infty\le C p^{-\gamma}.
 \quad}                                                        \tag{SCG1}
\]
Consequently **every** algebra target of norm at most one has this representation at cost \(C' M_B^\gamma\), by taking \(p=1/M_B\) and using \(L_B^p\ge e^{-1}\). This improves the linear dependence in R412 (PLG12). The degree of \(H\) remains unrestricted. No estimate on the quotient of the difference by \(B-t\) is needed.

**Conditional strengthening.** Under \(S_z(m,\delta)\le1\) the same bounds hold for every \(\gamma>0\), with constants allowed to depend on \(\gamma\). Sections 7–8 prove this by recentering the analytic masks in the quotient by the closed parent ideal.

In particular the graph cost for [R406 (VPR22)](2026-12-27-r406-variable-products-and-a-limit-of-local-replacement.md) with \(j\) factors added to the identity is \(O_{m,\delta}((\log(2+j))^\gamma)\) by R412 (PLG20), including equal maps on the two sides. For its uniformly nonconstant examples this is little-oh of the least admissible gradient cost for the partitions specified in R412 (PLG9) and of the least squared column budget for the projective tests there with fixed lower threshold. Those lower bounds are for intermediate constructions.

## 2. Ordered cutoffs for an arbitrary density

Call a nonnegative density \(\sigma\) on the \(x\)-disk admissible at cost \(K\) if
\[
   v\sigma(x)\le K,\qquad \int_{S_I}\sigma\,dA\le K|I|,
   \qquad v=1-|x| ,
\]
where \(I\) ranges over circle arcs in turns including the whole circle, \(S_I\) is the tent of depth \(|I|\), and \(dA\) is ordinary area. Bounds on densities are understood almost everywhere with representatives chosen accordingly.

Suppose \(\sigma\) satisfies the **pointwise** test at cost one and the **tent** test at cost \(M\ge1\). For any integer \(n\ge\max(2,M)\) there are locally Lipschitz functions \(0\le\chi_i\le1,\ 0\le i\le n\), such that
\[
 \begin{gathered}
 \chi_0=1,\qquad \chi_n=0,\qquad
                         (1-\chi_i)\chi_j=0\quad(i<j),\\
 |\nabla\chi_i|,\qquad
              (\chi_{i-1}-\chi_i)\sigma\quad(1\le i\le n)
 \quad\text{are individually admissible at absolute cost}.
 \end{gathered}                                                 \tag{SCG2}
\]
In particular the differences are nonnegative. The cutoffs can switch order of traversal many times along a radius. The displayed nesting is at each point of the disk.

**Construction.** On \(0<v<1/2\) write \(x=(1-v)e^{2\pi i u}\) and write \(\sigma(u,v)\) in these coordinates. Here \(du\,dv\) and \(dA\) are comparable. Fix a smooth nonnegative mollifier of mass one supported on \((-1/8,1/8)\) and let \(k_v\) be its dilation to scale \(v\) on the circle. Define
\[
 \begin{split}
   q(u,v)&=(k_v*\sigma(\cdot,v))(u),\qquad
   q^+(u,v)=v^{-1}\int_{|w-u|\le v/8}\sigma(w,v)\,dw,\\
   R(u,v)&=\int_v^{1/2}q(u,t)\,dt .
 \end{split}                                                    \tag{SCG3}
\]
Distances in \(u\) are circular. Set \(R=0\) for \(v\ge1/2\). Thus \(R\) is locally Lipschitz and
\[
 0\le q\le1/v,\quad
 q+v|\partial_u q|\le C q^+\le C'/v,\quad
 |\partial_uR(u,v)|\le C\int_v^{1/2}q^+(u,t)\,\frac{dt}{t}\le C'/v,
 \quad \partial_v R=-q
\]
on the outer annulus, using almost-everywhere derivatives. For each \(u\) the rank \(R\) increases weakly towards the circle.

Let \(d_n(s)=\operatorname{dist}(s,2n\mathbb Z)\in[0,n]\). For \(0\le b\le n,\ h\ge1\), write
\[
               E(b,h)=\{(u,v):|d_n(R(u,v))-b|\le h\}.
\]
The following bounds are uniform in \(b,n\):
\[
  \int_{S_I\cap E(b,h)}
       (\sigma+|\nabla R|)\,dA\le C(h+1)|I| .                    \tag{SCG4}
\]

First prove this for \(q\) on the outer annulus. Fix \(u\in I\), \(l=|I|,\ l'=\min(l,1/2)\). The variation of \(R(u,\cdot)\) on \(0<v<l'\) is \(V(u)=\int_0^{l'}q(u,v)\,dv\), finite for almost every \(u\). Changing variable to \(R\) against \(q\,dv\) gives at most \(4h(1+V(u)/(2n))\) on the indicated set since a period of length \(2n\) has allowed length at most \(4h\). This substitution also follows by integrating the derivative of a primitive of the periodic indicator, first away from the boundary. By convolution and the tent bound on an arc enlarged by \(l/8\) on each side, \(\int_I V\le C M l\). Since \(M\le n\), the claimed integral follows.

The same estimate holds for \(\sigma\) and \(q^+\) there. For \(\sigma\), distribute its mass at \((w,v)\) by \(k_v(u-w)\,du\). On the support of the distribution, \(|R(w,v)-R(u,v)|\le C\) by the angular derivative bound. The function \(d_n\) is 1-Lipschitz. Thus mass from the specified set is counted in \(q\) on the enlarged arc with \(h\) increased by an absolute constant. For \(q^+\) integrate first in \(u\) and use the same argument back to \(\sigma\), the convolution kernel having bounded mass. Enlargements may use the whole circle. The case of \(\sigma\) in \(v\ge1/2\) costs an absolute constant when \(l\ge1/2\) by the pointwise bound.

It remains to bound the angular derivative of \(R\). In (SCG3) the part of its derivative bound from \(t>l'\) contributes \(O(l)\) after integration, by \(q^+\le C/t\). For \(v\le t\le l'\), group by \(2^{-k-1}t<v\le 2^{-k}t,\ k\ge0\). At those depths
\[
              0\le R(u,v)-R(u,t)\le(k+1)\log 2 .
\]
Thus if \(v\) qualifies, \(t\) qualifies for \(E(b,h+(k+1)\log 2)\). Interchanging the integrations gives at most
\[
      C\sum_{k\ge0}2^{-k}
          \int_I\int_0^{l'}\mathbf1_{E(b,h+(k+1)\log 2)}(u,t)
                                   q^+(u,t)\,dt\,du
               \le C'(h+1)l .
\]
The factor comes from the length in \(v\) divided by \(t\). This proves (SCG4).

Finally fix a smooth increasing cutoff \(\psi\) in \([0,1]\), zero on \((-\infty,-1/4]\) and one on \([1/4,\infty)\). For \(0<i<n\) use
\[
                        \chi_i=\psi(d_n(R)-i) .
\]
With the prescribed constant endpoints, the strict ordered products in (SCG2) vanish. The gradients are bounded by \(C|\nabla R|\) where \(|d_n(R)-i|\le1/4\). Each difference is supported in \(E(i,2)\), including both ends. Equations (SCG3)–(SCG4) prove (SCG2).

## 3. Analytic masks and strictly ordered products

Use the disk kernel and Borel inverse of [R391 §2](2026-12-27-r391-uniform-graph-differences-with-one-critical-factor.md). Precisely, \(V(a,y)\) is bounded by \(C_{m,\delta}\), Borel in \(a\) and holomorphic in \(y\), with \(F(a,y)V(a,y)=1\), by disk inversion and freezing on a countable cover of the \(a\)-disk. For a density \(\tau\) admissible at cost \(K\), write
\[
       \mathcal J_\tau D=\int_{\mathbb D} K_\tau(x,a)D(a,x,y)\,dA(a).
\]
Use [006 §9 (22)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) and [R281 (LE4)](2026-12-27-r281-iterating-the-scalar-level-extension.md). For Borel data bounded by \(C_0\tau(a)\), holomorphic in \(x,y\) and any other output parameters, this is continuous in the open domain with norm at most \(C C_0 K\), holomorphic in parameters other than \(x\), and has distributional \(\bar\partial_x\) derivative \(D(x,x,y)\). We use only the parameter \(x\) itself in the kernel. All densities are locally bounded. The estimates also hold for Euclidean output by the absolute integral bound.

Use (SCG2), take \(\tau_i=|\nabla\chi_i|\) and set
\[
        U_i=\mathcal J_{\tau_i}[V(a,y)\bar\partial\chi_i(a)],
            \qquad p_i=\chi_i-FU_i .
\]
Use \(U_0=U_n=0\). Since \(F\bar\partial_x U_i=\bar\partial\chi_i\), these \(p_i\) are bounded holomorphic, \(p_0=1,\ p_n=0\), and
\[
          |2p_i-1|\le S_0,\qquad \|U_i\|_\infty\le C_{m,\delta},
          \qquad S_0=1+2C_{m,\delta}.                            \tag{SCG5}
\]
Here \(C_{m,\delta}\) in \(S_0\) can be taken to be the absolute cost constant of (SCG2) times the absolute Jones kernel constant times the disk inverse bound.

For \(i<j\) the exact pointwise identity
\[
       p_j(1-p_i)=F A_{ij},\qquad
       A_{ij}=\chi_j U_i-(1-p_i)U_j
\]
uses \(\chi_j(1-\chi_i)=0\). The derivative \(u=\bar\partial_x A_{ij}\) is bounded by \(C_{m,\delta}(\tau_i+\tau_j)\) by the product rule. This expression only multiplies a Jones primitive by a locally Lipschitz or holomorphic function, so the product rule follows by local approximation of the Lipschitz factor or mollification of the primitive. Moreover \(Fu=0\). Take measurable representatives holomorphic in \(y\) by the explicit derivative formulas. Correct \(A_{ij}\) by subtracting the Jones integral at density \(\tau_i+\tau_j\) with data
\[
                (F(x,y)V(a,y))u(a,y)-V(a,y)(F(x,y)u(a,y)).
\]
They have zero pairing with \(F(x,y)\) and agree with \(u\) when \(a=x\), almost everywhere. Here and in §5 a common exceptional null set in \(a\) can be used by testing a countable dense set of the other variables and using holomorphy. This yields
\[
   p_j(1-p_i)=F W_{ij},\qquad W_{ij}\in H^\infty(\mathbb D^2)^m,
       \quad\|W_{ij}\|_\infty\le C_{m,\delta}\quad(i<j).           \tag{SCG6}
\]
There is no assertion about \(p_i(1-p_i)\). A transition region of \(\chi_i\) could extend through many scales where \(\sigma\) is small.

## 4. Leaving out the nearest two indices

Take any bounded holomorphic list as in (SCG5)–(SCG6), with the same bounds. For
\[
              1-\frac4\pi\arctan(1/S_0)<\gamma<1                \tag{SCG7}
\]
and a sufficiently large fixed integer \(N\) depending on \(S_0,\gamma\), if \(n=N^r,\ r\ge1\), then
\[
  1=F W+\sum_{j=1}^n g_j(p_{j-1}-p_j),\qquad
     \|W\|_\infty+\sup_{x,y}\sum_j|g_j(x,y)|\le C_{m,\delta,\gamma}n^\gamma .
                                                                    \tag{SCG8}
\]
The outputs here are bounded holomorphic. We give the change to R353 (EOC4)–(EOC7).

For a strictly increasing subsequence of \(N+1\) indices, denote its values in order by \(z_0,\ldots,z_N\), extending by the fixed value \(1\) at indices \(i<0\) and \(0\) at indices \(i>N\). This convention is used even at an internal recursive node. Take \(S>S_0\), put
\[
    b(z)=\frac4\pi\arctan((2z-1)/S),\qquad
                    a=\frac4\pi\arctan(1/S).
\]
Then \(|\Re b|\le1\) on \(|2z-1|\le S_0\) by the branch of arctangent at zero, and \(b(1)=a,\ b(0)=-a\). For \(1\le j\le N\), \(0<\lambda<1/2\), set
\[
        h_j=\exp\left(\lambda\sum_{\ell=2}^N
          \frac{b(z_{j-\ell})-b(z_{j+\ell-1})-2a}{\ell}\right).
                                                                    \tag{SCG9}
\]
The sum starts at **two**. Apply R353 (EOC3) to the real numbers \(\Re b(z_i)\). The proof there works unchanged for this extension. Indeed use the indicated real numbers on the intervals centered at the integers \(1-N,\ldots,2N-1\), with zero outside their union. The support length, bound one, and principal-value comparison with the discrete sum are unchanged. Equivalently, in the upper half-plane the Cauchy integral \(V(z)=\int u(t)/(z-t)\,dt\) of this step function has \(|\Im V|\le\pi,\ |V(\mathrm i N)|\le3\). The positive harmonic function \(\Re e^{\lambda V}\) dominates \(\cos(\pi\lambda)e^{\lambda\Re V}\). Its boundary Poisson integral at \(\mathrm i N\) is at most its value there by Fatou, with density at least \(c/N\) on \([0,N]\). On each \([j-9/10,j-3/4]\) the boundary real part of \(V\) differs from the discrete sum before normalization, including \(\ell=1\), by \(O(1)\). The nearest intervals have bounded principal values there, the paired coefficients have errors \(O(\ell^{-2})\) for \(\ell\ge2\), and all unpaired intervals have distance comparable to \(N\) or larger. This proves the same exponential estimate. Omitting \(\ell=1\) changes the real sum by at most four, including its normalization. Therefore
\[
         \sum_{j=1}^N |h_j|\le P=C_\lambda N^{1-2\lambda a},
                    \qquad C_\lambda\ge1 .
\]
Choose \(S\) close enough to \(S_0\), then \(\lambda\) close enough to \(1/2\) that \(1-2\lambda a<\gamma\), then \(N\ge3\) so large that \(1<P<N^\gamma\).

At the ordered vertex \(z_i=1\) for \(i<j\) and \(z_i=0\) otherwise, \(h_j=1\). For every \(j\), including \(j=1,N\) by the fixed extension, \(h_j\) is independent of \(z_{j-1}\) and \(z_j\). Telescope \(1-h_j\) from this vertex to the actual values one index at a time. The coefficients are bounded holomorphic divided differences, by integration of first derivatives along segments in the fixed product of disks. Each left factor \(1-z_i\), \(i\le j-2\), multiplied by \(z_{j-1}-z_j\) is a difference of two strictly ordered products as in (SCG6). Each right factor \(z_i,\ i\ge j+1\), works by writing the difference as \((1-z_j)-(1-z_{j-1})\).

This gives
\[
         z_0-z_N=\sum_{j=1}^N h_j(z_{j-1}-z_j)+F W',
                  \qquad \|W'\|_\infty\le C_{m,\delta,S,\lambda,N}
\]
for every selected subsequence.

Apply this at the endpoints of the \(N\) equal subintervals of \([0,n]\), then recursively inside them. At depth \(k\) the sum of the absolute values of the path weights is at most \(P^k\) pointwise. Weighting each internal correction by its path thus costs at most a constant times \(\sum_{k<r}P^k\), and the leaf weights at most \(P^r\). This proves (SCG8). Taking the exact power \(N^r\) in (SCG2) avoids repeated indices.

## 5. Sublinear correction of smooth data

Here is the precise gluing statement. Work first in the open disks. Suppose \(f\) is bounded holomorphic and \(G_0(x,y),D_0(x,y,z)\) are bounded, locally smooth in \(x\) and holomorphic in the other variables. Assume
\[
   FG_0=f+D_0(x,y,B(x)),\qquad D_0(x,y,t(y))=0 .
\]
Let \(A_0>0,\ M\ge1\), and let the three supremum norms be at most \(A_0\). For a density \(\sigma\) as in §2 assume
\[
       |\bar\partial_xG_0(x,y)|+|\bar\partial_xD_0(x,y,z)|
                                      \le A_0\sigma(x) .            \tag{SCG10}
\]
To cover constant unimodular \(t\) and obtain algebra outputs, suppose also that \(D_0\) and its indicated derivative have the same bounds on \(|z|<1+c_{\rm inst}\) with \(A_0\) replaced by an instance-dependent finite bound and \(c_{\rm inst}>0\) allowed to depend on the instance. The extension is still holomorphic in the other variables and locally smooth in \(x\). Then for any \(\gamma\) as in (SCG7) there are bounded holomorphic \(G,H\) with
\[
       f=FG+H(x,y,t(y))-H(x,y,B(x)),\qquad
       \|G\|_\infty+\|H\|_\infty\le C_{m,\delta,\gamma}A_0 M^\gamma .
                                                                  \tag{SCG11}
\]
The last-variable continuation with an instance-dependent bound persists. For \(f\in A\) there are algebra outputs as in (SCG1) with the estimate (SCG11) after increasing the constant. The norm in these estimates uses just the unit disks.

Take the least \(n=N^r\), \(r\ge1\), with \(n\ge M\), so \(n\le NM\). Use (SCG2), (SCG5) and put \(b_i=\chi_{i-1}-\chi_i\) for \(1\le i\le n\). Each adjacent difference has a preliminary pair
\[
     Y_i=b_iG_0-f(U_{i-1}-U_i),\qquad Z_i=b_iD_0 ,
\]
of norm at most \(C_{m,\delta}A_0\). Direct substitution gives
\[
       F Y_i=f(p_{i-1}-p_i)+Z_i(x,y,B(x)),\qquad Z_i(x,y,t(y))=0 .
\]
Its derivatives \(u=\bar\partial_x Y_i,\ d=\bar\partial_x Z_i\) are bounded by \(C_{m,\delta}A_0\) times the density
\[
                     \tau=b_i\sigma+\tau_{i-1}+\tau_i
\]
admissible at absolute cost by (SCG2). Indeed \(U_i\) has derivative \(V\bar\partial\chi_i\) and \(f\) is holomorphic. Thus \(Fu=d(x,y,B(x))\) and \(d(x,y,t(y))=0\) almost everywhere.

Use R391 (UGD15), suppressing \(y\), with the two data
\[
 \begin{split}
   \widetilde u(a,x)&=V(a)d(a,B(x))+
       (F(x)V(a))u(a)-V(a)(F(x)u(a)),\\
   \widetilde d(a,x,z)&=(F(x)V(a))d(a,z).
 \end{split}
\]
These are holomorphic in the output variables at fixed \(a\), agree with the derivatives at \(a=x\) almost everywhere, and satisfy \(F(x)\widetilde u(a,x)=\widetilde d(a,x,B(x))\), \(\widetilde d(a,x,t)=0\). Their norms are at most \(C_{m,\delta}A_0\tau(a)\). Subtract the respective integrals \(\mathcal J_\tau\) from \(Y_i,Z_i\). This gives holomorphic \(G_i,H_i\) with
\[
      f(p_{i-1}-p_i)=FG_i+H_i(x,y,t(y))-H_i(x,y,B(x)),
            \qquad \|G_i\|_\infty+\|H_i\|_\infty\le C_{m,\delta}A_0 .
\]
For the continuation the derivative \(d\) on the larger disk has an instance-dependent multiple of the same majorant. The integral kernel for the second datum is independent of \(z\), so it preserves the claimed continuation.

Now multiply (SCG8) by \(f\) and take
\[
                    G=fW+\sum_i g_i G_i,\qquad
                    H=\sum_i g_i H_i .
\]
The pointwise first-norm bound suffices in both sums, proving (SCG11) since \(n\le NM\). No algebra approximation was used for the \(p_i\), the products, or the individual bands.

When \(f\in A\), dilate both outputs simultaneously in all variables by \(\rho\uparrow1\). In the identity for \(f(\rho x,\rho y)\), the compositions at \(t(\rho y),B(\rho x)\) can be replaced by those at \(\rho t(y),\rho B(x)\) with uniform error tending to zero, by the last-variable derivative bound from the continuation and uniform continuity of \(B,t\). The same is true for replacing the dilations of \(F,f\) by the originals. Approximate the dilated \(H\) by a polynomial in the last variable with algebra coefficients. The remaining algebra error can be made so small that multiplying it by an individual algebra inverse of \(F\) costs at most \(A_0\). Such an inverse exists by the gap and the maximal ideal space of \(A\). Add that correction to the column, and take the polynomial approximation error itself below \(A_0\). This proves the asserted exact algebra version.

## 6. Application, checks and remaining issue

Apply R412 §§5–6 through its construction of the local pairs, before its final correction. The following are precisely the inputs used.

* There is a finite smooth partition \((\omega_i)\) in \(x\) with
\[
      \sum_i|\nabla\omega_i|\le C_{m,\delta}/v,\qquad
       \int_{S_I} L_B^p\sum_i|\nabla\omega_i|\,dA
                                     \le (C_{m,\delta}/p)|I|.
\]
The second estimate is (PLG16) after the cutoff change there. For the first, smoothing at radius \(c v\) gives this bound on the summed derivatives by integrating the absolute derivative of the common mollifier against the original partition. The radial cutoff strips, the refined grids in a bad box of comparable depth and the outer grid at mesh \(c\tau_0\) for \(v\le2\tau_0\) also give this pointwise bound. Overlap is bounded, and taking the cutoff of each label and renormalizing preserves the estimate by the positive lower bound one on the denominator. The pointwise constant is independent of \(p\).
* On a neighborhood of each support in the open disk, times the remaining disks, the bounded holomorphic pairs \((X_i,D_i)\) there satisfy \(FX_i=1+D_i(x,y,B(x)),\ D_i(x,y,t(y))=0\) with bounds \(C_{m,\delta}\). Each \(D_i\) has bounded continuation in the last variable to a larger disk for this instance. These are the transported chart construction of R391 (UGD11)–(UGD14) checked in R412 §6 and the frozen inverses with \(D_i=0\). The chart argument includes constant unimodular \(t\).

Set \(G_0=f\sum_i\omega_i X_i,\ D_0=f\sum_i\omega_i D_i\), using zero extension of the cutoff products. Their derivatives in (SCG10) cost at most \(C_{m,\delta} L_B^p\sum_i|\nabla\omega_i|\) since \(f\) is holomorphic and has the prescribed majorant. The same inequality holds on a common larger disk for \(D_0\) with an instance-dependent constant by finiteness. Thus take \(\sigma=L_B^p\sum_i|\nabla\omega_i|/C_1\) with \(C_1\ge1\) fixed by the pointwise estimate, \(A_0=C_{m,\delta}\) sufficiently large and \(M=C'_{m,\delta}/p\ge1\). All requirements of (SCG11) hold. Fix any one \(\gamma\) from (SCG7) before \(p,B,t,F\). This proves (SCG1).

As in R391 §8 the same improved cost is available in the angular decomposition, by applying [R168 (AS1)](2026-12-26-angular-sum-on-any-analytic-graph.md) to the polynomial in the last variable. For the commuting matrix inverse with \(f=1\), evaluation at the finite-cover contraction \(W(y)=S_B(t(y))\) annihilates the difference by \(B(W)=tI\). Complete contractivity at each \(y\) bounds the column and all blocks commute with \(W\). The resulting bound \(C M_B^\gamma\) can be combined by taking the smaller with the independent degree bound of R391 (UGD18).

**Checks and limit.** In (SCG2), a cut need not have its whole transition region covered by a family of bounded packing. For example a radial density can vanish for a very long logarithmic interval after reaching a transition value. This is why both omission of the nearest term and the fixed extension outside every recursive list in (SCG9) matter. Also one cannot infer a uniformly bounded number of bands by eliminating rare long paths. For \(\sigma=v^{-1}\) on \(e^{-k}/2<v<1/2\) and zero elsewhere, the pointwise cost is one and its total integral is comparable to \(k\). Any nonnegative partition with each weighted density of bounded tent cost needs at least \(c k\) members by summing the whole-disk tests. This last example checks the density lemma alone and gives no lower bound on division.

For \(B=x^d\) one has \(\inf L_B=1/d\) by the geometric series formula. Even at \(t=0\) the resulting bound for the constant target grows like a positive power of \(1+\log d\). No strictness or uniform division for the unrestricted class follows. One next test is to improve the analytic weights for the particular lists \(p_i=\chi_i-FU_i\) of (SCG5). At present the estimate on their joint range in (SCG9) uses only the individual norm bounds, and (SCG6) is used only for the error terms.

## 7. Conditional refinement at the non-strict endpoint

Assume now \(s=S_z(m,\delta)\le1\) in [P01 §1](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). Then (SCG1) holds for **every** \(\gamma>0\) with a constant depending on \(m,\delta,\gamma\). More generally the same improvement holds in (SCG11). It suffices to consider \(0<\gamma<1\).

The new point is that the list in §3 can be replaced by one with
\[
                  |2p_i-1|\le 1+\epsilon                        \tag{SCG12}
\]
for any fixed \(\epsilon>0\), retaining the lifts and derivatives at costs depending also on \(\epsilon\). In particular the exponent in (SCG7) can be chosen arbitrarily small. This uses the mixed estimate of [R342 (MCB2)](2026-12-27-r342-sharp-mixed-calculus-with-arbitrary-analytic-coefficients.md) and the quotient of [R339 (UAL1)](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md). We include the regularity and representation needed to apply those results.

**Minor changes to the cutoffs.** First truncate the input to (SCG3) to \(\sigma_\eta=\mathbf1_{\{v\ge\eta\}}\sigma\), \(0<\eta<1/4\). For these cutoffs apply (SCG2) with \(\sigma_\eta\) only. There is no assertion of a uniform tent bound per band on the omitted part. The resulting \(R\) is Lipschitz on the closed disk, since the angular derivative bound is now \(C/\max(v,\eta)\). Write \(\chi_i^0\) for the resulting cutoffs of §2. Smooth each of them with a fixed smooth probability bump \(j\) in the unit disk, setting
\[
      \chi_i(x)=\int\chi_i^0(x+\lambda(1-|x|^2)w)\,j(w)\,dA(w)
\]
for a small absolute \(\lambda<1/16\). The change in \(d_n(R)\) from the center to every sampled point is less than \(1/16\) by the pointwise gradient estimate on \(R\), on choosing \(\lambda\) small. Thus the transition of each inner label stays within \(5/16\) of its own level, so strict nesting and the support bound \(E(i,2)\) for differences persist. The functions are Lipschitz on the closed disk, with an individual constant, and
\[
       |\nabla\chi_i(x)|\le
          C v^{-2}\int_{|w-x|<2\lambda v}|\nabla\chi_i^0(w)|\,dA(w).
                                                                 \tag{SCG13}
\]
Indeed differentiate the sampled argument with bounded Jacobian and change variables, using Lipschitz regularity or smooth approximation. This bound preserves absolute admissibility by comparable depths and Fubini on a fixed enlargement of each tent. These \(\chi_i\) therefore still have (SCG2).

Choose \(V(a,y)\) in the disk algebra in \(y\) for every \(a\) with the same type of bound. Each frozen disk inverse can be dilated and divided by its pairing, using uniform continuity of that individual disk row and taking dilation close enough. On a finite cover of the closed \(a\)-disk take the first frozen choice divided by its new pairing with the row at \(a\). The Jones integrals for \(U_i\) in §3 are then continuous on the closed bidisk, using the individual boundedness of \(\tau_i\). As in [R396 §3](2026-12-27-r396-one-regular-side-at-each-blaschke-level.md), the kernel formula (22) is bounded by \(C/|x-a|\) and continuous in \(x\) off \(a\) up to the circle. Indeed the real exponential is bounded above by the Carleson test at \(a\), and the exponent integral with bounded density is continuous by deleting a small disk at the boundary point, using \(|1-x\bar\xi|\ge|x-\xi|\). The same deletion proves continuity of the final integral by dominated convergence off that disk, also when \(y\) varies. Thus the \(p_i\) from §3 are now in \(A\).

**Mixed representation of the primitives.** In any sequence of these constructions choose one index \(i\) at each instance. Suppress both indices and write \(U,\chi,\chi^0,p\) for the data. Use \(s'\) for the independent disk point replacing \(x\) in \(U\). For every fixed tolerance, \(U(s',y)\) can be uniformly approximated on the closed bidisk within that tolerance by
\[
            H(s',y)\overline{b(s')},
 \qquad H\ \text{an algebra matrix},\quad b\ \text{a disk algebra column},
                                                                 \tag{SCG14}
\]
with operator and Euclidean bounds fixed before varying the instance. The column length may vary. We detail the adaptation of [R340 §4](2026-12-27-r340-mixed-disk-functions-and-probability-lifts.md) and [R345 §§3–4](2026-12-27-r345-local-graph-cancellation-and-transition-fibers.md). Only the derivative \(\bar\partial_{s'} U=V(s',y)\bar\partial\chi(s')\) is needed.

Use the Whitney mesh of R340 §4 with centers \(a_j\), depths \(y_j=1-|a_j|\), cells inside \(|s'-a_j|\le y_j/16\) and disks \(Q_j=\{|s'-a_j|\le y_j/2\}\) of bounded overlap. This is a disjoint grid up to null sets, of mesh a small fixed fraction of depth on each dyadic annulus, with a finite central mesh. Set
\[
              \alpha_j=y_j^{-1}\int_{Q_j}|\nabla\chi^0|\,dA .
\]
Then \(|\bar\partial_{s'}U|\le C_{m,\delta}\alpha_j/y_j\) on cell \(j\) by (SCG13). The point masses \(\sum_j\alpha_j(1-|a_j|^2)\delta_{a_j}\) have bounded Carleson box constant by bounded overlap and (SCG2) on enlarged tents. Retain finitely many cells to a sufficiently small depth. The Cauchy potential \(W_0(s',y)\) of the derivative on the omitted collar has arbitrarily small uniform norm at this individual instance, since the derivative is bounded and the integral of \(1/|s'-w|\) over area \(a\) is \(O(\sqrt a)\), by splitting at radius \(\sqrt a\). It is continuous up to the boundary and holomorphic in \(y\) by the same deletion argument. Omit zero weights.

By [R334 (DP4)](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md) in the form of R340 (MPL12), for the retained cells there are disk algebra functions \(e_j\) satisfying
\[
          |e_j|\le2,\qquad \sum_j\alpha_j |e_j|^2\le C,\qquad
                       |e_j|\ge c>0\ \text{on cell }j .
\]
Use \(w_j(s')=(s'-a_j)/(1-\bar a_j s')\), \(s_j=w_j^{-1}\). In the transformed cell put
\[
 g_j(w,y)=
    \frac{(\bar\partial_{s'}U)(s_j(w),y)\overline{s_j'(w)}}
                      {\alpha_j e_j(s_j(w))^4}
\]
and extend by zero. Since \(|s_j'|\le C y_j\) on these fixed compact subdisks, the densities are uniformly bounded. Their Cauchy potentials \(W_j(w,y)=\pi^{-1}\int g_j(v,y)/(w-v)\,dA(v)\) are bounded with a common modulus \(Ch\log(e/h)\) in \(w\) on \([-1,1]^2\) for distances \(h\le1/2\), by splitting the integral at distance \(2h\). For each \(w\) they are in the disk algebra in \(y\), by domination and the explicit derivative. We have
\[
       U(s',y)-W_0(s',y)-\sum_j\alpha_j e_j(s')^4 W_j(w_j(s'),y)
                       \in A^m
\]
with uniform bound, by cancellation of the derivatives on the cells and the sum of squared peak bounds. The chain derivative \(\overline{w_j'(s')}\) cancels \(\overline{s_j'(w_j(s'))}\).

On the square approximate the \(W_j\) at common accuracy by polynomials in \(w,\bar w\) of common bounded degree and bounded disk algebra coefficients in \(y\), using tensor Bernstein polynomials and the common modulus. The error after summation is uniformly controlled by \(\sum\alpha_j|e_j|^4\le4C\). In each summand insert \(1-(1-|e_j|^2/4)^L\) with fixed \(L\) sufficiently large. This costs \(O(1/L)\) for fixed polynomial bounds by \(\sup_{0\le u\le4}u(1-u/4)^L\le4/(L+1)\). Expanding now gives, up to constants, terms
\[
    \sum_j
      \big(\sqrt{\alpha_j}\,e_j^{4+k} w_j^a c_j(y)\big)
                   \overline{\big(\sqrt{\alpha_j}\,e_j^k w_j^b\big)}
                     \qquad(k\ge1)
\]
with bounded vector coefficients \(c_j\). The first factor gives matrix columns of bounded summed squared norms and the second a bounded column by the same peak estimate. Concatenate these finitely many terms and the analytic remainder, omitting the small \(W_0\). This proves (SCG14) with the required order of uniformity.

## 8. Sharp recentering and its limitation

For clarity, use \(\mathcal Q=\ell^\infty(A)/\overline{F\ell^\infty(A^m)}\) on the chosen sequence. The normalized disk parameters \(\beta_c(x)=(x-c)/(1-\bar c x)\) act unitarily on the singular spaces of R339 §1. Indeed \(s\le1\), coordinate interchange and disk automorphisms give
\[
                1=F X+\beta_c(x)Y,\quad
                \|Y\|_\infty\le1+\xi,\quad
                \|X\|_\infty\le K_\xi
\]
for every fixed \(\xi>0\), uniformly in \(c,F\). Divide the residual by the inner parameter using the torus norm. On the singular spaces the adjoint action of \(FX\) vanishes, so the action of \(\beta_c(x)\) is an invertible contraction with inverse norm at most \(1+\xi\) for every \(\xi>0\). This holds for all regular laws and subsequences, as required by R342.

With (SCG14) at tolerance \(\eta>0\), the scalar mixed symbol
\[
       2p(s',y)-1+2F(s',y)H(s',y)\overline{b(s')}
\]
has supremum norm at most \(1+2\eta\) on the independent variables \(s',x,y\). Indeed replacing the mixed column by \(U(s',y)\) gives \(2\chi(s')-1\). Apply R342 (MCB2) with disk parameter \(x\), appending the constant column entry for the analytic term. The second term of its analytic lift is a product by \(F(x,y)\) of a bounded algebra column, since the sharp of \(b\) has a bounded representative. The first term gives \([2p-1]\). By R339 (UAL1),
\[
                    \|[2p-1]\|_{\mathcal Q}\le1+2\eta .
\]
Let \(\eta\) decrease to zero, keeping the sequence fixed. For every \(\epsilon>0\) there is therefore a common finite \(K_\epsilon\) such that \(p\) at any individual index of any list here admits \(Y\in A^m\) with
\[
              \|Y\|_\infty\le K_\epsilon,\qquad
                       \|2(p-FY)-1\|_\infty\le1+\epsilon .
\]
Otherwise choose a sequence of violations at increasing integer budgets. The quotient inequality on this very sequence supplies a bounded array of columns with error below \(1+\epsilon\), a contradiction after dividing the correcting array by two. The uniform bound for individual choices allows their simultaneous use on a list of any finite length.

**Removing the truncation.** For a fixed list, construct the smoothed cutoffs and their Jones primitives also without truncation. These satisfy the full (SCG2) by (SCG13) in the open disk. Use a common choice of \(V\) and denote the truncated constructions by superscript \(\eta\). As \(\eta\downarrow0\), the cutoffs \(\chi_i^\eta\) are eventually identical to \(\chi_i\) on each compact subdisk, by (SCG3) and the local smoothing. Therefore
\[
                  U_i^\eta+Y_i^\eta-U_i
\]
is eventually holomorphic on that subdisk times the open \(y\)-disk, by cancellation of the two derivatives. The functions are uniformly bounded on the bidisk. By a diagonal Montel subsequence, common to the finite list, the limits are bounded holomorphic columns \(Y_i\). Passing to the limit in the adjusted masks gives \(|2(p_i-FY_i)-1|\le1+\epsilon\), now with the original smoothed, untruncated data. The column bound is at most \(K_\epsilon+2C_{m,\delta}\).

Keep both endpoint masks fixed. At each other index replace \(p_i\) by \(p_i-FY_i\), \(U_i\) by \(U_i+Y_i\). The derivative of \(U_i\) is unchanged, (SCG6) follows again with a constant depending on \(\epsilon\), and the adjacent differences in §5 have the same estimates with that dependence. Now choose \(\epsilon\) so small that \(1-(4/\pi)\arctan(1/(1+\epsilon))<\gamma\), and then \(S,\lambda,N\) as in §4. This proves the conditional assertion of §7.

The argument does not control \(K_\epsilon\) as \(\epsilon\downarrow0\), or the fixed branching size in §4 as \(\gamma\downarrow0\). Thus even conditionally it gives no bounded-cost conclusion by letting the exponent tend to zero.
