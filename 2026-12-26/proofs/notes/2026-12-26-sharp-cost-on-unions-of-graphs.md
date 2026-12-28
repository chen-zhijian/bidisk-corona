# Sharp residual and weighted coefficients on finite unions of graphs

26 December 2026. **Unconditional**, with \(\delta\le|F|\le1\)
on the full closed bidisk, \(F\in A^{1\times m}\),
\(A=A(\mathbb D^2)\). Write \(s=S_z=S_w\).
For any fixed \(b\ge1\) take arbitrary disk algebra
contractions \(t_1(z),\ldots,t_b(z)\) and the closed ideals
\[
                  I=\overline{\big(\prod_{i=1}^b(w-t_i)\big)A}.
\]
No separation, degree, derivative or strict range condition is
imposed. Coincident graphs are allowed, with the **product**
ideal also in that case. Use the uniform residual and quadratic
definitions of [Graph residual, (GR3)](2026-12-26-graph-residual-and-slice-coefficient.md)
for the collection of all these pairs \((F,I)\). Then
\[
        \boxed{\qquad S_{\mathscr C_b}=s,\qquad
                          B_{\mathscr C_b}=B_z .\qquad}          \tag{SGR1}
\]
This removes the endpoint hypothesis of (AS8) and allows a
finite product. The budget for prescribed tolerance can depend
on \(b\). The equality concerns the limiting coefficients.
The upper bound holds for any subfamily. For the lower bound
one may use \(t_i=0\) for all \(i\), or a sequence with at least
one graph tending to zero locally uniformly, as detailed below.

## 1. Masks whose absolute sum is as close to one as desired

All indices \(n\ge1\) of scales are dyadic. Let
\(h(x)=\min(x,1/x),\ h(0)=0\). Write
\[
   \Phi_n(v)=\frac1n+\frac2n\sum_{l=1}^{n-1}(1-l/n)v^l,
   \qquad \theta_n=\Phi_n-\Phi_{2n}.
\]
Use (DL5) of [Distance localization](2026-12-26-localization-at-the-distance-to-a-graph.md),
which is a polynomial estimate independent of the endpoint.
Thus for \(|v|\le1,\ d=|1-v|\),
\[
  0\le\Re\Phi_n\le1,\quad \Re\theta_n\ge0,\qquad
  |\Phi_n|\le C/(nd),\qquad
  |\Im\Phi_n|+|\theta_n|\le C h(nd).
\]
These follow also from the boundary real part
\(|n^{-1}\sum_{0\le l<n}v^l|^2\) of \(\Phi_n\), the differences
of its coefficients and \(\Phi_n(1)=1\).

Take \(J\ge1\), put
\[
     Y_n(v)=J^{-1}\sum_{j=0}^{J-1}\big(1-\Phi_{2^j n}(v)\big),
       \qquad Y_{1/2}=0,\qquad A_n=Y_n-Y_{n/2}.
\]
The first difference is special. For \(n\ge2\),
\(A_n=(\Phi_{n/2}-\Phi_{2^{J-1}n})/J\).
Thus \(\Re A_n\ge0,\ 0\le\Re Y_n\le1,\ |\Im Y_n|\le C/J\).
Moreover
\[
      \sum_n|\Im A_n(v)|\le C/J,\qquad
      \sum_n|A_n(v)|\le1+C/J .
\]
For the first term use \(\sum_k|\Im\Phi_k(v)|\le C\).
For \(J=1,n=1\), \(A_1=0\), which is harmless.

For \(|v_i|\le1,\ d=\min_i|1-v_i|\), put
\[
            Z_n=\prod_{i=1}^b Y_n(v_i),\qquad
            \Theta_n=Z_n-Z_{n/2}.
\]
Then
\[
 \begin{gathered}
      \deg_{\rm total}\Theta_n\le b\,2^{J-1}n,\qquad
      \Theta_n\in\big(\prod_i(1-v_i)\big)\mathbb C[v_1,\ldots,v_b],
       \qquad \sum_n\Theta_n=\mathbf1_{d>0},\\
      |\Theta_n|\le C_{J,b}h(nd),\qquad
      \boxed{\ \sum_n|\Theta_n|\le1+C_b/J.\ }                  \tag{SGR2}
 \end{gathered}
\]
For \(nd\le1\) use the factor attaining the minimum, with
\(|1-\Phi_k(v)|\le C k|1-v|\) by the coefficient formula.
For \(nd>1,\ n\ge2\) expand the product difference and use
the bound on each \(A_n\) from the decay of \(\Phi\).
If \(n=1\), \(d\le2\) suffices. The sum follows by limits.
For the last bound compare the product increment to
\(\prod_i\Re Y_n(v_i)-\prod_i\Re Y_{n/2}(v_i)\).
These real increments are nonnegative with sum at most one.
In their telescoping expansions the replacement error is
at most
\[
           C_b\sum_i\big(|\Im A_n(v_i)|+J^{-1}|A_n(v_i)|\big).
\]
Indeed in a term with a single difference \(A_n\) all the
other factors are \(Y_n,Y_{n/2}\) with bounded norm and
imaginary part \(O(1/J)\). Sum to get (SGR2). No factor
depending on the total number of angular scales remains.

