# R594. Free delayed division and an annihilator variant

28 December 2026. Endpoint. Working proof. We test (DL11) without using a norming probability, so the low-frequency functional can respect an initial delay. All powers below are powers of \(t=z\) and the residual is in the enlarged cone.

## 1. General drift bound

Use the original row \(F\) of gap \(\delta\) and bound one, in the algebra class, with \(D>1\) as in R589. For any finite vector measure \(\mu\) annihilating \(\mathcal A_D\), any number \(h>0\), and \(\nu=(F\wedge\mu)/h\), let \(U=(\mu,\nu)\). Both measures annihilate \(\mathcal A_D\). At each dyadic \(N\) take \(J_N\) of R593 §1, and set \(T_N=K_N*(J_N\cdot\mu)\). For dyadic \(N_1\le N_2\),
\[
     \left|\int (T_{N_2}-T_{N_1})\,dm\right|
       \le C h\|U\|\big(1+\log(1+\log(N_2/N_1))\big)^q.         \tag{FD1}
\]
Indeed after normalizing \(\|U\|=1\), the proof of (DL11) through R593 §5 used only this bound, annihilation, and \(h\nu=F\wedge\mu\). It never used positivity of a law or any inverse of cost \(1/h\) there. The zero measure case is immediate. In particular letting \(h\) tend to zero gives the useful form
\[
   \boxed{\quad
   \left|\int(J_{N_2}-J_{N_1})\cdot d\mu\right|
     \le C\|F\wedge\mu\|\big(1+\log(1+\log(N_2/N_1))\big)^q .
   \quad}                                                        \tag{FD2}
\]
Here \(\|\cdot\|\) on measures denotes total variation. The left side is independent of \(h\) because the smoothing kernels have integral one, and \(h\|U\|\le h\|\mu\|+\|F\wedge\mu\|\). In particular the size of the undifferenced measure disappears. Equivalently one can run the entire argument on moments of \(\nu\) alone for the increments in (DL9)–(DL10), since the changing terms involve no other measure.

One consequence by duality is exact membership
\[
       J_{N_2}-J_{N_1}=P+\iota_F B,\qquad P\in\mathcal A_D^m,
           \quad B\in C(\mathbb T^2,\wedge^2\mathbb C^m),
\]
with \(\|B\|_\infty\) at most the right coefficient in (FD2) plus arbitrarily small slack. To justify the membership, first note that \(F(J_{N_2}-J_{N_1})\) is original. Thus the difference already belongs to that sum: take \(P=J_* F(J_{N_2}-J_{N_1})\) using any fixed algebra inverse \(J_*\), then \(B=J_*\wedge(J_{N_2}-J_{N_1}-P)\). The distance in the quotient of the continuous two-vector space by the closed subspace \(\{B:\iota_F B\in\mathcal A_D^m\}\) is the supremum against its annihilator. Any such dual functional factors through \(\iota_F B\) modulo \(\mathcal A_D^m\) with a bounded norm depending on this particular \(J_*\): for any analytic \(P\) one may use \(J_*\wedge(\iota_F B-P)\) as representative of the same class. Indeed their contractions differ by \(P-J_*FP\), which is analytic. Therefore Hahn–Banach extends the functional to the ambient column quotient, giving a measure \(\mu\) annihilating \(\mathcal A_D\), with pullback \(F\wedge\mu\) of precisely the original functional norm. Now (FD2) bounds the distance. Only the final bound needs to be uniform.

## 2. Free terminal residual

For \(0\le u<v\) integers let
\[
  K_{u,v}=\inf\{\|G\|_\infty:t^u=FG+t^v H,\quad
                         G\in\mathcal A_D^m,\ H\in\mathcal A_D\}.
\]
Then
\[
  \boxed{\qquad
      K_{u,v}\le C\big(1+\log(1+\log(1+v/(u+1)))\big)^q .
   \qquad}                                                        \tag{FD3}
\]
This applies uniformly to all original algebra rows without a degree restriction. It is enough to use the dual formula
\[
 K_{u,v}=\sup\{|\ell(t^u)|:\ell\in\mathcal A_D^*,\
         \ell(t^v\mathcal A_D)=0,\ \|\ell\circ M_F\|\le1\},
\]
where \(M_F\) is row multiplication on columns. The terminal ideal is closed by isometric multiplication. The induced map to the quotient is onto by an individual inverse and admits the usual quotient norm, equivalent for this fixed row to the given quotient norm. Hahn–Banach proves the formula.

Fix a test \(\ell\) and take any finite complex measure \(\sigma\) representing it. Represent \(\ell\circ M_F\) by a column of measures \(\xi\) of variation \(\le1\) by extension to continuous columns. Then
\[
             \mu=t^u(F\sigma-\xi)
\]
annihilates \(\mathcal A_D\), and \(\|F\wedge\mu\|=\|t^u F\wedge\xi\|\le1\). There is no assumption of a uniform bound for \(\sigma\) or for \(\mu\) itself. This is why removing that bound in (FD2) is helpful.

For \(u\ge1\) take \(N_1\) the largest dyadic \(\le u\); then \(t^u J_{N_1}\) is original, so \(\int J_{N_1}\cdot d\mu=0\). For \(u=0\) take \(N_1=1\) and the original \(J_0\) of R593 §6. By the determinant comparison used there,
\[
         \left|\int J_1\cdot d\mu\right|
                \le C\|F\wedge\mu\|\le C .
\]
Take \(N_2\) the least dyadic \(\ge v\). Since \(u+q_0 N_2\ge v\), the identity for \(FJ_{N_2}\) yields
\[
             \int J_{N_2}\cdot d\mu
                    =\ell(t^u)-\int t^u J_{N_2}\cdot d\xi .
\]
The last term is bounded by a fixed constant. Thus (FD2) gives (FD3) since \(N_2/N_1\le 8v/(u+1)\). The argument uses the terminal annihilation only on the original multiplier \(t^{u+q_0 N_2}H_{N_2}\), not on a product with a negative delay before the high factor has been inserted.

Any choice within unit slack in (FD3) has \(\|H\|\le1+\|G\|\) by the boundary identity. This is a free residual estimate. It does not give a fixed upper bound on the residual independently of \(v/(u+1)\). A test for continuation is to apply (FD2) to variable-length blocks with one common initial delay inside a block and a high terminal shift. Comparing adjacent such blocks involves products of the two long columns and the motion of the polynomial correction at the join.
