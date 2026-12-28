# Overlap with positive moment laws

26 December 2026. The first lemma is unconditional. All conclusions
about projected failure tests below it assume \(s(m,\delta)\le1\).
Write \(A=A(\mathbb D^2)\), using the uniform norm on the torus.
The total variation norm here is the mass of the variation.

## 1. Positive correction of approximate moments

For any ideal \(I\) of \(A\), let \(C_I\) be the cone of finite
positive torus measures annihilating \(I\). If \(\mu\ge0\)
has mass at most one, put
\[
             b=\sup_{g\in I,\ \|g\|_\infty\le1}
                                \left|\int g\,d\mu\right|.
\]
Then
\[
                  {\rm dist}_{\rm TV}(\mu,C_I)\le4\sqrt b .     \tag{OL1}
\]
In particular one can require the correcting measure to have
the same mass as \(\mu\), with at most twice the loss, whenever
\(C_I\ne\{0\}\).

The distance is the supremum of \(\int f\,d\mu\) over continuous
real \(f\) of norm \(\le1\) in the polar cone, that is,
\(\int f\,d\nu\le0\) for every \(\nu\in C_I\). Indeed a closed
ball of strictly smaller radius is weak-star compact in the real
measures, and can be strictly separated from the weak-star closed
cone by a continuous real function. The polar cone is the uniform
closure of \({\rm Re}\, I-C(\mathbb T^2)_+\) by real separation.

Take \(f\) as above, \(0<h<1/4\), and choose \(g\in I\)
with \(x={\rm Re}\,g\ge f-h\ge-1-h\) on the torus, the lower
constant bound then holding on the closed bidisk. For \(0<t\le1/4\)
put \(q=g/(1+tg)\in I\). It has norm at most \(1/t\), since
\(|1+tg|^2-t^2|g|^2=1+2tx>0\). Also
\[
       {\rm Re}\,q\ge \frac{x}{1+tx}\ge
           \frac{f-h}{1+t(f-h)}\ge f-h-3t .
\]
Integrate to get \(\int f\,d\mu\le h+3t+b/t\).
Let \(h\downarrow0\), and for \(0<b\le1/16\) take \(t=\sqrt b\).
For larger \(b\) use the zero measure, and at \(b=0\) the
claim is immediate. This proves (OL1). Rescaling a nonzero
approximant costs at most its distance again. If the approximant
is zero, use the required multiple of any nonzero cone element.
For a proper monomial ideal the cone contains product Haar.

## 2. Monomials and a common separator

Use the notation and hypotheses of [Localized singular tests](2026-12-26-localized-singular-tests.md),
now with \(\|x\|=1\), and put \(\mu=|x|^2\sigma\). Fix a positive
integer \(d\) and let
\[
           I=\sum_{i=1}^d z^{r_i}w^{s_i} A,
           \qquad r_i,s_i\ge0,\qquad r_i+s_i\ge1 ,
\]
with arbitrary moving integer exponents. Put
\(E^z_0=E^w_0=1\). Define
\[
       L=\prod_{i=1}^d(1-E^z_{r_i}E^w_{s_i}),\qquad y=Lx.       \tag{OL2}
\]
In individual Hilbert spaces use the order written. On the
limiting null space these projections commute. The needed inputs
are (P3), (P11)–(P14) of
[Frequency projections](2026-12-26-physical-projections.md)
and power transfer (11) and (16) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).

There are a measurable set \(B\) and \(Q\in I\) such that
\[
 \begin{split}
  &\|y-\mathbf1_{B^c}x\|_2=o(1),\qquad
    \|Q-\mathbf1_B\|_{L^2(\mu)}=o(1),\\
  &\sup_{\mathbb T^2}{\rm dist}(Q,[0,1])=o(1),\qquad
    \sup_{\nu\in C_I,\ \|\nu\|\le1}\int |Q|\,d\nu=o(1).
 \end{split}                                                    \tag{OL3}
\]
The analytic selector \(Q\) itself can be chosen independently
of \(x,\sigma\) once a common upper bound tending to zero for
the adjoint errors has been prescribed.

