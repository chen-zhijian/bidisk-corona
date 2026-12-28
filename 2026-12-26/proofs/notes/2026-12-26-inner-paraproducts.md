# Common solution operators for weights built from one arbitrary inner function

Working proof, 26 December 2026. We use (M1) of
[Model space energy](2026-12-26-model-space-energy.md) and (U4),
(U6)–(U9) of [Paraproduct weights](2026-12-26-paraproduct-weights.md).
The original row has fixed length \(m\) and closed-bidisk Euclidean
gap \(\delta\le |F|\le1\). The assertions concern **numerators** and
their corresponding ideals. The distinction from denominator weights
is explained in Section 5.

## 1. Statement

Let \(B=B(w)\) be any nonconstant inner function on the disk.
For each \(p\) there is one linear solution on product Hardy cycles,
depending on \(F,B\), with
\[
 \|\mathcal T_B h\|_W\le C_{m,\delta,p}\|h\|_W,\qquad
                \iota_F\mathcal T_B h=h,\qquad
 W=\int c_\lambda(z)\prod_{i=1}^{p_\lambda}
                       |B(w)-q_{\lambda i}(z)|^2\,d\gamma(\lambda).
                                                                  \tag{N1}
\]
The parameters satisfy \(0\le p_\lambda\le p,\ |q_{\lambda i}|\le1\),
and \(c_\lambda,\gamma\ge0\) as in (U2). There is no degree bound and
no restriction on critical values. In particular the same estimates
hold on the ideals \(\prod(B(w)-q_i(z))H^2(\mathbb D^2)\) if the
centers are strict analytic disk maps. Indeed multiplication by the
product converts the weighted norm to the ordinary norm and carries
cycles to cycles. Strictness makes the quotient by the product on its
range bounded for each test. The constant in (N1) does not require
a fixed margin of strictness.

We first prove a scalar estimate needed after grouping coefficients.
For \(E=K_B\) use the unitary correspondence between \(L^2(\mathbb T;E)\)
and \(L^2(\mathbb T)\) taking \(t^k e\) to \(B^k e\). For \(k\ge0\)
this identifies the two Hardy subspaces by the Wold decomposition.
The strictly negative halves correspond by conjugation, since
\(e\mapsto B\bar w\bar e\) is a conjugation of \(K_B\).
For any bounded scalar symbol \(L(w)\), multiplication becomes an
operator-valued Laurent multiplier \(\mathcal L\) in \(t\), with
coefficient matrices \(\mathcal L_{j-k}\) and norm at most
\(\|L\|_\infty\). One only needs this matrix description, which follows
from commutation with the bilateral shift. We must exploit the fact
that it arose from a **scalar** symbol.

## 2. Separated bands

Use \(N=2^n\), \(n\ge0\), and let \(h_n\in B^{4N}K_{B^{C_0 N}}\)
for any fixed positive integer \(C_0\). For \(v\in H^2\) put
\(v_{\le n}=P_{K_{B^N}}v\). We claim
\[
 \left|\int L \sum_n h_n\overline{v_{\le n}}\,dm\right|
 \le C\|L\|_\infty
          \left(\sum_n\|h_n\|_2^2\right)^{1/2}\|v\|_2.            \tag{N2}
\]
All sums may first be finite. Use the orthogonal splitting
\[
 v=\sum_{i\ge0}v_i,\qquad v_0\in K_B,\qquad
 v_i\in B^{2^{i-1}}K_{B^{2^{i-1}}}\quad(i\ge1),
\]
so \(v_{\le n}=\sum_{i\le n}v_i\).
Write \(M_i=2^i,\ g_i=B^{M_i}\bar v_i\in w H^2\) on the circle.
In fact \(g_i\in K_{B^{M_i}}\oplus\mathbb C B^{M_i}\), by projecting
onto \(B^{M_i} H^2\). Define analytic functions
\[
 f_n=B^{-N} h_n=B^N \psi_n,\qquad
 G_n=B^N\overline{v_{\le n}}
             =\sum_{i\le n}B^{N-M_i}g_i.
\]
The divisions denote removal of known inner factors.
The product in (N2) equals \(f_n G_n\), analytic with zero constant.

We use the shells
\[
       \Lambda_r=\{2^{-r-1}<1-|B|^2\le 2^{-r}\},\qquad r\ge0,
\]
and the measure \(d\lambda=\log(1/|w|^2)dA\), with normalized area.
Three estimates will enter. All constants are independent of \(B\).

### Estimate for the high factors

