# Higher integrability and arbitrary positive powers in the base estimate

26 December 2026. Working proof, with the operator (U4) and
the weighted Hilbert estimate (U8) of
[Paraproduct weights](2026-12-26-paraproduct-weights.md).
Throughout \(F\) is a row of length \(m\) of bidisk algebra
functions with \(\delta\le |F|\le1\) on the closed bidisk,
\(D=\iota_F\), and circle measures have mass one.

## 1. Claim

For any \(1<p<\infty,\ l\ge0,\ A<\infty\), the **same** product
solution (U9) has all-degree bounds
\[
             \|\mathcal T h\|_{L^p(W)}\le C(m,\delta,p,l,A)
                        \|h\|_{L^p(W)},\qquad D\mathcal T h=h
                        \quad(Dh=0),                            \tag{LP1}
\]
for analytic product \(H^p\) cycles, where
\[
   W(z,w)=\int c_\lambda(z)
       \prod_{i=1}^{l_\lambda}|1-\alpha_{\lambda i}(z)
                         w^{e_{\lambda i}}|^{a_{\lambda i}}
                                      \,d\gamma(\lambda).       \tag{LP2}
\]
The orders are arbitrary positive integers, \(l_\lambda\le l\),
\(0\le a_{\lambda i}\le A,\ |\alpha_{\lambda i}|\le1\),
\(c_\lambda\ge0\), and measurable mixtures with positive measures
are allowed, with the usual integrability convention. No analytic
dependence of these parameters is used. In applications with
individual upper and positive lower bounds the analytic closure
is product \(H^p\) as a set. The norm estimate also holds for
almost every fixed \(z\) with respect to the corresponding
conditional weight. In particular the unweighted operator acts
pointwise in \(z\) with a uniform bound on such fibers.

## 2. The scalar operator on unweighted \(L^p\)

Recall \(B\in L^\infty(\mathbb T)\) and
\[
       (T_B h)_j=\sum_{k\ge0}\beta((j+1)/(k+1))B_{j-k}h_k,
                        \quad j\in\mathbb Z .
\]
The smooth cutoff is one on \((-\infty,0]\) and zero on
\([1/2,\infty)\). We show
\[
                 \|T_B h\|_p\le C_p\|B\|_\infty\|h\|_p
                                  \quad(h\in H^p).              \tag{LP3}
\]
The negative output equals the negative Riesz projection of
\(Bh\). For nonnegative output extend the cutoff smoothly to a
function \(\gamma_0\) supported in \((-1,1)\), unchanged on
the nonnegative half-axis and zero from \(1/2\) on. Use the
extended matrix on all outputs, with input zeroed for \(k<0\),
and project back onto nonnegative outputs at the end.

The extended matrix has \(L^2\) bound \(C\|B\|_\infty\) by the
elementary frequency estimate in Section 2 of (U4)–(U5).
Indeed \(|j+1|\le k+1\) and
\((k+1)/2\le k-j\le2(k+1)\) on the support. Here and below
one can take a smooth partition of \(k+1\) into dyadic annuli
\(k+1\asymp N,\ N=1,2,4,\ldots\), with bounded overlap.

For clarity, this operator has a Calderón-Zygmund kernel with
uniform constants. In angular coordinates the \(N\)-piece has
kernel
\[
 K_N(x,y)=\int B(u)\sum_{j,k} m_N(j,k)
           e^{ij(x-u)-ik(y-u)}\,dm(u),
\]
where \(m_N\) is the cut off symbol just described. The two-index
Fourier sum is bounded by
\[
   C_M N^2(1+N|x-u|_{\mathbb T})^{-M}
           (1+N|y-u|_{\mathbb T})^{-M}.
\]
The same estimates for first angular derivatives cost one
additional factor \(N\). These follow by finite differences in
each index, since the symbol has a smooth extension with the
order-\(a,b\) derivatives \(O_{a,b}(N^{-a-b})\) in a box of
side \(O(N)\). Thus the kernel and its two first derivatives
are bounded by
\[
    C_M\|B\|_\infty N^{1+j}(1+N|x-y|_{\mathbb T})^{-M},
                            \quad j=0,1,
\]
respectively. Summing gives the size and first derivative
bounds \(C\|B\|_\infty |x-y|_{\mathbb T}^{-1-j}\) off the
diagonal. The sum acts by that kernel on disjoint compact
supports: partial sums converge strongly in \(L^2\) by the
input frequency bound for the tails and converge uniformly
off the diagonal as kernels. The ordinary Calderón-Zygmund
theorem on the circle and boundedness of the Riesz projection
give (LP3). No weighted singular integral theorem is being used.

