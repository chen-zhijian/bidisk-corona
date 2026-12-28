# Stopping arcs for weighted division, including arbitrary grid masses

26 December 2026. Approximation track. Use \(A=A(\mathbb D^2)\)
and a row \(F\in A^{1\times m}\) with the original Euclidean
closed-bidisk bounds \(\delta\le |F|\le1\). In particular all
constants below can be taken independent of the curve index,
the row degrees, and all the weights. The analytic closure in
a probability \(\nu\) means \(\mathcal H_\nu=\overline{A}^{L^2(\nu)}\).

## 1. Statement

Let \(h\in A\) be a scalar target. Fix a smooth real Fourier
cutoff \(S_j\) in \(z\) equal to one for \(|l|\le 2^{j+1}\),
zero for \(|l|\ge2^{j+2}\), by scaling a fixed symbol.
For \(k\ge0\) define
\[
           A_k(h)(z,w)=\sum_{0\le j<k}|S_j h(z,w)|.
\]
Use dyadic arcs in \(z\), normalized length \(|I|=2^{-k}\),
in the following two settings.

* In the torus version write \(d\nu=p_w(z)dm_1(z)d\lambda(w)\),
  where \(\lambda\) is the second marginal and \(p_w\) are
  probability densities. The marginal can be singular. On a
  leaf \(I\) of a dyadic partition at \(w\), put
  \(m_I=\int_I p_w\,dm_1\) and
  \(Q(z,w)=p_w(z)|I|/m_I\).
* In the curve version use **any** probability on
  \((z,w)=(t^N,t^{N+1}),\ N\ge2\). Write \(M=N+1\).
  The conditional law given \(w\) has masses \(\alpha_i(w)\)
  at \(\zeta_i^M=w^N\), \(1\le i\le M\). Require
  \(|I|\ge1/M\). Here
  \(m_I=\sum_{\zeta_i\in I}\alpha_i(w)\) and
  \(Q(\zeta_i,w)=M\alpha_i(w)|I|/m_I\).

The partitions can vary measurably with \(w\), with arbitrary
finite common maximum depth, **not** in the constants. Use
half-open arcs and ignore null leaves. Write \(k(z,w)\) for
the leaf depth. Then there is a solution of \(FY=h\) in
\(\mathcal H_\nu^m\) with
\[
 \boxed{\ \|Y\|_{L^2(\nu)}
      \le C_{m,\delta}\big[
        \|h\|_\infty(1+\|\log^+ Q\|_{L^2(\nu)})
                    +\|A_{k(z,w)}(h)\|_{L^2(\nu)}\big].\ }      \tag{SA1}
\]
Here the input \(\|h\|_\infty\) is the bidisk norm.
The solution for 1 obtained by first using any \(J\in A^m\)
and then (SA1) with \(h=1-FJ\) costs at most
\(\|J\|_{L^2(\nu)}\) plus that right side.

For instance for \(h=z^n g,\ g\in A\), all terms with
\(2^{j+2}\le n\) are zero and
\[
  A_k(h)\le C\|g\|_\infty
           (1+\log^+(2^k/(n+1))).                              \tag{SA2}
\]
Thus the local mass criterion can be used only at the relevant
scale. Neither the torus density nor the conditional grid
density needs any fixed upper bound. Equations (SA1)–(SA2)
use a logarithm for the retained low terms. Section 4 gives
a separate improvement by the power transfer at **one common**
initial scale.

## 2. A decomposition with a uniform exponential bound on every tail

Use [036, Lemma 3] with \(D=D_F=\iota_F\). In its notation
\(F H_z=F H_w=1,\ H_w-H_z=DB\), where \(H_z,H_w\) are
bounded and analytic in their indicated variables, and \(B\)
is a bounded bivector with no negative-negative coefficients.
Split the strictly negative \(z\)-frequencies of \(B\) by
a smooth dyadic partition of unity into \(B_j,\ j\ge0\),
supported at \(2^{j-1}\le-l\le2^{j+1}\) (a fixed adjustment
at \(j=0\)). In particular all the \(B_j\) are analytic in
\(w\), and their convolution kernels obey
\(C_A 2^j(1+2^j|1-z|)^{-A}\) for each fixed integer \(A\).
Use
\[
 R_j=B_j S_j h,\quad R_{\ge k}=\sum_{j\ge k}R_j,\qquad
                   V=H_w h-D R_{\ge0}.                         \tag{SA3}
\]
The full sum converges in \(L^2\) on the product torus.
For clarity, split \(S_j h\) into \(S_{j-5}h\) and the
remaining frequencies, using zero for the first part
when \(j<5\). The first products have boundedly overlapping
annular supports and the squared norms sum to at most
\(C\|h\|_\infty^2\|B\|_2^2\). For the second products, use
the \(L^2\) dual pairing with \(v\). As their support lies
in \(|l|\le 6\cdot 2^j\), smooth the test at that scale
with a cutoff equal to one there. Its absolute value is
bounded by \(C\mathcal M_z v\), where \(\mathcal M_z\) is the
one-variable Hardy–Littlewood maximal operator. The measures
\(|B_j|^2 dm_1\) at scales \(2^{-j}\) obey the Carleson bound
\[
     \sum_{2^{-j}\le |I|}\int_I |B_j|^2dm_1
                        \le C|I|\|B\|_\infty^2                 \tag{SA4}
\]
for every arc, uniformly for almost every \(w\). This follows
by splitting the input on \(3I\) from its complement, using
Plancherel on the first and kernel decay on the second.
The same bound holds for the annular differences
\(S_jh-S_{j-5}h\) with \(\|h\|_\infty\) in place of
\(\|B\|_\infty\).

