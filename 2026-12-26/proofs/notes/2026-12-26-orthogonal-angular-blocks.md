# Arbitrary angular masses on uniformly porous supports

26 December 2026. Working proof using orthogonal Laurent polynomial
projections in place of doubling estimates. This note proves the
zero-width case of [Branched porous directions](2026-12-26-branched-porous-directions.md)
**without any doubling hypothesis**.

Let \(F\) be a length-\(m\) bidisk algebra row with
\(\delta\le |F|\le1\) throughout the closed bidisk. Choose independent
Haar \(z\) and \(u\) of any probability law \(\nu\) supported on
an \(a\)-porous compact \(E\subset\mathbb T\), in the sense of
[Porous compression](2026-12-26-porous-compression.md). Choose \(w\)
uniformly on the roots of \(w^d=\varphi(z)u\), for any integer
\(d\ge1\) and any disk inner \(\varphi\). Write \(\mu\) for the
law of \((z,w)\). We prove
\[
     b_{C_\epsilon}(F,\mu)\le\epsilon,\qquad
          C_\epsilon=C(m,\delta,a,\epsilon).                     \tag{AB1}
\]
This permits arbitrary ratios of masses even between adjacent cells.
The conditional moments still put \(\mu\in\mathcal P_z\).
We use the scalarization (BR4), the degree reduction (AC1), the
power removal (BR8)–(BR10), and their indicated inputs. The case
of constant \(\varphi\) follows by ordinary disk division and
polynomial density on an angular support missing an arc, so assume
it nonconstant.

## 1. Angular bands independent of the slot decomposition

Use \(w=\xi u^{1/d}\), with \(\xi^d=\varphi(z)\) uniform on its
roots independently of \(u\) at fixed \(z\), and the cut of (AC1).
Write \(R(u)=F(z,\xi u^{1/d})\), \(y=w^d\).
The ambient space and slot notation are those of (BR2), including
slots starting at negative indices. A multiplication of functions
of \(z,\xi\) adds their lower slot bounds, with a possible additional
carry. Fix
\[
     L=\sum_{r<d}\xi^r\ell_r(z),\qquad
       \sum_r\|\ell_r\|_{H^2_z}^2\le1 .
\]
Let \(Y(u)\) be the bounded family of scalar columns in (BR4) on
the whole circle in \(u\), so \(R(u)Y(u)=1,\ |Y|\le K\) and
\(Y\) starts in slot \(-1\). Our initial inverse is \(Z=YL\).
Thus \(R Z=L,\ \|Z\|\le K\).

Put \(E_j=\operatorname{span}\{u^k:|k|\le j\}\) in \(L^2(\nu)\),
\(E_{-1}=0\), and let \(\mathsf N\) be diagonal with eigenvalue
\(j\) on \(E_j\ominus E_{j-1}\). The subspaces span the whole
angular space by uniform density of trigonometric polynomials followed
by \(L^2\) density. Zero-dimensional summands cause no problem.
All these operations extend by the identity in the other variables
and commute with slot projection. In particular they preserve lower
slot bounds. A bounded operator-valued Laurent polynomial in \(u\)
of degree at most \(h\) has angular matrix bandwidth \(h\) in this
decomposition: it sends \(E_j\) into \(E_{j+h}\), and so does the
adjoint in the opposite direction.

Take a fixed real smooth function \(\chi\) on the real line, supported
in \([-2,2]\), equal to one on \([-1,1]\), valued in \([0,1]\).
For dyadic \(N=2^j\) put
\[
    D_N=\chi(\mathsf N/(2N))-\chi(\mathsf N/N),\qquad Z_N=D_N Z.
\]
The angular support of \(Z_N\) lies in \([N,4N]\).
For a multiplier \(B\) of bandwidth \(h\le N/8\),
\[
    \|[B,D_N]Z\|\le C(h/N)\|B\|
               \|\mathbf1_{[N/2,5N]}(\mathsf N) Z\| .             \tag{AB2}
\]
The block support statement follows from the bandwidth. For the
norm, conjugating \(B\) by \(e^{it\mathsf N}\) gives an operator
trigonometric polynomial of degree \(h\): apply first to finite
matrix sections or decompose into the \(2h+1\) bounded diagonals.
Its derivative is bounded by \(C h\|B\|\) by scalar Bernstein and
dual testing. Fourier inversion of the fixed smooth cutoff gives
(AB2) by the finite first absolute moment of its Fourier transform.
All norms of multiplication by \(B\) in this assertion use only
its essential bound on \(E\).

## 2. The low part of the row applied to one band

