# A norming phase and its analytic powers in operator norm

26 December 2026. Pair case, **conditional on failure**. There is
no slice assumption in this note. The phase is that of the norming
measure in [045, Sections 2–4](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex).
Here we pass to a limit at each **individual** row before taking
any estimate on products of arbitrary second norm functions.
An error in variation of the measure alone would be insufficient
for several of the operator norms below.

Use the rows in [Stability](2026-12-26-stability-under-analytic-row-perturbations.md)
with two entries, with gap \(\delta-o(1)\), and the notation
\(M=\lambda^{-1},\ \epsilon=1/M,\ L=q(\lambda)\).
We can instead start at any rows with fixed gap and the two
constant-shift estimates used in [045]. In fact the constant
polydisk of shifts of radius \(c/L\) from (SAP1) has inverse
cost at most \(2M\) after decreasing \(c\). The construction in
[045] gives \(U\in A^2\) and \(F\wedge U=\epsilon\).
Here \(A=A(\mathbb D^2)\), and \(U\) is fixed throughout
the limit at this row. Use \(\Lambda=C_0 L\) with \(C_0\)
sufficiently large, depending on the gap.

## 1. Attainment in the analytic closure

Let \(D\in[1/4,C_\delta]\) be the distance of \(h_0\) from
the algebra on the torus, with \(U=h_0F+R_0\) as in [045].
Fix a norming complex measure \(\omega\mu\) annihilating
\(A\), with \(\mu\) a probability, \(|\omega|=1\),
\(\int h_0\omega\,d\mu=D\). Choose \(a_l\in A\) with
\(\|h_0-a_l\|_\infty\to D\). The norms here are on the torus.
Then
\[
  \|h_0-a_l-D\bar\omega\|_{L^2(\mu)}^2
       \le\|h_0-a_l\|_\infty^2-D^2\longrightarrow0 .
\]
The \(a_l\) are bounded uniformly. Along a subsequence they
converge almost everywhere for \(\mu\). Let \(a\) denote the
limit and put
\[
 h=\bar\omega,\quad V=(U-aF)/D=hF+R,\quad R=R_0/D,\quad
 T=(T_*-a)/D,\quad B=(T_* I-N)/D .
\]
Here \(T_*,N\) are the original derivatives in [045], independent
of \(a_l\). On \(\mathcal H=\overline A^{L^2(\mu)}\), every
bounded almost everywhere limit of uniformly bounded algebra
functions acts by a multiplier, by dominated convergence.
In particular \(V,T,B\) do so, while \(h\perp\mathcal H\).
All estimates in [045, (8)–(11)] with \(d=D\) hold in
\(L^\infty(\mu)\). Indeed the same algebraic formulas use \(a_l\)
and the fixed \(D\), with a uniformly bounded choice of \(a_l\),
and pass to the almost everywhere limit. We only use
\[
 \begin{split}
   &|h|=1,\quad\|R\|_\infty\le C\epsilon,\quad
          V=F(TI+B),\\
   &h^j F=F(TI+B)^j+E'_j,\qquad
             \|E'_j\|_\infty\le\epsilon\Lambda^{j+1},\\
   &h^{j+1}-(j+1)hT^j+jT^{j+1}=F X_{j+1}+E_{j+1},
       \qquad\|E_{j+1}\|_\infty\le\epsilon\Lambda^{j+2}.
                                                               \tag{NPO1}
 \end{split}
\]
Here \(X_{j+1}\) is a column of multipliers of the indicated
limit type and \(j\ge0\). The second line follows also by
iteration of \(hF=F(TI+B)-R\). The assertion is about this
law. It gives no continuous extremizer in the bidisk algebra.

## 2. Two operator identities

Let \(P\) be the projection onto \(\mathcal H\), \(Q=I-P\).
For \(j\ge0\) write \(C_j=Q M_{h^j}|_\mathcal H\) and
\(H_j x=P(\bar h^j\bar x)\) for \(x\in\mathcal H\), the latter
antilinear. Put \(J=H_0,\ C=C_1\). With \(M_T\) restricted to
\(\mathcal H\) we have
\[
 \begin{split}
 &C1=h,\quad C^*C1=1,\qquad
       \|C_j M_F\|\le\epsilon\Lambda^{j+1},\\
 &\|C M_T^j-C_{j+1}/(j+1)\|
                    \le\epsilon\Lambda^{j+2}/(j+1),\\
 &\|J M_T^j-H_j/(j+1)\|
                    \le\epsilon\Lambda^{j+2}/(j+1),\qquad
        J M_T^j=(M_T^*)^j J.                                   \tag{NPO2}
 \end{split}
\]
The row formula acts on the twofold sum. The first two lines
are projections of (NPO1). For the third multiply its last
identity by \(\bar h x y\), \(x,y\in\mathcal H\), and integrate.
Every multiplier term times \(\bar h x y\) integrates to zero
by approximation in \(L^2\) of the two factors, and by
bounded approximation of the multiplier. The error is bounded
by its supremum times \(\|x\|_2\|y\|_2\). This proves the
antilinear norm estimate. The intertwining follows by testing
the product \(T^j x y\). Also
\[
 \|H_j M_F\|\le C\epsilon\Lambda^{j+2}.
                                                               \tag{NPO3}
\]
Indeed \(\int h^j F x y=\int \bar h h^{j+1} F x y\)
and the second line of (NPO1) applies. In particular for
\(j=0\), \(\|M_F^*1\|\le C\epsilon\), directly by \(V=hF+R\).

There is a second expression not requiring scalar moments.
For any two bounded analytic multipliers \(a,b\) from the above
closure denote \(a_-=Q M_a|_{\mathcal H^\perp}\), and similarly
for \(b\). Set
\[
     \mathcal D_{ij}(a)=C_i P M_a Q C_j,\qquad
     A_j=P M_{h^j}|_\mathcal H .
\]
The following are exact identities
\[
 \begin{split}
 \mathcal D_{ij}(ab)&=\mathcal D_{ij}(a) M_b+
                                a_-\mathcal D_{ij}(b),\\
 \mathcal D_{ij}(a)&=C_i A_j M_a-a_- C_i A_j .
                                                               \tag{NPO4}
 \end{split}
\]
Use \(C_j M_b=b_- C_j\), \(P M_a C_j=A_j M_a-M_a A_j\)
and \(P+Q=I\). In particular the implementing operator is
bounded by one with no \(L\) loss. For a row entry \(f\)
we have
\[
       \|\mathcal D_{ij}(f)\|\le
                  3\epsilon\Lambda^{i+j+3}.                   \tag{NPO5}
\]
In fact \(C_i A_j M_f\) differs from \(Q M_{h^{i+j}f}|_\mathcal H\)
by at most \(\|C_j M_f\|\), and \(f_- C_i\) has norm at most
\(\|C_i M_f\|\). The same estimates work before passage to
the norming law on an arbitrary boundary probability, using
the continuous \(h=(h_0-a_l)/d\) with \(d\ge\|h_0-a_l\|_\infty\)
as in [045] in place of the exact phase. No unimodularity
is used for (NPO4)–(NPO5).

A caution about the moment identities is provided by the algebra
of disk functions with first derivative zero at zero. With Haar
measure, \(h(t)=t,\ T=0,\ F=(t^2,0)\), the operator equalities
in (NPO2) hold with zero errors. In particular \(C_j=0\)
for \(j\ge2\), and \(H_j=0\) for \(j\ge1\). Here \(F\) has
an interior zero and there is no inverse row \(V\) as above.
The example only checks the limits of the operator identities.