## 2. A uniform algebraic assertion for arbitrary substitutions

Take any sequence of parents and of contractions
\(a_i(z,w)\in A\) for \(1\le i\le b\), **allowing dependence
on \(w\)**. Work in the Banach algebra
\[
         \mathcal R=\ell^\infty(A)/
                    \overline{F\ell^\infty(A^m)}
\]
of [Power chains](2026-12-26-power-chains.md).
For a single \(a\), let \(\mathcal J_a\) consist of all classes
\[
                 [H(z,w,w)-H(z,w,a(z,w))],
          \qquad H\in\ell^\infty(A(\mathbb D^3)).
\]
This is an ideal because multiplication by a bounded function
of \(z,w\) preserves the form. We prove
\[
 \boxed{\quad
    \mathcal J_a=e_a\mathcal R,\qquad e_a^2=e_a,\qquad
    \left\|\prod_{i=1}^b e_{a_i}\right\|_{\mathcal R}\le s .
       \quad}                                                  \tag{SGR3}
\]
In particular the ideals are already closed. For \(a=r w\)
with \(0\le r<1\) possibly moving, the distance is \(1-r\).
The quotient assertion is not an assertion about the closed
principal ideal \(\overline{(w-a)A}\) in each individual algebra.

Here is a proof. Put \(v_i=a_i(z,w)/w\) on the torus,
and \(D=\prod_i (H_{i,w}-H_{i,a_i})\) for any such bounded
\(H_i\). Denote the two evaluations as in the definition of
\(\mathcal J\). To any prescribed uniform accuracy use (AS1)
of [Angular sum](2026-12-26-angular-sum-on-any-analytic-graph.md)
for each difference. In that formula the original variables
\(z,w\) are just parameters before evaluating the third
variable at \(w,a_i\). All cancellations giving a factor
\(w^n\) therefore remain valid. Expand the product, grouping
by the largest index as in (RR2) of
[Relative radial approximation](2026-12-26-relative-radial-approximation.md).
We obtain a finite sum for each parent,
\[
       D\simeq\sum_n D_n,\quad D_n\in w^{r_n}A,\quad
       |D_n|\le C h(nd),\quad d=\min_i|w-a_i|,\qquad
       r_1=0,\ r_n=n\quad(n\ge2).                               \tag{SGR4}
\]
Indeed when \(nd\le1\) sum the entire array up to \(n\)
for the factor realizing the minimum, and otherwise bound
a factor realizing the maximal index. Constants include the
bounds of the \(H_i\). The number of terms can depend on
the sequence index and the approximation accuracy.

Fix \(J\), and let \(M=b\,2^{J-1}\). For any fixed integer
\(K>M+1\) and \(\xi>0\), use (11) in \(w\) to choose
\[
       q_n\in w^{Kn} A,\quad \|q_n\|_\infty\le s+\xi,\qquad
       w^{r_n}(1-q_n)=F G_n,\quad \sup_n\|G_n\|_\infty\le C_{K,\xi}.
\]
Use exponents \(r_n,r_n+Kn\). For all sufficiently large \(n\)
at each individual parent choose \(q_n=0\), increasing the
common bound if needed. Indeed \(w^n\) has a lift of uniformly
bounded cost eventually, as proved in Section 1 of Power chains.
Set
\[
               Q=\sum_n \Theta_n(v_1,\ldots,v_b)\,q_n .
\]
This is finite at each parent and analytic by cancellation.
Its norm is at most \((1+C_b/J)(s+\xi)\). The class belongs
to each \(\mathcal J_{a_i}\). To see this, replace \(a_i\)
in the formula by a free third variable. The polynomial
cancellations still hold and (SGR2) bounds the tridisk norm.
The new function is zero on substitution of \(w\) and gives
\(Q\) on substitution of \(a_i\). Use its negative if necessary.