Fix a large numerical slot multiplier \(A=64\) and a small
\(0<\tau<1/16\). All sums over \(N\) below are dyadic starting at
a sufficiently large fixed \(N_0\) depending on the accuracy and the
fixed parameters only. We claim
\[
   \|P_{<AN}(R Z_N)\|
       \le C\tau\|\mathbf1_{[N/2,5N]}(\mathsf N)Z\|
                    +C K e^{-\alpha N}.                         \tag{AB3}
\]
Use a smooth cutoff \(R_N\) in the original \(w\)-degree of \(F\)
through \(d(AN+3)\) with support through \(2d(AN+3)\). It has norm
\(\le C\), and the omitted multiplier starts in slot \(AN+3\).
The cutoff preserves the projected pairing with \(Z_N\) and with
\(Z\). Since \(D_N(R Z)=D_N L=0\), the left side equals the norm
of \(P_{<AN}[R_N,D_N]Z\). By (AC1) and the last paragraph of that
note we can approximate \(R_N\) on \(E\) with error
\(\le C e^{-\alpha N}\) by a polynomial \(B_N\) in \(u\) of degree
\(\le\tau N\). This is uniform in \(z,\xi\) on the boundary, and
the operator norm there is bounded. The coefficients start in slot
zero by interpolation. Apply (AB2) to \(B_N\), and use the ordinary
norm bound for the two errors on replacing \(R_N\). This proves
(AB3). Small commutators at all the scales here use the **polynomial
bandwidth on the support**, with the cost of (AC1) in its threshold.

## 3. Bounded approximate inverses at the band scale

There are columns \(S_N(u)\) starting in slot \(-1\), of angular
polynomial degree at most \(N/8\) and bounded by \(K+1\) on \(E\),
with
\[
  \|P_{<AN}((1-R S_N) f)\|\le C_K\tau\|f\|
                     \quad(f\text{ starting in slot }-1).       \tag{AB4}
\]
For this step take the normalized square of a Fejér kernel in the
angular variable, of order \(J=\lceil C_*N/\tau\rceil\).
Its first absolute angular moment is bounded by \(C/J\) by integrating
the bound \(C J(1+J|t|)^{-4}\). Let \(S_N^0\) be its convolution
with \(Y\) on ordinary Haar measure in \(u\). This Laurent polynomial
of degree at most \(2J\) has norm \(\le K\) on the circle and the
same lower slot bound. In the projected defect use \(R_N\) in
place of \(R\) at both \(u\) and the direction \(v\) being averaged,
since the products \(Y(v)f(u)\) start in slot \(-2\). The difference
\(\|R_N(u)-R_N(v)\|\le C_a A N\operatorname{dist}(u,v)\)
for \(u\in E\) follows by the root derivative, Bernstein and the
cut separation. Thus the convolution defect costs \(C_{K,a}AN/J\).
The family \(Y(v)\) consists of bounded analytic coefficients after
the factor \(\varphi^{-1}\) is removed, as in (BR4), so the lower
slot bounds in these mixed products hold. Apply (AC1) to \(S_N^0\)
to obtain \(S_N\) with exponentially small uniform error on \(E\)
and the indicated degree. Increase \(N_0\) as needed for (AB4).
This construction uses the whole-circle inverse only in an unweighted
angular convolution, independently of \(\nu\).

## 4. Cancellation and summation

Set \(Z_*=\chi(\mathsf N/N_0)Z\) and
\[
  H_N= Z_N-\iota_R(S_N\wedge Z_N)
      =(1-R S_N)Z_N+S_N(R Z_N),\qquad
  G=Z_*+\sum_{N\ge N_0}H_N .                                    \tag{AB5}
\]
The tensor products are scalar in the roots \(\xi\). The sum of
the \(Z_N\) telescopes in \(L^2\) to \(Z-Z_*\).
The arrays \(S_N\wedge Z_N\) have angular support in
\([7N/8,5N]\) by the bandwidth property, with squared norm sum
at most \(C_K\) by bounded overlap for the \(D_N\). Thus their sum
converges in \(L^2\) and is bounded independently of \(N_0,\tau\).
Consequently \(R G=L,\ \|G\|\le C_K\), with all terms starting
in slot at least \(-2\).

