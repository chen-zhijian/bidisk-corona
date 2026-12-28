# R438. Binary division with a nearly real slice budget

28 December 2026. Endpoint. A conditional quantitative consequence at \(S_z\le1\). The main bound uses the cost of obtaining a residual near the real interval on **one slice**, a different input from the disk tolerance \(Q\) of [R423](2026-12-27-r423-variable-costs-of-ordered-cuts-and-local-spectral-counts.md). The point is to keep the terminal factor of each interval inside the recursion. It permits absorption of the discrepancy instead of charging it once per depth.

## 1. Budget and conclusion

Let \(A=A(\mathbb D^2)\) with Euclidean norms and all rows \(F\in A^{1\times m}\) satisfying \(0<\delta\le|F|\le1\) on the whole closed bidisk, with \(m,\delta\) fixed. For \(0<e\le1\) put
\[
 \mathcal N(e)=1+\inf\{K\ge1:\ \forall F\ \exists V\in A^m,\
     \|V\|\le K,\quad c=1-FV\in zA,\quad
     \sup_{\overline{\mathbb D}^2}\operatorname{dist}(c,[0,1])\le e\}.
 \tag{NRB1}
\]
Finiteness for every \(e\) is equivalent to \(s=S_z\le1\). Necessity of \(s\le1\) follows by the norm bound \(1+e\). For sufficiency use a polynomial fixing 0 and 1 and sending \(|v|\le1+\xi\) into the \(e\)-neighborhood of \([0,1]\) for some \(\xi>0\). As in R269 §2, \(1-(1-v)^\theta\) has the required property with slack on the unit disk for small \(\theta>0\), by the argument bound \(\pi/2\) and \(2^\theta\to1\). Approximate in the disk algebra, correct the endpoint values by an affine function, and use continuity. Apply the polynomial to a slice residual of bound \(1+\xi\). Factoring out the old residual at zero and its complement at one gives (NRB1) with finite cost. This proof gives no polynomial control in \(1/e\).

Assume \(s\le1\). There are fixed \(c,C>0\), depending only on \(m,\delta\), with the following property. For \(D>n\ge0\) integers, \(0<\eta\le1\), and
\[
   L=1+\log(1+D/(n+1)),\qquad
   T=1+\log(1+\log L),
\]
there are algebra coefficients with
\[
 \boxed{\begin{split}
        z^n&=FG+z^D H,\qquad \|H\|\le1+\eta,\\
       \|G\|&\le C\big(\Lambda_\eta+\mathcal N(c/T)+\log(e_{\rm nat} T)\big).
 \end{split}}                                                     \tag{NRB2}
\]
Here \(e_{\rm nat}=\exp(1)\), logarithms are natural, and \(\Lambda_\eta\) uses (QOC1) with threshold 1 in place of \(s\). Thus it is the single-slice disk budget at slack \(\eta/16\) plus \(1+\log(1/\eta)\). It is only needed for the last coefficient. The parameter \(T\) grows like a **triple logarithm** of a large power ratio. The bound is not a uniform inverse estimate.

## 2. Short intervals from (NRB1)

Fix a constant \(B_0\ge2\). For \(0<e\le e_0\) and \(a<b\le B_0(a+1)\) nonnegative integers one can take
\[
 z^a=FX+z^bY,\qquad
 \sup\operatorname{dist}(z^{b-a}Y,[0,1])\le e,\qquad
 \|X\|\le C_{B_0}(\mathcal N(c e)+1+\log(1/e)).
 \tag{NRB3}
\]
Also \(\|Y\|\le1+e\) by the torus. We include the averaging check because closeness of a complex value to an interval requires more than the norm estimate of (QOC11).

