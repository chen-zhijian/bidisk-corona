# R551. Exact exponential estimates using a prescribed marginal

28 December 2026. Endpoint, all finite lengths. We construct a single exact algebra inverse with exponential integrability in a prescribed marginal, uniformly in the other variable. The estimate also holds simultaneously with the two variables reversed and a second prescribed marginal. We then obtain a necessary entropy bound on relative norming laws. The projection estimate below also applies to the finite mixed polynomials of R549.

## 1. Statements

Use the bidisk algebra \(A\), \(F\in A^{1\times m}\), \(\delta\le|F|\le1\) on the closed bidisk and normalized Haar measures. There are \(c,C>0\) depending only on \(m,\delta\) such that for **any** probabilities \(\rho,\lambda\) on the two circles there is one \(G\in A^m\) with
\[
 \begin{gathered}
 FG=1,\qquad
 \sup_{w\in\overline{\mathbb D}}\int \exp(c|G(z,w)|)\,d\rho(z)
 +\sup_{z\in\overline{\mathbb D}}\int \exp(c|G(z,w)|)\,d\lambda(w)
 \le C .                                                       \tag{PE1}
 \end{gathered}
\]
Compare R319 (NPA1), which has an ambient norm budget and exponentially small residual. Here the identity is exact and we have no ambient norm budget. The choice of \(G\) can depend on both probabilities.

For a torus probability \(\sigma\) write \(I_\sigma(Z;W)=D(\sigma\Vert\sigma_Z\otimes\sigma_W)\), using relative entropy with natural logarithms, \(+\infty\) in the absence of absolute continuity. We have
\[
 \inf_{FG=1}\int |G|\,d\sigma\le C(1+I_\sigma(Z;W)).
                                                                  \tag{PE2}
\]
In particular any law with
\(\left|\int FJ\,d\sigma\right|\le h\int|J|\,d\sigma\) for every algebra column \(J\) has \(I_\sigma(Z;W)\ge c/h-C\). This includes the laws of (RB1) and in particular R099 at \(h=1/C_F\).

## 2. Circle lemma

Let \(p>0\) be any continuous probability density on the circle. There is a positive continuous \(a\ge\sqrt p\) such that
\[
 \|a\|_2\le C,\qquad
 \left(\fint_I a^{4/3}\right)^{3/4}\le C\inf_I a
                       \quad\text{for every arc }I .             \tag{PE3}
\]
Indeed let \(M\) be the uncentered arc maximal operator and \(K\ge1\) an \(L^{3/2}\) bound. Set \(a^{4/3}=\sum_{j\ge0}(2K)^{-j}M^j(p^{2/3})\). The series converges uniformly since \(M\) preserves the supremum bound, and \(M\) preserves continuity by translation. Its \(L^{3/2}\) norm is at most 2 and \(M(a^{4/3})\le 2K a^{4/3}\). The maximal bounds here and below follow, for instance, by covering a compact subset of a strict level set by finitely many averaging arcs, greedily retaining longest disjoint arcs whose triples cover the subset. This gives the weak first-norm estimate. At height \(t\) apply it only to the part with \(|f|>t/2\), and integrate \(r t^{r-1}\) to get the strong \(L^r\) estimate for \(r>1\).

For any measurable scalar \(f\) with \(|f|\le a\), let \(H=P_{<0}f\), the strictly negative Fourier projection. Then
\[
              \int a^2\exp(c|H|/a)\,dm\le C.                    \tag{PE4}
\]
Constants in this section are absolute. With \(H_I\) denoting the mean on \(I\), we first check
\[
       H_{\mathbb T}=0,\quad \|H\|_2\le C,\quad
       \fint_I |H-H_I|\le C_0\inf_I a.                          \tag{PE5}
\]
For the last claim split \(f\) on \(3I\) and its complement. The projection is bounded in \(L^{4/3}\) by duality from the elementary fourth-norm calculation of R319 §1. Thus the average absolute value of the local projection on \(I\) is at most \(C(\fint_{3I} a^{4/3})^{3/4}\). For the other part the difference of kernel values at any two points of \(I\) is bounded by \(C|I|/\operatorname{dist}(\cdot,I)^2\), by differentiating the geometric series kernel away from its pole, or first its Abel sums. Sum on doubled arcs to bound its oscillation by \(C\sum_{j\ge1}2^{-j}\fint_{2^{j+1}I} a\). Enlargements stop at the whole circle. Both bounds give (PE5) by (PE3).

