# A noncommuting complex with harmonic transport

26 December 2026. This is a **disk matrix example**, testing the
implications in [Harmonic transport](2026-12-26-harmonic-transport-into-the-kernel.md).
It has a two-block analytic row with a fixed lower bound at
every point, an inner column for its kernel with a fixed lower
bound, normalized inverses of nearly minimum cost, and a
transport operator that is even anti-analytic. There is no
commuting bidisk calculus for the blocks of this example.
It is not a counterexample for any scalar corona row.

## 1. Two triangular matrices

Let \(n\to\infty,\ \alpha\downarrow0,\ \alpha\log n\to\infty\).
Use the backward shift \(U e_{j+1}=e_j\) on \(\mathbb C^n\),
\(Ue_1=0\). Put
\[
 B=(I-U)^\alpha,\qquad N=\|B^{-1}\|,\qquad
 R=(B^*)^{-1}/N,\qquad v=n^{-1/2}(1,\ldots,1)^t.
\]
Use the truncations of the power series for the indicated
functions of a nilpotent. The following norm estimates are
uniform:
\[
 \begin{gathered}
 \|B\|\le 2^\alpha,\qquad \|B^* B^{-1}-I\|=O(\alpha),
       \qquad \|R-R^*\|=O(\alpha),\\
 N=(1+o(1)) n^\alpha,\qquad
 \|N Bv-v\|+\|N B^* v-v\|+\|Rv-v\|+\|R^*v-v\|=o(1).             \tag{NCK1}
 \end{gathered}
\]
For the relative bound let \(f(t)=(1-t)^\alpha\) with
positive value at zero. Identify vectors with polynomials
of degrees 0 through \(n-1\). Then \(B,B^*\) are the
compressions of \(\bar f,f\), respectively. On the circle
\(|f-\bar f|\le\pi\alpha |f|\). The omitted part of
\(\bar f x\) has only negative frequencies. It has norm
at most \(\pi\alpha\|f x\|\) by comparison with \(fx\).
Consequently \(\|Bx\|\ge(1-\pi\alpha)\|fx\|\) and
\(\|(B^*-B)x\|\le\pi\alpha\|fx\|\). This proves the
relative estimate. Multiply \(B^*B^{-1}-I\) by
\((B^*)^{-1}/N\) on the left to bound \(R^*-R\).

The sum of the coefficients of \((1-t)^{-\alpha}\)
through degree \(j-1\) is \(\prod_{l=1}^{j-1}(1+\alpha/l)\).
This follows by multiplying the series by \((1-t)^{-1}\).
For the other sign use \(1-\alpha/l\) instead. The products
are \(j^{\pm\alpha}\exp(O(\alpha))\) uniformly by logarithms.
For the inverse the coefficients are nonnegative, giving
\(N\le n^\alpha \exp(O(\alpha))\). Application to \(v\)
gives the matching lower bound and the vector estimates.
In detail, both \(n^{-1}\sum_{j\le n}|(j/n)^{\pm\alpha}-1|^2\)
tend to zero by integral comparison using \(2\alpha<1/2\).
The direction of summation is reversed on taking adjoints.

Write \(P_h\) for projection onto the first \(h\) indices.
Since \(R\) is lower triangular with diagonal \(1/N\),
\[
 \sup_h\|[P_h,R]\|=O(\alpha),\qquad
 \max_j(\|R e_j\|+\|R^* e_j\|)=O(\alpha+1/N).                   \tag{NCK2}
\]
Use comparison with the upper triangular \(R^*\) across
each cut, and then the adjacent cuts for one row or column.

## 2. The analytic complex

