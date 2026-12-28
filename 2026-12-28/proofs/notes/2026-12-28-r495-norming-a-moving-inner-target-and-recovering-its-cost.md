# R495. Norming a moving inner target and recovering its cost

28 December 2026. Endpoint. This uses the actual parent on the whole bidisk. We obtain a positive-measure test for the uniform lifting costs of a family of inner targets. It is asymptotically isometric at the non-strict endpoint. We then compare all the norming laws at strictly different relative costs without recursively changing the relative bound.

## 1. Exact facts before imposing an endpoint

Let \(F\in A^{1\times m}\) with fixed \(m,\delta\), \(\delta\le|F|\le1\) on the closed bidisk, and for \(T\in A\) put
\[
   L(T)=\inf_{FJ=T}\|J\|_\infty,\quad M=L(1),\qquad
   d(\mu)=\sup_{\int |J|d\mu\le1}\left|\int FJ\,d\mu\right|.
\]
Use algebra columns throughout and torus probabilities. Individual inversion gives finite costs. In particular \(M^{-1}\le d(\mu)\le1\). For any \(B\in A\) unimodular on the distinguished torus, let
\[
     \alpha_p^\mu(B)=
        \sup_{H\in BA,\ \|H\|_{L^p(\mu)}\le1}
                         \left|\int H\,d\mu\right|,\qquad
     P_p(B)=\sup_\mu \alpha_p^\mu(B)/d(\mu).
\]
For powers we use the same convention as R494. By multiplying a lift of \(B\) by \(H/B\), whose modulus equals \(|H|\) on the torus,
\[
           P_\infty(B)\le P_p(B)\le P_1(B)\le L(B).
                                                                  \tag{ITC1}
\]
For every such \(B\) there is a probability \(\mu_B\) such that
\[
           L(B)\left|\int U\,d\mu_B\right|
              \le\int |J|\,d\mu_B\qquad\text{if }FJ=BU .
                                                                  \tag{ITC2}
\]
In particular \(d(\mu_B)\le1/L(B)\), by taking \(J=BY,\ U=FY\).

Here is a proof retaining the divisibility on the right. In the space of continuous columns on the torus take a norm-one functional annihilating the kernel of \(F\) in algebra columns and equal to \(L(B)\) on lifts of \(B\). This is Hahn–Banach on the span of that kernel and one lift, then extension. Write it as \(\int v^*J\,d\mu_B\), with \(\mu_B\) its variation probability and \(|v|=1\) almost everywhere. For lifts \(J_l\) of \(B\) with norms going down to \(L(B)>0\),
\[
              \int |J_l-L(B)v|^2\,d\mu_B
                           \le\|J_l\|_\infty^2-L(B)^2\to0 .
\]
For \(FJ=BU\), subtract \(UJ_l\) from \(J\) before taking the limit. This proves (ITC2). It does not assert integration against \(\bar B\mu_B\) for a target without the factor \(B\).

Suppose we have
\[
       B(1-e)=FG,\quad e\in BA,\quad
                   \|G\|_\infty\le K,\qquad \|e\|_\infty\le S,
                   \qquad S>0.
\]
Then (ITC2) and (ITC1) give
\[
       \left|\int (1-e)Y\,d\mu_B\right|
                  \le\frac{K}{L(B)}\int |Y|\,d\mu_B,\quad Y\in A,
         \qquad
       \boxed{\quad\frac{L(B)-K}{S}\le P_\infty(B)\le L(B).\quad}
                                                                  \tag{ITC3}
\]
Use \(e/S\) as the uniform test, and \(1/d(\mu_B)\ge L(B)\). The first estimate also holds on \(\mu_C\) with \(L(C)\) in the denominator whenever \(B\) divides \(C\) with inner quotient. Simply multiply the lift by \(C/B\).

## 2. Families and constants

Write \(s_*=\max(1,S_z)\). Take
\[
       B=\prod_{i=1}^d B_i,\qquad B_i=\phi_i(x_i)^{n_i},\quad
       x_i\in\{z,w\},\quad n_i\ge1
\]
for fixed \(d\). All exponents and disk automorphisms are arbitrary and repetitions are allowed. For every \(\xi>0\) there are cuts for (ITC3) with \(S=(s_*+\xi)^d\) and a finite uniform \(K=K(m,\delta,d,\xi)\). Indeed use R353 (EOC1) at \(n_i,2n_i\) after the indicated change of variable to obtain \(B_i(1-e_i)=FG_i,\ e_i\in B_i A,\ \|e_i\|\le s_*+\xi\) with bounded cost. If \(S_z<1\), individual targets have a uniform lift by uniform inversion. Otherwise take \(e=\prod e_i\) and telescope \(1-e\), multiplying \(G_i\) by \(B/B_i\) and the preceding \(e_j\)'s in the term for \(i\). Multiplication by a constant phase does not affect the result. One may also use (ITC3) directly for classes admitting the transfers in R382, with their stated constants. In particular this calculation does not assert degree-free doubling for every finite Blaschke product.

