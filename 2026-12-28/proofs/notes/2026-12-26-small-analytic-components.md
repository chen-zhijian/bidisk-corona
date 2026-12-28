# Small analytic components separate the signed process hull

26 December 2026. Approximation and endpoint tracks. Use (FM1)–(FM6)
of [Fractional means](2026-12-26-fractional-means.md) and (ST1)–(ST8)
of [Signed process tests](2026-12-26-signed-process-tests.md).
In particular the interpolation input is Borovitskiy's Theorem 4
as specified in that first note. All measures below are probabilities
except for the signed tests and the indicated differences.

## 1. Result and scope

Fix any \(0<c\le1\le C<\infty\) in the sampling condition
of [062, (2)](../../output/pdf/bidisk-corona-2026-12-24/notes/062-bounded-solutions-with-analytic-moments.tex).
Let \(\mathscr S_{c,C}\) be its signed hull as in the preceding
note, allowing arbitrary starting points. Write \(m\) for
product Haar. There are real polynomials in the coordinates
and their conjugates of the form \(g=\sum |A_i|^2\),
\(g(0,0)=0\), and strictly positive trigonometric polynomial
origin densities \(\rho\), with
\[
 \sup_{\sigma\in\mathscr S_{c,C}}\left|\int g\,d\sigma\right|
        \le C'(c,C),\qquad
 \int g\,dm\le C'(c,C),\qquad
                         \int g\,\rho\,dm\longrightarrow\infty . \tag{SC1}
\]
In particular the answer to the signed decomposition question
of [062, §7] is **negative**. Indeed
\((\rho-1)m/2\) is an annihilator of norm at most one.
No fixed multiple of that signed hull contains the unit
ball of all annihilators. The same conclusion holds using
differences of origin laws on the curves in (3) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex),
with any prescribed divergent envelope. For each fixed \(g,\rho\)
use large \(N\) and weak convergence for the weighted and unweighted
curves, so the last two integrals remain separated. Both laws
represent zero at all sufficiently large \(N\), by the strictly
mixed frequencies of the fixed density. More explicitly, the mixed
terms cannot become constant after multiplication by \(z^a w^b\)
and substitution except via a nonzero multiple of \((N+1,-N)\).
One index would then have to be at least \(N\) in negative magnitude.
This is impossible for the fixed lower bounds on the two indices.

This is an obstruction to a proposed **sufficient** decomposition.
It makes no claim of a corona counterexample.

## 2. A finite family on independent variables

Choose \(p_*\le p<q<1\), taking \(p_*\) from (FM1).
Use the constant-axis construction of Section 2 of the fractional
means note at exponent \(q\) and smooth as in (FM6). Fix a
polynomial \(a\), \(a-1\in zw A\), and one strictly positive
polynomial origin density \(\rho_0\) such that
\[
      \int |a|^q\rho_0\,dm<1,\qquad
      \beta=\int |a|^p\rho_0\,dm<1 .
\]
The second follows by the power mean inequality. Set
\(M=\max(1,\|a\|_\infty)\), using the whole bidisk. Fix
\(0<\tau<1/(4M)\). Choose continuous cutoffs in \([0,1]\),
\(C_0(s)=1\) on \([0,1]\) and zero for \(s\ge2\), and
\(D_0(s)=1\) on \([0,\tau]\) and zero for \(s\ge2\tau\).

Take a small \(0<\eta<\tau\). Put
\(n=\lfloor\eta^{-(p+q)/2}\rfloor\) and choose a finite
integer \(l\) with \(\beta^l\le\eta^{q-p}\).
Use \(nl\) independent variables \(u_{ij}\in\mathbb T^2\),
each of law \(\rho_0\,dm\), in lexicographic order. Define
continuous functions successively by
\[
 \begin{split}
       C_i&= C_0\left(\sum_{h<i}|b_{hl}|^p\right),\qquad
       b_{i0}=\eta C_i,\\
       D_{ij}&=D_0(|b_{i,j-1}|),\\
       b_{ij}&=b_{i,j-1}
            (1+D_{ij}(a(u_{ij})-1)),\qquad 1\le j\le l .
 \end{split}                                                     \tag{SC2}
\]
Crucially \(C_i\) uses only previous rows of variables, and
\(D_{ij}\) only strictly earlier variables. For every point of
this finite product,
\[
          |b_{ij}|\le 2M\tau<1,\qquad
          \sum_{i=1}^n |b_{il}|^p\le3 .                         \tag{SC3}
\]
Indeed whenever the current modulus is \(\ge2\tau\) the
multiplier is one, and otherwise the next modulus is at most
\(2M\tau\) by convexity of the disk. The last sum can exceed
two by at most one summand, after which only zeros are added.

