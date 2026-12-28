# One fixed subspace for all pairs of centers

26 December 2026. Both tracks. Exact projection identities,
with no gap, endpoint assumption, or dimension restriction.
Section 3 applies them to the dual error in (19). They give
a telescoping sum for arbitrary numbers of joint observations.
The joint observation convention is that of
[Adaptive pairs](2026-12-26-adaptive-pairs-of-stopped-histories.md).

## 1. A fixed subspace and an explicit analytic formula

For any torus probability \(\mu\) put \(H=\overline A^{\,L^2(\mu)}\),
\(S_z=M_z,\ S_w=M_w\) on \(H\), and \(T_j=S_j^*\) on \(H\).
In this note \(S_z\) as an operator denotes the isometry,
not the slice coefficient. Put
\[
         K=H\ominus zw H,\qquad
         D_{b,c}=\beta_b(z)\beta_c(w),\qquad
         d\mu_{b,c}=P_b(z)P_c(w)d\mu
                       \quad (b,c\in\mathbb D).
\]
No normalization is used here. The norms on \(H\) are
equivalent for each pair. Then
\[
 \boxed{\quad H=K\ \oplus_{\mu_{b,c}}\ D_{b,c} H
                         \quad\text{for every } b,c.\quad}        \tag{FSP1}
\]
The subspace \(K\) is literally the same set of functions,
with its changing inner product. In fact
\(D_{b,c}P_bP_c=zw\,a_{b,c}\) where
\[
        a_{b,c}=\frac{(1-|b|^2)(1-|c|^2)}
                  {(1-\bar b z)^2(1-\bar c w)^2}
\]
is invertible in \(A\). This proves (FSP1) by orthogonality.
A single factor works in exactly the same manner, as does
any product of algebra inner functions with its product of
Poisson weights in those functions.

Write \(R_{b,c}\) for projection onto the second summand
and \(L_{b,c}=I-R_{b,c}\). In particular
\(R_{b,c}R_{a,d}=R_{b,c}\) and \(L_{b,c}L_{a,d}=L_{a,d}\).
For \(T\) a contraction let \(D_t(T)=T(I-tT)^{-1}\).
Then, on the original \(H\),
\[
 \begin{split}
 R_{b,c} f&=(z-b)(w-c)D_b(T_z)D_c(T_w)f,\\
 p_f(b,c):=\|R_{b,c}f\|^2_{\mu_{b,c}}
   &=(1-|b|^2)(1-|c|^2)\|D_b(T_z)D_c(T_w)f\|^2_\mu .
 \end{split}                                                     \tag{FSP2}
\]
Thus the physical vectors of both projections are holomorphic
in both centers. To prove the formula let
\(k_b=\sqrt{1-|b|^2}/(1-\bar b z)\) and define \(k_c\)
using \(w\). Multiplication by \(k_b k_c\) carries the
weighted \(H\) unitarily onto the original one. There
\(M_{\beta_b}^*M_{k_b}=\sqrt{1-|b|^2}D_b(T_z)\), since
\((T_z-\bar b) (I-\bar b S_z)^{-1}=T_z\). Use this first
with input \(k_c f\). Commute \(D_b(T_z)\) through
\(M_{\beta_c}^*\) and use the other identity. Multiply back
by \(D_{b,c}/(k_b k_c)\) for the first formula. This uses
commutation of the two adjoints only.

The function \(p_f\) is separately superharmonic. With
\(B_t(T)=T(I-tT)^{-2}\), the normalized Laplacian gives
\[
 -\partial_b\bar\partial_b p_f=
  (1-|c|^2)\|(I-S_zT_z)B_b(T_z)D_c(T_w)f\|_\mu^2.
\]
Indeed the negative Laplacian on the product
\((1-|b|^2)\|D_b(T)h\|^2\) gives the difference of the
squared norms of \(B_b(T)h\) and \(T B_b(T)h\). In both
variables the signed mixed Laplacian is
\[
 \partial_b\bar\partial_b\partial_c\bar\partial_c p_f
      =\|v\|^2-\|T_zv\|^2-\|T_wv\|^2+\|T_zT_wv\|^2,\quad
                   v=B_b(T_z)B_c(T_w)f .                        \tag{FSP3}
\]
The right side can be negative. Take Haar measure on the
diagonal, \(f=z^3,\ b=c=0\). Then \(v=z\) in ordinary disk
Hardy space and the value is \(-1\). No positivity of a
joint area measure follows from this identity.

