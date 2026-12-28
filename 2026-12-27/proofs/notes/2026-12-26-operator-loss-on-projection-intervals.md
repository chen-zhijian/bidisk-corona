# Operator loss on projection intervals

26 December 2026. Conditional on (19) and \(S_z\le1\),
in the notation of
[Pathwise energy](2026-12-26-pathwise-domination-of-adjoint-energy.md).
There are two components to the calculation. The first gives
contraction relative to any of the singular arrays of (PAE1).
The second uses the parent gap to show where a definite loss
has to occur.

## 1. Adjoint products and a square identity

Let \(r,Z\) obey (PAE1), and let \(g\) be a matrix over
the bidisk algebra of pointwise operator norm at most one.
Use arbitrary compatible finite dimensions, possibly moving.
In Wold notation put
\[
      A=A_g,\quad Y=M_g^*Z,\qquad
      H=P_-(A^* Z).
\]
Here \(H\) is extended anti-analytically in the disk, and
the projection is in the first variable. Then \(Y\) also
satisfies the array hypotheses. Its input prior to analytic
projection is \(g^*\bar r\), bounded in Euclidean norm by one.
The total squared adjoint error does not increase by
commutation of analytic adjoints and the matrix norm bound.

The following comparison has no lower constant assumption:
\[
       \boxed{\qquad
       \mathbb E\sup_{s\le v\le T}
           \left((A_v^Y-A_s^Y)-(A_v^Z-A_s^Z)\right)_+=o(1).
                   \qquad}                                      \tag{OLP1}
\]
Here \(A_s^Y,A_s^Z\) are the respective integrated derivative
energies. The use of \(A\) without superscript denotes the
matrix symbol.

For the more precise identity fix the grid of \(k\) equal
label intervals. Write \(b_j=B_{\sigma_{j/k}}\), \(b_0=0\),
\(b_k=\zeta\), \(Z_j=Z(b_j)\) for this calculation, and
likewise for the other functions. Use
\(\Delta_j Z=Z_j-Z_{j-1}\), and set
\[
            C_j=\Delta_j H-(A_j-A_{j-1})^* Z_{j-1}.
\]
Conditionally on the past at \(b_{j-1}\), this is the
increment of an anti-analytic martingale. We have
\[
 \begin{split}
   &\sum_{j=1}^k
     \mathbb E\|A_j^*\Delta_j Z-\Delta_j Y-C_j\|^2=o_k(1),\\
   &\lim_{k\to\infty}\limsup_{\rm tests}\mathbb E
    \max_{0\le i\le l\le k}
   \left|\sum_{i<j\le l}
     \big(\|A_j^*\Delta_j Z\|^2-\|\Delta_j Y\|^2-\|C_j\|^2\big)
                   \right|=0.                                  \tag{OLP2}
 \end{split}
\]
All limits with a subscript \(k\) in the error mean that
the grid is held fixed in the test limit. In particular
if \(A(b)A(b)^*\ge c^2 I\) at all centers including almost
every exit point, the sum of the two latter squares lies
between \(c^2\) and 1 times the corresponding increment
of \(A^Z\), up to errors tending to zero in the indicated
maximal first norm in the iterated limit.

### Proof

The estimate (P7) of
[Physical projections](2026-12-26-physical-projections.md)
gives, at each grid hit,
\[
             A_j^* Z_j=Y_j+H_j+o_{L^2}(1).                      \tag{OLP3}
\]
For clarity, the matrix version follows by inserting the
same scalar \(A_{Q_b}\) when pairing against any constant
unit vector in the input array. It commutes across \(A_g\)
and the conditional squared error on that constant is
summed over entries with total input norm one. In the
remaining pairing the \(F\)-adjoint error has its total
array norm, since \(G_b\) for the scalar filter is applied
diagonally. Thus the bound in (P7) uses precisely
\((\mathbb E_b\|Z\|^{3/2})^{2/3}\) and the Poisson integral
of the total pointwise error norm. Their squared means at
any hit are bounded by \(\|Z\|_2^2\) and the squared
adjoint error respectively by Jensen and the conditional
exit law. The endpoint is exact. Subtraction gives the
first line of (OLP2).

We give the maximal-sum detail, also useful below.
Let \(P_j\) be any analytic operator contraction on the
first disk, of compatible size, chosen measurably using
only the history through \(b_{j-1}\). It suffices to use
Borel polynomial choices, or bounded analytic ones with
jointly measurable boundary functions. If \(V\) is any
other array satisfying (PAE1) in the same test, then
\[
 \lim_{k\to\infty}\limsup_{\rm tests}
       \mathbb E\max_{i\le l}
       \left|\sum_{i<j\le l} C_j^* P_j(b_j)\Delta_j V\right|=0.
                                                                  \tag{OLP4}
\]
In fact the summands have conditional mean zero. After
freezing the history, the row defining the first factor
is analytic, as are the other factors, and the product
vanishes at the starting point of the increment. Use the
martingale property of analytic products. For the Hardy
boundary limit one may first restrict to bounded functions
on compact subdisks and then use the \(L^2\) maximal bounds
for \(H,V\) and Cauchy–Schwarz. For the term with \(Z_{j-1}\)
use its conditional constancy and boundedness of \(A,P_j\).
The product is integrable, and the same bounds justify
the conditional identity by truncating the earlier norms.

