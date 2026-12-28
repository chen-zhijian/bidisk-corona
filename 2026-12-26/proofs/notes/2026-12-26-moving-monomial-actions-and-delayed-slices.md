# Moving monomial actions and delayed slices

26 December 2026. Both tracks. Use \(A=A(\mathbb D^2)\) and a
family of pairs \((F,p)\) where the fixed-length parent has
\(\delta\le|F|\le1\) on the closed bidisk and \(p\) is a
nonconstant inner function in \(A\). The tests below are on
arbitrary varying probabilities on the torus with
\(H=\overline A^{L^2(\mu)}\) and \(U=M_p,\ T=U^*\).
Write \(\beta_b(t)=(t-b)/(1-\bar b t)\).
A singular sequence means \(\|y\|\le1\),
\(\|M_F^*y\|\to0\). Consider the condition
\[
      \sup_{n\ge1}\big(\|T^n y\|^2-\|T^{2n}y\|^2\big)\to0
              \quad\text{on all singular sequences}.           \tag{MDA1}
\]
There is **no** condition on \(\|y\|^2-\|Ty\|^2\).

## 1. A delayed coefficient

Condition (MDA1) is equivalent to the following statement for
every \(\varepsilon>0\), uniformly on the family, on integers
\(k\ge1\), and \(b\in\mathbb D\):
\[
 \begin{split}
 p^k &= F G + p^k\beta_b(p^k) H_0 + E,\qquad
          \|H_0\|_\infty\le1+\varepsilon,\quad
          \|E\|_\infty\le\varepsilon,\qquad
          \|G\|_\infty\le C_\varepsilon .
                                                               \tag{MDA2}
 \end{split}
\]
All functions are in the algebra. If additionally
\[
        p^k=F Y+p^{2k} L,\qquad
             \|Y\|_\infty+\|L\|_\infty\le C                     \tag{MDA3}
\]
uniformly for all \(k\), **one may set \(E=0\)** in (MDA2).

Taking adjoints at \(b=0\) proves necessity of (MDA1), by first
fixing \(\varepsilon\), then decreasing it to zero. In the
other direction take \(V=U^k,\ x=V^* y\). By (MDA1) the
zeroth Wold coefficient of \(x\) relative to \(V\) tends to
zero in norm. The squared norm in each octave
\([n,2n)\) is at most the difference for \(y\) between
exponents \((n+1)k\) and \(2(n+1)k\), hence tends uniformly
to zero. Therefore
\[
           \|x\|^2-\|\beta_b(V)^*x\|^2=o(1)
\]
uniformly in \(k,b\). On the unitary part the difference
vanishes. On the pure part it is
\((1-|b|^2)\|X(b)\|^2\), where \(X\) is the Wold function.
Use the split below \(\eta/(1-|b|^2)\), above
\(D/(1-|b|^2)\), and the bounded number of intervening
octaves, as in [098, (17)](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex).

For each \(t>0\) it follows that at some common \(K_t\),
\[
   V V^*\le K_t^2 M_F M_F^*
      +M_{p^k\beta_b(p^k)}M_{p^k\beta_b(p^k)}^*+t^2 I
                                                               \tag{MDA4}
\]
as forms on all the above spaces. Otherwise take \(K_t\)
tending to infinity and violating unit vectors. They are
singular and contradict the last difference estimate.
The right side is \(D D^*\) for the row of the three
scaled operators. The vector \(D^*(D D^*)^{-1}V1\)
has norm at most one, since
\(\|(D D^*)^{-1/2}V\|\le1\). Thus the algebra equation
has Hilbert solutions with integrated cost
\(|G|^2/K_t^2+|H_0|^2+|E|^2/t^2\) at most one on each
probability. Approximate by algebra columns, putting the
residual back into \(E\). Separating the convex set of
continuous majorants of the costs from the open set below
\(1+\tau\), as in [098, (5)], gives one exact algebra
identity of cost at most \(1+\tau\) everywhere. Small
\(t,\tau\) give (MDA2). This use of the absolute error
is needed because \(\|x\|\) can go to zero.

Under (MDA3), abbreviate \(u=p^k,\ Z=\beta_b(u)H_0\).
Then
\[
   u(1-Z)=F Y(1-Z)+u L(F G+E).
\]
Move \(u L E\) to the left and divide by \(1-L E\).
The new coefficient of \(\beta_b(u)\) is \(H_0/(1-L E)\).
Starting at sufficiently small slack proves the assertion.

## 2. Normality of all disk functions of the moving inner function

Under (MDA1) the actions \(\pi(a(p))\) of **all moving disk
algebra contractions** are normal and central in the
\(C^*\)-algebra of analytic actions on the limiting null
space, in the sense of [Scalar localization](2026-12-26-scalar-localization.md).
This conclusion applies to the pure invariant spaces of
[Cross terms](2026-12-26-vanishing-cross-terms-for-normal-actions.md).
For clarity we give the modifications to that argument.
We use (MDA2) as an algebra identity from the scalar tests,
so it also applies on the invariant spaces without changing
its constants.

