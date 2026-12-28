# Graph products in both orientations

26 December 2026. Both tracks. Apply
[Two moving delays](2026-12-26-strict-gain-for-two-moving-delays.md)
inside two independent angular decompositions of
[Unions of graphs](2026-12-26-sharp-cost-on-unions-of-graphs.md).
All rows have the original length \(m\) and the full gap
\(\delta\le|F|\le1\) on the closed bidisk. Write \(A=A(\mathbb D^2)\).

For fixed positive integers \(d,b\), allow all closed ideals
\[
      I=\overline{\prod_{i=1}^d(z-f_i(w))
                       \prod_{j=1}^b(w-g_j(z)) A},             \tag{BOG1}
\]
with arbitrary disk algebra contractions \(f_i,g_j\).
There is no transversality or separation hypothesis, including
for repeated factors, overlaps, and constant boundary maps.
Denote their uniform residual and quadratic coefficients by
\(S^{\pm}_{d,b},B^{\pm}_{d,b}\), with the definitions of
[Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md).
Under failure of uniform division, with \(s=S_z\) and \(R_*\)
of (MDG1), we have
\[
  s\le S^{\pm}_{d,b}\le R_*,
          \qquad B_z^2\le (B^{\pm}_{d,b})^2\le 1-R_*^{-2}.       \tag{BOG2}
\]
Thus at \(s>1\),
\[
       \sup_{d,b} S^{\pm}_{d,b}
           \le\frac{s^2}{\sqrt{1+t_0^2}}<s^2 .
\]
Here the degree-free constant \(t_0\) is defined in (DG11) of
[Degree-independent gap](2026-12-26-a-degree-independent-gap-after-the-budget-limit.md).
The budget for each tolerance can still depend on \(d,b\).
At \(s=1\) the limiting coefficients are one and zero,
respectively. Uniform inversion gives zero for both.

## 1. A mixed product in the sequence algebra

Work first along an arbitrary sequence, with
\(\mathcal R=\ell^\infty(A)/\overline{F\ell^\infty(A^m)}\).
Allow general contractions \(f_i,g_j\in\ell^\infty(A)\)
depending on both variables. Write \(e^z_f,e^w_g\) for
the idempotents of (SGR3), for substitutions of \(z\) by
\(f\) and \(w\) by \(g\) in an extra variable. We prove
\[
       \left\|\prod_{i=1}^d e^z_{f_i}
                    \prod_{j=1}^b e^w_{g_j}\right\|_{\mathcal R}
                          \le R_* .                             \tag{BOG3}
\]
No uniform algebra estimate on the division cost at unbounded
ratios of the two delays is needed.

Let all scale indices be dyadic, starting at one, and put
\(r_1=0,\ r_n=n\) for \(n\ge2\). On the torus use
\[
    u_i=f_i/z,\qquad v_j=g_j/w,\qquad
    h(x)=\min(x,x^{-1})\ (x>0),\quad h(0)=0,\qquad
    a=\min_i|1-u_i|,\quad c=\min_j|1-v_j|.
\]
Use (SGR2) with averaging parameter \(J\), taking its
polynomials \(\Theta_n(u)\) in the first tuple and
\(\Lambda_k(v)\) in the second. Their total degrees are
bounded by \(M n,M k\) with \(M=2^{J-1}\max(d,b)\).
Each first polynomial is divisible by all the factors
\(1-u_i\) taken as a product, with the corresponding property
for the second tuple. We use
\[
 \begin{split}
     &\sum_n\Theta_n=\mathbf 1_{a>0},\quad
       \sum_n|\Theta_n|\le1+C_d/J,\quad
                        |\Theta_n|\le C_{J,d}h(na),\\
     &\sum_k\Lambda_k=\mathbf 1_{c>0},\quad
       \sum_k|\Lambda_k|\le1+C_b/J,\quad
                        |\Lambda_k|\le C_{J,b}h(kc).
 \end{split}                                                    \tag{BOG4}
\]
For a fixed integer \(L>M+1\) and slack \(\xi>0\), choose
by (MDG1)
\[
 \begin{split}
 q_{n,k}&\in z^{Ln}w^{Lk} A,\qquad
               \|q_{n,k}\|_\infty\le R_*+\xi,\\
 z^{r_n}w^{r_k}(1-q_{n,k})&=F G_{n,k},\qquad
               \sup_{n,k}\|G_{n,k}\|_\infty\le C_{L,\xi}.
 \end{split}                                                    \tag{BOG5}
\]
This includes indices one. Take \(q_{n,k}=0\) if **either**
index is large enough at the individual parent. Indeed each
sufficiently high single-coordinate power has an exact lift
with a fixed cost, by Section 1 of
[Power chains](2026-12-26-power-chains.md), and the remaining
monomial has norm one. This only changes the common cost by
a fixed bound. Define
\[
                   Q=\sum_{n,k}\Theta_n\Lambda_k q_{n,k}.
\]
It is a finite sum at each parent. The denominators are cleared
by the delays. Its algebra norm is at most
\((1+C_d/J)(1+C_b/J)(R_*+\xi)\). Its class is in each
substitution ideal of (SGR3). Indeed replace the indicated
\(f_i\) or \(g_j\) by a free third argument in the sum.
The cancellation and uniform bound hold on the tridisk, and
the result is zero on substituting the original coordinate.
On substituting the designated map it gives \(Q\), so using
the negative of the sum gives precisely the required difference.

