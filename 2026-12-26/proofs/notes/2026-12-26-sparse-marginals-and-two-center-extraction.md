# Sparse marginals and extraction at two moving centers

26 December 2026. Both tracks. The bounds below do **not**
assume \(S_z\le1\). The delay is for the parent with gap
\(\delta\) on the closed bidisk. All constants can depend on
this gap, the length and the indicated delay budget.

## 1. Positive-real analytic functions have cheap lifts at a small mean

Use \(A=A(\mathbb D^2)\) and
\(c_F(a)=\inf_{FY=a}\|Y\|_\infty\) over algebra columns.
Let \(U=\beta_b(z)=(z-b)/(1-\bar b z)\). Assume
\[
           \delta\le |F|\le1,\qquad c_F(U^N)\le B,\quad N\ge1 .
\]
In particular at \(b=0\) this last bound holds for all parents
of degree at most \(N\) in \(z\), with any other degree, by the
delayed estimate recalled in
[Changing a disk map](2026-12-26-small-changes-of-the-disk-map.md).
Choose \(0<\gamma<1\) as in (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Write
\[
            W_N(p)=(1+\log(1+Np))^\gamma .
\]
Under \(S_z\le1\) any fixed \(\gamma>0\) is allowed.

Suppose \(f\in A,\ \|f\|_\infty\le1\), and either
\(\Re f\ge0,\ \sup_w |f(b,w)|\le p\), or
\(\sup_w\int |f(\zeta,w)|P_b(\zeta)dm(\zeta)\le p\).
Then
\[
                 \boxed{\quad c_F(f)\le C_B W_N(p).\quad}       \tag{SME1}
\]
The proof actually needs only that every \(U\)-Taylor
coefficient of order below \(N\) has norm at most \(2p\).
For positive real part this follows by taking Fourier
coefficients of the real part on each disk section, with
constant term controlled separately. The other hypothesis
bounds the coefficients directly.

Indeed work in the \(U\) coordinate. By (CH2), for \(0\le k<N\)
one has \(c_F(U^k)\le C_B W_N(1/(k+1))\). For \(0<p\le1\)
take \(j=\min(N,\lfloor1/p\rfloor)\), use the first \(j\)
coefficients, and divide the remainder by \(U^j\). The quotient
has norm at most \(1+2jp\le3\) by the boundary bound. The
cost is at most
\[
   C_B\left(2p\sum_{k=0}^{j-1}W_N(1/(k+1))
              +3W_N(1/(j+1))\right)\le C'_B W_N(p).
\]
For the last comparison group \(k+1\) between \(2^{-l-1}j\)
and \(2^{-l}j\), of cardinality at most \(2^{-l}j\).
The logarithmic factor costs at most
\(C(1+l)^\gamma W_N(1/j)\), and either \(j=N\) or
\(1/j\le2p\). At \(p=0\) use the high power, and at \(p>1\)
use the cost at \(k=0\).

## 2. Arbitrary Borel sets, without an interval count

Work in \(H_\nu=\overline A^{L^2(\nu)}\), for any torus
probability \(\nu\), and let \(h\in H_\nu\).
Write \(e_h=\|M_F^*h\|\) and \(d\kappa=|h|^2d\nu\).
For every Borel set \(L\) on the first circle,
\[
 \boxed{\quad
    \kappa_z(L)\le C_B e_h\|h\|\, W_N(P_b m(L)).\quad}          \tag{SME2}
\]
Here \(P_b m(L)=\int_L P_b\,dm\).
Indeed for any analytic \(f\) in (SME1),
\(\left|\int f\,d\kappa\right|\le C_B e_h\|h\| W_N(p)\)
by testing with a lift times \(h\). For compact \(L\) choose
a smooth \(0\le v\le1\) equal to one on \(L\), with
\(p=\int vP_b\,dm\) arbitrarily close to \(P_b m(L)\).
Take a disk algebra \(J\) with \(\Re J=v\) on the circle
and \(J(b)=p\), and set \(f=J/(1+J)\).
Then \(|f|^2\le\Re f\le1,\ f(b)\le p\), and
\(\Re f\ge1/2\) on \(L\). Use (SME1) and regularity.
The same estimate for a probability \(\kappa\) holds with
\(e_h\|h\|\) replaced by its uniform dual error
\(\sup_{\|G\|_\infty\le1}|\int FG\,d\kappa|\).

For example, if \(\|h\|=1,\ e_h\to0\), any moving sets of
fixed positive \(\kappa_z\)-mass \(s_0\) require
\[
       N P_b m(L)\ \ge\
      \exp\big((s_0/(C_B e_h))^{1/\gamma}-1\big)-1.              \tag{SME3}
\]
This is a marginal statement in delay coordinates. It does not
control the number or location of atoms in a conditional law
given the other coordinate. For the conditional question see
[All levels](2026-12-26-all-level-nonconcentration.md) and
the improvement following (CH5), both using \(S_z\le1\).

## 3. Relative bounds on each rare pair

Use \((F-E)\mu\perp A^m,\ |E|\le\epsilon\), and set
\[
 V=\beta_c(w),\quad D=UV,\qquad
 \nu=\frac{P_b(z)P_c(w)\mu}{\int P_bP_c\,d\mu},\qquad
         h=M_D^*1\text{ on }H_\nu,\qquad t=\|h\|^2 .
\]
For **every** pair of centers with the stated delay and
**all** Borel side sets \(L,M\), write \(p=P_b m(L)\),
\(q=P_c m(M)\). Then
\[
 \boxed{\quad
 \sqrt{\nu(L\times M)}\le
       \sqrt{(1-t)(p+q)}
       +C_B \big(\epsilon\sqrt t\,W_N(p)\big)^{1/2}.\quad}       \tag{SME4}
\]
This follows from (SRB3)–(SRB4) of
[Sharp rectangles](2026-12-26-sharp-rectangle-bounds-for-product-ideals.md)
and (SME2) on \(h\). In particular, if \(Np=O(1)\),
\(\epsilon\to0\), and \(p+q\to0\), the rectangle has vanishing
**normalized** mass. There is no assumption about the delay
in the second variable, and no lower bound on the normalizer.
The same conclusion holds for \(p\) larger as long as
\(\epsilon W_N(p)\to0\).

## 4. The opposite moment condition on an enlargement

There is a stronger conclusion for \(p\to0\),
\(\epsilon\to0,\ \epsilon W_N(p)\to0\) along any sequence.
For arbitrary such \(L\) there are Borel \(L'\) with
\[
 \begin{gathered}
 P_b m(L')=o(1),\qquad \nu_z(L\setminus L')=o(1),\\
 \sup_{g\in A,\ \|g\|_\infty\le1}
 \left|\int_{\{z\in L'\}} V g\,d\nu\right|=o(1).                \tag{SME5}
 \end{gathered}
\]
One may include all of \(L\) by a further change of vanishing
mass. Thus the part extracted from a sparse first marginal
has the **second** slice moments, up to vanishing variation
error by (OL1) in
[Overlap](2026-12-26-overlap-with-positive-moment-laws.md)
after normalizing when that part has mass bounded below.
The second marginal of this part differs in variation from
its mass times \(P_c\,dm\) by \(o(1)\), also without a
lower bound on the mass by a subsequence argument.

To prove (SME5) approximate \(L\) by a compact subset up
to \(o(1)\) of \(\nu_z\), choose \(v,J\) as in Section 2
for that compact subset, and let \(p_0=J(b)\), choosing
\(p_0\le p+o(1/N)\) with error also \(o(1)\).
Choose integers \(j\to\infty\) so slowly that
\(2^{2j}p_0\to0,\ \epsilon W_N(2^{2j}p_0)\to0\);
this is possible by the logarithm in \(W_N\).
For \(j\le l\le 2j\) put
\[
           f_l=\frac{2^l J}{1+2^l J},\qquad
                 L_l=\{2^l|J|\ge1\}.
\]
The pointwise sum
\(\sum_{l=j}^{2j}|f_l-\mathbf1_{L_l}|\) is bounded by
an absolute constant, by the two geometric series and
\(\Re J\ge0\). Choose \(l\) with this individual error
\(O(1/j)\) in \(L^1(\nu_z)\). On \(L_l\),
\(\Re f_l\ge |f_l|^2\ge1/4\), and consequently
\(P_b m(L_l)\le4 f_l(b)\le4\cdot2^{2j}p_0\).

Write \(1=x+Uy+Dh\) in \(H_\nu\) with
\(x\in K_U,\ y\in K_V\) as in Section 1 of Sharp rectangles.
On \(L'=L_l\), the squared norm of \(x\) is \(o(1)\) by its
Poisson marginal. The squared norm there of \(h\) is also
\(o(1)\), by (SME1) applied to \(f_l\) and (SRB3), since
\(\Re f_l\ge1/4\) there. Thus
\(\|\mathbf1_{L'}(1-Uy)\|_2=o(1)\), and
\(\mathbf1_{L'}\nu\) differs from
\(\mathbf1_{L'} |y|^2\nu\) by \(o(1)\) in variation.
To replace the last indicator by \(f_l\), use also the
\(O(1/j)\) estimate on \(L'^c\). On that complement
\[
 \int_{L'^c}|f_l|^2|y|^2d\nu
 \le 3\int_{L'^c}|f_l|^2(1+|x|^2+|h|^2)d\nu=o(1).
\]
The three terms use respectively the indicator error,
the Poisson marginal and the same positive-real lift.
Cauchy–Schwarz now controls the first power.
Finally \(\int f_l Vg |y|^2d\nu=0\) by \(y\in K_V\).
This proves (SME5), with no exchange of a limit and a supremum
over the two centers. The result concerns the enlarged set,
not a general restriction inside that set.

No estimate here removes the growth when the delay is very
large relative to the inverse dual error. In particular (SME3)
does not contradict the known possible rate bounds on the
full inverse cost.