Conditioned on all earlier rows, a row with \(b_{i0}\le\eta\)
has probability at most \((\eta/\tau)^q\) to reach modulus
\(\tau\) by time \(l\). Until this first time it is the plain
product with successive factors \(a\), whose absolute \(q\)-th
power is a nonnegative supermartingale. Use the stopped product
at this bounded time. On paths with no such event the final
\(p\)-th moment contribution is at most \(\eta^p\beta^l\),
again using the plain product. Hence
\[
 E |b_{il}|^p\le(\eta/\tau)^q+\eta^p\beta^l\le C_\tau\eta^q,
 \qquad
                  E C_i^2\ge1-C_\tau n\eta^q .                  \tag{SC4}
\]
The last estimate is Markov's inequality for the earlier
sum. We have \(n\eta^q\to0\) whereas \(n\eta^p\to\infty\).

## 3. Realization by bidisk polynomials

For these fixed finite parameters approximate **each** \(C_i,D_{ij}\)
uniformly by a real trigonometric polynomial on only its
strictly earlier variables, retaining values in \([0,1]\).
Use product Fejér means or the exact constant for empty inputs.
Write \(\widehat C_i,\widehat D_{ij}\) for these approximants.
In (SC2) replace the coefficients by their approximants directly,
without recomputing the cutoffs. By continuity of finite products
choose the approximations sufficiently good that, on the whole
product torus,
\[
 \sum_i \left|\eta\widehat C_i
             \prod_j(1+\widehat D_{ij}(a(u_{ij})-1))\right|^p
       \le4,\qquad E\widehat C_i^2\ge 3/4                       \tag{SC5}
\]
for all sufficiently small \(\eta\). No uniform degree is required.

Substitute \(u_{ij}=(z^{m_{ij}},w^{m_{ij}})\) in order, with
integers \(m_{ij}\) as large as necessary relative to all earlier
choices. Insert a carrier power \(k_i\) just before the first
substitution in row \(i\). The following are analytic polynomials:
\[
 \begin{split}
 A_i &=\eta(zw)^{k_i}\widehat C_i,\\
 R_i &=\prod_{j=1}^l
          (1+\widehat D_{ij}(a(z^{m_{ij}},w^{m_{ij}})-1)),\\
                 f_i&=A_i R_i .
 \end{split}                                                     \tag{SC6}
\]
Indeed the coefficients after the earlier substitutions are
Laurent polynomials of already fixed degrees. The power \(k_i\)
clears all negative exponents in \(\widehat C_i\), leaving
both exponents at least one. Similarly \(a-1\) has only
strictly positive exponents in **both** coordinates, so
each new \(m_{ij}\) can clear both negatives in its product
with the previous coefficient. All functions in (SC6) are
defined on the closed bidisk after this clearing.

The density
\[
             \rho=\prod_{ij}\rho_0(z^{m_{ij}},w^{m_{ij}})
\]
is a strictly positive origin density and the expectations of
\(\widehat C_i^2\) against it agree with the independent ones.
For this impose at each step that \(m_{ij}\) exceed the sum of
all earlier powers times a common integer exceeding all absolute
coordinate degrees in the original finite products
\(\prod\rho_0\) and \(\widehat C_i^2\prod\rho_0\).
Then no nonconstant frequency tuple of any of these products
can become constant. For the density, the last nonconstant
factor determines both signs, which are strictly mixed.
The carrier powers do not occur in these products.

We specify further size choices below. Regardless of them,
on the whole bidisk,
\[
             |A_i|\le\eta,\qquad \sum_i |f_i|^p\le4.              \tag{SC7}
\]
Use the boundary estimates (SC5), \(|(zw)^{k_i}|=1\) there,
and separate subharmonicity. For
\[
                 g_0=\eta^{p-2}\sum_i |A_i|^2
\]
we already have \(g_0(0)=0,\ \int g_0\rho\,dm\ge3n\eta^p/4\).

## 4. Controlling the Levi form and the gradient

Choose the powers in the same order as above, inserting integers
\(N_i\) after \(k_i\) and before all \(m_{ij}\) in row \(i\).
Write \(d(z,w)=\min(|z|,|w|)\) and
\(E_i=\{d\le1-1/N_i\}\). Take \(2\le N_1<N_2<\cdots<N_n\).
When choosing \(k_i\) for \(i>1\), impose also
\[
                      |A_i|\le 2^{-i}\eta
                        \quad\text{on } E_{i-1}.                \tag{SC8}
\]
This is possible by multiplying the already cleared polynomial
by an additional power of \(zw\), which decays uniformly there.

