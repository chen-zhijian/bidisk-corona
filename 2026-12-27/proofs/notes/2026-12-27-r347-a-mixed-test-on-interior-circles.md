# R347. An equivalent mixed test on interior circles with uniform angular marginals

27 December 2026, endpoint. Working proof. This equivalence is **unconditional**, independent of the non-strict endpoint. The unrestricted uniform inverse theorem is equivalent to a positive correlation against a single analytic matrix times the conjugate of a tensor of two disk columns. The probability being tested may be assumed to have Haar angular marginals conditionally at each radius, with the two radii equal. The number of radii is unbounded. We also give a separate equivalence with conjugates of arbitrary fixed-length coordinate words and unrestricted interior probabilities.

## 1. The tests

Use \(A=A(\mathbb D^2)\), closed-bidisk bounds \(\delta\le |F|\le1\), fixed length \(m\) and normalized Haar. For a probability \(\nu\) on the open bidisk define
\[
 \mathcal T(F,\nu)=\sup\left|
     \int F(z,w) H(z,w)
                 (\overline{b(z)}\otimes\overline{c(w)})\,d\nu
                           \right| ,                            \tag{ICT1}
\]
where \(b,c\) are disk algebra columns in arbitrary finite-dimensional Euclidean spaces \(L,M\), each of supremum norm at most one, and \(H\in A^{m\times(\dim L\dim M)}\) has operator supremum at most one. In particular its Hilbert–Schmidt norm is at most \(\sqrt m\). Take the family of laws
\[
   \nu=\frac1k\sum_{i=1}^k
      \operatorname{law}_{\rho_i dm_2}(r_i\zeta,r_i\omega),
 \quad 0<r_1<\cdots<r_k<1,                                      \tag{ICT2}
\]
where \(\rho_i\) are strictly positive trigonometric polynomials with **both** coordinate marginals Haar. Then
\[
     \boxed{\quad\sup_F C_F<\infty
            \quad\Longleftrightarrow\quad
            \inf_{F,\,\nu\ {\rm in}\ (ICT2)}\mathcal T(F,\nu)>0\quad} .
                                                                    \tag{ICT3}
\]
Here \(C_F=\inf_{FG=1}\|G\|_\infty\) with \(G\in A^m\), individually finite by the algebra character test. The infimum uses all integers \(k\ge1\). One may additionally require \(r_1>1-\alpha\) for any given \(\alpha>0\). In fact, starting with any parent \(F_*\), \(\lambda=1/C_{F_*}\), any \(k\ge1\) and any \(\epsilon>0\), there are a composed parent \(F\) and a law (ICT2) with
\[
                C_F\le C_{F_*},\qquad
             \mathcal T(F,\nu)\le\lambda+2/\sqrt{k}+\epsilon .   \tag{ICT4}
\]
Thus under failure \(k\) can increase arbitrarily slowly as the costs of the initial parents diverge. Each fixed \(k\) by itself allows a lower bound, proved in §4.

## 2. A short version of the shifted construction

We give the details to allow prescribed gaps for the radial choice. Use the norming measure and localization argument of [R307 §2](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). For any large fixed \(A_0>1\) and small \(\gamma>0\), we need a common \(F\), laws \(\rho_i\) as in (ICT2), and trigonometric polynomial rows \(V_i\) such that
\[
 \begin{split}
  &1\le L_i<D_i,\qquad L_{i+1}> A_0 D_i,\qquad
        \deg_z\rho_i,\deg_w\rho_i\le D_i,\\
  &\int V_i \zeta^{-L_i}\omega^{-L_i}J\,dm_2=0
                                \quad(J\in A^m),\\
  &\int |F\rho_i-V_i|\,dm_2\le \lambda+\gamma .                 \tag{ICT5}
 \end{split}
\]
In the displayed annihilation, equivalently every frequency of \(V_i\) has first index \(>L_i\) or second index \(>L_i\). We use no slicing estimate for the error.

By R307 (JL5) there is a probability \(\sigma\) and a unit row \(v\) almost everywhere with \((F_*-\lambda v)\,d\sigma\) annihilating the algebra columns. Indeed extend the norming functional of the inverse coset modulo \(\ker F_*\), of norm one and value \(C_{F_*}\), to a row measure \(v\,d\sigma\). For near-minimizers \(G\) the scalar \(vG\) tends in first norm to \(C_{F_*}\) by the upper bound and mean, and testing \(J-GF_*J\) gives the assertion.