Here are details of the weighted tail implication. Put \(E_k=\{2^{k-1}<a\le2^k\}\) for integers \(k\). Work on a dyadic subdivision of the circle. For each \(k\) stop first when \(|H_I|>2^k\), retaining only intervals meeting \(E_k\). The sum of their lengths is at most \(m\{MH>2^k\}\). The root has mean zero. Every parent of a retained interval has mean oscillation at most \(C_0 2^k\), so an overshoot costs at most \(2C_0 2^k\). From each retained \(I\) stop on first descendants \(J\) with \(|H_J-H_I|>A_0 2^k\), where \(A_0\ge2C_0+1\), again retaining only those meeting \(E_k\). Their total length is at most \(|I|/2\) by (PE5) and the same overshoot bound holds. Iteration and dyadic differentiation give, for \(t\) above an absolute threshold,
\[
      m(E_k\cap\{|H|/a>t\})\le C e^{-ct} m\{MH>2^k\}.
\]
Indeed, outside generation \(j+1\) the size on that level is at most \((1+2C_0+j(A_0+2C_0))2^k\) almost everywhere. Use \(\sum_k2^{2k}m\{MH>2^k\}\le C\|MH\|_2^2\le C\) to obtain an exponential tail with weight \(a^2\). Integration at a smaller exponent proves (PE4). The argument works for any fixed finite-dimensional vector by testing components, with constants allowed to depend on dimension.

Choose an analytic invertible disk algebra function \(D\) with \(a/2\le|D|\le2a\) on the circle. Approximate \(\log a\) uniformly by a real trigonometric polynomial and exponentiate an analytic polynomial with that real part. Thus for any field \(b\) with \(|b|\le C_1\), uniformly in that choice,
\[
                 \int p\exp\big(c|D^{-1}P_{<0}(Db)|\big)\,dm
                           \le C.                              \tag{PE6}
\]
Here \(c,C\) may depend on \(C_1\) and dimension. Neither the minimum of \(p\) nor its maximum enters.

## 3. Division and passage to the algebra

Use the fields of [A036, Lemma 3, (5)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex) as in R549 §2. Thus \(FH_z=FH_w=1,\ H_w-H_z=dB,\ d=\iota_F\), both columns are analytic in the named variable, and the bounded \(B\) has no strictly negative-negative spectrum. For \(D\) of §2 in the first variable use
\[
      J=H_w-d D^{-1}P^z_{<0}(DB)
       =H_z+d D^{-1}P^z_{\ge0}(DB).                            \tag{PE7}
\]
The negative first modes of \(DB\) have nonnegative second modes. The first expression is analytic in \(w\), the second in \(z\). We get \(J\in H^2(dm_2)^m,\ FJ=1\) and
\[
              \int \exp(c|J(z,w)|)p(z)\,dm(z)\le C
                         \quad\text{for almost every }w
\]
by (PE6). All constants here are independent of \(p\).

Now prescribe the probability \(\rho\), fix a radius \(0<r<1\), and use \(p=P_r*\rho\) in this construction. Write \(J_r(z,w)=J(rz,rw)\) for the dilation of the resulting analytic column. By convexity and the product Poisson kernels, for every \(|w|\le1\)
\[
                 \int \exp(c|J_r(z,w)|)\,d\rho(z)\le C .
\]
Dilation in \(z\) generates exactly \(p\,dm\). Dilation in \(w\) averages the almost-everywhere bound. With a fixed individual algebra inverse \(J_*\) put
\[
                  G=J_r+J_*(F_r-F)J_r .
\]
Then \(FG=F_rJ_r=1\), \(G\in A^m\) and \(|G|\le2|J_r|\) for a sufficiently large radius, by uniform convergence \(F_r\to F\) for this row. This proves the first sectional assertion alone.

For simultaneity, separate on the disjoint union of two copies of the circle the convex upper set of continuous majorants of the two sectional integrals in (PE1), over all exact inverses, from the open set of functions everywhere less than \(C'\). Convexity follows from convexity of the exponential of the norm. If disjoint, separation gives a positive probability on the union for which every inverse has averaged cost at least \(C'\). The resulting torus test is of the form
\[
            \sigma=t\rho\otimes\lambda'+(1-t)\rho'\otimes\lambda
              \le 2 (t\rho+(1-t)\rho')\otimes
                                      ((\lambda+\lambda')/2)
\]
for circle probabilities \(\rho',\lambda'\). Apply the first assertion with first marginal \(t\rho+(1-t)\rho'\). This contradicts the bound for \(C'>2C\). Extend the circle estimates to the disks by subharmonicity. Finally Jensen applied under \(\sigma\) to the logarithm of \(\exp(c|G|)/(d\sigma/d\tau)\), with \(\tau=\sigma_Z\otimes\sigma_W\), gives \(c\int|G|\,d\sigma\le I_\sigma(Z;W)+\log\int\exp(c|G|)\,d\tau\) at finite entropy. This proves (PE2).

## 4. Checks and limit of this test

At a product law the entropy is zero, including two singular marginals. For a mixture of \(q\) products it is at most \(\log q\) by adjoining the mixture label and conditional independence. More directly, the first assertion with first marginal the weighted mixture controls the exponential integral on that mixture by \(Cq\), since each component with its own weight is dominated by a product using this common first marginal. For a nonatomic graph law the entropy may be infinite even when disk methods give cheap division.

The first missing inference is a restriction on dependence in the specific frequency scales where the row is hard. To test this, use (PE6) directly on \(Q-Q'\) from (MF1). The analytic correction for each local product can be different, since (MF4) annihilates a shifted algebra. Smooth at the two upper endpoints and localize at the lower endpoints before using entropy.