By (AB3)–(AB4),
\[
       \|P_{<AN}H_N\|\le C_K\tau
       \|\mathbf1_{[N/2,5N]}(\mathsf N)Z\|+C_K e^{-\alpha N}.     \tag{AB6}
\]
For the term \(S_N(R Z_N)\) here, the projection on \(R Z_N\)
must be through slot \(AN\) **inclusive** because of the possible
negative slot in \(S_N\). Use (AB3) with \(P_{<AN+1}\), valid
with the same \(R_N\) since \(Z\) starts at \(-1\). To sum the
left sides as vectors, replace \(R\) by \(B_N\) in the projected
first expression for \(H_N\) in (AB5). The error is at most
\(C_K e^{-\alpha N}\), using the \(-2\) lower bound for the wedge
and the cutoff. The remaining projected terms have angular support
in \([N/2,6N]\) and thus bounded overlap. Therefore
\[
        \left\|\sum_{N\ge N_0}P_{<AN}H_N\right\|
             \le C_K\tau+C_K\sum_{N\ge N_0}e^{-\alpha N}.        \tag{AB7}
\]
Here and below the positive exponent can decrease between estimates,
but depends only on the fixed parameters and \(\tau\). No square
sum over an unrestricted collection of near-projections is used.

## 5. Transfer of the kept terms to the physical space

We approximate the vectors \(P_{\ge AN}H_N\) in the physical
closure \(\mathcal H\). In (AB5) both \(Z_N\) and the arrays
\(S_N\wedge Z_N\) have Laurent polynomial degree \(\le5N\) in
the angular variable. This is an assertion about membership on
\(E\). A polynomial representative may have very large coefficients,
which the following argument does not estimate. In the root basis
write such an array as \(\sum_{r<d}\xi^r U_r(z,u)\). Each \(U_r\)
has a Laurent representation as indicated with coefficients starting
in slot at least \(-2\); choose a fixed linear right inverse for
the finite-dimensional restriction map if the representation is
not unique.

For a positive conversion multiply \(U_r\) by \(u^{5N}\) and replace
\(\xi^r u^{-5N}\) by \(w^r\) times a positive polynomial of degree
\(\le N\) approximating \(u^{-5N-r/d}\) on \(E\). For a negative
conversion multiply \(U_r\) by \(u^{-5N}\) and replace
\(\xi^r u^{5N}\) by \(w^r\) times a polynomial in negative powers
from \(-N\) to \(-2\) approximating \(u^{5N-r/d}\).
Both approximations have errors \(\le C e^{-\alpha N}\) by (AC1)
and its substitution rule, uniformly in \(r,d\). They cost at most
this error times the **original norm of the array**, by orthogonality
of the roots for every \(z,u\) and the unimodular factors. We have
not used the sum of the norms of the Laurent coefficients.

Use the positive conversion for \(Z_N\) and for the wedge against
a smooth cutoff retaining the powers of \(F\) through \(12dN\),
supported through \(24dN\). Use the negative conversion for the
wedge against the remainder divisible by \(w^{12dN}\). Then project
to slots \(\ge AN\). In the positive part the integer angular
degree in (BR2) is at most \(11N+24N+1\le AN\), including a carry.
In the negative part the monomials have the form
\(w^s y^j u^{-k}=w^s y^{j-k}\varphi^k\) with \(j\ge12N\),
\(2\le k\le11N\), \(0\le s<d\). Thus two negative slots are
harmless. Use polynomial approximation on the remainder preserving
the factor first if necessary. Hence the approximants are physical
and the total error is bounded by \(C_K\sum e^{-\alpha N}\).
Their sum converges in the closed physical space by (AB5), (AB7)
and absolute summability of the errors.

For \(Z_*\) alone use the negative conversion with \(N_0\) in place
of \(N\) and then multiply by \(y^M\) with \(M=12N_0\), making
the result physical. Multiply the other approximants by the same
factor. Combining the estimates, for any prescribed \(\beta>0\)
we may first choose \(\tau\) small and then \(N_0\) large to get
\[
  \operatorname{dist}(y^M G,\mathcal H^m)<\beta,\qquad
            \|G\|\le C_K,\qquad R G=L .                         \tag{AB8}
\]
This is (BR7) at \(T=\infty\), with a possibly different common bound.
The distance is in the ambient norm, and physicality of \(y^M L\)
is not assumed here.

Finally apply the phase approximation in Section 4 of Branched
porous directions to \(u^{r/d}\) with a fixed finite list of
negative coefficients. This requires only a gap in \(E\), and
(AB8) supplies the requisite approximation for each normalized
\(L_k\) there with the same \(M\). There is no high-slot remainder
at zero width. This yields (BR8). The positive-ratio power identity
at \(d,dN\), and the bounded scalar multipliers in (BR10), give
(BR9) and (AB1) exactly as in that note. The coefficient estimates
of (BR10) use only equal masses on the roots over each direction.
No estimate on mass ratios between directions has entered.

The use of (AC1) in (AB3) and (AB6) is on \(E\) itself. A positive
Poisson smoothing generally has full support and cannot be inserted
into those arguments. The result also does not cover an arbitrary
sequence of supports whose porosity constants tend to zero.