The sum of expected squared norms of \(C_j\) is bounded
in the fixed-grid limit by the first line of (OLP2) and
martingale isometry. In addition if \(h=1/k\), then
\[
 \begin{split}
    \mathbb E(\|C_j\|^2-16)_+
       +\mathbb E(\|\Delta_j V\|^2-4)_+&\le C h^2+o_k(1),\\
    \mathbb E\min(\|C_j\|^4,16^2)
       +\mathbb E\min(\|\Delta_j V\|^4,4^2)&\le C h^2+o_k(1).
 \end{split}
\]
Indeed replace the squared norms in first mean using the
first line of (OLP2), (PAE4), and the fourth moments in
(PAE6) for the replacing vector differences. The clipped
powers and the excess functions are Lipschitz in the squared
norms. One may therefore radially clip the two vectors at
4 and 2 in (OLP4) at total first-norm cost
\(O(k^{-1/2})+o_k(1)\), by Cauchy–Schwarz on the sum and
the first estimate. Recenter the products at the preceding
stop, costing at most the same error since the original
products were centered. The centered clipped terms have
sum of second moments \(O(1/k)+o_k(1)\) by the second
estimate. Apply Doob's inequality and take differences
of partial sums. This proves (OLP4).

Take \(P_j=I,\ V=Y\) to get the second line of (OLP2)
by expansion, using Cauchy–Schwarz on the first-line error.
Contraction gives the upper comparison on grid sums.
Both \(\sum\|\Delta_j Z\|^2\) and the corresponding sum
for \(Y\), over every subinterval of a fixed grid, equal
the increments of the respective clocks up to \(o_k(1)\)
in first mean by (PAE2). Use monotonicity of both clocks
and bound the increases across the two end segments using
(PAE2) and the grid for \(x\), with (LE2) at zero. This
gives (OLP1), first taking the test limit for each fixed
grid and then sending \(k\) to infinity.

## 2. A forced change in the original row

Take \(Z=X,\ g=F\), so \(Y=o(1)\) in Hardy norm. Each
\(A_j=A_F(b_j)\) has \(A_j A_j^*\ge c_\delta^2 I\) for a
fixed \(c_\delta>0\), by the disk corona bound at the
frozen first coordinate applied to the contraction
\(A_w(b_j)\). This holds also at the terminal point.
It follows from (OLP2) that
\[
   \liminf_{k\to\infty}\liminf_{\rm tests}
        \mathbb E\sum_j\|C_j\|^2\ge c_\delta^2.                  \tag{OLP5}
\]
More precisely each subinterval has the lower bound given
after (OLP2). Against **any** predictable analytic choices
\(P_j\) as in (OLP4) with fixed bound \(K\), write
\[
             e_j=(I-A_jP_j(b_j))\Delta_j X.
\]
For each fixed \(k\) the scalar
\((\Delta_j X)^* A_jP_j(b_j)\Delta_j X\)
has conditional expectation at the preceding stop of
first norm \(o_k(1)\), by the zero conditional expectation
in (OLP4) and the first line of (OLP2). Consequently
\[
 \begin{split}
  \mathbb E\sum_j\|e_j\|^2
      &=1+\mathbb E\sum_j\|A_jP_j(b_j)\Delta_j X\|^2+o_k(1),\\
  \lim_{k\to\infty}\limsup_{\rm tests}
       \mathbb E\max_{i\le l}
       \left(\frac{l-i}{k}-\sum_{i<j\le l}\|e_j\|^2\right)_+
      &=0.                                                      \tag{OLP6}
 \end{split}
\]
Use (OLP4) for the second line, and (PAE2),(LE2) for
the norms of \(\Delta_j X\). The operators \(P_j\) in
this obstruction do not have to be scalar bidisk multipliers.

For each preceding point \(a=b_{j-1}\) take a disk-algebra
column \(p_a(w)\) of norm at most \(K=K(m,\delta)\) with
\(F(a,w)p_a(w)=1\). Borel choices follow from compact
covers on which one inverse can be corrected by its scalar
pairing, using slack in the fixed bound. Take
\(P_j(z)=p_a(A_w(z))\). At the end of the segment
\(I-A_jP_j(b_j)\) is the evaluation at \(A_w(b_j)\)
of \((F(a,w)-F(b_j,w))p_a(w)\). Thus (OLP6) forces the
physical change
\[
 \boxed{\quad
 \liminf_{\rm tests}\mathbb E\int
      \sum_{j=1}^k\mathbf1_{\{(j-1)/k<U\le j/k\}}
         |F(b_j,w)-F(b_{j-1},w)|^2\,d\mu_\zeta(w)
                              \ \ge K^{-2}\qquad(k\text{ fixed}).
       \quad}                                                   \tag{OLP7}
\]
Indeed for the fixed history through \(b_j\) the squared
norm of \(e_j\) is at most the conditional integral at
the exit of
\[
     K^2|F(b_j,w)-F(b_{j-1},w)|^2 |V_{b_j}-V_{b_{j-1}}|^2
\]
by the Poisson bound on a Wold analytic function with
the coefficients and constant input frozen at the hit.
For \(b_k=\zeta\) use the fiber pairing directly, setting
\(V_{b_k}=1\). The finite span of \(X\) and approximation
in the separable algebra permit simultaneous choices of
the fiber pairings at the boundary, including the moving
coefficients. In first mean the squared wandering difference
can be replaced by the indicated interval event for every
fixed grid, by (OSF6), the bound on the row, and
Cauchy–Schwarz. At zero use \(\|X(0)\|=o(1)\).
The first line of (OLP6) proves (OLP7). On any fixed
sublist of the \(k\) intervals the same argument gives
the corresponding fraction of \(K^{-2}\).

For each individual test there is no assertion uniform
in \(k\) in (OLP7). The test limit must come first. The
row can vary with both the testing measure and the label.
Consequently (OLP7) is an obstruction to a small-change
argument, not a contradiction from continuity at a
single fixed boundary point.

