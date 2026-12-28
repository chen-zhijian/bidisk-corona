# Strict loss for crossing several moving graphs

26 December 2026. Both tracks. We strengthen
[Crossing a graph](2026-12-26-strict-loss-bound-for-crossing-a-graph.md).
Fix \(D,b\ge1\), row length \(m\), and bidisk gap
\(\delta\le|F|\le1\). Let \(p(z)\) be any finite Blaschke
product of positive degree at most \(D\), and take arbitrary
disk algebra contractions \(a_i(z)\). Use
\[
       I=p A,\qquad
       J=\overline{\big(\prod_{i=1}^b(w-a_i(z))\big)A},
       \qquad L=pJ,\qquad A=A(\mathbb D^2).
\]
The graphs may repeat, approach the boundary, or approach
one another without any rate restriction. With \(s=S_z>1\),
the family of all these ideals satisfies
\[
                   \boxed{\,S_{\{L\}}<s^2\,}.                   \tag{CM1}
\]
In particular this holds uniformly for any product of two
one-variable Blaschke products of bounded degrees. The proof
here gives no numerical improvement uniform in the two degrees.
Use (GR3) in [Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md)
to get \(B_{\{L\}}^2<1-s^{-4}\) as well.

## 1. Consequences of hypothetical saturation

Product residuals give the upper bound \(s^2\) by
[Unions of graphs, (SGR1)](2026-12-26-sharp-cost-on-unions-of-graphs.md).
Suppose equality. Write \(r=1/s,\ d=\sqrt{1-r^2}\). By
(GR3) take a sequence of probabilities \(\sigma\) and unit
singular vectors \(x\) in the analytic closure with
\(\|P_L x\|\to r^2\), where \(P_L\) projects onto the
Hilbert closure of \(L\). The infimum over sequences can be
realized by diagonal selection since each norm and the
adjoint error are ordinary real numbers.

An identically unimodular graph \(a_i=\xi\) can be dropped
here. The indicator of \(w=\xi\) acts as a reducing projection
for multiplication on the analytic closure, by the strong
limit of \(((1+\bar\xi w)/2)^n\). Its mass under
\(|x|^2\sigma\) is \(o(1)\), even for moving \(\xi\).
Indeed use the bounded disk inverse of \(F(z,\xi)\) times
this indicator applied to \(x\), and pair the product by
\(F\) with \(x\). The closure of \((w-\xi)J_0\) for a
remaining ideal \(J_0\) is its Hilbert closure off that
atom. For the reverse inclusion multiply by
\((w-\xi)/(t w-\xi)\) as \(t\uparrow1\), using bounded
convergence. Apply also to \(p J_0\). Thus deletion does
not affect the limiting projection norm. If no graphs
remain, \(\|P_Ix\|\ge r-o(1)>r^2+o(1)\). Pass to a subsequence
with fixed positive numbers of remaining graphs and roots,
using \(b\) for this graph count.

Use the notation \(U=M_p,\ T=U^*,\ Q=1-P\) with subscripts
for ideals. Equations (CL4)–(CL7) apply without change, since
the costs of \(I,J\) are at most \(s\). In particular
\[
 \|Tx\|\to r,\quad\|P_Jx\|\to r,\quad\|P_JTx\|\to r^2.
\]
Use Schur functions \(H\in I,\ K\in J\) as in (CL5). Put
\(A_1=H/p,\ e=Q_I x,\ u=Q_J x,\ v=Q_J(A_1x)\). Then
\[
 \begin{gathered}
      e=(1-rH)x+o(1),\qquad u=(1-rK)x+o(1),\\
      A_1x=Tx/r+o(1),\qquad
      v=Q_J A_1 u=A_1 u+o(1),\qquad
      \|e\|,\|u\|,\|v\|\longrightarrow d.                      \tag{CM2}
 \end{gathered}
\]
Indeed the last equality of vectors follows from (CL7)
applied to \(Tx/r\), or by compression of the contraction
\(A_1\) with no limiting loss. All vector errors are in
the actual Hilbert norms. Thus \(e,u,x\) have mutually
comparable squared densities up to errors tending to zero
in total variation. The density of \(v\) is dominated in
the same sense. Also \(|u|^2\sigma\) annihilates \(J\),
since \(u\perp\overline J\) and \(J u\subset\overline J\)
in the Hilbert space.