Put \(d=b-a,\ \theta=c_1 e^2,\ r=\exp(-\theta/d)\) with small fixed \(c_1>0\). For \(\zeta=r\xi,\ |\xi|=1\), via disk automorphisms take
\[
 c_\zeta=1-FW_\zeta\in(z-\zeta)A,\qquad
 \sup\operatorname{dist}(c_\zeta,[0,1])\le e/8,\qquad
 \|W_\zeta\|\le 2\mathcal N(e/32).
\]
Choose continuously on the parameter circle. Start with slack, divide a working column locally by its pairing at the nearby slice, uniformly close to 1 there, and patch by a partition of unity. The interval neighborhood is convex. On each arc division by \(z-\zeta\) of a vanishing numerator is continuous in the parameter in the algebra norm, by the torus estimate at fixed \(r<1\) and removability in the disk.

On \(|z|=1\) write \(P_\zeta(z)=(1-r^2)z/((z-\zeta)(1-\bar\zeta z))\). Use normalized Haar in \(\xi\) and put
\[
 T_0=\int(z/\zeta)^d P_\zeta(z)c_\zeta\,dm,\qquad
 V_j=\int(z^{d+j}/\zeta^d-\zeta^j)P_\zeta(z)W_\zeta\,dm .
\]
Pole cancellation gives \(T_0\in z^{d+1}A,\ V_j\in A^m\), of bounded norms \(C,\ C\mathcal N(e/32)\), respectively. On the torus the phase replacement costs at most
\[
 C\int |(z/\zeta)^d-1|P_\zeta(z)\,dm
     \le C\theta+C\int_{-\pi}^\pi
          \min(2,d|t|)\frac{\theta/d}{(\theta/d)^2+t^2}\,dt
     \le C\theta\log(e_{\rm nat}/\theta).
\]
Without the phase the average is within \(e/8\) of \([0,1]\). Thus \(T_0\) is within \(e/2\) by choosing \(c_1\) sufficiently small. The assertion extends to the closed bidisk by convexity and Poisson integration.

As \(\int (z/\zeta)^d P_\zeta\,dm=1\), the analytic error \(E_j=z^j(1-T_0)-FV_j\) equals \(\int\zeta^j P_\zeta(1-c_\zeta)\,dm\) on the torus and has norm \(\le3e_{\rm nat}^{-\theta j/d}\). Take \(j=\lceil C d\theta^{-1}\log(e_{\rm nat}/e)\rceil\) so \(2\|E_j\|\le e/2\). Take a preliminary equation \(z^a=FX_0+z^{b+j}Y_0\) with \(\|Y_0\|\le2,\ \|X_0\|\le C_{B_0}(1+\log(1/e))\). Here just the fixed slack power bound of [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) suffices, since \((b+j)/(a+1)\le C_{B_0} e^{-2}\log(e_{\rm nat}/e)\), with \(e^{-2}=1/e^2\) in this ratio. Alternatively telescope adjacent bounded-ratio equations as in R350 §2 using fixed slack masks of norm at most two. Now
\[
         X=X_0(1-T_0)+z^bY_0 V_j,\qquad
         Y=T_0/z^d+Y_0 E_j
\]
satisfy (NRB3) by multiplication and \(z^dY=T_0+z^dY_0E_j\). For the disk budget in (NRB2) one can use the same proof with \(|c_\zeta|\le1+\eta/8,\ \theta=c_1\eta\), bounding \(T_0\) by \(\exp(\theta)(1+\eta/8)\) as in R423 §4.

## 3. Scalar functions on the thin neighborhood

Write \(\Omega_e=\{p:\operatorname{dist}(p,[0,1])\le e\}\). There exist functions \(q,h_0,h_1,D_0\), holomorphic on a neighborhood of \(\Omega_e\), for \(0<e\le e_0\), with absolute constants \(A_0,C_0,c_0>0\) and \(\varepsilon_e=C_0\exp(-c_0/e)\), such that
\[
 \begin{aligned}
 &q(0)=0,\quad q(1)=1,\quad h_0(0)=1,\quad h_1(0)=0,\quad h_1(1)=1,\\
 & |q|,|1-q|\le 1+\varepsilon_e,\qquad
     |q/p|,\ |(1-q)/(1-p)|\le A_0,\\
 & D_0(p)=\frac{1-h_1(p)-h_0(p)(1-q(p))}{1-p},\qquad D_0(0)=0,\\
 & \boxed{\quad |h_1|+(1+\varepsilon_e)|h_0|+A_0^{-1}|D_0|
                                      \le 1+C\varepsilon_e .\quad}
 \end{aligned}                                                      \tag{NRB4}
\]
All divided values at removable singularities are understood. The term \(D_0\) is essential.