## 2. Exact energy on histories

Use a probability space of physical points and nested
observations \(\mathcal F_i,\ i=0,\ldots,n\), with conditional
physical law \(\nu_i=\mu_{b_i,c_i}/\mu_{b_i,c_i}(1)\).
Here \(\mu_{b,c}(1)\) denotes total mass. Write \(R_i,L_i\)
for the projections at the corresponding points. One may
take the histories of (APH1), or any nested experiments
meeting this conditional law assumption. No bound on \(n\)
occurs below.

For \(f\in H\) let \(p_i=\|R_i f\|^2_{\nu_i}\).
Then for \(i\le j\),
\[
  \boxed{\quad
  p_i-\mathbb E[p_j\mid\mathcal F_i]
      =\mathbb E[\|(L_j-L_i)f\|^2_{\nu_j}\mid\mathcal F_i].
                  \quad}                                       \tag{FSP4}
\]
Indeed \(R_i f=R_j f+(L_j-L_i)f\) is an orthogonal
decomposition in the **later** metric by (FSP1).
Apply the tower property to the earlier residual.
In particular \((p_i)\) is a nonnegative supermartingale
and the expected sum of the consecutive squared changes
is exactly \(\mathbb E p_0-\mathbb E p_n\). Optional
subsequences of a finite list satisfy the same identities.

For the full Hilbert formulation use \(L^2\) of observations
and physical points on the same path space. Let
\(\mathcal H_i\) consist of the \(\mathcal F_i\)-measurable
choices of functions in \(H\), evaluated at the physical
point with finite joint second norm. Similarly use
\(\mathcal K_i\) for \(K\). Equivalently take the closures
of bounded simple choices from countable dense subsets
in the original norm. These descriptions agree by
conditional integration, since the norms are equivalent
at each pair. For example choose the first member within
a prescribed conditional second norm, and truncate the
index, using zero as the fallback. Such choices are
measurable by the conditional norm integrals. Denote their
orthogonal projections by \(P_i,Q_i\), respectively.
Both lists of spaces are increasing, with
\[
       \mathcal H_i=\mathcal K_i\oplus D_i\mathcal H_i,
                \qquad D_i=D_{b_i,c_i}.
\]
For policies with unbounded center depths one can first
restrict to observations with both centers in a compact
subdisk. The direct decomposition holds by the fiberwise
formulas and contraction in the conditional norm.
In particular \(Q_i f=L_i f\) when \(f\) is physical
analytic and the physical marginal is \(\mu\).
The consecutive changes in (FSP4) are mutually orthogonal
in full second norm.

## 3. The corrected row has exact orthogonal increments

Assume the (APH1) law at each observation, and
\((F-E)\mu\perp A^m\) with finite second norms. Set
\(a=(F-E)^*\) on the physical space. Projections on
columns act entrywise. Then
\[
      \boxed{\quad P_i a=Q_i a,\qquad
       (P_j-P_i)a=(Q_j-Q_i)a\ \perp\mathcal H_i^m
                   \quad(i\le j).\quad}                         \tag{FSP5}
\]
Indeed \(a\perp D_i\mathcal H_i^m\) exactly at each
observation by (FSP1)'s pole cancellation, first for
simple columns and then by continuity. Thus the assertion
also holds with \(F^*\) in place of \(a\) with a **summed**
error
\[
 \sum_{i=1}^n
 \|[(P_i-P_{i-1})-(Q_i-Q_{i-1})] F^*\|^2
                                 \le 4\|E\|^2_{2,\mu}.          \tag{FSP6}
\]
This uses orthogonality for each of the two lists separately.
In fact the difference between the two sums as vectors
over any consecutive interval has norm at most
\(2\|E\|_{2,\mu}\). The same proof works for
\(a=(F-E)^*\bar g\) for a fixed scalar \(g\in A\), with
the corresponding error \(\|E g\|_{2,\mu}\) for \(F^*\bar g\).

The exact increments differ from simply projecting the
current **change of the approximation of 1** through
multiplication by \(F^*\). The latter multiplier is
anti-analytic. Even though \(\mathcal K_i\) is invariant
under the adjoints on \(\mathcal H_i\), an earlier vector
in \(\mathcal K_{i-1}\) can acquire a new component when
the adjoint is taken on the larger space. The estimate
(FSP6) does not remove this term.