## 3. Interpolation in the power and the exponent

Fix finitely many factors \(u_i=1-\alpha_i w^{e_i}\).
First suppose \(|\alpha_i|<1\). The bound (U8) gives
\[
       \| f T_B(f^{-1}h)\|_2
              \le C_{l,M}\|B\|_\infty\|h\|_2,\qquad
          f=\prod u_i^{b_i},\quad b_i\in\{0,1,\ldots,M\}.       \tag{LP4}
\]
One may interpolate any one \(b_i\) between 0 and \(M\) by
the three-lines theorem applied to scalar pairings. Use the
right half-plane logarithm of \(u_i\). The imaginary powers
on both sides cost together at most \(\exp(\pi M|\Im s|)\)
at strip parameter \(s\); a Gaussian factor \(\exp(s^2)\)
absorbs this, uniformly in the orders and centers. The input
remains analytic in the disk. Iteration proves (LP4) on the
entire real box \(0\le b_i\le M\).

For \(p\ne2\) choose \(1<r<\infty\) farther from two on the
same side, and \(0<\theta<1\) with
\(1/p=(1-\theta)/r+\theta/2\). Take
\(b_i=a_i/(p\theta)\), increasing \(M\) to a fixed integer
large enough. Interpolate on the strip the operators
\[
               f^s T_B f^{-s} P_+,
\]
where \(P_+\) is the input Riesz projection onto \(H^r\) or
\(H^2\). On the line \(\Re s=0\) apply (LP3), and on
\(\Re s=1\) apply (LP4). The same Gaussian device gives
uniform boundary constants. For fixed strict centers the
family is analytic on simple test pairings, with admissible
growth, so the usual strip interpolation theorem gives the
\(L^p\) estimate at \(s=\theta\). Equivalently, one can use
the three-lines theorem with the standard varying powers of
the absolute values of simple input and dual test functions.
For \(p=2\) just use (LP4) with \(b_i=a_i/2\).
Substitute \(\prod_i u_i^{a_i/p}h\) for the input to obtain
\[
 \|T_B h\|_{L^p(\prod |u_i|^{a_i})}\le
        C_{p,l,A}\|B\|_\infty \|h\|_{L^p(\prod |u_i|^{a_i})}.
                                                                  \tag{LP5}
\]
Allow unimodular parameters by radial limits and dominated
convergence for each unweighted \(H^p\) input.

## 4. Analyticity of the solution

Apply this bound at each first-coordinate point to the finitely
many entries of the boundary bivector \(B\) of [036, Lemma 3],
then integrate and take positive mixtures. For reference the
operator on a cycle is
\[
       H_z\wedge h+D T_B h
           =H_w\wedge h-D(B\wedge h-T_B h),
\]
using the signs for the wedge action in \(T_B\). Here
\(F H_z=F H_w=1,\ DB=H_w-H_z\), and \(B\) has no strictly
negative-negative frequency. The first expression is analytic
in \(z\) because the matrix uses only negative \(w\)-indices
of \(B\); the second is analytic in \(w\) by the negative
output identity. These Fourier assertions extend by density
and (LP3). Applying \(D\) gives \(h\), and (LP5) gives (LP1).
All statements also hold for the version using just
\(P_{<0}(B\wedge h)\) in place of \(T_B h\) **in the unweighted
case**, by boundedness of the Riesz projection.

Here [036] denotes
[Fourier subspaces](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex)
in the earlier collection. As in (U9), no measurable selection
of new fields is required for a change of power or of weight.
