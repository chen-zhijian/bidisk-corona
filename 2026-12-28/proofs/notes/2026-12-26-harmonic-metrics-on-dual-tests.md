# Harmonic metrics for dual tests

26 December 2026. Working identities for arbitrary densities,
with the row gap on the bidisk. Use \(dA=dx\,dy/\pi\),
\(\ell(z)=\log(1/|z|^2)\) and normalized circle measure. The
bounds below do not involve the size or reciprocal of the density.

## 1. Energy

Take \(d\sigma=\rho\,dm_2\) with continuous positive density,
let \(H=H^2_w\), and put
\[
       G(z)=T_{P_z\rho},\qquad
       (P_z\rho)(w)=\int_{\mathbb T}P_z(\zeta)\rho(\zeta,w)\,dm(\zeta).
\]
The Toeplitz operators act on \(H\) and diagonally on its finite sums.
Write \(\|Y\|_G^2=Y^* GY\). This is an equivalent Hilbert norm
for the individual problem. \(G\) is harmonic and norm continuous
up to the boundary. For a column \(a\) in anti-analytic Hardy
space with values in \(H\), let \(Y=G^{-1}a\) and set
\(L=\partial+G^{-1}G_z\), so \(LY=0\). We call this a dual
section. Then
\[
 \begin{split}
    \partial\bar\partial\|Y\|_G^2
       &=\|\partial Y\|_G^2+\|\bar\partial Y\|_G^2,\\
    \|Y\|_\sigma^2
       &=\|Y(0)\|_{G(0)}^2+\int_{\mathbb D}
           (\|\partial Y\|_G^2+\|\bar\partial Y\|_G^2)\ell\,dA .
                                                               \tag{HM1}
 \end{split}
\]
Here the left side in the second line uses the boundary values in
both variables. In fact \(\partial(a^*Y)=(\bar\partial Y)^* GY\),
and on differentiating once more the mixed term follows from
\(G\partial Y=-G_zY\) and \(G_{z\bar z}=0\).
Apply Green's identity at radius \(R<1\), then use monotone
convergence for the energy with weight
\([\log(R^2/|z|^2)]_+\) (positive part of the logarithm), and
radial \(L^2\) convergence on the left. The polarized formula
is also valid.

