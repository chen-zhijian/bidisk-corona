# Local angular norms and masking the high slots

26 December 2026, approximation track. Part I of the extension to
a fixed number of arbitrary widths. We use the notation, hypotheses
and three proof inputs of
[Porous directions and weighted corona division](../../output/pdf/porous-directions-and-weighted-corona-division.tex)
(PA), with \(a_0\) denoting its porosity constant.
In particular \(F\) is a bidisk algebra row of length \(m\) and
\(0<\delta\le |F|\le1\) on the closed bidisk. We assume
\(\varphi\) nonconstant. Use normalized Haar measure \(dm_0\)
on the angular circle.

## 1. Norms

All the measures use the same probability \(\nu\) on a compact
\(a_0\)-porous \(E\), with arbitrary masses. Write
\(\sigma_t=P_t*\nu\) for width \(0<t\le1\), where
\(P_t(x)=(1-(1-t)^2)/|e^{ix}-(1-t)|^2\). Put \(\sigma_0=\nu\).
A measure in a density formula denotes its density relative to
\(m_0\). Continue to use \(w^d=\varphi(z)u\), with uniform roots
and Haar \(z\). The root basis \(w^r,\ 0\le r<d\), identifies
each fiber at \(u\) with one Hilbert space \(\mathcal E\) of
\(d\)-tuples of \(L^2_z\) coefficients, including any component
indices. Write \(|f|_u\) for that fiber norm, \(\|f\|_W\) for
its square integral norm in an angular measure \(W\). At each
\(u\), slot projections are contractions. In this basis the allowed
angular coefficients in slot \(n\ge0\) are the polynomials of
degrees \(0,\ldots,n\), by PA (11). Use **physical** for the
common closure of the algebra in the measures under consideration.
At fixed positive widths with no singular part its elements are
exactly product Hardy elements. For sums including zero width,
a finite slot expression satisfying the polynomial rule belongs to
the common closure and uses its actual polynomial values.

Let \(0<a\le1\) and let \(W\) be a positive sum of laws of widths
at least \(a\), including \(\sigma_a\) with coefficient at least
one when specified. Normalize to a probability when needed. We have
\[
   W=P_a*\omega,\qquad
   W(u')\le C(1+\operatorname{dist}(u,u')/a)^2 W(u).             \tag{LN1}
\]
Indeed the radii of the Poisson kernels multiply under convolution,
and the ratio follows by comparing denominators. For \(a=1\)
the representation is immediate.

Use a nested dyadic grid on the angular circle, with
\(\mathcal I_a\) its partition into arcs of common length in
\((a/2,a]\). Define for dyadic \(s=2,4,\ldots\) and \(s=\infty\)
\[
  X_s(a,W;f)^2=
     \sum_{I\in\mathcal I_a}W(I)
               \left(\frac1{|I|}\int_I |f|_u^s\,|du|\right)^{2/s}.
                                                                    \tag{LN2}
\]
For infinity use essential suprema, or actual suprema for continuous
fiber fields. For \(s=2\) this is uniformly equivalent to
\(\|f\|_W\) by (LN1). For \(b\le a\), \(X_s(b,W;f)\le C X_s(a,W;f)\)
by concavity on each coarse arc and (LN1). Multiplication by
bounded fields and projection to sets of slots are bounded in these
norms by their pointwise operator bounds.

We will use the following facts.

* If \(D\ge c/a\), smooth angular cutoffs at scale \(D\) with kernel
  bounded by \(C_hD(1+D|x|)^{-h}\), \(h\ge6\), have norm at most
  \(C_c\) on every \(X_s(a,W)\), independent of \(s\). The same
  is true on the fiber coefficient functions with values in
  any Hilbert space. For the three closest cells use the \(L^1\)
  kernel bound and Young's inequality. For cell distance \(j\ge2\)
  in the cyclic ordering the contribution to the normalized cell
  norm is at most \(C_c (1+j)^{-5}\) times the source cell norm.
  By (LN1) passing to the square root weights costs \(C(1+j)\).
  Sum the resulting convolution. The same argument gives a useful
  envelope. If \(A_I=\sup_{u\in I}|f|_u\), the output supremum
  on cell \(I\) is at most
  \(C_c\sum_J(1+\operatorname{dist}_{\rm grid}(I,J))^{-5}A_J\).
  The same envelope controls any number of these operations of
  fixed bounded length, including the complementary cutoff.

* If \(f\) is an angular polynomial of degree at most \(D\) in
  absolute value and \(Da\ge1\), then
  \[
          X_\infty(a,W;f)\le C(Da)^{1/s} X_s(a,W;f).             \tag{LN3}
  \]
  Indeed use a reproducing cutoff and the same distant estimates.
  The near cells use Hölder and the kernel norm \(C D^{1/s}\)
  in \(L^{s/(s-1)}\). In particular if \(X_s\le C s^B\) for all
  dyadic \(s\), the right side can be replaced by
  \(C_B(1+\log(Da))^B\) by taking dyadic \(s\) between
  \(\max(2,\log(Da))\) and twice that number.