For \(v=1/4,1/2,3/4\) set
\[
        S_v(p)=\frac{\exp((p-v)/(4e))}{1+\exp((p-v)/(4e))},\qquad
        s_v(p)=\frac{S_v(p)-S_v(0)}{S_v(1)-S_v(0)}.
\]
Use \(q=s_{1/2},\ h_0=1-s_{1/4},\ h_1=s_{3/4}\). The exponentials have argument at most \(1/4\) in modulus on \(\Omega_e\). For \(x\) in that sector and \(S=x/(1+x)\), \(|S|,|1-S|\le1\), and
\[
     1-|1-S|\ge c|S|,\qquad 1-|S|\ge c|1-S|.
\]
Indeed \(|1+x|\ge1+c|x|\), and use also \(1/x\). Normalization at 0 and 1 changes values by \(O(\exp(-1/(16e)))\). On a side separated from the center by at least \(1/8\) in real part, the small tail is \(O(\exp(-1/(32e)))\) and its derivative \(O(e^{-1}\exp(-1/(32e)))\). We may include all these errors in \(\varepsilon_e\), for instance with \(c_0=1/64\) and a sufficiently large \(C_0\). This proves the bounds for \(q\) and its quotients by using endpoint vanishing on the two outer regions and bounded denominators elsewhere.