Use disjoint circle arcs with respective centers \(\xi_i\), and in both coordinates peaks \(B_i=((1+\bar\xi_i z)/2)^d\) smaller than \(\varepsilon/k\) off their arcs. With disk automorphisms \(\alpha_i,\beta_i\) concentrating the respective marginal at \(\xi_i\), form disk contractions
\[
   \phi=\frac{\sum_i B_i\alpha_i^{-1}}{1+\varepsilon},
      \qquad \psi=\frac{\sum_i B_i\beta_i^{-1}}{1+\varepsilon}.
\]
Here superscript \(-1\) denotes the inverse map. Take \(\varepsilon\) sufficiently small for the modulus of continuity of \(F_*\) before choosing automorphisms. On the smaller arcs where \(B_i\) is within \(\varepsilon\) of one, these maps are within \(3\varepsilon\) of the corresponding inverses, irrespective of later automorphisms. Take \(F_1=F_*(\phi,\psi)\).

Take \(l_i\ge1\) before choosing the automorphisms at this position. As in (JL7), for \((u,v')\sim\sigma\) use \(Z=\alpha_i(u), W=\beta_i(v')\). The automorphisms can concentrate in probability, using the formula of R307 with exceptional points of zero marginal mass. Make \((\bar\xi_i^2 ZW)^{l_i}\) as close to one in first norm as needed. Choose a common Fejér degree \(d_i>l_i\) large enough for independent angular rotations of \(Z,W\) to retain concentration and closeness of the two known inverse maps to \(u,v'\) in probability. The rotated probability has a polynomial density \(P_i\). Weight the same input before the rotations by
\[
                    (\bar\xi_i^2 ZW)^{l_i}(F_*-\lambda v)
\]
to get a row density \(R_i\). By the triangle inequality, the uniform continuity and the peak bounds,
\(\int |F_1 P_i-R_i|\le\lambda+\gamma/2\), with the choices made sufficiently accurate. Before modulation the row measure annihilates \(A^m\) by composition. Thus every frequency of \(R_i\) has some index greater than \(l_i\), and both absolute indices are at most \(d_i\). Mix in a sufficiently small proportion of \((1,0)\) for strict positivity at cost below \(\gamma/2\). Now choose \(l_{i+1}>2A_0d_i\) and continue.

For this test simply compose \(F_1,P_i,R_i\) with
\[
                  (z,w)\longmapsto(z^M w,zw^M)
\]
where \(M>2\max d_i+2\) is integral. This preserves torus Haar by the injective change on frequencies. No nonzero old frequency of \(P_i\) gives a zero in either new index. A frequency of \(R_i\) with one index at least \(l_i+1\) gives a corresponding index at least \(M(l_i+1)-d_i>Ml_i\). Thus (ICT5) holds with \(L_i=Ml_i,D_i=(M+1)d_i\). The new parent preserves the closed-bidisk bounds and every composed inverse has no larger cost.

## 3. Radial truncation

Take \(0<\theta<1\) small and set \(r_i=\exp(-\theta/D_i)\). Require \(\theta<\alpha\) for the optional collar condition. Given the data in (ICT1) let \(b_i\) be the Fejér mean of degree \(L_i\) of \(b(r_i\zeta)\), and likewise \(c_i\). All these columns are contractions. By the exact Haar marginal the squared second norm of the first discarded difference on cell \(i\) is
\[
       e_i^2=\sum_{n\ge1} r_i^{2n}
          \min(1,n/(L_i+1))^2|\widehat b(n)|^2 .
\]
Put \(S_i=\sqrt{A_0} D_i\), \(S_0=0\). The terms with \(n\le S_{i-1}\) cost at most \(1/A_0\). Those with \(n>S_i\) cost at most \(\exp(-2\theta\sqrt{A_0})\). The middle blocks are disjoint, so
\[
       \frac1k\sum_i e_i\le\left(\frac1k+A_0^{-1}+
                     e^{-2\theta\sqrt{A_0}}\right)^{1/2}.        \tag{ICT6}
\]
The same holds for \(c\). Replacing both columns in the integral costs at most twice this bound by telescoping.

Put \(Q_i=\rho_i\,\bar b_i\otimes\bar c_i\) on the torus. Its first norm is at most one and both degrees are at most \(2D_i\). For the product Poisson convolution \(\mathcal P_{r_i}\) in both variables,
\[
                   \|\mathcal P_{r_i}Q_i-Q_i\|_1
                         \le C\theta\log(e/\theta).              \tag{ICT7}
\]
Indeed in each coordinate translation by angle \(h\) costs at most \(\min(2,2D_i|h|)\) by Bernstein's inequality. To see the first-norm version, pair all translates with any bounded dual test and apply scalar trigonometric Bernstein in the translation parameter. Integrate the resulting bound against \(C(\theta/D_i)/((\theta/D_i)^2+h^2)\) for \(|h|\le\pi\), then telescope the two axes.

Write the truncated integral on each cell as the pairing of \((FH)(r_i\zeta,r_i\omega)\) with \(Q_i\). Move Poisson convolution from the former to the latter and use (ICT7). This costs at most its right side **without any bound on the degrees of \(F,H\)**. The resulting boundary pairing equals the integral of
\[
       (F\rho_i-V_i)\,H(\bar b_i\otimes\bar c_i)
\]
by (ICT5), since multiplication of the two conjugate polynomials by \(\zeta^{L_i}\omega^{L_i}\) removes all negative powers. Thus its modulus is at most \(\lambda+\gamma\). First choose \(\theta,\gamma\) small enough, then \(A_0\) large enough in (ICT6), before the construction in §2. This proves (ICT4). The reverse bound \(\mathcal T(F,\nu)\ge1/C_F\) for every law uses constant unit scalars and a normalized inverse. This proves (ICT3).

## 4. One informative radius

For (ICT2) with \(k\) fixed there is a lower bound \(c(k,\delta)>0\), even allowing arbitrary angular laws. Here is a construction to check the quantifiers. Put \(r=r_k\). If \(r<1/2\), truncate the power series of \(F\) to degrees \(<N\) in each variable, with \(N=N(\delta)\) large. Each coefficient has Euclidean norm at most one, so the truncation error is at most \(8\cdot2^{-N}\) throughout the sampled region. The conjugate transposed truncation is an admissible test column up to a fixed scalar: use \(b(z)=(z^j)_{0\le j<N}/\sqrt N\) and its copy in \(w\), and the constant coefficient matrix multiplied by \(N\), of norm at most \(N^2\). Thus the real part of the pairing before rescaling is at least \(\delta^2/2\).

Suppose \(r\ge1/2\). Choose \(N=\lceil A/(1-r)\rceil\) with \(A=A(\delta)\) large. Set
\[
   a(z)=N^{-1/2}((z/r)^j)_{0\le j<N},\qquad
   K_z(\xi)=\frac1N\left|\sum_{j=0}^{N-1}(z\bar\xi/r)^j\right|^2 ,
\]
and put
\[
   D(z,w)=\int K_z(\xi)K_w(\eta)\, F(r\xi,r\eta)^*\,dm_2(\xi,\eta).
\]
On \(|z|,|w|\le r\) its norm is at most one by the kernel masses. On \((r\zeta,r\omega)\), \(D\) is within \(\delta^2/4\) of \(F(r\zeta,r\omega)^*\). Indeed these are Fejér kernels, and \(F\) changes by at most \(C h/(1-r)\) under rotations through angles at most \(h\) by Cauchy's estimate. Take \(h=c\delta^2(1-r)\) small in this bound. Each kernel has mass at most \(C/(Nh)\) outside that arc. Choose \(A\) accordingly.

Moreover \(D=H(\bar a(z)\otimes\bar a(w))\) with \(\|H\|_\infty\le r^{-2(N-1)}\). Explicitly put
\[
 g_z(\xi)=N^{-1/2}\sum_{j=0}^{N-1}(z\bar\xi/r)^j,\qquad
 H(z,w)v=\int g_z(\xi)g_w(\eta) F(r\xi,r\eta)^*
                       \sum_{j,l=0}^{N-1}v_{jl}\xi^j\eta^l\,dm_2 .
\]
Use Cauchy–Schwarz and orthogonality for the bound. Also \(\|a\|_\infty\le r^{-(N-1)}\), so the product of the three bounds is at most \(e^{8A}\) by \(-\log r\le2(1-r)\).


On the smaller closed bidisk the derivatives in each real variable of \(F D\) have size at most \(C_A/(1-r)\), by the product rule on the factored formula and Cauchy's estimate on the separate analytic factors. Consequently
\[
       \Re(FD)(s\zeta,s\omega)\ge\delta^2/2
               \qquad(r-c_\delta(1-r)\le s\le r)
\]
for a fixed \(c_\delta>0\). Multiply \(D\) by \(|z/r|^{2n}\) with
\[
       n=\left\lceil\frac{\log(4k/\delta^2)}
                                {2c_\delta(1-r)}\right\rceil .
\]
This leaves the top circle unchanged, preserves nonnegativity in that collar and makes the modulus of the pairing at most \(\delta^2/(4k)\) below it, using \((s/r)^{2n}\le\exp(-2nc_\delta(1-r))\). Put one power \((z/r)^n\) in the matrix and one in the disk column. The extra cost \(r^{-2n}\) is bounded by \(C_\delta k^{C_\delta}\). Thus before normalization the mean real part is at least \(\delta^2/(4k)\), proving the claimed positive bound.

## 5. A different test allowing arbitrary fixed words

For a fixed integer \(d\ge1\) and a fixed list of coordinates \(t_1,\ldots,t_d\), put
\[
  B(x)=A_d(t_d)\cdots A_1(t_1)v,\qquad
         D(x)=H(x)\overline{B(x)} .                              \tag{ICT8}
\]
Use arbitrary finite compatible sizes, disk algebra contractions \(A_i\), a constant vector \(v\) of norm at most one and a bidisk algebra contraction \(H\) with \(m\) output rows. Replace the supremum in (ICT1) by these tests. For this assertion take **all probabilities supported in** \(r\overline{\mathbb D}^2\), over all \(0<r<1\). Again positivity of the infimum over parents and laws is equivalent to the uniform theorem. This does not assert the same reduction of laws as (ICT2) for general words.

Indeed the columns \(D\) are balanced and convex by direct sums. In a convex combination take the initial vectors and the blocks of the final horizontal concatenation scaled by square roots of the weights, with all intermediate matrices block diagonal. If the infimum is \(c>0\), on each fixed compact bidisk and for each \(F\) some such \(D\) satisfies \(\Re FD>c/2\) throughout. Otherwise real Hahn–Banach separation from the open convex set of continuous functions everywhere greater than \(c/2\) gives a nonzero positive functional (test by arbitrary positive increments), hence after normalization a probability contradicting the lower bound by balancedness.

Work in unit variables with \(x=r y\). Use the disk partitions of [006 §9 (20)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) on \(A_1(r t)v\), freezing a vector among the values on each label. At step \(i\) apply the partition to \(A_i(rt)\) acting on the previous frozen vector, in the indicated coordinate of \(y\). With tolerance \(c/(4d)\), contractivity gives a final frozen vector \(v_0\) within \(c/4\) of \(B(ry)\) on each leaf. All partition bounds are independent of \(r\), dimensions and functions. Thus \(H(ry)\bar v_0\) has pairing of real part at least \(c/4\) on that leaf. Divide by this holomorphic pairing and apply [R281 (LE3)](2026-12-27-r281-iterating-the-scalar-level-extension.md) for the coordinate tree. This gives uniformly bounded holomorphic inverses of \(F(r\,\cdot)\). Letting \(r\uparrow1\) gives a bounded inverse by Montel. To return to the algebra, dilate the solution and correct the scalar pairing at cost at most two, using uniform continuity of the individual parent. The converse again uses the constant word. The normal-family step applies also to radial dilates of an arbitrary bounded holomorphic parent satisfying the gap on the open bidisk, if the whole algebra class has a uniform bound.

The unresolved task in (ICT3) is uniformity as \(k\to\infty\). In particular (ICT6) pays for a moving disk column only through its second-norm energy, and an upper bound of that order would still tend to zero.