We show
\[
                           [(1-Q)D]=0.                          \tag{SGR5}
\]
Choose a large fixed dyadic \(B\). For (SGR4) take a second
array \(p_n\) by (11) in the same way as \(q_n\) but with
delay \(K'n,\ K'>(M+1)B\), slack one. Replacing \(D_n\)
by \(D_n p_n\) changes the sum by \(F\) times a column
of uniformly bounded norm by \(\sum |D_n|\le C\) and
the lift at \(r_n\). Now on the torus
\[
        (1-Q)\sum_n D_n p_n
              =\sum_{n,l}D_n p_n\Theta_l(v)(1-q_l).
\]
At \(d=0\) the original terms \(D_n\) vanish. Elsewhere
the equality uses (SGR2). For \(l\le B n\), each summand
on the right is \(F\) times
\(D_n(p_n/w^{r_l})\Theta_l(v)G_l\). The column is analytic
since \(K'n\ge r_l+Ml\); their sum has a common bound by
the two pointwise absolute sums. This partial double sum
is finite. The rest has uniform norm bounded by
\[
                 C_{J,b}\sum_{\substack{a>B\\a\ {\rm dyadic}}}
                          (1+\log a)/a ,
\]
up to the fixed bounds of the inputs and slack. Indeed for
each ratio \(a=l/n\), sum \(h(nd)h(and)\) by splitting at
\(nd=1/a,1\). This tail is the difference of algebra functions.
Individual tail summands need not be analytic separately.
Let the uniform approximation error in (SGR4) go to zero and
then \(B\to\infty\), with no need to bound the lift uniformly
in \(B\). This proves (SGR5).

For one map (SGR5) says \([Q]\) is the identity of the ideal
\(\mathcal J_a\), proving the first assertions in (SGR3).
It is unique, hence independent of all choices. For several
maps \([Q]\) belongs to each ideal and acts as identity on
\(\prod_i e_{a_i}\), by using representatives of those
idempotents for the factors in (SGR5). Thus
\([Q]=\prod_i e_{a_i}\). Let \(\xi\downarrow0,\ J\to\infty\)
to obtain the norm in (SGR3). At no point is \(s\le1\) used.

## 3. Exact graph constraints and the sharp coefficient

Now set \(a_i=t_i(z)\). Take disk inverses \(U_i(z)\) of
\(F(z,t_i(z))\) of uniformly bounded norm. Then \(1-FU_i\)
is a difference in \(\mathcal J_{a_i}\) by using
\(H_i(z,w,v)=1-F(z,v)U_i(z)\). Thus \(e_{a_i}=1\) and
\[
               [Q]=1,\qquad Q\in \big(\prod_i(w-t_i)\big)A
                        \quad\text{at every parent}.
\]
The second inclusion is exact by the polynomial factors in
(SGR2) and the delay. This even handles repeated factors.
Write \(1-FU=D=\prod_i(1-FU_i)\) by telescoping, with common
bound \(C_b'\) on \(U,D\). Here \(D\in I\), since a function
vanishing on a single graph is a uniform limit of multiples
of \(w-t_i\) by subtracting the graph trace from polynomial
approximants. Given \(\eta>0\), take a bounded sequence of
columns \(V\) with \(E=1-Q-FV,\ \|E\|_\infty\le\eta\).
Then
\[
               1-F(V+EU)=Q+E D\in I,\qquad
        \|Q+E D\|_\infty\le(1+C_b/J)(s+\xi)+C_b'\eta .           \tag{SGR6}
\]
All slacks can be made arbitrarily small. This works for
**every** sequence. If a common budget for one prescribed
slack failed, take a sequence failing at budgets \(1,2,\ldots\).
The bounded sequence in (SGR6) with a smaller slack contradicts
those failures. This proves the uniform upper bound in (SGR1).

For the lower bound take all \(t_i=0\), so the ideal imposes
the slice condition. More generally suppose every fixed row
can be paired with a sequence of lists having one graph
tending locally uniformly to zero. Any common bound on
columns and residuals for this collection passes by Montel
to a bounded analytic column with the same bounds and
\(F(z,0)G(z,0)=1\). Dilate and correct that slice by an
individual algebra inverse as in Section 3 of Graph residual,
with arbitrarily small uniform slack. Thus \(s\) is still
a lower bound. In particular all \(w=z^h\) with arbitrary
unbounded exponents already suffice.

Finally (GR3) gives the quadratic equality under failure
since the parent family contains all rows. With uniform
inversion both constants are zero. This completes (SGR1).
In particular a fixed product of any number of graph factors
has the same worst limiting coefficient. The order of the
supremum over the number of factors and the budget limit
has not been exchanged.

## 4. A numerical check of the averaging operation

For a single variable, changing the initial offset in the
average amounts to using
\((\Phi_{\max(1,n/2^{J-1})}-\Phi_{2n})/J\) at index \(n\),
i.e. averaging shifted \(\theta\)'s with zero padding on the
left. This tests the same telescoping bound. On a grid of
circle and disk points including geometric distances to one,
the largest partial sums of absolute values through 90 scales
for \(J=1,2,4,8,16,32\) were respectively about
\(1.803,1.688,1.494,1.282,1.143,1.072\). The proof uses
the coefficient bounds, not these numerical values.

