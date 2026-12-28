# R605. A localized symbol against analytic observations

28 December 2026. Endpoint. An attempted deduction from the exact square cost at a wandering law to the full cost in R504 would need care even for pairs. We test a proposed functional inequality for the whole symbol space. It fails even with two extra controls. No symbol in the example is claimed to come from a parent.

## 1. A sufficient decomposition that fails

On the torus let \(Z,W\) denote continuous functions analytic in the named coordinate. Let \(\mathcal P_z\) be all probability laws annihilating \(z A\), and use \(C_z A_w=W\). Suppose a complex measure \(\nu\) annihilates the bidisk algebra \(A\) and its absolute first marginal is at most Haar. Then disintegration against Haar defines analytic contractive observations of the type in R504 for pairs. More precisely \(k_z(g)=\int g(w)d\nu_z(w)\) has only **strictly positive** powers in \(z\) for every disk algebra \(g\), and norm at most one almost everywhere. All the examples below are continuous observations on every fixed input.

Here is the proposed estimate for continuous \(R\in W\):
\[
   \left|\int R\,d\nu\right|\ \le C
    \left(\operatorname{dist}(R,Z)+
            \sup_{\rho\in\mathcal P_z}\|R\|_{2,\rho}\right).       \tag{LO1}
\]
For example it would follow from a decomposition of the action of \(\nu\) on \(W\) as a measure annihilating \(Z\) with bounded variation plus a measure of bounded second-norm density against some \(\rho\in\mathcal P_z\). The convex hull of the latter class needs no extra cost, by mixing the laws and Cauchy–Schwarz. A bound of type (LO1) would apply to a pair symbol \(R=G_w\wedge J\), where \(J\) is a common exact algebra inverse for all the square costs in P04 (3), and \(G_w,G_z\) are bounded disk inverses continuous in the other parameter. Indeed
\(R-G_z\wedge J=G_w\wedge G_z\)
by collinearity of kernel columns. The sign here uses the order of the factors displayed.

## 2. Explicit failure

Fix \(1/2<r<1\), let \(L=\log(1/(1-r))\ge1\), and take integers \(N\ge L^2,\ K\ge 2N+2\). Put
\[
 q=zw,\quad a_N(q)=\frac1N\sum_{d=0}^{N-1}q^d,\quad
 H_N=N|a_N|^2,\qquad
 R=a_N(q)\sum_{j\ge1}\frac{r^j}{j}(\bar z w)^{Kj}.            \tag{LO2}
\]
The sum is \(-\log(1-r(\bar z w)^K)\), of modulus at most \(L\) by absolute summation. Replacing that sum by its conjugate gives a function in \(Z\) within \(\pi\), by the argument bound on the right half-plane. Also \(|R|^2\le H_N(q)\), a nonnegative real trigonometric polynomial of constant term one and remaining terms in \(zA+\overline{zA}\). In particular the supremum in (LO1) is at most one. The same holds for \(\mathcal P_w\) and \(\mathcal P_{zw}\).

At each \(z\), let \(\lambda_\pm\) be the uniform laws on \(w^K=\pm z^K\), respectively. Use
\[
                d\nu=dm(z)\,H_N(q)\,(d\lambda_+-d\lambda_-)/2. \tag{LO3}
\]
The variation has first marginal Haar since each average of \(H_N\) is one. It also has second marginal Haar by symmetry. For \(b\ge0\), in the integral of \(w^b\) against \(\nu_z\) only terms \(q^d\) of \(H_N\) with \(b+d\) an odd multiple of \(K\) can survive. This multiple is positive as \(d\ge1-N\). The resulting power of \(z\) is \(b+2d\ge K+1-N>0\). This proves annihilation and the analytic observation assertion by polynomial approximation. The same holds with variables exchanged. Yet
\[
           \int R\,d\nu
             =\frac{N+1}{2N}\,
                   \frac{L+\log(1+r)}2\ \ge\ L/4 .             \tag{LO4}
\]
In fact the sum in (LO2) is \(L\) and \(-\log(1+r)\) on the two grids. Averaging \(a_N H_N\) on either gives its constant term since its degree in absolute value is below \(K\), and that term is \(N^{-1}\sum_{d=0}^{N-1}(1-d/N)\). This proves (LO4), contradicting (LO1) with any fixed constant, also with all three law classes on its right.

## 3. Why the extra test still matters

The nonnegative kernel in (LO3) is an essential localization. The variation is concentrated at \(zw=1\); each of the three law classes gives uniform \(zw\). In fact the common mass with any of them is \(O(N^{-1/2})\), by cutting at angular distance \(N^{-1/2}\) from one and integrating \(H_N\le C/(N|\arg q|^2)\) off that arc. Under the unweighted average of the two grids \(q\) has Haar distribution.

One moving disk center detects the example, **even after analytic subtraction**. Increase \(K\) to \(4N+4\) or larger. Put
\[
       d\eta(\lambda)=d\delta_1(\lambda)-
                      (2H_{2N}(\lambda)-H_N(\lambda))dm(\lambda).
\]
Its variation is at most four and it kills \(\lambda^j\) for \(|j|\le N\). Its moments at \(|j|\ge2N\) equal one. Use the signed law \(\nu'\) on \(w=z\lambda\) given by \(H_N(z)dm(z)d\eta(\lambda)\). It annihilates \(A\). For \(z^i w^j,\ i,j\ge0\), low \(j\) are killed by \(\eta\), high \(j\) by the \(z\)-degree. On the other hand
\[
       \int R\,d\nu'=\frac L N\sum_{0\le d<N}
                           (1-2d/N)_+\ \ge L/4 .               \tag{LO5}
\]
Here \(\lambda^{Kj+d}\) in (LO2) always has moment one. The law \(\rho\) given by \(dm(z)d|\eta|(\lambda)/\|\eta\|\) on \(w=z\lambda\) belongs to \(\mathcal P_z\). With \(b=1-1/N\) one has \(H_N(z)\le C P_b(z)\) by the estimates \(N\) and \(C/(N|\arg z|^2)\). Thus
\[
      \inf_{A_0\in A}\|R-A_0\|_{L^2(P_b(z)\rho)}\ge cL .
\]
Use (LO5) on the difference and Cauchy–Schwarz. Equivalently pull back \(R\) by the first-coordinate disk involution taking zero to \(b\) and use the corresponding pullback of \(P_b\rho\). It belongs to \(\mathcal P_z\) since the curves now have first coordinate the identity and second coordinate \(\lambda\) times that disk involution. A useful remaining test is an inequality allowing all centers and a separate analytic subtraction at each, and checking exactly where the parent structure enters.
