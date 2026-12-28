# A degree-independent gap after the budget limit

26 December 2026. Both tracks. This sharpens (CM1) of
[Several graphs](2026-12-26-strict-loss-for-crossing-several-moving-graphs.md)
for products of two one-variable Blaschke products. It uses the
projection identities and the finite-output disk bound of
[Crossing a graph](2026-12-26-strict-loss-bound-for-crossing-a-graph.md).
All estimates refer to the original row length and bidisk gap.

Let \(F\in A^{1\times m},\ A=A(\mathbb D^2)\), with
\(\delta\le |F|\le1\) on the closed bidisk. For \(D,B\ge1\)
let \(S_{D,B}\) be the limiting uniform residual coefficient for
the ideals \(p(z)q(w)A\) over all finite Blaschke products with
\(1\le\deg p\le D,\ 1\le\deg q\le B\). The products may depend
on the row and the budget. Define \(B_{D,B}\) for the corresponding
weighted quadratic tests as in (GR3) of
[Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md).
Suppose \(s=S_z>1\), write \(r=1/s,\ d=\sqrt{1-r^2}\).
Then there is a number \(t_0=t_0(m,\delta,r)>0\) such that
\[
 \boxed{\quad s\le\sup_{D,B}S_{D,B}
       \le\frac{s^2}{\sqrt{1+t_0^2}}<s^2,\qquad
    \sup_{D,B}B_{D,B}^2\le1-r^4(1+t_0^2) .\quad}                \tag{DG1}
\]
The supremum here is **outside** the budget limit. The proof
allows a budget depending on both degrees at every tolerance.
It works for arbitrary moving and coalescing zeros.

## 1. Two elementary localization statements

