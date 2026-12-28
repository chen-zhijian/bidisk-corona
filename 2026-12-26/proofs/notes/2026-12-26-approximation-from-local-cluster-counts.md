# Weighted approximation from local counts and conditional mass tails

26 December 2026. Working proof. Use (TR1), (TR4), (TR7),
(TR8) of [Transfer between root scales](2026-12-26-transfer-between-root-scales.md),
(ST1) of [Scaled tuple approximation](2026-12-26-scaled-tuple-approximation.md),
(BP1)–(BP4) of [Bounded extension on patches](2026-12-26-bounded-extension-on-patches.md)
and (HC1)–(HC3) of [Moment cutoffs](2026-12-26-moment-cutoffs-for-high-powers.md).

## 1. A one-scale result

All the laws \(\nu\) here have first marginal Haar. With
\(0<\alpha\le1\), use the \(R\) equal angular cells in \(w\)
and the uniform condition
\[
       \sup \int\sum_{I:\,\alpha R \nu_z(I)>M}
                  \nu_z(I)\,dm(z)\longrightarrow0\quad(M\to\infty).
                                                                  \tag{LC1}
\]
Let \(F\) have length \(m\) with \(\delta\le|F|\le1\) on the
closed bidisk. Take \(h\) as in (TR1), in particular
\(\|h\|_\infty\le2,\ e(h)\le A\alpha\), with bounded analytic
coefficients of \(z\) and finite degree in \(w\).
For any fixed \(d\), tolerance \(\epsilon>0\), \(m,\delta,A\)
and tail modulus in (LC1), there are \(a>0,\ K<\infty\)
independent of \(R,\alpha,F,h,\nu\) such that
\[
     e_{d,R}(F,\nu)\le a\quad\Longrightarrow\quad
     \exists\,U:\quad \|U\|_\infty\le K,\qquad
                     \|h-FU\|_{L^2(\nu)}\le\epsilon .           \tag{LC2}
\]
One can take \(U\) to be a bounded analytic multiplier of
the closure, with boundary values obtained from the algebra
and bounded analytic \(z\)-coefficients. The angular partition
in (BP2) is the one in (LC1).

For the proof take \(P\) of (ST1) with
\(\|H\|_\infty\le C,\ \|H\|_{L^2(dm_2)}^2\le A\xi^2\alpha\)
for \(H=h-FP\), using slack. Here we can require finite
degree in \(w\) for \(P\) with no uniform degree estimate.
Indeed convolve \(P\) with a Fejér kernel in \(w\).
The residual is the convolution of the old residual plus
the error from smoothing \(h\) and a commutator with \(F\).
The first error tends uniformly to zero by the finite
polynomial form of \(h\). The second does so by uniform
continuity of \(F\) and the individual supremum bound on
\(P\). The new residual is continuous in \(w\) for almost
all \(z\), using the algebra factors and the polynomials
with analytic coefficients. All bounds therefore hold on
the needed boundary fibers.