Here is the specific use of the Carleson bound in the
\(L^2\) convergence argument. The smoothed test \(v_j\)
is at most \(C\inf_{y:\,|y-z|\le 2^{-j}}\mathcal M_z v(y)\)
in modulus at \(z\), by the kernel bound with a change of
center. For each level \(u>0\), cover the set
\(\{\mathcal M_z v>u/C\}\) by its disjoint component arcs.
The indices with \(|v_j(z)|>u\) have scale at most a constant
times the length of the containing component. Apply (SA4)
on a fixed enlargement and integrate the level sets to get
\(\sum_j\int |B_j|^2|v_j|^2\le C\|B\|_\infty^2\|v\|_2^2\).
Cauchy–Schwarz with the square sum of the annular differences
of \(h\) proves convergence of the second products, since that
square sum has vanishing tails. Integrate also in \(w\).
The same proof works on individual fibers.

The negative \(z\)-frequencies of \(R_{\ge0}\) are exactly
those of \(Bh\), since \(S_j\) reproduces every input
frequency that can produce a negative output from \(B_j\).
Consequently \(V\) is analytic in \(w\) by (SA3), and in
\(z\) by \(V=H_z h+D(Bh-R_{\ge0})\). Thus \(V\) is in
product \(H^2\) and \(FV=h\).

Normalize \(\|B\|_\infty,\|h\|_\infty\le1\) for the following
tail bound only. For every \(k\) and every arc \(I\) of
length at least \(2^{-k}\),
\[
    \frac1{|I|}\int_I\exp(c|R_{\ge k}(z,w)|)dm_1(z)\le C         \tag{SA5}
\]
for almost every \(w\), with absolute constants for the fixed
cutoffs. First, \(R_{\ge k}\) has mean **absolute** value at
most \(C\) there. For the products with the annular differences
of \(h\), this follows by Cauchy–Schwarz and the two bounds
(SA4). For the products with \(S_{j-5}h\), restrict \(B\)
to \(3I\) in the input and use their global annular \(L^2\)
estimate with \(\|B1_{3I}\|_2\le C|I|^{1/2}\). On the other
input use kernel decay and sum the geometric bounds.
On a shorter subarc \(J\) choose \(l\ge k\) such that
\(2^{-l}\le|J|<2^{1-l}\). The tail from \(l\) has bounded
absolute mean there. The sum from \(k\) through \(l-1\)
has bounded oscillation there, since
\(\|\partial_\theta R_j\|_\infty\le C2^j\).
This proves a uniform mean oscillation bound on **all**
arcs. The one-variable John–Nirenberg inequality applied
to the real function \(|R_{\ge k}|\), whose mean oscillation
increases by at most a factor two, gives (SA5).
These assertions can use all arcs simultaneously by density
of rational endpoints. The normalization of (SA5) can be
removed by dividing the tail inside the exponential by
\(\|B\|_\infty\|h\|_\infty\) when both are nonzero.

## 3. Proof of (SA1)

Use \(\|h\|_\infty=1\) by homogeneity and absorb the original
field bounds into constants. Use simultaneous radial dilations
\(V_r\) in the bidisk, \(0<r<1\), so \(F_r V_r=h_r\).
These are algebra columns. The Poisson convolution of the
absolute value of \(R_{\ge k}\) still satisfies (SA5)
uniformly, by convexity and translation of the arc. It now
holds for **every** \(w\). In the estimate for \(|V_r|\)
the term \(H_w h\) costs a constant. The first \(k\) terms
in (SA3) are bounded by \(C\sum_{j<k}P_r^{z,w}|S_jh|\),
with product Poisson convolution on the torus. For any fixed
finite collection of depths this converges uniformly to
\(C A_k(h)\) as \(r\uparrow1\) in the bound, by continuity
of the cutoffs applied to \(h\). No uniform rate over tests
is needed.