Use \(a=1/4,\ E(z)=\operatorname{diag}(z^{2^j})_{j=1}^n\),
and define constant matrices
\[
 C=(I-a^2B^*B)^{1/2},\qquad L=B^* C B^{-1},\qquad c=\|B^*B^{-1}\|.
\]
We have \(c=1+O(\alpha)\), and \(C,L,L^*\) have real part
at least \(\tfrac12 I\) for large \(n\). Indeed
\[
     (C-I)B^{-1}=-a^2(I+C)^{-1}B^*,\qquad
      \|L-B^*B^{-1}\|\le a^2\|B\|^2 .
\]
The analytic column, row and second column are
\[
 \Theta=\begin{pmatrix}a E^{-1} B E\\ E C E\end{pmatrix},
 \qquad
 A=c^{-1}\begin{pmatrix}-E L E & a E B^* E^{-1}\end{pmatrix},
 \qquad
 G=\begin{pmatrix}0\\ E R E^{-1}\end{pmatrix}.                  \tag{NCK3}
\]
Every entry is a polynomial. The inverse notation only
indicates differences of exponents, with nonnegative
differences by triangularity. Directly
\[
 \begin{gathered}
 A\Theta=0,\qquad A G=\lambda I,\qquad
             \lambda=\frac{a}{cN}\longrightarrow0,\\
 \Theta^*\Theta=I\quad\text{on the circle},\qquad
 \|A\|_\infty=\|G\|_\infty=1,\qquad
      A A^*=I+O(\alpha)\quad\text{on the circle}.               \tag{NCK4}
 \end{gathered}
\]
For the row norm use the exact identity
\(L L^*+a^2B^*B=(B^* B^{-1})(B^* B^{-1})^*\).
For example
\(C(B^*B)^{-1}C=(B^*B)^{-1}-a^2 I\).
The analytic Hardy kernel of \(A\) is exactly the range
of \(\Theta\), since both the first block of \(\Theta\)
and the second block of \(A\) have analytic polynomial
inverses for each \(n\).

There is an absolute \(d>0\) with
\[
       \|\Theta(z)u\|\ge d\|u\|,\qquad
            \|A(z)^*u\|\ge d\|u\|\qquad (|z|\le1).              \tag{NCK5}
\]
To see this put \(J=I-B\). The entries of \(J\) are
nonnegative, strictly upper triangular with all row and
column sums at most one by the binomial coefficients.
For \(|z|=r\) and \(j>i\) the difference \(2^j-2^i\)
is at least \(2^j/2\), giving
\[
      \|E^{-1} J E u\|\le \||E|^{1/2}u\|
\]
by entrywise domination and the Schur estimate. The same
bound holds for \((E J^* E^{-1})^*\) by conjugation of
the variable. For a unit \(u\), if this right side is
at most \(1/2\), the blocks involving \(aB\) or \(aB^*\)
give lower bounds \(a/2\) or \(a/(2c)\). Else
\(\|E u\|\ge 1/4\). For every \(M\) with
\(\Re M\ge\tfrac12 I\), the norm of \(E M E u\) is
at least \(\tfrac12\|E u\|^2\), by removing the
diagonal unitary on the outside and pairing with the
phase rotation of \(u\) on the inside. The same estimate
holds with \(E^*\) on both sides. This proves (NCK5),
for instance with \(d=1/64\) for large \(n\).

## 3. Almost exact relative extremality

Put \(X(z)=E(z)v\), an analytic unit vector on the circle.
The Hardy adjoint on this vector satisfies
\[
 M_A^* X=\frac a c\binom{0}{E B v}
       =\lambda(G X+o_{H^2}(1)),\qquad
 \lambda\le\inf_{\|x\|=1}\|M_A^*x\|\le(1+o(1))\lambda.          \tag{NCK6}
\]
The first block in \(A^*X\) is strictly anti-analytic.
Use (NCK1) for the second block. The lower bound follows
from \(AG=\lambda I\). Thus the least norm of an analytic
right inverse of \(A\) is \((1+o(1))/\lambda\), by
testing its adjoint at \(X\) and using \(G/\lambda\).
Also the row
\[
 L_0=X^* A-(M_A^*X)^*= -c^{-1}(v^* L E,0),\qquad
 H=-\lambda^{-1}L_0\Theta=N v^* B^* C E
\]
is analytic in each case and \(H(0)=0\). Uniformly on
the disk \(\|H-v^* E\|=o(1)\) since \(NBv\to v\)
in the vector norm of (NCK1) and \(\|(I-C)v\|\to0\).
This reproduces the kernel direction from the adjoint
rather than prescribing it separately.

## 4. A common anti-analytic transport