At \(S_z\le1\) it follows, uniformly for this fixed number of factors, that
\[
       L(B)\to\infty\quad\Longrightarrow\quad
       \frac{P_p(B)}{L(B)}\to1,\quad
       L(B)d(\mu_B)\to1,\quad
       \alpha_p^{\mu_B}(B)\to1.                                \tag{ITC4}
\]
This holds simultaneously for all \(1\le p\le\infty\), even with the uniform test normalized on the **whole closed bidisk** instead of on the law. For the middle statement use \(d(\mu_B)\ge\alpha_\infty^{\mu_B}(B)/L(B)\) from (ITC1). First keep \(\xi\) fixed, then decrease it. For \(B=1\) all three identities are exact by (ITC1–2).

## 3. Reading all distinct scales on a single parent

Suppose \(S_z=1,\ M\to\infty\). Fix an integer \(k\ge1\) and numbers \(1=t_0>t_1>\cdots>t_k>0\). There are powers \(B_j=z^{a_j}\) with \(a_0=0,\ L(B_j)/M\to t_j\), and
\[
       \frac{\log(1+a_j/(1+a_{j-1}))}{M^P}\longrightarrow\infty
                      \qquad(P>0,\ 1\le j\le k).               \tag{ITC5}
\]
Indeed \(L(z^a)\) is nonincreasing, eventually bounded by a fixed constant by R486 §1. As in (DF7), for \(0\le b<c\) with \(\log(1+c/(b+1))\le M^P\),
\[
              L(z^b)\le(1+\xi)L(z^c)+C_{\xi,\gamma}M^{P\gamma}
                        \qquad(0<\gamma<1/P)
\]
by lifting the last coefficient in R353 (EOC1). Thus the drop after division by \(M\) is uniformly \(o(1)\) there. Take the first crossing for each \(t_j\). Using a larger \(P\) gives the divergence stated in (ITC5).

For each \(j\ge1\) take \(e_j\) in (ITC3) for \(B_j\) with \(\operatorname{dist}(e_j,[0,1])\le\varepsilon=o(1)\) and \(K=o(M)\), uniformly over the finite set. This is R438 (NRB3) at \(a_j,2a_j\) by a slow diagonal choice. Put \(e_0=1\), \(\mu_i=\mu_{B_i}\). Then
\[
       \int |e_j-{\bf1}_{j\le i}|\,d\mu_i\longrightarrow0
                                           \qquad(0\le i,j\le k).
                                                                  \tag{ITC6}
\]
For \(j\le i\) this follows from (ITC3) by divisibility, the interval constraint and \(L(B_i)\gtrsim M\). For \(j>i\),
\[
        \alpha_1^{\mu_i}(B_j)\le d(\mu_i)L(B_j)
                             \le L(B_j)/L(B_i)\to t_j/t_i<1 .
\]
The first line of (DF4) uses only the upper bound \(r_1<1\) in R494 §2. It therefore applies also when this first-mean norm tends to zero. At every fixed \(u>0\) below 1, \(\mu_i\{\Re e_j\ge u\}\le C_u\exp(-c_u/\varepsilon)\). The interval bound gives (ITC6). More generally the same two implications hold for products from §2 with cuts tending uniformly to the interval, on the large side under divisibility, and on the small side under a strict cost ratio. For the latter implication the proof of (DF5) needs only \(q(e_j)\in B_j A\).

These are norming laws of different targets, with a common relative bound \(1/\min_i L(B_i)\) for the unshifted row. There is no multiplication of losses along the list. A test against a *specific* \(\mu_i\) in (ITC2) on the small side without the required divisibility would not be justified. Here is a check showing that such an extension actually fails. Take \(a=1/4,\ b=\sqrt{15}/4,\ c=1/2,\ F=(a,bz)\), \(B=(z-c)/(1-cz)\), with product Haar. On the torus the two columns \((a,b\bar z)^T,\,(-bz,a)^T\) are orthonormal. Take
\[
        J=B(a,b\bar z)^T+(bc/a)\bar z\,(-bz,a)^T .
\]
The pole in its second entry cancels, so \(J\) is analytic. It lifts \(B\) with constant norm \(\sqrt{1+(bc/a)^2}=\sqrt{19}/2\). Its scalar product against every analytic kernel column \((-bz,a)^T V\) integrates to zero by the factor \(z\). Thus Haar gives a norming law as in §1. The target \(T=z\) has lift \((az,b)^T\) of norm one, yet \(L(B)|\int\bar B T|=3\sqrt{19}/8>1\). In particular the division by \(B\) in (ITC2) must produce an analytic function.

The estimates do not yet force a drop of fixed relative size at two comparable powers. The next question is the joint lift cost on the linear span of these detecting cuts and of products for the two axes.