On any leaf, a nonnegative function \(X\) with the exponential
bound (SA5) has
\[
 \int_I X^2 p_w\,dm_1\le
 C m_I+C\int_I(\log^+Q)^2p_w\,dm_1 .                           \tag{SA6}
\]
Indeed on \(X\le 2\log^+ Q/c\) use the second term.
Else \(Q\le e^{cX/2}\), and
\(X^2Q\le C e^{cX}\). Use
\(p_w=(m_I/|I|)Q\). This works also on null subsets.
Sum (SA6) with the depth chosen for each leaf. The resulting
bound for \(\limsup_{r\uparrow1}\|V_r\|_\nu\) is the right
side of (SA1). If finite, take a weak subsequential limit in
the analytic closure. Since \(F-F_r\to0\) uniformly and
\(h_r\to h\) uniformly, it solves the desired equation.

For a curve use a smooth cutoff \(T\) in \(z\), equal to one
through frequency \(M=N+1\), supported up to \(2M\), with
absolute kernel \(\le C M(1+M|1-z|)^{-5}\). For the low
terms of \(TV_r\) at a root \(\zeta_i\), the limit upper
bound is now \(C(1+A_k(h)(\zeta_i,w))\). Indeed
\[
 |S_jh(u,w)|\le |S_jh(\zeta_i,w)|+C2^j|u-\zeta_i|
\]
by the smooth cutoff and Bernstein, so the extra sum costs
\(C2^k/M\le C\). For the tail, convolution with this absolute
kernel applied to the Poisson-smoothed absolute value has
the discrete exponential bound
\[
     \frac1M\sum_{\zeta_i\in I}\exp(c' X_i)\le C|I|              \tag{SA7}
\]
for \(|I|\ge 1/M\), where \(X_i\) denotes that convolution
at \(\zeta_i\). To see this, use Jensen with the kernel
normalized to mass one, adjusting the exponent by an
absolute factor. The sum of translated absolute kernels
at the retained nodes divided by \(M\) is bounded everywhere
by \(C\), and outside \(3I\) by
\(C(1+M\operatorname{dist}(u,I))^{-4}\), by grid spacing.
Integrate using (SA5) on \(3I\) and dyadic enlargements,
summing a geometric series. This proves (SA7) also for
leaves shorter than a few grid spacings, since the only
requirement is \(M|I|\ge1\). The proof of (SA6) works on
the grid with mean \(M^{-1}\sum\), because
\(\alpha_i=m_I Q(\zeta_i,w)/(M|I|)\). This bounds
\(\limsup_{r\uparrow1}\|TV_r\|_\nu\) by the stated cost.

Finally write
\[
      e_r=T(h-FV_r),\qquad k_r=h-F(TV_r)-e_r.
\]
For the **fixed** grid, \(\|e_r\|_\nu\to0\). To justify it
without evaluating a product \(H^2\) trace on a singular
curve, note that \(\sup_{r,w}\|V_r(\cdot,w)\|_{L^2_z}\le C\)
by (SA5) with \(k=0\) and Poisson averaging.
Thus \(\sup_w\|h-FV_r\|_{L^2_z}\to0\) by the radial identities,
and \(T\) maps this norm to uniform norm with a finite constant
depending on \(M\). Now \(k_r\in z^{M+1}A\). Add to the
curve restriction of \(TV_r\) the product of the restriction
of \(k_r\) with an ordinary bounded disk inverse of the
restricted row, as in (LM6). The conductor ensures semigroup
membership. The error is the restriction of \(e_r\), and
the new cost is at most \(C_{m,\delta}(1+\|TV_r\|_\nu+
\|e_r\|_\nu)\). Take a weak limit. This proves (SA1).

## 4. A common initial scale and a local correction

Fix any \(L\ge1\) and \(n<L\). Use (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
to write \(FG+z^L H=z^n\) with \(\|H\|_\infty\le C\)
and \(\|G\|_\infty\le C_\gamma(1+\log(1+L/(n+1)))^\gamma\)
at an allowed exponent \(\gamma\). Apply (SA1)–(SA2) to
the last term. Thus on either type of measure one has
\[
 \begin{split}
     FY=z^n,\qquad \|Y\|_\nu\le C_\gamma\big[&
       (1+\log(1+L/(n+1)))^\gamma\\
       &+\|\log^+(2^{k(z,w)}/(L+1))\|_{L^2(\nu)}
                    +\|\log^+ Q\|_{L^2(\nu)}\big].              \tag{SA8}
 \end{split}
\]
In the curve case the last two terms alone with \(L=n\)
and the added constant suffice by (SA2), as also on the torus.
All these estimates can be interchanged in the coordinates
with the corresponding grid size. They never require a fixed
number of leaves. The global power cost in (SA8) is independent
of their depths, but the two local terms must still be paid.
For \(n=0\), unboundedly fine concentration can make every
displayed bound large. This is not an unrestricted estimate.