If \(\Re p\le3/8\), \(q,h_1\) are small and \(1-p\) is bounded away from zero, so
\[
            |D_0|\le C(|1-h_0|+\varepsilon_e)
                       \le C(1-|h_0|+C'\varepsilon_e).
\]
For \(3/8\le\Re p\le5/8\) both coefficients \(h_0,h_1\) are small and \(D_0\) is bounded. For \(5/8\le\Re p\le7/8\), \(h_0\) is small and use \(1-|h_1|\ge c|1-h_1|-C\varepsilon_e\). For \(\Re p\ge7/8\), both \(1-h_1\) and \(1-q\) vanish at 1 with derivative \(O(\varepsilon_e)\) on the segment to 1. This proves the last line after increasing \(A_0\) and the absolute constant on the right. In particular \(|h_1(p)|\le C|p|\) on \(\Omega_e\), using its derivative near zero and the uniform bound elsewhere.

## 4. Keeping the terminal residual in the recursion

Take an increasing list \(n=a_0<a_1<\cdots<a_l=D\) by doubling, starting with \(0\to1\) if needed and stopping without overshoot. Thus \(a_{i+1}\le2(a_i+1)\) and \(l\le C L\). For each internal \(j\) use (NRB3) at \(a_j,2a_j\), writing
\[
    p_j=z^{a_j}H_j,\qquad z^{a_j}(1-p_j)=FG_j,\qquad
    g_j=z^{-a_j}G_j,\quad q_j=q(p_j).
\]
Put \(K=C(\mathcal N(c e)+1+\log(1/e))\), so \(\|G_j\|\le K\). For the terminal \(l\) take \(q_l=z^D H_l,\ z^D(1-q_l)=FG_l\) by the last disk estimate in §2, with \(\|H_l\|\le1+\eta,\ \|G_l\|\le C\Lambda_\eta\).

On an interval \([a_i,a_b]\) the objective is a column \(L_{i,b}\) satisfying
\[
        FL_{i,b}=1-q_b,\qquad z^{a_i}L_{i,b}\in A^m .
\]
Work with meromorphic columns having the indicated poles and take their norms on the torus. For adjacent indices use a fixed-slack short equation \(z^{a_i}=FX+z^{a_b}Y\) with bounded costs. Then
\[
 z^{a_i} L_{i,b}=X(1-q_b)+Y\,\frac{1-q_b}{1-p_b}\,G_b
\]
works with norm \(\le C(K+\Lambda_\eta)\), interpreting the quotient as one at the terminal index. For a longer interval take \(j=\lfloor(i+b)/2\rfloor\), and use the exact split
\[
 \boxed{\quad
  L_{i,b}= h_1(p_j)L_{j,b}
          +(1-q_b)h_0(p_j)L_{i,j}
          +(1-q_b)D_0(p_j)g_j .
       \quad}                                                       \tag{NRB5}
\]
The first and last terms are analytic because \(h_1(0)=D_0(0)=0\) and \(p_j\in z^{a_j}A\). The other term has only the permitted pole. All compositions belong to the algebra by continuity on the closed bidisk and holomorphy in the interior. Applying \(F\) gives \(1-q_b\) by (NRB4). In particular the last term really uses the common factor of the ordered lifts in R423 §5. It is multiplied by the divisible function \(D_0(p_j)\). No unshifted \(g_j\) is claimed to be analytic.

Use \(w_b=1\) for internal endpoints, \(w_l=3\), so \(|1-q_b|\le(1+\varepsilon_e)w_b\). Bound \(L_{i,b}\) after division by \(w_b\). If both child bounds at a point are at most \(B\ge 2A_0 K\), the parent bound at that point is at most
\[
 B\big(|h_1|+(1+\varepsilon_e)|h_0|\big)
                         +(1+\varepsilon_e)|D_0|K
                    \le B(1+C\varepsilon_e).
\]
Here \(w_j=1\) and \(e_0\) can be reduced so \(\varepsilon_e\le1\). Inducting from the leaves of the balanced tree gives
\[
             \|z^n L_{0,l}\|
       \le C (K+\Lambda_\eta)
               \exp\big(C\exp(-c_0/e)\log(2l)\big).                \tag{NRB6}
\]
Multiplication by \(z^n\) removes every remaining pole. Now \(z^n=F(z^n L_{0,l})+z^D(z^n H_l)\). Choose \(e=c'/T\), where \(c'\le e_0\) is sufficiently small that \(\exp(-c_0/e)\log(2l)\) is uniformly bounded. This proves (NRB2), including \(l=1\). The short terminal cost is multiplied only by an absolute constant.

## 5. Independent checks and the remaining dependence

The pole bookkeeping in (NRB5) can be checked without meromorphic functions. Use analytic unknowns \(U_{i,b}=z^{a_i}L_{i,b}\). The first and third terms on its right use \(z^{a_i} H_j(h_1(p_j)/p_j)U_{j,b}\) and \(z^{a_i}H_j(1-q_b)(D_0(p_j)/p_j)G_j\), respectively. On the torus \(|H_j|=|p_j|\), so these expressions have the indicated estimates even where \(p_j=0\), by continuity. Applying \(F\) gives \(z^{a_i}(1-q_b)\) directly. This also checks the direction of the delay and the use of the right endpoint on both children.

At exact scalar values \(p_j=0,1\), the split at 0 uses just the left term with \(q_j=0\). At 1 the right term has coefficient one and the discrepancy uses the derivative at 1, exponentially small by design. A pair of generic gates whose absolute values sum to nearly one need not have this derivative control. Dropping the exponential error entirely throughout an open neighborhood would force \(h_0\) to be constant by the maximum principle at 0.

For example, **if separately proved** \(\mathcal N(e)\le C e^{-\beta}\) with \(\beta>0\) (the right side means \(C/e^\beta\)), the growing term of (NRB2) would be \(O(T^\beta)\). No such rate has been used. The simple conversion in §1 from \(Q\) may have large cost. Therefore (NRB2) is not asserted to dominate the profile in (QOC14) for an arbitrary single-slice disk budget. Even the displayed conditional rate would still allow divergence. The next test is to use the same split directly across the physical bands of R350, estimating the weighted terminal columns and the analytic corrections together.