For \(p=z,w\) and \(n>0\) take
\(a=p^n H,\ p^n(1-a)=FG,\ \|H\|_\infty\le1+\eta\)
from (11) at ratio two. The cost of \(G\) is bounded for
each fixed \(\eta\). Choose a polynomial \(h\) with \(h(0)=0\),
\(h(1)=1\) and with \(h\) taking the disk of radius \(1+\eta\)
to within \(\gamma\) of \([0,1]\), taking \(\eta\) sufficiently
small for each \(\gamma\) by (16). Set \(q=h(a)\). Then
\[
            q\in p^n A,\quad p^n(1-q)=F G',\quad
                   \|G'\|_\infty\le C_\gamma
\]
by polynomial division. Write \(u=E_n^p x\), \(v=x-u\).
Both satisfy the adjoint smallness test, as does \(p^n u\)
by (P12). Thus
\[
     \int(1-q)|u|^2d\sigma=\langle M_F G'u,p^n u\rangle=o(1),
       \qquad \int q|v|^2d\sigma=0.
\]
In the first formula \(M_F G'u\) denotes \(F(G'u)\).
The second follows from \(v\perp p^n\mathcal H\).
Use \(|j|^2\le{\rm Re}\,j+C\gamma\) for \(j=q,1-q\).
First hold \(\gamma\) fixed, then tend to zero sufficiently
slowly, obtaining \(q x=u+o(1)\). The argument works on
any fixed list of projected vectors by the same estimates.
For the independence assertion one uses sequential uniformity
of (P12) on all bounded inputs at sufficiently small adjoint
error, successively for the fixed list length. Set \(q=1\)
when \(n=0\).

Consequently
\[
                 Q=1-\prod_i(1-q^z_{r_i}q^w_{s_i})\in I
\]
takes values at distance \(o(1)\) from \([0,1]\), and
\((1-Q)x=y+o(1)\). By (P11) for the finite list, the same
products of projections agree on \(x\) with products of
indicators up to \(o(1)\) in norm. This gives the set \(B\).
Finally for every \(\nu\in C_I\),
\(\int Q\,d\nu=0\) and \(|Q|\le{\rm Re}\,Q+o(1)\) uniformly.
This proves (OL3).

## 3. Exact laws and overlap

For the same sequences there are positive \(\nu_0\in C_I\)
of mass \(\|y\|^2\) with
\[
          \|\nu_0-|y|^2\sigma\|_{\rm TV}=o(1).
                                                               \tag{OL4}
\]
Indeed take in each coordinate a smooth high-frequency
multiplier \(H_r\) zero on degrees below \(r/2\) and one on
degrees at least \(r\), with uniform norm on \(A\). For example
subtract from identity a smooth compact low cutoff, or use
a de la Vallée Poussin kernel with these bounds and integer
rounding. At \(r=0\) take the identity. Set
\(D_i=H^z_{r_i} H^w_{s_i}\). For any \(g\in I\) of norm at most
one,
\[
       g=\sum_i D_i\prod_{j<i}(1-D_j)g
\]
by testing Fourier coefficients. Each summand has norm at most
\(C_d\) and is divisible by
\(m_i=z^{\lceil r_i/2\rceil}w^{\lceil s_i/2\rceil}\)
with the same quotient norm. By (P3) the projections for the
halved powers are the original ones on the limiting null space.
On it \(M_{m_i}^*\) vanishes on \(y\), since each coordinate
adjoint power has the corresponding high initial projection
and the powers commute with those projections there. Thus
\[
         \sup_{g\in I,\ \|g\|_\infty\le1}
            \left|\int g|y|^2d\sigma\right|
                       \le C_d\sum_i\|M_{m_i}^* y\|=o(1).
\]
Apply (OL1) after dividing the measure by the fixed bound
\(4^d\) on its mass and scale back. With a single coordinate power one can take
\(\nu_0=|y|^2\sigma\) directly.

Let \(\mu\wedge\nu\) denote the common part, given by the lesser
of the densities relative to \(\mu+\nu\). Then
\[
     \boxed{\quad
       \sup_{\nu\in C_I,\ \|\nu\|\le1}\|\mu\wedge\nu\|
                             =\|Lx\|^2+o(1).\quad}              \tag{OL5}
\]
For the lower bound use (OL3)–(OL4) and Cauchy–Schwarz to
obtain \(\|\nu_0-\mu|_{B^c}\|_{\rm TV}=o(1)\).
If its mass exceeds one, rescale it to mass one at cost
\(o(1)\) by the same bound against the restriction.
For any competitor the common mass on \(B\) is at most
\(\int|\mathbf1_B-Q|d\mu+\int|Q|d\nu=o(1)\).
On \(B^c\) it is at most \(\mu(B^c)=\|Lx\|^2+o(1)\).
These bounds also give the total variation distance to the
positive unit-mass laws in \(C_I\), equal to
\(2(1-\|Lx\|^2)+o(1)\), by adjusting the mass
of \(\nu_0\) as above or adding product Haar.

This holds uniformly over all moving exponents for each fixed
number of generators. The finite product and the smooth splitting
both depend on that number. A supremum over cutoffs of the
errors in (OL5) provides no estimate on their sum.