After fixing \(A_i\), let \(L_i\ge1\) bound its complex gradient
norm on the closed bidisk. Take \(N_i\) sufficiently large
that the nonnegative functions
\[
 V_i=B n\eta^{p-2}L_i^2 N_i^{-2}
                         (|z|^{2N_i}+|w|^{2N_i})
\]
satisfy \(\|V_i\|_\infty\le2^{-i}\), with \(B\) an absolute
constant, for example \(64\). On the complement of \(E_i\)
their Levi forms satisfy
\[
             \mathcal L V_i\ \ge\ n\eta^{p-2} L_i^2 I .           \tag{SC9}
\]
Indeed both diagonal powers \(|z|^{2N_i-2},|w|^{2N_i-2}\)
are at least \(e^{-2}\) there.

Now choose the powers \(m_{ij}\) so large that, in addition
to the previous requirements, on \(E_i\) we have
\[
        |f_i|\le2\eta,\qquad
           |\partial(f_i-A_i)|\le e_i,\qquad
                 n\eta^{p-2}e_i^2\le 2^{-i}.                    \tag{SC10}
\]
For each successive factor its nonconstant part is a fixed
Laurent coefficient times \(a(z^m,w^m)-1\). After clearing
the negative powers its \(C^1\) norm on \(E_i\) tends to zero
as \(m\to\infty\). Indeed one coordinate has modulus at most
\(1-1/N_i\), both exponents are at least \(m\) minus a fixed
constant, and differentiation costs only \(O_i(1+m)\) at
that step. Use a sufficiently small tolerance for each of
the finitely many factors to make their product close to one
in \(C^1(E_i)\). All constraints here apply only to newly
chosen integers. This justifies the simultaneous choices.

For a small \(\epsilon>0\) with
\(n\epsilon^{p/2}\le1,\ \epsilon\le\eta^2\), put
\[
   U_i=(|f_i|^2+\epsilon)^{p/2},\qquad
   \Psi_0= |z|^2+|w|^2+\sum_{i=1}^n (U_i+V_i).
\]
By (SC7) and subadditivity, \(0\le\Psi_0\le8\).
At a point in \(E_i\), differentiation gives
\[
 \mathcal L U_i
   \ge(p/2)^2(|f_i|^2+\epsilon)^{p/2-1}|\partial f_i|^2
   \ge c_p\eta^{p-2}|\partial f_i|^2 .
\]
Together with (SC9)–(SC10), summing yields
\[
                         \mathcal L g_0\le C_p\mathcal L\Psi_0.  \tag{SC11}
\]
For the first derivative split indices at each point into
\(J=\{i:(z,w)\in E_i\}\) and its complement. If \(J\ne\emptyset\)
all indices in it except its first satisfy (SC8) at this
point. Thus \(\sum_{i\in J}|A_i|^2\le 2\eta^2\). For every
tangent vector \(v\), Cauchy--Schwarz gives
\[
 \left|\eta^{p-2}\sum_{i\in J}\bar A_i\partial_v A_i\right|^2
     \le 2\eta^p\,\mathcal L g_0[v].
\]
For the remaining indices replace \(2\eta^2\) by \(n\eta^2\)
and use (SC9), obtaining a bound by
\(\eta^p\sum_i\mathcal L V_i[v]\).
Since \(\eta\le1\), (SC11) implies
\[
                          |\partial g_0|^2\le C'_p\mathcal L\Psi_0.
                                                                    \tag{SC12}
\]

## 5. Applying the signed estimate

Set \(\Psi=\Psi_0/8\) and \(g=g_0/C''_p\), with \(C''_p\)
large enough in (SC11)–(SC12). These are fixed rescalings
independent of \(\eta,n\). All hypotheses of the signed test
criterion hold, including (ST5) by the positive sum form
and (ST2) with \(\kappa=c/2\). This proves the first assertion
of (SC1). Since \(\Psi-g\) is plurisubharmonic and \(g(0)=0\),
the Haar mean of \(g\) is at most one by separate submeans.
Its \(\rho\,dm\) mean tends to infinity by Section 3. This
proves (SC1).

The separation persists if one fixes any finite list of
sampling bounds and takes the common hull, by weakening the
two bounds to encompass the list. Nothing here excludes a
division theorem based on a different family of steps, or
on costs that vary with the measure. Nor do (SC11)–(SC12)
supply any lower bound on a Bezout cost for gapped data.