The harmonic extension of \(\Theta^* G\) is
\[
                 D(z)=E(z)^* C R E(z)^* .
\]
It has norm at most one. Uniformly on the whole disk,
\[
 \begin{gathered}
 \sup_{\|u\|=1}\mathbb E_b
     \left(\|(D(\zeta)-D(b))u\|^2+
           \|(D(\zeta)-D(b))^*u\|^2\right)=o(1),                 \tag{NCK7}\\
 \|\Theta D-G\|+\|D X-H^*\|+\|D^* H^*-X\|=o(1).                 \tag{NCK8}
 \end{gathered}
\]
Here \(\mathbb E_b\) denotes the Poisson mean at \(b\).
For (NCK7), first \(\|CR-R\|=O(1/N)\). Indeed
\(\|BR\|\le C_0/N\) by (NCK1) and invertibility of
\(B^*B^{-1}\) with uniformly bounded inverse. We can
therefore replace \(CR\) by \(R\).

Put \(s=1-|b|\) and cut after the last \(j\) with
\(s2^j\le1\), allowing empty parts. The blocks crossing
the cut have small norm by (NCK2). In the low block
take differences of the two diagonal factors separately.
For the outside difference acting on the inside frozen
vector use the row norm bound times
\((\sum_{s2^j\le1}(1-|b|^{2\cdot2^j}))^{1/2}=O(1)\).
For the inside difference use the column bound and
Cauchy–Schwarz on
\(\sum_j |u_j|(1-|b|^{2\cdot2^j})^{1/2}\). This estimates
the second norm over the circle by the triangle inequality.
For the all-high block the mean square of the boundary
value on \(u\) alone is \(o(1)\). Indeed discard the
outer diagonal unitary, expand the square and use the
maximum column norm squared times the Schur bound of
\[
              (|b|^{|2^i-2^j|})_{s2^i,s2^j>1}.
\]
The diagonal is one and the off-diagonal entries are
at most \(\exp(-s2^{\max(i,j)-1})\), giving an absolute
row sum bound by geometric growth, with each first
index counted from the cut. The mean is the center
value so its variance has the same bound. Transpose
and conjugate for the adjoint. This proves (NCK7).

On the circle \(\|\Theta D-G\|\le (1+o(1))\lambda\)
by (NCK4), since \(\Theta\Theta^*\) projects onto
\(\ker A\). Also \(D X=E^* C R v,\ D^* H^*=E R^* C v+o(1)\)
on the circle. This proves (NCK8) there by (NCK1).
Take Poisson means. In the first product freeze \(D\)
at \(b\) by the column part of (NCK7) on each unit input.
In the other products use the row and column estimates
by testing against unit output vectors. This proves
(NCK8) throughout the disk.

Consequently the transport and predictable obstruction
(HKT4)–(HKT6) persist in this example. For the stopping
calculation, the profile \(\|X(b)\|^2\) is radial and
increases continuously from zero to one. The vector
increments are analytic martingale increments. In
(HKT6) only the total second moment is needed, which
is exactly one for \(X\). The small oscillation in
(NCK7) even permits **constant** local operator
approximants \(D(b)\) for the estimate (HKT1) alone.
We do not identify those constants with any particular
kernel multipliers or assert (HKT3).

## 5. The missing commutation is quantitative

Denote the blocks of \(A\) by \(A_1,A_2\). Then
\(\|A_2 X\|_2=o(1)\) by (NCK1), whereas
\[
  \|A_2 A_1 X\|_2^2
   =\frac{a^2}{c^4}\int\|B^* L E^2 v\|^2dm
   =\frac{a^2}{n c^4}\|B^* L\|_{\rm HS}^2
   \ \ge\ \frac{a^2}{4c^4}.
\]
Here the distinct circle powers are orthogonal and
\(L\) has minimum singular value at least \(1/2\).
Use the unit diagonal of \(B^*\). Thus
\(\liminf\|[A_1,A_2]X\|_2\ge a/2\). Blocks from one
scalar bidisk functional calculus commute identically.
The example leaves that case undecided.

As a finite algebra check, at \(\alpha=0.04\),
\(n=8,16,32,56,96,144\), the identities \(A\Theta=0\)
and \(AG=\lambda I\) held to operator error below
\(10^{-11}\) on 22 radii with
\(r^{2^i}=\exp(-2^{i-1-j})\) for equally spaced
\(j\) from \(-1\) through \(n+3\). These checks used
the unscaled row before division by \(c\), with the
right side rescaled accordingly. The measured ratio
\(N\|Bv\|\) was between 1 and 1.004. Fixed \(\alpha\)
and these sizes do not demonstrate the asymptotic
regime in the proof.
