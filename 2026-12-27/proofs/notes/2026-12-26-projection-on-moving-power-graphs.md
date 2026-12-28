# Projection onto a moving power graph at the non-strict endpoint

26 December 2026. Conditional on \(S_z(m,\delta)\le1\).
Keep \(\delta\le|F|\le1\) on the full closed bidisk.
The proof does not require regularity of the test laws.
Use (11), (16) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex),
and the projection convention of
[Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md).
All errors are for sequences of test probabilities \(\sigma\)
and \(x\in\mathcal H_\sigma\) with
\(\|x\|\le1,\ \|M_F^*x\|\to0\). The sequence index is suppressed.

## 1. A direct form of the moving projections

Let \(t=z^h,\ v=w^l\) with arbitrary \(h,l\ge1\).
Write \(E_t=M_t M_t^*\) and similarly for the other monomials.
For every fixed integer \(N\ge1\) and either monomial \(t\),
\[
 \begin{gathered}
       E_{t^N} x=E_t x+o(1),\qquad
       \|M_F^* E_t x\|=o(1),\qquad
       E_t E_v x=E_v E_t x+o(1).                                \tag{PG1}
 \end{gathered}
\]
Here is a direct proof, also covering laws with a unitary
summand in the shift decomposition. In (11) take \(n=h\)
and \(D=(N+1)h\). We get
\(q=t^N H,\ t(1-q)=FG\) with \(\|q\|_\infty\le1+o(1)\)
and \(\|G\|_\infty\|M_F^*x\|=o(1)\). One can at the same
time require \({\rm dist}(q,[0,1])=o(1)\) uniformly,
by composing with the polynomial in (16) and factoring
\(1-p(q)\) by \(1-q\). More explicitly, for each target
accuracy first fix the polynomial and then sufficiently
small slack in (11), leaving a finite uniform budget at that
accuracy. Choose the accuracy tending to zero slowly.
This also works for any fixed finite list of test vectors.

Then \(M_t^* M_q^*x=M_t^*x+o(1)\), and the range of
\(M_q\) is in the range of \(E_{t^N}\). It follows that
\[
    \|E_t x\|\le\|M_q^*x\|+o(1)
                   \le\|E_{t^N}x\|+o(1)\le\|E_t x\|+o(1).
\]
The high part \(E_t M_q^* x\) is \(E_t x+o(1)\), so the
low part has norm \(o(1)\). Consequently
\[
               E_t x=M_q^*x+o(1)=q x+o(1) .                    \tag{PG2}
\]
The last step uses the uniform small imaginary part and
\(M_q^*x=P_{\mathcal H_\sigma}\bar q x\). Adjoint commutation
now gives singularity of the projection. Use the same choices
on \(x,E_t x,E_v x\) to get commutation in (PG1).
Also \(E_w x=x+o(1)\), by taking \(n=0,D=1\) with variable
\(w\) in (11), then using adjoints and orthogonality.
This proves (PG1) from the power estimates alone.

Use the notation
\[
 x_{00}=(1-E_t)(1-E_v)x,\quad
 x_{01}=(1-E_t)E_v x,\quad
 x_{10}=E_t(1-E_v)x,\quad x_{11}=E_t E_v x .
\]
These sum to \(x\) and are pairwise orthogonal up to \(o(1)\).
Each is singular, and each has the indicated low (0) or high
(1) status for every fixed positive power of each monomial up
to \(o(1)\), by (PG1). In particular a high status for \(v\)
permits replacing \(\bar v^j x_{01}\) by a vector in
\(\mathcal H_\sigma\) at cost \(o(1)\), for each fixed \(j\).
Indeed the distance is \(\|(1-E_{v^j})x_{01}\|\).

## 2. The exact profile away from the outer circle

Take \(0\le\eta\le1\), \(|\omega|=1\),
\(g=t-\eta\omega v,\ u=\bar\omega t\bar v\).
Let \(R\) denote orthogonal projection (on \(\mathcal H_\sigma\))
onto \(\ker M_g^*\), the orthogonal complement of the
closure of the ideal. For \(0\le\eta\le a<1\), uniformly
over all exponents and phases,
\[
 \begin{split}
        R x&=x_{00}+\frac{1-\eta^2}{1-\eta u} x_{01}+o(1),\\
        \|R x\|^2&=\|x_{00}\|^2+(1-\eta^2)\|x_{01}\|^2+o(1),\\
        \|(1-R)x\|^2&=\|E_t x\|^2+\eta^2\|x_{01}\|^2+o(1).
                                                               \tag{PG3}
 \end{split}
\]
The first line is in ambient \(L^2\). Since \(M_t\) is
isometric, \(M_g\) is bounded below by \(1-a\).
Thus \(R x_{00}=x_{00}+o(1)\) by \(M_g^* x_{00}=o(1)\).
For \(y=E_t x\), write \(y=t^N M_{t^N}^* y+o(1)\)
for fixed \(N\), and replace \(t^N\) by \((\eta\omega v)^N\)
modulo \(g\). This gives \(\|R y\|\le a^N+o(1)\).
Take the sequence limit first and then \(N\to\infty\).

