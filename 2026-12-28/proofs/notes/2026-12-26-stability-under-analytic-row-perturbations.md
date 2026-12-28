# Stability under analytic row perturbations

26 December 2026. These statements require failure of uniform
inversion at fixed \(m,\delta\). They do **not** require a
non-strict slice estimate. The selection perturbs the parent
itself. It retains any fixed gap \(\delta'<\delta\) eventually
after rescaling, or a gap \(\delta-o(1)\). It does not establish
the conclusions with exactly the starting gap. The fixed-gap
reductions of (3) are unchanged.

Use \(A=A(\mathbb D^2)\), Euclidean norms and
\(\lambda(F)=1/\inf_{F Y=1}\|Y\|_\infty\). For individually
gapped algebra rows \(\lambda>0\). Put
\[
     l=1+\log(1/\lambda),\quad
     q(\lambda)=l(1+\log l)^2\qquad(0<\lambda\le1).
\]

## 1. Choosing the rows

There are algebra rows \(F\) with \(\delta-o(1)\le |F|\le1\)
on the **whole** closed bidisk, \(\lambda=\lambda(F)\to0\),
having both properties
\[
 \begin{split}
 \liminf_{t\downarrow0}
   \frac{\lambda(F+tV)-\lambda}{t}
     &\ge -C\lambda q(\lambda)\|V\|_\infty\quad(V\in A^{1\times m}),\\
 \lambda(F+W)&\ge\lambda/2\quad
                       (\|W\|_\infty\le c/q(\lambda)).            \tag{SAP1}
 \end{split}
\]
For \(W=O(\lambda)\) in supremum norm the lower bound strengthens
to \((1-o(1))\lambda\), uniformly for each fixed implicit constant.
Here and below \(c,C>0\) may change. The first line concerns
**every analytic row direction**, with no degree restriction.

Here is a direct descending construction. The function \(\lambda\)
is continuous on the open set of individually gapped rows. Indeed
\(\lambda(F+W)\ge\lambda(F)-\|W\|_\infty\) by dividing a
near-minimum inverse by its new pairing when the right side
is positive. Exchange the two rows for the other bound.
Start at a failing sequence \(F_0\) with \(\lambda_0\to0\).
Set \(p(s)=(1+\log(1+\log(1/s)))^{-1}\), with
\(p'(s)=1/(s q(s))\). On the closed ball of radius
\(2p(\lambda_0)\) about \(F_0\), use
\(J(F)=p(\min(\lambda(F),1))\). This ball has a positive
gap for large indices.

At a current \(F\), if the positive supremum of
\(J(F)-J(Y)-\|F-Y\|_\infty\) over the ball is nonzero,
move to a \(Y\) realizing at least half this supremum.
Otherwise stop. The total length is at most \(p(\lambda_0)\)
and the positive suprema are summable. An infinite iteration
has a limit in the ball, with \(J(F)-J(Y)\le\|F-Y\|_\infty\)
for all \(Y\) by continuity. Denote the resulting row by
\(F_*\). It is at distance at least \(p(\lambda_0)\) from
the edge and \(\lambda_*=\lambda(F_*)\le\lambda_0\).
The derivative of \(p\) proves the first inequality before
rescaling. Also for \(0\le u\le1/2\),
\[
         p(\lambda_*)-p((1-u)\lambda_*)\ge c u/q(\lambda_*).
\]
The required radii fit in the ball since
\(1/q(\lambda_*)=o(p(\lambda_0))\). This proves all the
lower bounds by comparison. Rescale \(F_*\) by dividing
by \(\max(1,\|F_*\|_\infty)=1+o(1)\). The function
\(\lambda\) is positively homogeneous and the two values of
\(q\) are comparable, proving (SAP1).

## 2. What the variation gives in the norming Hilbert space

Take any exact norming probability \(\sigma\) from
[Exact norming](2026-12-26-exact-norming-law-and-defects.md).
Put \(\mathcal H=\overline A^{L^2(\sigma)}\), with projection
\(P\) also acting on columns, and write \(g\in\mathcal H^m\)
for the normalized minimum column in that space. Thus
\[
       Fg=\lambda,\quad |g|=1\ \ \sigma\text{-a.e.},\qquad
                         M_F^*1=\lambda g .
\]
The analytic multipliers used below are bounded algebra
functions, and \(g\) can be approximated as closely as
desired in second norm by columns \(g_0\in A^m\) with
\(F g_0=\lambda,\ \|g_0\|_\infty\le1+o(1)\), by (EN1).
For any gapped \(R\), the estimate
\(\|M_R^* x\|\ge\lambda(R)\|x\|\) follows from its
algebra inverses in this same Hilbert space.

First,
\[
          \sup_{\|V\|_\infty\le1}
              \left|\int V g\,d\sigma\right|
                          \le C\lambda q(\lambda).               \tag{SAP2}
\]
Indeed expand the squared norm of \(M_{F+tV}^*1\)
to first order for \(t>0\). The linear coefficient is
\(2\lambda\Re\int Vg\,d\sigma\). Use (SAP1), varying
the phase of \(V\). In particular the normalized column
cannot be close to a constant unit vector on this law.
The analytic dual norm in (SAP2) need not equal the
norm of the analytic projection of \(\bar g\).

There is also a quadratic constraint. Uniformly for
\(u\in A,h\in A^m\) of any one fixed supremum bound,
\[
       \boxed{\quad
       \|P(\bar u g+\bar h)\|_2^2
                      \ge \|P\bar u\|_2^2-o(1).\quad}            \tag{SAP3}
\]
Use a real \(t>0\) and \(x=P(1+t\bar u)\).
Test the lower bound for \(F+\lambda t h^t\) at \(x\).
After dividing the adjoint vector by \(\lambda\), it equals
\[
       g+t P(\bar u g+\bar h)+t^2 P(\overline{u h}).
\]
The first part uses commutation of analytic adjoints and
\(M_F^*1=\lambda g\). The other parts use that the
orthogonal complement of the analytic space is invariant
under conjugate analytic multipliers. Expand the square.
The constant terms on the two sides agree. The linear
terms involving \(u\) agree since \(|g|=1\), and the
terms pairing \(g\) with \(\bar h\) or
\(\overline{u h}\) are \(o(1)\) by (SAP2).
The squared lower factor is \(1-o(1)\) for fixed \(t\).
Thus after taking the test limit and dividing by \(t^2\)
the possible negative part in (SAP3) is at most \(O(t)\)
for \(0<t\le1\). Let \(t\downarrow0\). This order is
independent of the choices in the bounded sets.

For example put \(S=\int g g^*d\sigma\). Then
\[
    \|P\bar g\|_2^2\le1-\operatorname{tr}S^2+o(1)
                                 \le1-1/m+o(1).                  \tag{SAP4}
\]
Use \(u=g_i\) by the bounded algebra approximants and
\(\bar h=-\int\bar g_i g\), a constant. The right side
for \(\|P\bar g_i\|_2^2\) is bounded by
\(\int |g_i|^2-\|\int\bar g_i g\|^2+o(1)\) using contraction
of \(P\). Sum over the fixed number of entries. In
particular (SAP4) addresses an analytic Hilbert norm
even without a bound for the kernel relation lift.

## 3. A stronger conclusion for pairs

For \(m=2\), **every** algebra column \(g_0\) with
\(F g_0=\lambda,\ \|g_0\|_\infty\le2\) satisfies
\[
      (g_0)_i=F D_i,\qquad \|D_i\|_\infty\le C_\delta q(\lambda)
                                                    \quad(i=1,2). \tag{SAP5}
\]
This uses the two-entry holomorphic selection of
[090, Section 12](../../output/pdf/bidisk-corona-2026-12-24/notes/090-cuts-for-approximate-powers-on-the-bidisk.tex).
Here is the argument in this normalization. For \(|s|<c/q(\lambda)\),
put \(F_s=F+s e_i^t\). Its inverse norm is at most \(2/\lambda\)
by (SAP1). Take \(p=F^*/|F|^2\) on the closed bidisk,
\(p_s=p/(1+s p_i)\), \(J_s=(-F_{s,2},F_{s,1})^t\).
For a solution \(F_sY=\lambda\) the class of
\(\det(p_s,Y)\) in \(C(\overline{\mathbb D}^2)/A\) is
independent of the solution. Indeed differences are
\(J_s\) times an algebra scalar by taking a determinant
with an individual inverse. The class is bounded by
\(C_\delta\) by choosing a solution of norm at most 3,
and holomorphic by local division by a perturbed pairing.
Use Cauchy estimates in the quotient, lift its Taylor
coefficients to representatives within twice their norms
and sum on half the parameter disk. This gives a bounded
holomorphic \(b_s\) representing the class. Then
\(Y_s=\lambda p_s+J_s b_s\) is algebra-valued, bounded
by \(C_\delta\) on this smaller disk and satisfies
\(F_s Y_s=\lambda\). Differentiation gives
\((Y_0)_i=-F Y'_0\), with \(\|Y'_0\|\le C_\delta q(\lambda)\).
Finally \(g_0-Y_0=J_0 d\) with \(d\in A\) of norm
\(O_\delta(1)\) by the lower bound on the row. This
proves (SAP5) for the specified column.

In particular for **any** testing law \(\nu\), any
\(x\in\mathcal H_\nu\), the scalar entry adjoints obey
\[
       \left(\sum_i\|M_{(g_0)_i}^* x\|^2\right)^{1/2}
                       \le C_\delta q(\lambda)\|M_F^*x\|.        \tag{SAP6}
\]
In (SAP4) for pairs the left side is thus at most
\(C_\delta\lambda^2 q(\lambda)^2\). The factor \(q\)
is unbounded and this does not put the inverse entries
into the ideal with uniformly bounded coefficients.

## 4. Transfer to regular simultaneous tests

The estimates (SAP2) and (SAP4) can be retained on the
regular normalized tests (MAS1), with arbitrarily small
additional errors for each selected old parent. For
(SAP3) one can retain any prescribed finite list of old
\(u,h\) by pullback. The assertion here is **not** (SAP1)
for arbitrary perturbations after the pullback.

For clarity, approximate \(g\) by \(g_0\) to any required
accuracy in the old second norm, with the uniform bound
and inverse identity above. In Section 4 of
[Fourier mass](2026-12-26-fourier-mass-on-algebraic-curves.md)
one can smooth and transfer simultaneously any finite
list of additional annihilating measures. Use the same
convolution in each and include their trigonometric
polynomials when choosing the frequency separation.
For (SAP2) extend the functional \(V\mapsto\int Vg_0d\sigma\)
on algebra rows to continuous rows by Hahn–Banach.
Its representing column measure \(\eta\) has variation
at most \(C\lambda q(\lambda)\) plus the approximation
error. Transfer the annihilator \(g_0\sigma-\eta\).
After smoothing the first norm error from \(g_0 P\)
is bounded by this variation plus \(o(1)\) by uniform
continuity at the fixed old input, where \(P\) here is
the smoothed probability density. Under the polynomial
transfer the same first norm bound holds to arbitrary
accuracy, by approximating the continuous absolute
error with another trigonometric polynomial as in (FAC8).
Thus the new bound concerns **all** analytic rows on
the new bidisk.

For a continuous old column \(u_0\), the second norm of
its analytic projection is preserved to arbitrary accuracy
by such a choice. For the upper bound transfer the
annihilator \((u_0-P_\sigma u_0)^*\sigma\), where
\(P_\sigma\) projects onto \(\mathcal H^m\) (or the
appropriate finite number of entries). The smoothed
error after division by the smoothed probability density
has second norm at most \(\|P_\sigma u_0\|_2+o(1)\) by
conditional Jensen and continuity of \(u_0\). Transfer
this estimate as in (FAC8). For the lower bound use
a fixed algebra column of unit second norm approximating
the norming test for \(P_\sigma u_0\), including its
squared norm and pairing in the finite list of continuous
functions whose integrals are retained to arbitrary
precision. This proves the transfer for the finitely
many norms and Gram entries used in (SAP3)–(SAP4).
The normalization \(\lambda(F\circ\Pi)/\lambda(F)\)
can be made arbitrarily close to one at every old input
as in (MAS1). The rates above survive by choosing all
errors sufficiently small at that input. For pairs the
algebra identities in (SAP5) pull back directly and
give (SAP6) on all the new laws as well.

No change of length is needed. None of these steps
requires or proves a solution at the strict threshold.
