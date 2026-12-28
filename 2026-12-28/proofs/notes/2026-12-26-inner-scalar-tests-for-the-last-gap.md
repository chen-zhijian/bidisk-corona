# Inner scalar tests for the last gap

26 December 2026. A bounded analytic formulation of the first
norm version of (3), including the concentrated weights.
Use [the finite budget theorem](../../output/pdf/finite-budgets-and-inexact-moments-in-corona-division.tex),
especially (2), (8), and the notation of
[reciprocal matrices](2026-12-26-reciprocal-semigroup-matrices.md).
The support in the disk algebra and the gap on the original
bidisk row are separate hypotheses throughout.

## 1. The coefficient optimization

Fix \(N\ge2,\ \Gamma=\langle N,N+1\rangle,\ c=N(N-1),\
d=c-1\). The last gap is \(d\); more precisely
\(j\notin\Gamma\) if and only if \(d-j\in\Gamma\) for all
integers \(j\). Use \(f(t)=F(t^N,t^{N+1})\) with
\(\delta\le |F|\le1\) on the closed bidisk. Let \(p=|a|^2\)
be a positive trigonometric polynomial of mean one with
outer factor \(a\), zero-free on the closed disk. We can
allow any degree of \(p\) for the finite tests. On the circle put
\[
                  \Theta=t^d\bar a/a,\qquad t^d p=\Theta a^2 .
\]
The modulus of \(\Theta\) equals one. If \(\deg p\le d\)
it is a finite Blaschke product of degree \(d\), by its zeros
at zero and the reflections of the zeros of \(a\).

Write \(H^\infty_\Gamma\) for the bounded analytic functions
with all gap coefficients zero. For scalar Schur \(B\) put
\[
 \begin{split}
  m_a(B)&=[t^d](a^2 B),\\
  e_a(B)&=\inf\{\|E\|_\infty:
      E\in(H^\infty)^{1\times m},\
                         a^2(Bf-E)\in (H^\infty_\Gamma)^{1\times m}\},\\
  M_K&=\sup_{\|B\|_\infty\le1} \{|m_a(B)|-K e_a(B)\}.
 \end{split}                                                     \tag{IST1}
\]
Here \(B\) ranges in \(H^\infty\). We have \(|m_a(B)|\le1\)
and \(0\le M_K\le1\). Let \(D_K\) denote the **single**
first norm infimum at this \(N,F,p\) as on the right of (8).
Use a disk column \(q\) with \(fq=1,\ \|q\|_\infty\le C\)
for one common \(C\ge1\), by the ordinary disk corona theorem.
No gap support is required of \(q\). Then
\[
      \boxed{\qquad
               M_K\le D_K\le M_{K/(1+C)-2}
                            \quad (K>2(1+C)).
                       \qquad}                                   \tag{IST2}
\]
One can replace \(1+C\) by \(C\) in this bound, as shown below.

In (IST1) the optimizing \(B\) can be required to be a finite
Blaschke product of degree at most \(d\), and both extrema
are attained. For every prescribed divergent envelope in (3),
using all the inherited tests,
\[
  \boxed{\qquad
    B_z^2=\lim_{\epsilon\downarrow0}\sup_{\substack{N,F,p,B\\
                                       e_a(B)\le\epsilon}}
                        |m_a(B)| .
                \qquad}                                         \tag{IST3}
\]
Here \(B\) is such a finite Blaschke product. One may take \(N\)
arbitrarily large, and fix the envelope \(L(N)=N^{1/4}\)
so that \(\deg p=o(c)\). The limit on the right can equivalently
use all Schur functions.

## 2. Proof of the finite comparison

By separating 1 from the image of the first norm ball of
columns in \(L^1(p\,dm)\), the distance is
\[
   D_K=\sup_{|Z|\le1}
        \left(\Re\int Zp\,dm-K\alpha(Z)\right),
 \quad \alpha(Z)=\sup_{\int|G|p\,dm\le1}
                                 |\int Z fG p\,dm|.
\]
Here \(G\) is an algebra column supported in \(\Gamma\).
Take the norm closure where necessary. Dual functions use
bilinear pairing, with the real part in separation. By
Hahn–Banach there is a measurable row \(V\) of norm at most
\(\alpha(Z)\) such that \((Z f-V)p\) annihilates these columns.
For any bounded row \(v\),
\[
    \int v G\,dm=0\ \text{for all such }G
               \quad\Longleftrightarrow\quad
             t^d v\in (H^\infty_\Gamma)^{1\times m}
\]
entrywise. Indeed the forbidden indices \(j\) of \(t^d v\)
are exactly those with \(d-j\in\Gamma\), including negative
\(j\). This uses \(d=c-1\), not \(d+N\).

