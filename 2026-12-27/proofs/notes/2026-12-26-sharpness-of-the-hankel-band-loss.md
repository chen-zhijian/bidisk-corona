# Sharpness of the Hankel band loss and a scalar test

26 December 2026. This tests the operator estimates of
[Simultaneous tilts](2026-12-26-simultaneous-tilts-and-hankel-bands.md).
Neither example below supplies a failing corona row.

## 1. A sharp operator example

This is the symmetric version of (H6) of
[Hankel cuts](2026-12-26-hankel-cuts.md) and (SC2) of
[Selected octaves](2026-12-26-selected-octaves.md), here
with powers of four and a realization by scalar conjugation
on a shift-invariant subspace containing the constants.

For any integer \(L\ge3\), let \(B\) be the real symmetric
matrix with \(B_{ij}=|i-j|^{-1}\) off the diagonal, zero on it.
Write \(\alpha=\|B\|\), \(M=B/\alpha\). By testing the normalized
constant vector and bounding the row sums,
\[
     2\sum_{h=1}^{L-1}h^{-1}-2(L-1)/L
                     \le\alpha\le 2\sum_{h=1}^{L-1}h^{-1}.
\]
There is a positive unit vector \(v\) with \(Mv=v\), by taking
absolute values in the real Rayleigh quotient and using the
positive off-diagonal entries. Put
\(a_i=4^i,\ D(z)=\operatorname{diag}(z^{a_i}),\ X=Dv\).
On \(H^2(\mathbb C^L)\) with shift \(S\) take the antilinear map
\[
         J h=P_+\big[D M D\,\bar h\big].
\]
Then \(JS=S^*J,\ JX=X,\ \|J\|=1,\ \|X(\zeta)\|=1\) on the circle.
It is symmetric, and every index above \(2a_L\) has zero output.
Nevertheless
\[
 \boxed{\quad
 \max\left(\|P_{\{0\}}J\|,
              \sup_{n\ge1}\|P_{[n,2n)}J\|\right)\le 6/\alpha .
                        \quad}                                  \tag{HBL1}
\]
In particular (STH9) has the sharp order in this operator class,
since the number of octaves is comparable to \(L\).

Indeed the input slots \((j,a_j+r)\), over \(j\) with
\(a_j+r\ge0\), map into the output slots \((i,a_i-r)\),
\(a_i-r\ge0\), by the corresponding submatrix of \(M\)
and conjugation. These are mutually orthogonal decompositions
on both sides as the integer \(r\) varies. The singleton 0
selects at most one row, whose unscaled norm is at most two
by \(\sum_{k\ge1}1/k^2\le2\). For output in \([n,2n)\),
if \(r\ge-n/2\) the interval \([n+r,2n+r)\) has endpoint
ratio at most three, so again at most one row.
If \(r<-n/2\), all input slots satisfy \(a_j\ge |r|\)
and all output slots satisfy \(a_i<3|r|\). There is at
most one output row with \(a_i\ge |r|\). The remaining
rectangle has \(i\) strictly to the left of the entire
input index set. Its unscaled norm is at most four by
the Schur test on \((1+s+t)^{-1}\) for \(s,t\ge0\) with
weights \((1+t)^{-1/2}\). Indeed sum \(t\le s\) using
denominator \(1+s\) and \(t>s\) by integration of the
power \(3/2\). This proves (HBL1).

Even the squared norm profile of \(X\) is radial, with total
rise one and each weight \(v_i^2\le4/\alpha^2\).
The example uses a contractive symmetric matrix symbol.
It can also be realized by scalar conjugation on a subspace
of a probability space. Diagonalize \(M=O\operatorname{diag}
(\lambda_i)O^t\), taking \(v\) for the first column of \(O\).
Choose \(2(L-1)\) real mean-zero orthonormal random variables
\(r_i,s_i\), \(i\ge2\), for example independent uniform signs.
Take \(\chi_1=1\) and
\[
  \chi_i=\sqrt{(1+\lambda_i)/2}\,r_i+
                       \mathrm i\sqrt{(1-\lambda_i)/2}\,s_i,
       \qquad \psi=O\chi .
\]
Thus \(\mathbb E\psi\psi^*=I,\ \mathbb E\psi\psi^t=M\)
and \(v^t\psi=1\). Embed the Hardy space isometrically by
\(h\mapsto\sum_i\zeta^{-a_i}\psi_i h_i(\zeta)\)
in the product of Haar measure and this probability space.
The image contains the constant \(1\), the image of \(X\),
and the compression of scalar conjugation is exactly \(J\)
by the bilinear pairing. The construction does not give
the analytic closure of a bidisk algebra or a second
commuting shift with the required parent calculus.

## 2. Exclusion of a previous scalar example

By contrast, the probabilities in
[Scalar filters](2026-12-26-scalar-filters-without-a-common-row.md)
satisfy all of (20) with separate scalar errors, but their
operators \(J=PC\) obey
\[
      \liminf \sup_{k\ge1}\|P_{[k,2k)}J\|
                                \ \ge\sqrt{19/64}.              \tag{HBL2}
\]
Here use the \(z\) shift. Thus they cannot support (STH1)
with \(\epsilon\to0\) and \(S_z\le1\) at the given fixed
gap and length. This tests a distinction between an operator
norm and an estimate on the constant vector.

Use \(n,L=n^{12},R=n^2,p_j,x,f_L,c_L\) from that note,
\(u_j=(f_L(p_j)-1)/c_L\). The isometry to ordinary product
Hardy space is multiplication by \(x\), invertible on the
closed bidisk. For each \(j\) the algebra element \(h_j=u_j/x\)
has weighted norm one. Uniformly in \(j\),
\[
                       \|Jh_j-h_j\|_{L^2(\mu)}=o(1).            \tag{HBL3}
\]
In fact \(x\) is a positive scalar times \(u_j+Z_j\), where
\(Z_j=(1+n)/c_L+\sum_{i\ne j}u_i\). On \(A_j=\{|1-p_j|\le R/L\}\),
\[
     |(x/\bar x)\bar u_j-u_j|\le 2|Z_j|,\qquad
               \int_{A_j}|Z_j|^2dm_2=O(n^2 R/L)=o(1).
\]
For the last estimate use Cauchy–Schwarz and that each pair
\((p_i,p_j)\) for \(i\ne j\) has independent Haar coordinates,
by the distinct integer slopes and Fourier testing. On the
complement use the bound \(2|u_j|\) and (SF2). Projecting to
the analytic space gives (HBL3).

The squared norm of the \(z\) band of \(h_j\) with
\(k=\lceil L N_j/4\rceil\) is the squared norm of the same
band of \(u_j\) in the unweighted space. It tends to
\[
         \frac{\int_{1/4}^{1/2}(1-t)^2dt}
              {\int_0^1(1-t)^2dt}=19/64 .
\]
This follows from the explicit coefficients and Riemann sums,
including any rounding of the endpoints. Together with
(HBL3) it proves (HBL2).

A [finite diagnostic](../../tmp/pdfs/check_hankel_bands_20261226.py)
checks every integer band start and every cut at \(L=3,4\),
using the direct summands indexed by \(r\). The largest band
norms were approximately \(0.838728,0.680810\), and the
off-diagonal cut norms agreed with their corresponding band
norms. The matrix estimates were also checked up through
\(L=512\). These checks do not replace the estimates for
arbitrary lengths.