Use \(\mathcal H=\overline A^{L^2(\sigma)}\) with arbitrary
torus probabilities \(\sigma\). Write \(Z=M_z\) and
\(W=\ker Z^*\), and use the \(z\)-shift model \(H^2(W)\)
on the pure part. The following arguments are along sequences,
with all functions, spaces and laws allowed to vary. We use
\(p=p(z)\) of bounded degree. After passing to a subsequence,
for any fixed \(\epsilon>0\) we will use a fixed finite number
of scalar rational analytic disk functions \(\chi_i(z)\) satisfying
\[
       \sum_i|\chi_i|^2=1\quad\text{on }\mathbb T,\qquad
       p'\bar\chi_i\ \text{analytic on the closed disk}
                         \quad\text{for every }i,                \tag{DG2}
\]
where \(p'\) is a common finite Blaschke product of bounded
degree. Here \(p'\) is a name for another product, not a
derivative. All degree and count bounds in this section can
depend on the subsequence, \(\epsilon\) and the bound on \(\deg p\).

* For bounded \(e\in\ker M_p^*\) one can choose (DG2)
  and \(f_i\in H^2(E_i)\) where \(E_i\subset W\) have dimension
  at most **one**, so that
  \[
                 \limsup\sum_i\|\chi_i e-f_i\|^2\le\epsilon .
                                                                    \tag{DG3}
  \]
* Use the same statement of (DG2) in \(w\), with letters
  \(q,q',\psi_j\). Given \(u,v\in\ker M_q^*\) of bounded norm
  and any Schur \(A_1(z,w)\in A\), there are such functions
  and disk algebra contractions \(b_j(z)\) with
  \[
      \limsup\left|\langle A_1 u,v\rangle-
                \sum_j\langle b_j\psi_j u,\psi_j v\rangle\right|
                         \le\epsilon .                          \tag{DG4}
  \]
  Inner products are linear in the first entry. There is no
  continuity bound on the rows or on \(A_1\) as they vary.

Here are details of both statements. Fix the number of zeros
on a subsequence. Group the zeros according to whether their
pseudohyperbolic distances stay bounded away from one. This is
an equivalence relation after making every pair distance converge,
by the triangle inequality for the hyperbolic distance.
Choose a representative \(c_k\) in each group, let
\(\phi_k(z)=(z-c_k)/(1-\bar c_k z)\), and let \(p_k\) be the
subproduct for the group. Write
\[
   k_c(z)=\sqrt{1-|c|^2}/(1-\bar c z),\qquad P_c=|k_c|^2.
\]
The pure shift model for \(\ker M_{p_k}^*\) gives vectors
\[
          k_{c_k}(z)\,E(\phi_k(z)),                              \tag{DG5}
\]
where \(E\) belongs to the vector model space for the transformed
zeros. This follows by the unitary map
\(E\mapsto k_c E\circ\phi_c\) on the vector Hardy space,
using Poisson change of variables and the inverse map. The
unitary part of \(Z\) has no kernel for this adjoint.
For bounded norm (DG5), \(E\) and its first boundary derivative
are bounded uniformly on the subsequence. Indeed the transformed
zeros lie in a common compact subdisk. Use the finite orthonormal
basis of normalized kernels times preceding Blaschke factors,
as in (CM3), with vector coefficients of bounded total square norm.
The physical first marginal for the squared vector in (DG5) is
\(|k_{c_k}|^2\|E\circ\phi_k\|^2 dm\). Equality follows by all
scalar moments, since powers of \(Z\) have the shift model.

Different groups are asymptotically disjoint in this estimate.
In fact \(\int\sqrt{P_{c_k}P_{c_l}}\,dm\to0\) for \(k\ne l\).
Change coordinate by \(\phi_k\): the two laws become Haar and
Poisson at \(\phi_k(c_l)\) approaching the circle. Pass to
limits of these finitely many centers and use Cauchy–Schwarz
inside and outside arbitrarily short arcs at the limits.
Thus pairings between distinct groups, even with an intervening
physical multiplier of norm one, tend to zero uniformly on
bounded vectors, by disintegration and Cauchy–Schwarz. Every
vector of \(\ker M_p^*\) is a sum of vectors from the individual
groups, with bounded total squared norm for bounded vectors.
Indeed their sum on the scalar shift is direct and spans by
the dimension count and the preceding small cross terms, for
all sufficiently late indices. Tensor with \(W\), or use the
same lower estimate on sums for vector coefficients.

We give an explicit family for (DG2). Form the tuple
\((\phi_k(z))_k\) on the circle. For each coordinate use the
functions
\[
       D_\xi(t)=L^{-1}\sum_{l=0}^{L-1}(\bar\xi t)^l,
                                  \qquad \xi^L=1 .
\]
Take all products of one per coordinate, with the corresponding
\(\phi_k\) substituted. The sum of squares is one by the
finite Fourier identity, and \(p'=\prod_k\phi_k^{L-1}\) works.
The squared weights of grid points whose distance from the
tuple in any one coordinate exceeds \(a>0\) sum to at most
\(4\,(\#\text{groups})/(La^2)\), by the geometric sum.

Under \(P_{c_k}dm\) coordinate \(k\) is Haar, and each
coordinate \(l\ne k\) converges in probability to a fixed
circle point \(\xi_{lk}\), by the Poisson change of variables.
One can assign each grid point a group so that the total
squared weight assigned incorrectly, integrated against
each \(P_{c_k}dm\), has arbitrarily small upper limit.
For clarity, use the compact subsets of tuple space with
coordinates \(l\ne k\) fixed at \(\xi_{lk}\), and coordinate
\(k\) excluding small open neighborhoods of every
\(\xi_{kh},h\ne k\). These sets are pairwise disjoint,
and arbitrarily little Haar mass is removed. Use disjoint
small neighborhoods of the sets, assigning remaining points
arbitrarily. The preceding concentration and then a sufficiently
large **fixed** \(L\) give the assertion. In addition the
coordinate of the assigned group can be sampled to arbitrarily
small mean squared angular error. The order of choices allows
all these errors to be as small as needed at the given finite
group count.

For (DG3), decompose \(e\) into (DG5). On each packet assigned
to \(k\), use
\[
                  f_i=\chi_i k_{c_k} E_k(\xi_{i,k}),
\]
where \(\xi_{i,k}\) is its grid coordinate in that group.
Off-group contributions have arbitrarily small summed norm
squared by the assignment property and the marginal bound.
For the remaining terms use the uniform derivative estimate
in (DG5) and the grid error bound. This gives (DG3).

For (DG4) repeat the construction in \(w\), decomposing
\(u,v\) into \(u_k,v_k\). In group \(k\) take the Fejér mean
through degree \(N\) of
\[
                 A_1(z,\phi_k^{-1}(t))
\]
in \(t\), calling it \(A_{k,N}(z,t)\). It is Schur. We have
\[
 \lim_{N\to\infty}\limsup
   |\langle(A_1-A_{k,N}(z,\phi_k(w)))u_k,v_k\rangle|=0 .
\]
In the \(\phi_k(w)\) shift model \(v_k\) has arbitrarily small
high tail after a fixed cutoff \(R\), uniformly by (DG5)
in the transformed variable. Indeed under the unitary change
that shift is just multiplication by \(t\). Below \(R\) the
multiplier difference contributes at most
\(O(R^2/(N+1))\|u_k\|\) after projection, since all remaining
terms contain \(\phi_k(w)^R\), and each coefficient in \(z\)
has norm at most one before the Fejér factors. Choose \(R\)
first and then \(N\). Set \(b_j(z)=A_{k,N}(z,\xi_{j,k})\)
on a packet assigned to \(k\). At fixed \(N\) the derivative
bound is uniform, so the assignment and grid estimates compare
these pairings to the Fejér ones. All cross-group terms tend
to zero also in the recombined expression, since
\(|\sum_j|\psi_j|^2 b_j|\le1\). This proves (DG4).

The argument uses only each individual bounded-degree sequence.
The constants in the next steps will be independent of every
count and degree here.

## 2. Summing the errors without a degree factor

Take any singular unit sequence \(x\in\mathcal H\),
\(\|M_F^*x\|\to0\), with the two degree bounds fixed.
Write \(T=M_p^*,\ S=M_q^*\) and pass to limits
\[
    \|Tx\|\to\alpha,\qquad\|Sx\|\to\beta,\qquad
    \|TSx\|\to\gamma,\qquad t=(\gamma^2/r^4-1)^{1/2}.
\]
Then \(\alpha,\beta\ge r,\ \gamma\ge r\max(\alpha,\beta)\)
by (CL6), applied to \(I=pA,\ J=qA\). In particular \(t\)
is real. Use \(Q_p=1-M_pT,\ Q_q=1-M_qS\).
Take the Schur multipliers \(H=p A_1,\ K=q B_1\)
of (CL5), with budgets so slow their adjoints act as
\(rI+o(1)\) on \(x\) and its adjoint translates by contractions.
Write
\[
     e=Q_p x,\quad u=Q_q x,\quad v=Q_q A_1x=Q_q A_1u,\quad
                      \Delta=r^2t^2+2dt.
\]
We record limsup bounds from (CL7)–(CL8):
\[
 \begin{gathered}
    \|A_1x-Tx/r\|\le t,\qquad
    \|e-(1-rH)x\|,\ \|u-(1-rK)x\|\le rt,\\
                   \|u\|^2-\|v\|^2\le\Delta .                 \tag{DG6}
 \end{gathered}
\]
For the last estimate use \(\limsup\|u\|\le d\) and
\(\liminf\|v\|\ge(\sqrt{(d^2-r^2t^2)_+}-t)_+\),
by comparison with \(Q_q Tx/r\). This step needs no
single-graph trace assumption.

Apply (DG4). Expanding squares using \(\langle A_1u,v\rangle
=\|v\|^2\) yields
\[
 \limsup\sum_j\|\psi_j(b_j u-v)\|^2\le\Delta+2\epsilon,\qquad
                    \limsup\|A_1 u-v\|^2\le\Delta.
\]
By (DG6) and \(|1-rK|\ge1-r\),
\[
 \limsup\left(\sum_j\|\psi_j(A_1-b_j)x\|^2\right)^{1/2}
        \le\frac{\sqrt{\Delta+2\epsilon}+\sqrt\Delta+2rt}{1-r}.
                                                                  \tag{DG7}
\]
Only the squared partition in (DG2) was used to transfer
the error from \(u\) to \(x\).

There are two additional estimates for these and subsequent
packets. First,
\[
 \limsup\left(\sum_j\|Q_p\psi_j x-\psi_j e\|^2\right)^{1/2}
                          \le(1+r)t.                            \tag{DG8}
\]
Use the common \(q'\) in (DG2). By (SGR1) of
[Unions of graphs](2026-12-26-sharp-cost-on-unions-of-graphs.md)
there is another Schur residual \(K'\in qq'A\) satisfying
\(M_{K'}^*x=rx+o(1)\), by a slow choice for its fixed degree
bound. Put \(y=M_{K'/q'}^*x/r\). Then
\[
  M_{q'}^*y=x+o(1),\quad
  \|y\|\le\|Sx\|/r,\quad \|Ty\|\le\|TSx\|/r.
\]
Expanding squared distances,
\(\limsup\|y-q'x\|\le t\) and
\(\limsup\|Ty-q'Tx\|\le rt\). Apply the adjoints of
\(q'\bar\psi_j\), which commute with \(T\). Their column
is a contraction, by the physical squared partition and
orthogonal projection onto the analytic closure. Applied to
\(q'x\) and \(q'Tx\) they give \(\psi_j x\) and
\(\psi_j Tx\) exactly. Taking the difference gives the
estimate for \(T\psi_j x-\psi_j Tx\), hence (DG8).

Second, for any finite family \(\pi_l(z,w)\) with
\(\sum_l|\pi_l|^2=1\) and \(p'q'\bar\pi_l\in A\) for
finite Blaschke products of bounded degrees as in (DG2),
\[
         \limsup\left(\sum_l\|M_F^*(\pi_l x)\|^2\right)^{1/2}
                             \le t .                            \tag{DG9}
\]
Multiply two Schur residuals from (SGR1) for \(pp'A,qq'A\),
obtaining \(C\in pp'qq'A,\ M_C^*x=r^2x+o(1)\). Set
\(y=M_{C/(p'q')}^*x/r^2\). Then \(M_{p'q'}^*y=x+o(1)\),
\(\|y\|\le\|TSx\|/r^2,\ \|M_F^*y\|=o(1)\). Consequently
\(\limsup\|y-p'q'x\|\le t\). Apply the adjoints of
\(p'q'\bar\pi_l\) in a column as above and commute through
\(M_F^*\) componentwise to prove (DG9). The new residuals
used here can be chosen after the packet functions, since
they serve only as bounds on the same singular sequence.

## 3. Rank one at the last step

Set \(e_j=Q_p\psi_j x\) and \(a_j(z)=(1-rp b_j)^{-1}\).
By (DG6)–(DG8) and the triangle inequality,
\[
 \begin{split}
  \limsup\left(\sum_j\|\psi_j x-a_j e_j\|^2\right)^{1/2}
     &\le E_\epsilon(t),\\
  E_\epsilon(t)&=\frac{(1+2r)t}{1-r}
        +\frac{r(\sqrt{\Delta+2\epsilon}+\sqrt\Delta+2rt)}
                    {(1-r)^2}.                                 \tag{DG10}
 \end{split}
\]
Indeed multiply the error by \(1-rp b_j\) and use the
packet versions of \(e-(1-rH)x\) and \(r p(A_1-b_j)x\).

Apply (DG3) to each \(e_j\), with the total squared error
at most \(\epsilon\) in limsup. This uses only finitely many
\(j\); refine the subsequence if necessary. Let the resulting
families be \(\chi_{ij}\) and the approximants \(f_{ij}\).
The products \(\pi_{ij}=\chi_{ij}\psi_j\) satisfy (DG9),
using as \(p'\) the product of the finitely many completing
Blaschke products if needed. The profiles \(a_j f_{ij}\)
remain in their respective one-dimensional-coefficient shift
spaces. With the square-sum norm on arrays, (DG10) gives
\[
       \limsup\|(\pi_{ij} x-a_j f_{ij})_{ij}\|
                         \le E_\epsilon(t)+\sqrt\epsilon/(1-r).
\]
Use (CL2) with output dimension **one** on each profile,
with \(C_1=C(1,m,\delta)\). Contractivity of the row and
(DG9) now give
\[
  1\le (1+C_1)(E_\epsilon(t)+\sqrt\epsilon/(1-r))+C_1 t .
\]
The left side is the norm of the packet array of \(x\),
exactly. All subsequences used for any fixed \(\epsilon\)
preserve \(t\). Let \(\epsilon\downarrow0\) to conclude
\[
                     1\le (1+C_1)E_0(t)+C_1t.                 \tag{DG11}
\]
The right side is strictly increasing and continuous from
zero to infinity. Its level one defines \(t_0>0\), with no
degree dependence. Apply the argument to subsequences
realizing the lower limit of \(\|TSx\|\). Since this norm
is \(\|P_{pq A}x\|\), (GR3) gives (DG1).

When \(s=1\) both limiting costs \(S_{D,B}\) are one by
multiplication and inclusion. With uniform division all
the costs vanish. The strict improvement for \(s>1\)
still allows a product cost greater than \(s\). In particular
(DG11) does not establish \(B_z=0\) and cannot distinguish
failure at \(s=1\) from the strict endpoint.