## 2. Choice of the second coordinate

Let \(\lambda_k\), \(1\le k\le d_0\le D\), be the zeros of
\(p\), counted with multiplicity. For every \(f\in Q_I\mathcal H\)
the first marginal of \(|f|^2\sigma\) obeys
\[
    (|f|^2\sigma)_z\le
           \|f\|^2 R(z)\,dm(z),\qquad R=\sum_k P_{\lambda_k}.    \tag{CM3}
\]
In the \(z\)-Wold model the scalar basis for
\(H^2\ominus pH^2\) consists of the normalized reproducing
kernels of the zeros multiplied by the preceding Blaschke
factors. This follows by the successive product decomposition
in (CL3). Their squared boundary moduli are the Poisson
kernels. Apply Cauchy–Schwarz to the vector coefficients.
The boundary norm density in this model gives the actual
first marginal by comparison against all powers of \(z\)
and their conjugates. In particular (CM2) implies
\((|u|^2\sigma)_z\le C R\,dm+o_{\rm TV}(1)\) in the sense
of upper bounds on integrals of nonnegative contractions.

Use the list of centers \(c_{ik}=a_i(\lambda_k)\in\mathbb D\)
with repetitions, enumerated as \(c_l,\ 1\le l\le M=b d_0\).
For \(\phi_l(w)=(w-c_l)/(1-\bar c_l w)\) pass to a subsequence
with every \(\phi_l(c_j)\) convergent in the closed disk.
Let \(E_l\) be the finite set of its boundary limits over
\(j\), and \(\psi_l(t)=\prod_{\xi\in E_l}\big((1-\bar\xi t)/2\big)\),
where the factor \(1/2\) is used once per factor, and the
empty product is one. On some subsequence for one \(l\),
\[
                    \liminf\|\psi_l(\phi_l(w))x\|>0 .           \tag{CM4}
\]

Here is the argument if every such norm tends to zero.
All \(E_l\) must be nonempty. For fixed \(0<\eta<1\) set
\[
     h_l(w)=\frac1{|E_l|}\sum_{\xi\in E_l}
              \frac{\eta}{1+\eta-\bar\xi\phi_l(w)},\qquad
     g(w)=\prod_{l=1}^M h_l(w)^{1/(2bM)} .
\]
The \(h_l\) are contractions with strictly positive real
part. Use the principal powers, so \(|\arg g^b|\le\pi/4\).
Since \(h_l(c_l)=\eta/(1+\eta)\), subharmonicity with
the disk bound \(|h_l|^2\le\Re h_l\) gives
\[
       \int |g|^2 P_{c_l}\,dm
          \le \left(\int |h_l|^2 P_{c_l}\,dm\right)^{1/(2bM)}
          \le \eta^{1/(2bM)} .
\]
By (CM3), (CM2) and composition of the harmonic majorant
of \(|g|^2\) with \(a_i\),
\(\int|g(a_i(z))|^2|u|^2d\sigma\le C D\eta^{1/(2bM)}+o(1)\).
On the other hand, the laws \(|u|^2\sigma\) put all but
vanishing mass where **each** \(\phi_l(w)\) is within
\(\eta/2\) of its set \(E_l\), by the supposed failure of
(CM4) and (CM2). On this event each \(|h_l|\ge c/M\)
by its real part, so \(\Re g^b\) is bounded below by a
strictly positive constant independent of \(\eta\).
This contradicts
\[
              \int\prod_i (g(w)-g(a_i(z)))\,|u|^2d\sigma=0
\]
after expansion, by first taking the sequence limit and
then decreasing \(\eta\). The integrand belongs to \(J\)
by polynomial approximation of \(g\). This proves (CM4).

