# Many rotations of one tiny quadratic graph

26 December 2026. Working proof. A test for full uniform inversion,
including a restriction on the shapes and sizes of the centers.
It concerns arbitrary probabilities, not the moment constraint
defining \(B_z\). See [the narrow peaks note](2026-12-26-narrow-peaks-and-large-degree.md)
for notation and the minimax implication.

Fix either sign \(\sigma\in\{1,-1\}\), a number \(0<\gamma<1/2\)
and **any** infinite subset \(E\) of the unit circle. Consider
probability densities proportional to
\[
    W=\prod_{l=1}^{L}|w-r u_l z(1+\gamma v_l z)|^{2\sigma},
       \qquad |u_l|=1,\quad v_l\in E,\quad 0<r<1/(1+\gamma).
                                                                  \tag{TG1}
\]
The scale \(r\) is common to all factors. At any fixed \(F,K\)
the supremum of \(b_K\) over all probabilities equals the supremum
on (TG1), even when \(r\) is restricted to an arbitrary given
positive sequence tending to zero. The number \(L\) is unbounded.
In particular the result holds with \(\gamma\) arbitrarily small
and \(E\) in an arbitrarily short arc. Each graph is univalent on
the closed disk, since the difference quotient of
\(z+\gamma v z^2\) has modulus at least \(1-2\gamma\).

## 1. Producing laws with restricted logarithmic frequencies

Fix a strictly positive continuous density \(p\) of integral one.
Choose \(C\) with \(C\min p>1\) and an integer \(s\) so large that
\[
        T_s(1/2)> C\max p,\qquad
        T_s(x)=\sum_{j=0}^s\binom{s}{j}^2 x^{2j}.
\]
This is possible by the term \(s^2/4\). There is a continuous
\(0<Q<1/2\) with \(T_s(Q)=Cp\) by strict monotonicity.
Approximate \(Q\) uniformly by real trigonometric polynomials \(Q_n\)
of coordinate degrees \(\ell_n=o(n)\) with \(0<Q_n<1/2\).
Use
\[
       v=z^{3n}\overline w^{2n},\qquad
       W_n=|1-vQ_n|^{2s}/C .
\]
Its nonoscillating part is \(p_n=T_s(Q_n)/C\to p\) uniformly.
The remaining frequencies have both magnitudes at least \(n\)
and opposite signs for all sufficiently large \(n\), by expanding
the power and using \(2s\ell_n=o(n)\). Thus \(W_n\,dm_2\)
converges weakly to \(p\,dm_2\). Also the densities are bounded
above and below by fixed positive numbers depending on \(p,s,C\).

For the normalized tests \(\nu_n\) proportional to \(W_n\,dm_2\),
\[
                  b_K(F,\nu_n)\longrightarrow b_K(F,p\,dm_2).
                                                                  \tag{TG2}
\]
To check the lower limit take near minimizers \(G_n\) on the relevant
subsequence. They are bounded in ordinary \(H^2\), so one can assume
\(G_n\to g\) weakly there. For each fixed trigonometric polynomial
test, the moving part \(G_n(W_n-p_n)\) integrates against it to zero
for all large \(n\), since every shifted frequency still has one
large positive entry. The remaining product \(G_n p_n\) has weak
limit \(gp\). Uniform variation bounds and polynomial density now
give \(G_n\nu_n\rightharpoonup gp\,dm_2\). Apply Cauchy-Schwarz
as in (NP2) for the residual and norm. The other direction follows
as there by using a fixed competitor with slack.

Up to an additive constant, \(\log W_n\) lies in the uniform
closure of real parts of linear combinations of
\[
              z^a\overline w^b,\qquad 1\le b\le a\le2b.
                                                                  \tag{TG3}
\]
Indeed use the uniformly convergent logarithm series in \(vQ_n\).
At power \(j\ge1\) we have \(|a-3nj|,|b-2nj|\le j\ell_n\),
which gives (TG3) for sufficiently large \(n\), simultaneously for
all \(j\).

## 2. Synthesizing the logarithm with a single scale

For a fixed \(b\ge1\), the functions
\[
                  [z(1+\gamma v z)]^b,\qquad v\in E
\]
span the monomials from \(z^b\) through \(z^{2b}\). Choose \(b+1\)
distinct \(v\)'s and use the Vandermonde determinant on \(1,v,\ldots,v^b\)
and the nonzero binomial coefficients. Consequently a fixed finite
target from (TG3) is a finite sum of terms
\(2\operatorname{Re}(c [z(1+\gamma v z)\overline w]^b)\).

Put \(h=z(1+\gamma v z)\overline w\). For \(|u|=1\) a block of
\(b\) factors of (TG1), with phases \(u\omega\) for \(\omega^b=1\),
has logarithm
\[
       2\sigma\log|1-r^b u^b h^b|
       =-2\sigma r^b\operatorname{Re}(u^b h^b)
                              +O_{b,\gamma}(r^{2b}).
\]
For \(c\ne0\) choose \(-\sigma u^b=c/|c|\) and repeat the block
\(\lfloor |c|/r^b\rfloor\) times. The total uniform error is
\(O_{b,c,\gamma}(r^b)\). Summing first over the fixed finite list
and then sending \(r\to0\) gives the desired approximation, using
only one sign and scale. There is no claim of good conditioning
of the Vandermonde system or a bound on the number of factors.
If distinct pairs of parameters are desired, one may perturb the
phases \(u_l\) slightly for a fixed finite product.

Thus, for fixed \(n\), the normalized (TG1) can approximate the
normalized \(W_n\) to arbitrary uniform relative accuracy, using
an arbitrarily small allowed \(r\). By comparison as in (NP2),
then (TG2), and finally smoothing general probabilities, the
supremum identity follows. The order of limits matters. This
does not show that a fixed list of graphs of arbitrarily small
radii is difficult.

A uniform \(b_K\le b_0<1\) on (TG1) for one budget, all choices
of the graph count and all parent rows is therefore equivalent
to full uniform corona inversion, by the minimax argument in
Section 2 of the narrow peaks note. The converse uses a genuine
inverse. In particular separate estimates for one graph, iterated
with a fixed loss per graph, are insufficient.