Use \(Q\) from (BP3) with error \(\theta>0\),
\(\|Q\|_\infty\le C_\theta,\ L\le C_\theta R\).
Set
\[
           J=T_L(HQ),\qquad U=P+H Q-J,
\]
with the smooth two-sided cutoff equal to one on
\([-L,L]\) and zero outside \([-2L,2L]\).
All negative powers cancel, and \(U\) is a bounded
multiplier as stated. More explicitly \(w^L H Q\)
is a finite sum of bounded analytic \(z\)-coefficients
times algebra functions. Removing the first \(L\) powers
and shifting them down on the remaining part preserves
this property by Taylor subtraction and division on the
algebra factors. The other changes are finite.
The identity
\[
              h-FU=H(1-FQ)+FJ
\]
costs at most \(C\theta\) in norm for the first term.
For the second, \(\|J\|_\infty\le C'_\theta\).
The mean of the sum of the cell suprema of \(|J|^2\)
is at most \(C(R+L)\|J\|_2^2\), in product measure, by
integration of its derivative and Bernstein. Hence with
\(\eta\) the tail in (LC1),
\[
        \|J\|_{L^2(\nu)}^2\le C''_\theta
                   (M A\xi^2+\eta(M)).                         \tag{LC3}
\]
First choose \(\theta\), which determines the admissible
\(a\) in (BP3), and then \(M,\xi\). This proves (LC2).
In particular the error multiplying \(1-FQ\) is bounded
independently of \(\xi\).

## 2. The scale transition

Let \(T\ge R\) be an integer, and suppose in each \(R\)-cell
\(I\) we can specify at most a fixed \(d\) centers
\(\omega_{I,l}(z)\), measurable in \(z\), such that
\[
    \sup \Pr_\nu\left\{ T\min_{l\le d}
          {\rm dist}(w,\omega_{I(w),l}(z))>B\right\}
                       \longrightarrow0\quad(B\to\infty).      \tag{LC4}
\]
The lists can be padded. Centers need not be inside the cells.
This is tightness only. There is no moment exponent or
analytic labeling assumption. The center weights are arbitrary
subject to (LC1).

Under (LC1), (LC4), if approximation with a common budget
is available for the single power \(w^T\) on this family
at every positive tolerance, then (TR1) holds at \(\alpha\).
Precisely the high-power hypothesis is that for every
\(m,\delta,\gamma>0\) as appropriate there is \(K_\gamma\)
such that for every parent row and law one can find \(Y\)
in the analytic closure with
\[
               \|w^T-FY\|_{L^2(\nu)}\le\gamma,\qquad
               \|Y\|_{L^2(\nu)}\le K_\gamma .                  \tag{LC5}
\]
To prove the implication, first pass from \(T\) to any
\(n\) with \(1\le n\le T\) and \(T/n\) bounded by a fixed
constant. This uses (11) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
in the form \(w^n=FX+w^T H_0\) at bounded cost, multiplying
\(Y\) by \(H_0\) and adding \(X\). The tolerance is adjusted
by this fixed bound. The case \(n=T\) is immediate.

For \(n=\lfloor cT\rfloor\ge1\) use the augmented row
\((F_n,w^n)\) of (TR4) with its fixed normalization to
upper bound one. The lower bound follows from
\(|F-F_n|\le C|w|^n\) and the parent gap. Its derivative
in the second angle is bounded by \(C_1 n\) by Bernstein.
Use its values at the centers in (LC4) as the \(d\) row
values of (BP2). The covering error is at most
\[
                      C_1 c B+2\tau(B),
\]
where \(\tau\) is the tail in (LC4). For a given tolerance
in (LC2) with this normalized row, fix the threshold \(a\)
there, take \(B\) large, and then take \(0<c<1/2\) small.
If \(\lfloor cT\rfloor=0\), use the direct small-\(T\)
argument in the next paragraph.

For \(n\ge1\), equation (LC2) gives bounded \(U,V\)
with \(\|h-F_n U-w^n V\|_{L^2(\nu)}\le\epsilon/2\),
after fixed rescaling. Thus
\[
             h-FU=E+w^n b,\qquad
               b=V+(F_n-F)U/w^n,\quad
        \|E\|_{L^2(\nu)}\le\epsilon/2,\quad \|b\|_\infty\le K_1. \tag{LC6}
\]
The quotient factor is in the algebra and \(b\) preserves
the analytic closure. Since \(T/n\le2/c\), (LC5) at \(n\)
finishes the proof, adding the product by \(b\) at error
\(\epsilon/(2(1+K_1))\). For \(T<1/c\), use (11) directly
at \(0,T\), multiply by \(h\), then use (LC5). This deals
with small \(T\) without any adjustment to (LC2).

## 3. Iteration and the role of the analytic moments

Now let \(\nu\in\mathcal P_z\) and \(0<\alpha'\le1\).
Assume in addition to (LC1), (LC4) that
\[
          \lim_{b\downarrow0}\sup
            \Pr_\nu\{\alpha' T p_T(z,w)<b\}=0                  \tag{LC7}
\]
in the notation of (HC2). Then
\[
        \boxed{\quad
            \text{(TR1) at }\alpha'\quad\Longrightarrow\quad
            \text{(TR1) at }\alpha .
                 \quad}                                        \tag{LC8}
\]
This follows because (HC2)–(HC3) give (LC5). The proof
of the one-scale step and the use of (LC5) required only
the Haar first marginal. The analytic moments enter in
passing from (TR1) at \(\alpha'\) to (LC5).

For example one may take \(\alpha'=D/T\) if, for each
\(\eta>0\), all but \(\eta\) of the law can be covered in
each fiber by an integrated count of at most \(C_\eta D\)
arcs of radius \(C_\eta/T\). This uses the elementary
counting bound in (HC2). The assumption could also be
formulated directly as (LC7). For any fixed number of
steps with \(\alpha_0=1\), conditions (LC1), (LC4), (LC7)
at each transition, and either (TR7) or (TR8) at the
last parameter, give a single budget in (3) at every
fixed positive tolerance. Approximation by algebra
columns with slack and restriction to the semigroup
curve give the required spectrum and budget.

The proof also gives a direct one-scale result at \(h=1\)
on arbitrary laws with first marginal Haar satisfying the
original tail bound at \(R\) and at most \(d\) conditional
atoms per \(R\)-cell, with arbitrary measurable locations.
There is no monic polynomial hypothesis in this result.
The new argument subsumes the equal-mass application of
(RR1)–(DC1), using the count in (LC4) and its displacement
tail. The recovery of individual approximate analytic roots
in (RR2) is a separate result.

Nothing here yields estimates independent of the count
\(d\), the number of transitions, or the specified tail
moduli. A general law can have many descendants of each
coarse cell long before any single tight width applies.
