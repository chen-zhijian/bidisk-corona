# A slow vector on commuting symbols

26 December 2026. A test of [the simultaneous constraints](2026-12-26-extremal-vector-at-every-center.md),
including the size of the error in a derivative estimate.
This is **not** an example of a gapped row. The construction
uses an ordinary commuting pair of isometries. It has an exact
Schur multiplier generating a principal ideal for which (EC3)
and (EC4) hold uniformly. It satisfies (EC5)–(EC6). It does
not provide the whole family (EC1).

## 1. A scalar bidisk multiplier with slow growth on one vector

Fix \(0<r<1\), put \(d=\sqrt{1-r^2}\), \(q=r^{1/n}\),
\(\alpha=1-q^2\), \(N_i=2^i\) for \(1\le i\le n\), and
\(B_u(t)=(u-t)/(1-u t)\). On \(\mathcal E=L^2(\mathbb T^n,dm_n)\)
with \(e=1\) use multiplication by
\[
   V(z,\omega)=\prod_{i=1}^n B_q(z^{N_i}\omega_i),\qquad
   S(z,\omega)=z^{-1}B_r(V(z,\omega)).
\]
There is a removable zero in the numerator since \(V(0,\omega)=r\).
The symbol \(S\) is contractive by Schwarz's lemma and boundary
unitary. Thus \(z,S(z)\) give commuting isometries in
\(H^2_z(\mathcal E)\). Take \(v(z,w)=B_r(zw)\), so
\(V=A_v\) for the scalar bidisk calculus \(g\mapsto g(z,S(z))\).
The symbol \(V\) is inner. Put
\[
       D=Ve,\qquad a=\|D\|^2,\qquad R=D/a,\qquad X=(e-rD)/d .
\]
Then \(X\) is a unit vector with \(\|X(0)\|=d\) and
\(P_+(V^* X)=0\) since \(V^*V=I\) on the circle and
\(V(0)=rI\). The scalar data here have zeros, for instance
\(v(\sqrt r,\sqrt r)=0\).

## 2. Uniform estimates

We have
\[
 \begin{split}
  &r^2=a(0)\le a(z)\le1,\qquad a|_{\mathbb T}=1,\\
  &\sup_{z\in\mathbb D}\|V(z)^* R(z)-e\|\le C_r n^{-1/2},\\
  &\sup_{z\in\mathbb D}(1-|z|^2)
        (\|D'(z)\|+\|\partial R(z)\|+\|\bar\partial R(z)\|)
                                \le C_r n^{-1/2}.               \tag{SV1}
 \end{split}
\]
For the first two bounds put \(s=|z|^{2N_i}\) and let
\(l_i=\alpha(1-s)/(1-q^2s)\). On the \(i\)-th circle the
mean and variance of the squared factor are
\[
          1-l_i,\qquad t_i=\frac{2l_i^2 q^2 s}{1-q^2s}.
\]
Indeed the loss from one is \(l_i\) times a Poisson kernel
of parameter of modulus \(q\sqrt s\). Thus \(a=\prod(1-l_i)\)
is radial and nondecreasing, and independence gives
\[
      \|V^*R-e\|^2=\prod_i\left(1+\frac{t_i}{(1-l_i)^2}\right)-1 .
\]
For \(y=N_i\log(1/|z|^2)\le1\), \(t_i\le
C_r \alpha^2 y^2/(\alpha+y)^3\).
For \(y\ge1\), \(t_i\le C_r\alpha^2 e^{-y}\).
In the first range split the geometric sum at \(y=\alpha\).
This yields \(\sum_i t_i\le C_r\alpha=O_r(1/n)\);
also \(1-l_i\ge q^2\ge r^2\).

For the last bound differentiate the product and use the triangle
inequality. Each factor has derivative of \(L^2\) norm
\[
    \alpha N_i |z|^{N_i-1}
       (1+q^2s)^{1/2}(1-q^2s)^{-3/2}.
\]
Here one uses the squared norm of \((1-u\omega_i)^{-2}\)
from its power series. After multiplying by \(1-|z|^2\)
the bound is \(C_r\alpha y/(\alpha+y)^{3/2}\) up to \(y=1\)
and \(C_r\alpha y e^{-y/4}\) thereafter, since \(N_i\ge2\).
Summing by the same split gives \(C_r\sqrt{\alpha}\).
Pass to \(R\) by \(a\ge r^2\) and the product rule.
All bounds extend to zero without dividing by \(|z|\).

For any algebra Schur row \(g=vG\) the column or row factor
has norm at most one by boundary unimodularity and the maximum
principle. Therefore \(P_b(A_g^*D)=A_G(b)^* e\), while
\(A_g(b)^* R(b)=A_G(b)^* V(b)^*R(b)\). This proves (EC3) for
the indicated ideal with \(\eta=C_r n^{-1/2}\), and the covariance
proof gives (EC4). Both inequalities in (EC5) hold even at
zero error by \(\langle R,D\rangle=1\), \(a\in[r^2,1]\) and
\(a+r^2/a\le1+r^2\). For fixed hyperbolic radius, the left
side of (EC6) is \(O_r(1/n)\) with constant also depending on
the radius, directly from (SV1). On the other hand
\[
    \int_{\mathbb D}\ell\,\|D'\|^2dA=1-r^2,\qquad
    \int_{\mathbb D}\ell\,\|\partial R\|^2dA\ge 1-r^2.           \tag{SV2}
\]
Indeed \(\partial R=(I-P_D)D'/a\), with \(P_D\) the projection
onto \(D\). More precisely
\(\partial\bar\partial\log a=\|(I-P_D)D'\|^2/a\).
Green's identity gives the lower bound \(\log(1/r^2)\)
for the second integral, which implies (SV2).
Thus hyperbolic local control with arbitrarily small error is
compatible with nonzero total derivative energy.

The one-factor mean and variance were checked by circle quadrature
at 12 parameter pairs. Direct products at \(r=0.26,0.64,0.90\),
\(n=4,16,64,256,1024\) on the radial grid
\(\log(1/|z|^2)=2^{-k/4},\ 0\le k<4(n+16)\)
gave \(n\|V^*R-e\|^2\) below \(3.85\) there. The geometric
sums, not this grid, justify the uniform statements.

For \(|b|>r\) a Schur function in this principal ideal cannot
take the value \(r\) identically on \(z=b\) because that slice
contains a zero. In fact all the operators in this example are
multiplications in a common field independent of \(z\). For a
gapped bidisk row the same symbols would have a uniform adjoint
gap on the whole Hardy space by the disk corona theorem in each
\(\omega\): apply the pointwise Hardy adjoint lower bound to
\(X(\cdot,\omega)\) and integrate. Fubini identifies the adjoints
without needing measurable choices of inverses. The example tests
a proposed inference from the simultaneous vector estimates alone.