## 2. Identity on the product ideal

Let \(D\) be the product of any one substitution difference for
each of the given maps, with bounded analytic inputs in three
variables. By (SGR4) in the two orientations, to arbitrary
uniform precision approximate \(D\) by
\[
      \sum_{n,k} D_n E_k,\qquad
       D_n\in z^{r_n} A,\quad E_k\in w^{r_k} A,\qquad
       |D_n|\le C h(na),\quad |E_k|\le C h(kc).                \tag{BOG6}
\]
The sums are finite at each parent. This applies the two
separate approximations to the two products and multiplies
them, using the bounded absolute sums. The constants may
depend on the input bounds and the fixed counts.

Choose a large fixed dyadic \(B\). Use a second array
\(p_{n,k}\) from (BOG5) with \(L'>(M+1)B\), slack one.
In (BOG6) insert \(p_{n,k}\) into each term. This changes
the sum by \(F\) times a bounded sequence of columns,
by factoring out \(z^{r_n}w^{r_k}\) and using the absolute
sum bound on the torus. Now there is the boundary identity
\[
 \begin{split}
  (1-Q)\sum_{n,k}D_n E_k p_{n,k}
    =\sum_{n,k,l,j}D_n E_k p_{n,k}
                  \Theta_l\Lambda_j(1-q_{l,j}).                \tag{BOG7}
 \end{split}
\]
When either distance is zero the products \(D_n E_k\)
vanish. Else use (BOG4). The right side converges absolutely
at every torus point.

For \(l\le B n,\ j\le B k\), the corresponding term is
\(F\) times the column
\[
       D_n E_k\,\frac{p_{n,k}}{z^{r_l}w^{r_j}}
                                  \Theta_l\Lambda_j G_{l,j}.
\]
Indeed \(L'n\ge r_l+Ml,\ L'k\ge r_j+Mj\), so this column
is analytic. The sum over this region is finite at each
parent and uniformly bounded by (BOG4)–(BOG6) on the torus.
The complement has uniform norm tending to zero as \(B\to\infty\)
for fixed masks and approximations. For \(l>B n\) sum all
\(k,j\) by their separate absolute bounds. For each ratio
\(A'=l/n>B\), the elementary bound
\[
              \sum_n h(na)h(A'na)
                         \le C(1+\log A')/A'
\]
follows by splitting at \(na=1/A',1\). The dyadic tail
is summable. For \(j>B k\) exchange the two orientations.
The constants here need only the norm bound \(R_*+1\) of
the second array, independent of its extra delay. The whole
complement is a difference of analytic functions, so the
torus bound suffices even when its individual terms are not
analytic.

Take the complement error to zero for each approximation
and then decrease its original error. The resulting assertion
in the quotient is \([(1-Q)D]=0\). Take the individual
differences representing the idempotents in (SGR3). The
product acts as identity on \([Q]\), since \([Q]\) is in
each substitution ideal, and \([Q]\) acts as identity on
the product by (BOG7). Hence the two are equal. Let
\(J\to\infty,\ \xi\downarrow0\) in the norm estimate to
obtain (BOG3).

## 3. Graph residuals

In (BOG1), every substitution idempotent is one by (SGR3)
and the disk inverse on the corresponding graph. Explicitly,
for a graph \(z=f_i(w)\) choose a bounded inverse \(U_i(w)\)
of the trace \(F(f_i(w),w)\). Then \(1-FU_i\) is one of the
differences for this substitution and represents one. Use
the same procedure for \(w=g_j(z)\). Take their product
\(D=1-FU\) by telescoping. We have \(D\in I\) by uniform
polynomial approximation with subtraction of the graph trace
for each factor, and \(U,D\) have bounds depending on the
fixed counts and disk constant. Meanwhile \([Q]=1\), and
the actual \(Q\) belongs to \(I\) by the two polynomial
products in (BOG4) with denominators cleared. Taking a bounded
sequence of columns \(V\) with \(E=1-Q-FV\) of arbitrarily
small norm now gives
\[
                      1-F(V+E U)=Q+E D\in I .
\]
For every positive slack this produces a bounded sequence
of columns with the required residual norm. If a uniform
budget at that slack failed, a sequence failing at budgets
tending to infinity would contradict this construction with
a smaller slack. This proves the upper estimate in (BOG2).
The instance \(f_i=g_j=0\) gives the lower bound by inclusion.
Apply (GR3) for the quadratic assertions.

The method uses the same norm \(R_*\) for all counts, but
neither the averaging parameter nor the column budgets are
uniform in those counts. In particular it does not settle
the unrestricted weighted approximation or exclude equality
under failure.