First (MDA1) follows on these spaces by the adjoint argument
at \(b=0\). For each small \(e>0\), at \(k=1\) use
\(Z=\beta_b(p)H_0,\ c=1-\sqrt\varepsilon\) and
\(Q=(1-Z)/(1-cZ)\) as in
[Physical projections, (P2)](2026-12-26-physical-projections.md).
Choosing \(\varepsilon\) sufficiently small gives
\[
   \|Q-1/2\|_\infty\le1/2+e,\quad
   1-Q\in\beta_b(p)A,\quad p Q=F G_b+E_b,\quad
            \|E_b\|_\infty\le e,\quad\|G_b\|_\infty\le K_e .    \tag{MDA5}
\]
This uses \(\varepsilon/(1-c(1+\varepsilon))\to0\).
For a singular \(y\) with Wold function \(Y\), put \(x=Ty\)
with Wold function \(X\), and \(h=P_+(A_F^*Y)\). On the
unit circle with parameter \(t\), \(X^*=t(Y^*-Y(0)^*)\).
Consequently
\[
 X^* A_Q = (Y^* A_F-h^*)A_{G_b}-tY(0)^* A_Q
                +h^*A_{G_b}+Y^* A_{E_b}.
\]
The first two terms form an analytic row vanishing at zero.
Exactly the estimate (P7) holds for \(X\), with one extra
term \(2e\mathbb E_b\|Y\|\) on the right. Indeed the
nonanalytic remainder in the pairing with any bounded
analytic row has norm at most \(K_e\|h\|+e\|Y\|\), and
\(A_Q(b)=I\). Choosing \(e\to0\) slowly gives the same
\(L^2\) maximal bound tending to zero.

Here is the additional packing step, needed when applying
(L1)–(L5) to \(X\). In the synthesis in [098, (14)–(15)]
use \(p=p(1-Q)+F G_b+E_b\), with its own center \(b\)
in each summand, and pair against \(y\) instead of \(x\).
The left side now pairs the same sum of \(L_b(p)v_I\)
against \(Ty=x\). In the first estimate of (14),
\(1-Q\) has conditional squared norm on constant unit
vectors at most \(e+e^2\), since \(A_Q(b)=I\) and the
operator disk bound holds. The factor \(p\) has modulus
one. The second estimate is unchanged. The sum for
\(E_b\) is bounded by \(C e\sqrt D\) times the square
sum norm of the input, by the same Poisson embedding
(13) with packing bound \(D\). This proves (12) of [098]
for \(X\), including the zeroth coefficient by (MDA1).

In the ultraproduct let \(E_p\) denote the orthogonal
projection \(UT\) restricted to the singular space. To
justify that restriction, the first finitely many
coefficients of \(X\) tend to zero. Use the maximal
estimate just proved on the circle of radius \(1/2\).
All fixed Fourier coefficients of \(A_g^* X\), including
the negative coefficients, tend to zero uniformly for
bounded analytic \(g\) by Poisson averaging. Taking
\(g=F\) shows that \(U^l Ty\) is singular for each fixed
\(l\ge1\). For \(l=1\) this proves preservation by
\(UT\). For any \(g\) the same coefficient estimate at
\(-1\) shows that the low projection \(I-UT\) kills
\(M_g^*UTy\) in the limit, while the low space itself
is invariant under \(M_g^*\). Thus \(E_p\) is central.
The action of \(T\) vanishes off \(E_p\) and is unitary
on \(E_p\), since \(Ty\) has vanishing first slot and
the inverse on \(E_p\) is \(U\) by the case \(l=2\).

On \(E_p\) every vector has a bounded singular preimage
under \(T\). Hence (P7) and the packing statement apply
there. The proof of (P8)–(P9) gives the same derivative
model for the adjoints of all \(a(p)\), and (L1)–(L5)
apply without further change. In detail the image under
\(J:X\mapsto(X(0),X')\) is invariant under multiplication
of the derivative by \(\bar a\) by (P9), and by \(a\)
by (L2),(L5) using \(g=F\). The vector produced by the
latter construction has zero first slot, so is still
in \(E_p\). This proves normality on that space.
On its complement \(\pi(a(p))\) acts by
\(\overline{a(0)} I\), since \(a(t)-a(0)\) is divisible
by \(t\) with quotient of norm at most two. Commutation
with all adjoints follows from normality and the
intertwining argument in the proof of (VC3).

## 3. Application at unchanged gap

Assume \(S_z\le1\) at the fixed length and gap. Then
(MDA1) and (MDA3) hold for all
\[
       p=\gamma\,\alpha(z)^d\beta(w)^l,\qquad
       d,l\ge0,\quad d+l>0,\quad |\gamma|=1,                   \tag{MDA6}
\]
with arbitrary disk automorphisms. Pull back along the
automorphisms, transporting the boundary probabilities.
For ordinary coordinate powers apply [098, (16)] to the
two comparisons between
\(Z^{*nd}W^{*nl}y,\ Z^{*2nd}W^{*nl}y,\ Z^{*2nd}W^{*2nl}y\),
where \(Z=M_z,\ W=M_w\); omit an exponent zero.
All intermediate inputs are bounded and singular by
commutation. This proves (MDA1). Apply (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
to each nonzero exponent \(kd,kl\) with doubled target
order, and multiply the two identities for (MDA3).

Consequently, for every \(\varepsilon>0\), **one bound**
depending on \(\delta,m,\varepsilon\) works in
\[
       p(1-\beta_b(p) H_0)=F G,\qquad
          \|H_0\|_\infty\le1+\varepsilon,\quad
          \|G\|_\infty\le C_{\delta,m,\varepsilon},              \tag{MDA7}
\]
including all \(b\) and the moving exponents above.
The only parent is the original bidisk row.
All disk contractions of (MDA6) can be used in
(VC3)–(VC6) on regular weights and the indicated invariant
subspaces. Purity follows by transport to ordinary
monomials on spaces with equivalent Hardy norm.
Products of any fixed number of these tests are allowed.
The factor \(p\) on the left of (MDA7) has not been
removed. When \(\pi(p)\) is zero on a subspace, that
subspace gives no defect in (MDA1). No conclusion about
the undelayed full corona constant follows here.