* On \(X_s(a,m_0)\), \(s<\infty\), the angular Riesz projection
  costs \(\le C s\). Here is a proof with constants. For real
  trigonometric polynomials \(f\), let \(H\) be the periodic Hilbert
  transform with the convention that \(f+iHf\) is analytic and
  \(Hf\) has mean zero. Squaring yields
  \((Hf)^2=f^2+2H(fHf)-(\int f)^2\). If the scalar real norm at
  exponent \(s\) is \(C_s\), taking norms gives
  \(C_{2s}\le C_s+\sqrt{C_s^2+2}\). Starting at \(C_2=1\)
  this gives \(C_s\le C s\) by iteration. Pairing real Hilbert
  vectors with a Gaussian and integrating gives the same estimate,
  first in finite dimensions and then by approximation. Complex
  coefficients follow by realification.
  To localize, split the input into its cell means and its
  cellwise mean-zero parts. Equivalently, on each output cell use
  the global \(L^s\) bound for the part supported in its three
  closest cells. For the distant part, subtract its output average
  on that cell. The cotangent kernel derivative bounds the
  oscillation by \(C\sum_{j\ge2}(1+j)^{-2}\) applied to the
  corresponding normalized source cell norms on the two sides.
  The average of the full output has square sum with cell weights
  bounded by the global \(L^2\) estimate. The averages of the near
  parts were already bounded. This proves the assertion and the
  identical bound for either Riesz projection.

## 2. High slot division retains these bounds

Suppose \(T\ge4\) is dyadic with \(Ta\ge c>0\).
A physical \(f\) supported in slots \(\ge T\) has one product
Hardy solution \(FY=f\) satisfying simultaneously
\[
         X_s(a,W;Y)\le C_{m,\delta,c}\,s\, X_s(a,W;f)
                         \qquad(s=2,4,\ldots).                  \tag{LN4}
\]
This uses the explicit algorithm of PA (14)--(15). Details matter
since \(s\) will be chosen after the solution has been fixed.
Normalize \(W\) to a probability. By (LN1),
\(X_s(a,W;f)\asymp X_s(a,m_0;\sqrt W f)\). The formula of Input I
has norm at most \(C_{m,\delta}s\) in \(X_s(a,m_0)\), since
\(P^w_{<0}\) is precisely the angular negative projection in the
root basis, including for two-sided functions. Indeed
\(w^{dj+r}=w^r\varphi^j u^j\) for all integer \(j\).

In the algorithm for \(p^n h\), \(p=\varphi\) or \(w^d\),
use the angular law \(P_\theta*\omega\) from (LN1) at the
coarsened width \(\theta=\max(a,8A_0/j)\) at step \(j\ge8A_0\).
The two factors from PA (12) multiply between the weighted and
unweighted \(X_s\) norms at cost \(C\sqrt{\theta/a}\) each by
PA (13). All inner powers in that step are isometries for the
fiber norms. The next input has norm at most \(1/8\) times
the preceding norm by pointwise multiplication, without any
conversion between measures. At the terminal step the crude cost
of the unweighted solution is \(C s/a\). Summation as in (14)
gives the bound \(C s(1+(na)^{-1})\). To use it, put \(n=T/4\)
and split the angular powers by a smooth cutoff retaining through
\(n\), supported through \(2n\). This costs \(C_c\) above. In the
low part strip \(\varphi^n\), in the high part strip \(w^{dn}\).
Both divisions preserve the fiber norms and the slot rule.
This proves (LN4). No analytic inverse uniformly bounded in both
bidisk variables has been used.

## 3. Geometry and transfer between widths

For some \(\lambda>0\) depending only on \(a_0\), every arc of
length \(h\le 2\pi\) satisfies
\[
        |I\cap E_s|\le C h(s/h)^\lambda,\qquad 0<s\le h .         \tag{LN5}
\]
Here \(E_s\) is the \(s\)-neighborhood. Subdivide the arc and
its two neighbors repeatedly in a fixed large integer base as
in [PB2](2026-12-26-porous-with-background.md). At least one
child and its endpoints miss \(E\) at each step below length one.
Stop at lengths comparable with \(s\), and enlarge the retained
arcs by \(s\). This proves (LN5) with possibly smaller \(\lambda\).
The bounded number of steps above length one changes only the
constant.

When \(0\le t\le a\), \(I\in\mathcal I_a\), one has
\[
      \sigma_t(I)\le C\sigma_a(I),\qquad
      \int_{u\in I}\min(1,N\operatorname{dist}(u,v))^2
                  d\Pr_t(v,u)\le C Nt\,\sigma_a(I)
                              \quad(Na\ge1),                    \tag{LN6}
\]
where \(v\sim\nu,\ u\mid v\) is the centered Poisson shift of width
\(t\). For each center within \(2a\) of \(I\) its width \(a\)
law gives \(I\) at least absolute constant mass. Use PA (7) for
the second inequality. At more distant centers the ratio of
kernels is \(\le Ct/a\) on \(I\), which proves both, including
the point-mass interpretation at zero. These estimates permit a
fixed enlargement of the arc on the left, at a fixed cost.