For the lower bound take \(Z=B/\Theta\), up to a constant
phase. Its integral against \(p\) is \(m_a(B)\). For any
feasible \(E\), the choice \(V=E/\Theta\) gives
\[
               t^d(Z f-V)p=a^2(B f-E).
\]
Thus \(\alpha(Z)\le e_a(B)\), proving \(M_K\le D_K\).

Conversely choose \(Z,V\) as above, write \(\alpha=\alpha(Z)\),
and put
\[
       T=\Theta(Z f-V)\in a^{-2}(H^\infty_\Gamma)^{1\times m},
       \quad H=Tq,\qquad B=H/(1+C\alpha).
\]
All three functions \(T,H,B\) are bounded analytic by
invertibility of \(a\). On the circle
\[
  |H-\Theta Z|\le C\alpha,\qquad
           H f-T=\Theta V(1-q f),\quad
                       \|H f-T\|_\infty\le(1+C)\alpha .
\]
In fact \(\|1-q f\|\le C\) pointwise. In length one it
vanishes. In higher length choose coordinates with
\(f=(|f|,0,\ldots,0)\) and \(q=(1/|f|,q')^t\). The norm
of the displayed complementary projection is
\(\sqrt{1+|f|^2|q'|^2}=|f||q|\le C\). Consequently
\[
     e_a(B)\le C\alpha/(1+C\alpha),\qquad
       \Re\int Zp\,dm\le |m_a(B)|+2 C\alpha .
\]
For the second bound use the first circle inequality,
\(\int p=1\), and \(|m_a(B)|\le1\). Subtract \(K\alpha\)
and take the supremum, proving (IST2) even with the improved
constant.

## 3. Finite jets and inner completion

The constraints on \(B,E\) use just coefficients through
degree \(d\), since \(f,a^2\) are analytic and all larger
indices belong to \(\Gamma\). Extrema are attained by
compactness on smaller disks, using \(E=B f\) for the
a priori bound of one. At a maximizing pair we may modify
\(B\) by adding a complex multiple of \(a^{-2}\) at the
level of its first \(c\) coefficients. Neither \(m_a(B)\)
nor the gap constraints change because \(d>0\) and \(f\)
has support in \(\Gamma\).

For precision let \(\mathcal S_d\) be the compact convex
set of first \(c\) scalar Schur coefficients. It has interior,
since small polynomial coefficients suffice. Moving along
the indicated nonzero complex direction to the boundary
of this set therefore yields a maximizing boundary jet.
Any such jet is realized by a finite Blaschke product of
degree at most \(d\). To see this, if the constant term
\(b\) has modulus one the function is constant. Otherwise
apply the Schur step
\[
        h\longmapsto \frac{h-b}{t(1-\bar b h)} .
\]
This is Schur by Schwarz, and the inverse is
\(g\mapsto (b+t g)/(1+\bar b t g)\). On truncated
coefficients the two transformations, keeping \(b\)
as a parameter, are mutually continuous with continuous
inverse for \(|b|<1\). Thus an interior shorter jet would
give an interior original jet. Induct on \(d\), using
the scalar unit circle for \(d=0\); each inverse step
increases the Blaschke degree by one. This also shows
there exist feasible inner functions with \(e_a(B)=0\)
by starting from the zero jet and the same direction.

For any fixed tolerance in (IST3), the constrained maximum
in the jet set can likewise be attained on the boundary
by the same modification. Write \(A(\epsilon)\) for the
supremum of these maxima over the tests. Then
\[
        A(\epsilon)-K\epsilon\le\sup M_K
                      \le\max(A(\epsilon),1-K\epsilon).
\]
First take \(\epsilon\downarrow0\) at fixed \(K\) for
the lower bound, and \(K\to\infty\) at fixed \(\epsilon\)
for the upper bound. Now (IST2) and the first norm theorem
(8) give exactly (IST3). This proof does not use any
lower bound on \(p\) common to the family.

## 4. Simultaneous smallness on both sides of a form

Use \(S,X_a,u,\mathcal C,R_a(f)\) of (RM1), (RM5).
Thus \(S\) is the forward shift truncated at degree \(d\),
\(X_a=a(S)X\) where \(X\) uses just indices of \(\Gamma\),
\(u=P_{\le d}a\), and \(\mathcal C y=t^d\bar y\) is the
antilinear reversal. On \(X_a\) consider the complex bilinear
form
\[
       D_B(x,y)=[t^d](Bxy)=\langle B(S)x,\mathcal C y\rangle .
\]
Its norm is at most one, it is symmetric, and for \(j\in\Gamma\)
it satisfies \(D_B(S^jx,y)=D_B(x,S^jy)\). The two independent
tests are
\[
  D_B(u,u)=m_a(B),\qquad
  |D_B(R_a(f)v,y)|\le e_a(B)\|v\|\,\|y\|
                               \quad(v\in X_a^m,\ y\in X_a).    \tag{IST4}
\]
Indeed write \(v_i=P_{\le d}(a v_i^0)\) and
\(y=P_{\le d}(a y^0)\) with the superscripted inputs
supported in \(\Gamma\). Replace \(B f\) by \(E\) in the
coefficient of \(B f v y\) since \(a^2(B f-E)\) is supported
in \(\Gamma\) and so is \(v_i^0 y^0\). Use Cauchy–Schwarz.
Symmetry gives the reversed test. The associated linear matrix
is \(P_{\mathcal C X_a} B(S)|_{X_a}\) with range in
\(\mathcal C X_a=X_{1/a}^{\perp}\), not in \(X_a^\perp\).

In fact allow **any** bilinear form \(D\) of norm at most
one satisfying both smallness tests of (IST4) with a bound
\(\epsilon\). No shift or symmetry requirement is needed
in the next conclusion. With
\(P_h=\mathbf1_{[0,h]}((R_a(f)R_a(f)^*)^{1/2})\), we have
\[
    |D(u,u)|\le\|P_hu\|^2+2\epsilon/h,\qquad
    |D(u,u)|\le e_L^2+2L\epsilon ,                             \tag{IST5}
\]
where \(e_L=\inf_{\|v\|\le L}\|u-R_a(f)v\|\).
Indeed for \(r=u-R_a(f)v\) subtract \(D(r,r)\) using
\(D(R_a(f)v,u)+D(r,R_a(f)v)\). This costs at most
\(2\epsilon\|v\|\) when \(\|r\|\le1\). Use a minimizer
or the solution for the part above \(h\).
By (RM3), (IST3) and (IST4), the limiting supremum of
\(|D(u,u)|\) as \(\epsilon\downarrow0\) is **again**
\(B_z^2\). Thus in the worst limit it makes no difference
whether one uses general forms small on both sides, shift
intertwining symmetric forms, or the special \(D_B\) with
the uniform analytic error in (IST1). This equality of
suprema is not a lifting assertion for an individual form.

## 5. Near equality and the reversal

Suppose \(B_z>0\) and take tests in (IST3) with
\(e_a(B)\le\epsilon_j\downarrow0\),
\(m_a(B)\to B_z^2\) real nonnegative, rotating \(B\) as
needed. Take \(h_j\to0\) with \(\epsilon_j/h_j\to0\).
One can arrange \(N_j\to\infty,\ \deg p_j=o(c_j)\).
Put \(x=P_{h_j}u\). By (IST5) and (RM3),
\[
   \|x\|\to B_z,\qquad
   \|R_a(f)^*x\|\le h_j\|x\|,\quad
   \langle u,x\rangle=\|x\|^2,\qquad
                \|B x-t^d\bar x\|_{L^2(dm)}\to0 .               \tag{IST6}
\]
The last norm uses the **untruncated product**.
Indeed \(D_B(x,x)=D_B(u,u)+o(1)\) from the same subtraction.
Since \(|B|=1\) on the circle, expanding the last square
gives \(2\|x\|^2-2\Re D_B(x,x)\). When \(\deg p\le d\)
the original moment also gives \(u\perp S^N X_a\), by
(RM4). All statements are simultaneous for this family.

A direct finite-budget comparison useful for context is
\(D_{2L}\le b_L^2\) at a single weight in (3). For
\(\|G\|_2\le L\) with residual \(r=1-fG\), use
\(G(1+r)\), whose residual is \(r^2\) and first norm
at most \(L(1+\|r\|_2)\). Use a minimizing sequence with
\(\|r\|_2\le1\), or the zero column if necessary. The
opposite estimate from (2) of the finite budget theorem
concerns the **worst law**, which is essential in that proof.

The coefficient estimate \(|m_a(B)|=o(1)\) uniformly under
\(e_a(B)=o(1)\) for the inherited data is still missing.
Only then would (IST3) give the non-strict endpoint.