For a matrix \(D\) over the bidisk algebra, write \(M_D(z)\)
for its multiplication operator in the second variable and
\(M_D^\#=G^{-1}M_D^* G\). We use the appropriate diagonal
multiplicities for \(G\). Both operator norms in these metrics
are bounded by \(\|D\|_\infty\). In particular
\(M_D^\#Y\) is a dual section because \(M_D^*a\) is
anti-analytic and has \(L^2\) boundary values. Thus
\[
 \begin{split}
   \int\ell\,\|(\bar\partial M_D^\#)Y\|_G^2\,dA
       &\le 4\|D\|_\infty^2\|Y\|_\sigma^2,\\
   \bar\partial M_D^\#
       &=(\partial M_D+[G^{-1}G_z,M_D])^\# .                 \tag{HM2}
 \end{split}
\]
Use the product rule on \(M_D^\#Y\) and (HM1) twice.
The commutator for a rectangular operator means the left
connection term minus the right one. All constants hold for
any matrix size, for example for the row of all ordered words
of any given length in a contractive row.

For \(\sigma\in\mathcal P_z\), \(e(w)=1\) is a dual section,
since the coordinates of \(G e\) are the conjugates of the
analytic conditional moments. The commutator in (HM2) matters.
For \(\rho(\zeta,w)=P_{s\zeta}(w)\), \(0<s<1\), its harmonic
extension is \(P_{sz}(w)\) by moments. Therefore
\(M_D^\#e=\overline{D(z,sz)}e\) for scalar \(D\). Taking the
polynomials in [the diagonal example](2026-12-26-frozen-disk-inverses.md),
the energy on \(e\) of \((\partial M_D)^\#\) tends, as
\(s\uparrow1\) for fixed \(J\), to \(J/64\) by (FD1), whereas
the energy in (HM2) on \(e\) tends to zero. Here both limits
are integrals of polynomials with the fixed integrable weight.
The example rules out the estimate with only the partial derivative.

## 2. The small error from the full adjoint

Let \(F\) be an algebra row of length \(m\) with
\(\delta\le |F|\le1\) on the closed bidisk.
Denote its fiber row by \(A=M_F\), and let \(J\) be the
Koszul map on the second exterior power, with columns
\(F_i e_j-F_j e_i\), acting by multiplication. For each
\(z\in\overline{\mathbb D}\), a disk-algebra inverse \(b\) of
\(F(z,\cdot)\) of norm \(\le C=C(m,\delta)\) gives
\[
      \|A^\#u\|_G\ge C^{-1}\|u\|_G,\qquad
      {\rm dist}_G(y,{\rm ran}\,A^\#)\le C\|J^\# y\|_G .
                                                               \tag{HM3}
\]
Indeed \(v\in\ker A\) has the preimage \(b\wedge v\) of
norm at most \(C\|v\|_G\). Also \(\|J\|_G\le1\) by
contraction on exterior powers pointwise in \(w\). The disk
inverse is used for one point at a time. No regular dependence
on the point is needed.

Take \(x\) in the analytic completion of the bidisk algebra
in \(L^2(\sigma)\). Write \(\epsilon=\|\mathcal M_F^*x\|_\sigma\)
for the adjoint of the row on **that completion**. At the
boundary in \(z\) there is a unique splitting
\[
       A^\# x = Y + h,\qquad
       (GY)(0)=0,\qquad h=\mathcal M_F^*x,\quad
                    \|h\|_\sigma=\epsilon ,                   \tag{HM4}
\]
where \(Y\) is the trace of a dual section. Indeed take the
orthogonal projection in the boundary \(G\)-norm onto the
analytic subspace. Its orthogonal complement consists exactly
of boundary fields for which \(G Y\) has strictly negative
Fourier frequencies, by testing on \(z^k H\) for every \(k\ge0\).
In particular \(Y(0)=0\). This uses regularity of this one
density, so the analytic completion as a set is \(H^2_z(H)\).

Now \(E=J^\# Y\) is a dual section vanishing at zero, with
\(\|E\|_\sigma\le\epsilon\) since \(AJ=0\). It follows that
\[
 \begin{split}
   \int \ell\,(\|\partial E\|_G^2+\|\bar\partial E\|_G^2)dA
       &\le\epsilon^2,\qquad \|E(z)\|_G^2\le P_z\|h\|_G^2,\\
   V=(AA^\#)^{-1}A Y,\qquad
   \|Y(z)-A^\# V(z)\|_G&\le C\|E(z)\|_G,\qquad
                     \|V-x\|_\sigma\le C\epsilon .             \tag{HM5}
 \end{split}
\]
The Poisson estimate follows by subharmonicity and radial
convergence; on the right one takes the boundary square norm
before extending. The last estimate is the boundary left
inverse applied to (HM4). All dual estimates (HM1)–(HM2)
also apply to \(E\). In particular for every contraction
\(M_D\) the full energy of \(M_D^\# E\) is at most
\(\epsilon^2\).

For a pair, set \(U=(J^\# J)^{-1}E\). Then
\[
  Y=A^\# V+JU,\qquad
     LV=-(AA^\#)^{-1} A(\partial J+[G^{-1}G_z,J])U.           \tag{HM6}
\]
Differentiate the splitting with \(L\), use \(L A^\#=A^\# L\)
as operators on sections and apply \(A\). The same calculation
holds in larger length for any smooth choice of \(JU=Y-A^\#V\)
with \(U\) a preimage. Local choices are obtained using a disk
inverse at a single point and correcting it nearby by a scalar
inverse. Equation (HM2) concerns the **adjoint** of the derivative
in (HM6) on dual sections. \(U\) need not be a dual section
and the derivative in (HM6) acts forward. There is no bound
here implying \(V\) is close to a dual section vanishing at
zero in the boundary norm. Such a bound with error tending to
zero for unit \(x\) would contradict (HM4)–(HM5) in a failure
sequence, by orthogonality. No uniform division is deduced.