## 4. Bounded masks at a relative scale

For \(N a=M\ge M_0(a_0)\), let \(s_0=a M^{-1/4}\). There is
an analytic polynomial \(\psi_N\) of degree \(\le N/8\) and
norm at most one with
\[
 \sup_{I\in\mathcal I_a}\fint_I|\psi_N|^4\le C M^{-c_0},
 \qquad \sup_{E_{s_0/2}}|1-\psi_N|\le C M^{-c_0}                \tag{LN7}
\]
for some \(c_0=c_0(a_0)>0\). To prove this take \(g\) analytic
with real part the Poisson extension of \(1_{E_{s_0}}\), real at
zero. Its local mean square on any \(a\)-cell is at most
\(C M^{-\lambda/4}\). On the triple cell this follows by the
\(L^2\) bound for the Hilbert transform and (LN5). For the more
distant data use the absolute kernel bound \(C/|x|\) and (LN5)
on dyadic annuli. The resulting sum is
\(O(\sum_{j\ge0}(s_0/(2^j a))^\lambda)\).
Use \(H=M^{\lambda/16}\) in \(Hg/(1+Hg)\). Its modulus is at
most one, its local fourth mean is at most the local second mean
of \(Hg\), and its difference from one on \(E_{s_0}\) is at most
\(1/H\) almost everywhere. Take the Fejér mean of order
\(\lfloor N/8\rfloor\). Jensen and the local averages on translated
arcs preserve the fourth mean estimate, and the Fejér tail costs
\(C/(N s_0)\) on \(E_{s_0/2}\). This proves (LN7).

## 5. Application to a full tail

Assume \(W\ge\sigma_a\), \(V\) physical with
\(X_s(a,W;V)\le C_*s^B\) for all finite dyadic \(s\).
Use dyadic \(R\) with \(A=Ra\) large. Let \(0\le b\le1/R\),
and take a dyadic \(T\ge R\) with \(Tb\le1\), allowing
\(T=\infty\) at \(b=0\). There exists a physical \(Z\) in
slots \(R\le n<T\) with
\[
 \begin{aligned}
   \|Z-P_{[R,T)}V\|_W&\le C A^{-c_1},\\
   \sup_{0\le t\le b}\|Z\|_{\sigma_t}&\le C A^{-c_1},\\
   X_s(b,W+\sigma_b;Z)&\le C(1+s)^{B+1}\quad (b>0).
 \end{aligned}                                                   \tag{LN8}
\]
Here \(c_1>0\) may be smaller than \(c_0\), constants also depend
on \(C_*,B\), and all bounds are independent of \(T\) and the
actual widths. For the second norm the polynomial representatives
are used at width zero.

On \(N\le n<2N\) for dyadic \(R\le N<T\), split by a smooth
angular cutoff retaining \(k\le N/4\) and supported at \(k\le N/2\)
on the nonnegative powers. Call the pieces \(V_N^-,V_N^+\).
Replace them by \((1-\psi_N)V_N^-\) and
\((1-\bar\psi_N)V_N^+\). The degree check of (PB5) now works
without a shift. Both pieces have \(X_s(a,W)\le CC_*s^B\)
before masking. From (LN7), Hölder on cells and \(|\psi_N|\le1\),
the change in \(X_s(a,W)\) is at most
\(C(2s)^B M^{-c_0/(2s)}\) for \(s\ge2\), using the estimate at
\(2s\). Sum over dyadic \(M=Na\ge A\) to get
\(C(1+s)^{B+1}\), with a power saving at \(s=2\).

For a narrower component the original pieces have
\(X_\infty(a,W)\le C(1+\log M)^B\) by (LN3).
On \(E_{s_0/2}\) use the second inequality of (LN7) and (LN6).
Off \(E_{s_0/4}\) the comparison of each kernel gives
\[
           \sigma_t\le C(t/a)(1+a^2/s_0^2)\sigma_a
                              \le C M^{-1/2}\sigma_a
                \qquad(0<t\le b,\ Nt\le1).
\]
At zero width the off-set has zero mass. For the \(X_\infty\)
norm on cells of length at most \(b\), each such cell lies in
\(E_{s_0/2}\) or outside \(E_{s_0/4}\), since \(b\le1/N\).
The nested grids let us use the coarse supremum on either kind
of cell. Thus even the \(X_\infty(b,\sigma_b)\) norm at \(b>0\)
costs at most \(C(1+\log M)^B M^{-\min(c_0,1/4)}\) per block.
Sum geometrically after decreasing the exponent. Finally use
refinement for the old weight and the bound on the original
truncation of \(V\). This proves (LN8), including convergence
in the common closure for the infinite sum at zero width.