Set \(f=x_{01},\ k=(1-\eta^2)f/(1-\eta u)\). Then
\(\bar g k=(1-\eta^2)\bar t f\) is orthogonal to
\(\mathcal H_\sigma\) since \(E_t f=0\). Also
\[
            f-k=-\eta\,g\,\bar\omega\bar v\,
                       (1-\eta u)^{-1} f .
\]
Truncate the geometric series at fixed order. Its analytic
replacement has error \(o(1)\) by the high status for \(v\),
and the discarded tail costs \(O_a(a^N)\). Hence \(f-k\)
has distance \(o(1)\) to \(g\mathcal H_\sigma\). This gives
\(R f=k+o(1)\). In addition
\(\langle u^j f,f\rangle=o(1)\) for every fixed \(j\ge1\):
replace \(\bar v^j f\) by an analytic vector and use \(E_t f=0\).
Expand the geometric series to get
\(\langle k,f\rangle=(1-\eta^2)\|f\|^2+o(1)\).
The norm formulas follow by orthogonality and self-adjointness
of the projection.

## 3. Approaching the outer circle

If \(\eta\to1\), including the value 1, one has
\[
 \begin{split}
   \|R x_{01}\|+\|R x_{10}\|&=o(1),\\
   \int_{\mathbb T}\|R x_{11}\|^2\,dm(\omega)&=o(1).
                                                               \tag{PG4}
 \end{split}
\]
The first line is uniform in the phase. In the second line
the vector and law are fixed before integration. The function
of phase is measurable by using a countable dense set to
calculate distance to the ideal.

For \(f=x_{01}\), use the high status for \(v\) to obtain
\(R f=\eta^{-j} R P_{\mathcal H_\sigma}(u^j f)+o(1)\)
for each fixed \(j\ge0\). Indeed write \(f=v^j f_j+o(1)\)
and replace \(v^j\) by \((t/(\eta\omega))^j\) modulo \(g\).
The functions \(u^j f\) are mutually orthogonal up to
\(o(1)\) over any finite list by Section 2. Average over
\(0\le j<N\) and use contractivity to bound the limsup
of \(\|R f\|\) by \(N^{-1/2}\). Interchange \(t,v\) and
use \(\eta^j\) instead for \(x_{10}\). For \(x_{11}\)
the high status for \(t\) gives, for every fixed \(N\),
\[
 \|R x_{11}\|\le
 \left\|\frac1N\sum_{j=0}^{N-1}(\eta\bar u)^j x_{11}\right\|+o(1).
                                                               \tag{PG5}
\]
The squared expression without the error integrates in
\(\omega\) to at most \(1/N\). This proves (PG4).
It also bounds the first norm on the left of (PG5) for a
single phase by the square root of the mass of \(x_{11}\)
near \(u=1\), plus \(2/(N\inf|1-\eta\bar u|)\) on the
complement and \(o(1)\). No phase-uniform decay in the
last line of (PG4) has been deduced.

## 4. Two exact consequences for the original graph

Take \(v=w\), so \(x_{00},x_{10}=o(1)\).
Under failure and \(s=1\) the following statements hold.

* For every fixed \(0<a\le b<1\), the family of **all**
  parents and exponents \(h\), with \(a\le\eta\le b\)
  and arbitrary phases, has coefficients \(1/a\) and
  \(\sqrt{1-a^2}\), in the uniform and quadratic conventions
  of (GR3). The upper bounds follow from (PG3); the matching
  bounds already hold at \(\eta=a\) under (GR1), by
  (GR2), (GR4).
* Under (GR1) the same equalities hold for the full interval
  \(a\le\eta\le1\), including \(a=1\). At \(\eta=1\) take
  the **closed** ideal generated by \(g\). Indeed
  \(\|M_t^*x\|\le C_*\|M_F^*x\|\to0\), which removes
  \(x_{11}\). For every sequence of parameters a subsequence
  converges in \([a,1]\), so (PG3) and (PG4) give the stated
  common bounds by (GR3). For \(a=1\) the lower bound on the
  uniform coefficient is just failure, since (GR1) contains
  every parent for some exponent. These assertions concern
  one budget per tolerance for the whole interval, **not**
  individually chosen budgets at each \(\eta\).

For \(v=w\) and \(\eta\to1\) the obstruction for unrestricted
\(h\) is now confined to \(x_{11}\) near \(\bar\omega t=w\)
by (PG5). Averages over phase cannot simply be promoted to
a supremum over laws that can depend on the chosen phase.
For general moving \(l\), even the \(x_{00}\) term at the
outer circle requires care, because \(M_g\) need no longer
be bounded below. No conclusion here excludes \(s=1\).