Change the second coordinate by this moving automorphism,
transporting the law and precomposing the data by the inverse.
Each graph factor changes by an algebra unit and a scalar,
by the difference formula for disk automorphisms. No uniform
norm bound on these units is needed. Thus (CM2)–(CM3)
continue to hold. In the new notation every \(a_i(\lambda_k)\)
has a limit, and there is a fixed contractive polynomial
\(\psi(w)\) vanishing on all the boundary limits, with
\(\liminf\|\psi(w)x\|>0\).

## 3. Low angular moments and separation from the graphs

For every fixed integer \(l\ge0\),
\[
   M_w^l x\text{ is singular},\qquad
       Q_I M_w^l x=M_w^l e+o(1).                               \tag{CM5}
\]
Indeed (SGR1) for \(w^l J\) gives a Schur function \(w^l B\)
with \(B\in J,\ \|B\|_\infty\le1\), whose adjoint acts as
\(r\) up to vanishing error on both \(x\) and \(Tx\), by
a slow budget choice. For \(x'=x,Tx\),
\[
   M_w^{*l} M_B^*x'/r=x'+o(1),\qquad
     \|M_B^*x'/r\|\le\|P_J x'\|/r=\|x'\|+o(1).
\]
Hence \(M_B^*x'/r=M_w^l x'+o(1)\) by expanding the squared
norm. This proves singularity by commutation, and also
\(T M_w^l x=M_w^l Tx+o(1)\). Use \(P_I=UT\).
This argument is separate for each fixed \(l\).

Put \(d\mu=|e|^2d\sigma,\ \kappa=\mu_w\). For every bounded
nonnegative test \(f(z,w)\) of bounded, fixed trigonometric
degree in \(w\) with arbitrary measurable coefficients in \(z\),
\[
         \int f\,d\mu\ \le\ \int f R\,dm(z)d\kappa(w)+o(1).     \tag{CM6}
\]
Indeed convolve in the second coordinate by a Fejér kernel
of fixed order \(N\). At each \(\zeta\in\mathbb T\) the
smoothed measure in \(z\) is the first marginal of the
squared vector \(N^{-1/2}\sum_{0\le l<N}(\bar\zeta w)^l e\).
This vector is within \(o(1)\) of \(Q_I\mathcal H\) uniformly
in \(\zeta\) by (CM5). Apply (CM3) and integrate. The right
side also has the convolved second marginal. Both errors
in testing \(f\) from the smoothing itself tend uniformly
to zero as \(N\to\infty\) after the sequence limit, by the
finite degree and bounded coefficients.

For \(n\ge1\) write
\[
       B_n(t)=\frac1n\sum_{l=1}^n t^l,\qquad
       \Theta_n=\prod_{i=1}^b(1-B_n(a_i(z)/w)).
\]
Thus \(w^{bn}\Theta_n\in J\) and \(\|\Theta_n\|_\infty\le2^b\)
on the torus. We claim
\[
       \lim_{n\to\infty}\limsup
                 \|(1-\Theta_n)\psi v\|=0 .                   \tag{CM7}
\]
The squared integrand factor is bounded by
\(C_b|\psi(w)|^2\sum_i |B_n(a_i(z)/w)|^2\).
Use (CM2) to dominate the law by \(C\mu\) up to a vanishing
error and then (CM6) for fixed \(n\). For each root the
Poisson integral in \(z\) of the summand is bounded by
\[
      |\psi(w)|^2\int |B_n(t/w)|^2 P_{a_i(\lambda_k)}(t)\,dm(t)
\]
by the harmonic majorant. If the center tends to an interior
point the display is \(O(1/n)\) by the squared norm of \(B_n\).
If the center tends to \(\xi\) on the boundary, first fix
\(n\). The integral tends to \(|B_n(\xi/w)|^2\) uniformly
in \(w\) by the finite Fourier expansion. Its product with
\(|\psi(w)|^2\) is \(O(1/n^2)\), by the geometric sum and
\(\psi(\xi)=0\). This proves (CM7).

## 4. From a high power to a scalar profile

Let \(V=M_w\). The vector \(v\) is perpendicular to the
closure of \(J\), but its product by \(\psi\) need not be.
If \(h=\deg\psi\), on the torus \(w^h\bar\psi\) is an
analytic polynomial. Consequently for every unit \(f\)
in the analytic closure,
\[
       \langle w^{bn+h}\Theta_n f,\psi v\rangle=0.
\]
Subtract and apply (CM7), also valid with the conjugate of
\(1-\Theta_n\) in the norm. It follows that
\[
       \lim_{L\to\infty}\limsup\|V^{*L}\psi v\|=0 .              \tag{CM8}
\]
Here the integer \(L\) denotes a cutoff only. By (CM2)
this holds for \(A_1\psi u\) as well.

Let \(A_N(z,w)\) be the Fejér mean in \(w\) through degree
\(N\) of \(A_1(z,w)\). Its norm is at most one. For fixed
\(L\), the projection \(1-V^L V^{*L}\) applied to
\((A_N-A_1)\psi u\) has norm \(O(L^2/(N+1))\) for \(N\ge L\),
by the first \(L\) Taylor coefficients. The remaining tail
of the multiplier belongs to \(w^L A\). Moreover
\(\|A_1\psi u\|^2=\|\psi u\|^2+o(1)\), since
\(\|A_1 u\|\to d\) and \(|A_1|\le1\). Combining with
(CM8) gives
\[
          \lim_{N\to\infty}\limsup
                  \|(A_N-A_1)\psi x\|=0 .                     \tag{CM9}
\]
Indeed for \(u\) instead of \(x\) the low projections of
the two outputs agree to the stated accuracy. The high
projection of the first output can have squared norm at
most the squared high norm of the second plus the errors
in low squared norms and the vanishing loss. First choose
\(L\) large and then \(N\) large compared with \(L\).
Finally use \(u=(1-rK)x+o(1)\), \(|1-rK|\ge1-r\).

For fixed \(N\) and \(M'\ge1\) put
\[
     b_\xi(z)=A_N(z,\xi),\qquad
     x_\xi=\psi(w)\frac1{\sqrt{M'}}\sum_{l=0}^{M'-1}
                                   (\bar\xi w)^l x .
\]
Then \(\int\|x_\xi\|^2dm(\xi)=\|\psi x\|^2\).
By (CM5) these vectors are singular with
\(Q_I x_\xi\) equal up to \(o(1)\) to the same packet
on \(e\), uniformly for fixed \(M'\). Use (CM2) to obtain
\[
   \left\|x_\xi-\frac{Q_I x_\xi}{1-r p b_\xi}\right\|
             \le \frac{r}{1-r}\|(A_1-b_\xi)x_\xi\|+o(1).
                                                                    \tag{CM10}
\]
The squared right sides have arbitrarily small integrated
upper limit. First choose \(N\) for (CM9), using the exact
square integral of the packets. For that fixed \(N\)
increase \(M'\) to compare \(A_N(z,w)\) with \(A_N(z,\xi)\)
by Fejér approximation and the uniform angular derivative
bound at degree \(N\). All these choices precede the final
sequence limit.

On the other hand, each profile in (CM10) is in the
subspace of (CL2) generated by at most \(D\) coefficient
vectors of \(Q_I x_\xi\). For any such profile \(f_\xi\),
\[
       \|x_\xi\|\le(1+C_D)\|x_\xi-f_\xi\|
                              + C_D\|M_F^*x_\xi\|.
\]
Use the square integral in \(\xi\), with the last term
vanishing for the fixed packet length. This contradicts
(CM4). It finishes (CM1).

The unbounded graph degrees and arbitrary graph separations
are covered at each fixed \(D,b\). No assertion has been made
for growing numbers of graphs or for two arbitrary crossing
families of nonconstant graphs. The strict improvement over
\(s^2\) leaves the single-coordinate endpoint unsettled.