There is \(c>0\) such that
\[
 \int_{\Lambda_r}
   (|f_n'|^2+|\psi_n (B^N)'|^2)\,d\lambda
             \le C 2^{-c|r-n|}\|h_n\|_2^2.                       \tag{N3}
\]
For \(r\ge n\) use \(f_n\in K_{B^{(C_0+4)N}}\) and (M1) with
\(1-|B^{(C_0+4)N}|^2\le(C_0+4)2^{n-r}\), using the full energy
bound for nearby shells. For the other term use the following
consequence of the proof of (M2). For any inner \(\Theta\), the
restriction of \(|\Theta'|^2d\lambda\) to
\(1-|\Theta|^2\le\eta\) has Carleson norm \(\le C\eta\).
Indeed the boxes meeting this region have that bound on their tents,
and one takes maximal subarcs. This also extends (M1) to
\(K_\Theta\oplus\mathbb C\Theta\).

For \(r<n\), \(|B|^N\le\exp(-c_1 2^{n-r})\) on the shell.
Use \(f_n=B^{3N}f_n^0,\ \psi_n=B^{2N} f_n^0\) and the product rule,
keeping at least one factor \(B^N\) for decay and using the global
Carleson bound for \(|(B^N)'|^2d\lambda\) and ordinary derivative
energy for the rest. This proves (N3).

### An embedding estimate for the reflected low factors

If \(\mu\) has Carleson norm at most one and \(d\in\mathbb Z\),
\[
    \left(\sum_{n\ge0,\ n+d\ge0}
       \int_{\Lambda_{n+d}} |G_n|^2d\mu\right)^{1/2}
                  \le C(1+|d|)\|v\|_2 .                         \tag{N4}
\]
Indeed, denoting the Poisson mean at \(b\) by \(\mathbb E_b\),
\[
 |g_i(b)-B(b)^{M_i}\overline{v_i(b)}|
 \le 2(1-|B(b)|^{2M_i})^{1/3}
                       (\mathbb E_b |v_i|^{3/2})^{2/3}.
\]
Use Hölder and that the third moment of the difference of the inner
function from its value at \(b\) is at most twice its second moment.
The \(L^2(d\mu)\) norm of the last Poisson maximal expression is
\(\le C\|v_i\|_2\), by its nontangential maximal function and
Carleson embedding. Summing for \(i\le n\) after multiplication by
\(B^{N-M_i}\), the main term is \(B^N\overline{v_{\le n}}\) evaluated
as the product of the two values inside the disk. On \(\Lambda_r\)
the error is bounded by a sum with coefficients
\(C\min(1,2^{(i-r)/3})\).

In the main term replace \(v_{\le n}(b)\) by \(v(b)\) less its tail.
The \(v\) term uses disjointness of the shells for fixed \(d\).
For \(i>n\) the inner factor in \(v_i\) gives
\(\|v_i\|_{L^2(\Lambda_r,d\mu)}
    \le C\exp(-c_2 2^{i-r})\|v_i\|_2\).
With \(r=n+d\) both error sums are bounded by the discrete
\(\ell^1\)-\(\ell^2\) convolution inequality: the sums of the
coefficients over \(n-i\ge0\) or \(i-n>0\), respectively, are
\(\le C(1+|d|)\). This proves (N4).

### The derivative of the reflected low factors

The product rule gives
\[
 f_n G_n'=\psi_n (B^N)'G_n+\psi_n R_n,\qquad
 R_n=\sum_{i\le n}B^{2N-2M_i}\big(B^{M_i}g_i'-(B^{M_i})'g_i\big).
\]
We have
\[
                    \sum_n\int |R_n|^2d\lambda\le C\|v\|_2^2.   \tag{N5}
\]
For \(i=n\) use the full energy bound and global Carleson estimate.
For \(i<n\), split where \(1-|B|^2\) is at most
\(2^{-(n+i)/2}\) and its complement. On the first set (M1) in
the extended form and the restricted Carleson estimate used in
(N3) give an \(L^2(d\lambda)\) bound
\(C 2^{-c_3(n-i)}\|v_i\|_2\) for the summand, for some \(c_3>0\).
On the second set the factor \(B^{2N-2M_i}\) already gives
\(\exp(-c_4 2^{(n-i)/2})\), and the other factors use the unrestricted
bounds. Summable convolution proves (N5).

### Pairing

Take \(\|L\|_\infty\le1\) and let \(a=P_+\bar L\). The measure
\(|a'|^2d\lambda\) has absolute Carleson bound. To verify it, after
any disk automorphism the nonconstant analytic part of the transformed
boundary function is the transformed analytic part minus its constant.
Its squared norm is at most one. The Green argument for (M2) now gives
the claim. For analytic products of two \(H^2\) functions, the
derivative pairing against \(a\) holds by approximation and this
Carleson bound, as in the proof of (M1).

Use this pairing on \(f_n G_n\). For the terms with factors \(G_n\)
apply Cauchy–Schwarz on the shells \(r=n+d\) and in \(n\), using
(N3) and (N4) with a normalized multiple of \(|a'|^2d\lambda\).
The resulting constants \(C(1+|d|)2^{-c|d|/2}\) are summable. For
the terms \(\psi_n R_n\) use (N5) and
\(\sum_n\int|\psi_n|^2 |a'|^2d\lambda\le C\sum_n\|h_n\|_2^2\).
This proves (N2).

## 3. The grouped Fourier cutoff

In the \(t\)-model take a smooth \(\beta\) equal to 1 on
\((-\infty,1/16]\) and 0 on \([1/2,\infty)\), and use
\[
 (T h)_j=\sum_{k\ge0}\beta((j+1)/(k+1))\mathcal L_{j-k} h_k.
\]
As in (U4), the negative output is exactly that of multiplication
by \(L\), and the matrices used are strictly negative Fourier
coefficients of the multiplier. With \(S\) the bilateral or
unilateral \(t\)-shift as appropriate, and \(\Delta T=TS-ST\),
\[
        \|\Delta^s T h\|_2\le C_s\|L\|_\infty
                  \left(\sum_{k\ge0}(1+k)^{-2s}\|h_k\|^2\right)^{1/2}
                         \quad(s\ge0).                          \tag{N6}
\]
Here \(s\) is an integer and \(\Delta^0T=T\).

For \(s=0\), project onto nonnegative output, since the negative part
is already bounded. For each disjoint high block \(K\le k+1<2K\),
\(K\) dyadic, \(K\ge32\), take \(N=K/16\). On \(0\le j<N\)
the cutoff is 1. The sum of these low-output pairings is (N2) with
\(h_n\) the scalar image of the block and \(C_0=32\). For
\(j\ge N\) one has \(j+1\asymp K\) on the support. Such blocks
are bounded without a dimension factor: expand the smooth rescaled
amplitude on a fixed box in a Fourier series with summable absolute
coefficients. Each term is a scalar diagonal unitary on the input
and output of a compression of multiplication by \(\mathcal L\),
times its coefficient. Hard block endpoints are imposed by
orthogonal projections. Sum by bounded overlap of output blocks.
The finitely many small \(k\) need only the compression bound on
individual entries.

For \(s>0\) shift the output back by \(s\). The amplitude is the
\(s\)-th forward difference of
\(\beta((j+1+u)/(k+1+u))\) at zero with unit increment.
For \(k\) larger than a fixed multiple of \(s+1\) it is supported
where \(j+1\asymp k+1\), since a derivative of \(\beta\) occurs.
After multiplication by \((1+k)^s\) it has bounded derivatives in
the rescaled dyadic coordinates, by integrating the \(s\)-th
derivative over the unit cube. Use the same block Fourier expansion.
The remaining finitely many input indices are covered by the \(s=0\)
bound and expansion of the commutator. This proves (N6).

## 4. Applying the scalar decomposition to the bidisk

For fixed \(z\), the proof of (U6)–(U8) with shift length one is valid
on vector Hardy space. It uses the discrete Hardy inequality on the
sequence of coefficient **norms**. With (N6) it therefore gives
the estimate for \(T\) with any product of at most \(p\) weights
\(|t-q_i(z)|^2\). Under the unitary correspondence these weighted
norms are precisely the scalar norms with \(t=B(w)\).

To apply (U9), let \(L\) be any entry of the boundary bivector of
[036, Lemma 3]. The negative \(t\)-coefficients of its multiplier
are analytic in \(z\). Indeed for a negative \(z\)-index the Fourier
coefficient of \(L\) is analytic in \(w\). Its multiplication preserves
the scalar Hardy space in \(w\), so its strictly negative \(t\)-blocks
vanish by the unitary identification. This argument is valid weakly
by Fubini and then by density. Consequently \(T h\) is analytic in
\(z\) for product analytic \(h\). The difference \(Lh-T h\) is
analytic in \(w\) by the negative output identity. Formula (U9)
now gives (N1) after integration in \(z\) and over the mixture.
The finite number of exterior components may be handled separately.

## 5. What this proves about a graph

For a strict analytic \(q\), the estimate on the ideal
\((B(w)-q(z))H^2\) also yields exactness with uniform estimates in
all degrees of the **quotient Hardy norm**. Lift a quotient cycle by
a minimum-norm representative. Its differential belongs to the ideal
and is closed. Solve in the ideal, subtract that correction and solve
the resulting product cycle. Then pass to the quotient. The same
argument works with the indicated products of ideals.

The quotient by \(t-q(z)\) in grouped coordinates is given by
evaluation at \(t=q(z)\). Its quotient norm on a value \(v(z)\)
lies between \(\|(1-|q|^2)^{1/2}v\|_2\) and \(\|v\|_2\), by the
one-variable evaluation inequality and the constant lift. In
general this does **not** give the uniform ordinary \(H^2_z(E)\)
estimate needed for a bounded analytic matrix right inverse in
[021]. For \(q(z)=r z\) the quotient norm of the scalar \(z^n\)
is \((\sum_{j=0}^n r^{2j})^{-1/2}\) by minimizing on its monomial
diagonal. This can tend to zero. Thus no removal of the critical-value
condition for the **matrix inverse** in that note is claimed here.
Nor does (N1) by itself give an unrestricted reciprocal-weight result.

