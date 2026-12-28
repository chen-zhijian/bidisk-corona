# R369. Uniformly bounded columns and nearly disjoint witnesses on the same law

27 December 2026, endpoint. Working proof. This handles the possible concentration in [R367 §5](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md). We penalize a second probability in both Hilbert norms of a Hankel form and use minimax on the resulting square sums. A single real Gaussian projection of the column then yields analytic polynomial approximations to a balanced partition. No uniform bound on those scalar polynomials is claimed.

## 1. Statements

Fix \(m,\delta\) and let \(F\) range over the algebra rows with Euclidean norm between \(\delta\) and one on the closed bidisk. Let \(\nu\) be a probability on the closed bidisk with the **relative first-norm** property
\[
       \left|\int F G\,d\nu\right|\le\lambda\int |G|\,d\nu
                          \qquad(G\in A(\mathbb D^2)^m),          \tag{DNP1}
\]
where \(0<\lambda\le1\). In particular this includes every exact norming law in R367 with \(\lambda=1/K(F)\), and the law supported at \(rx\) from an exact norming law for \(F(r\,\cdot)\). In the latter case any conclusions on that support using analytic squares can also be applied directly to the row \(F(r\,\cdot)\) and original law on the torus.

Assume \(S_z(m,\delta)\le1\). Fix \(\gamma>0\) and \(0<\epsilon<1/2\). With constants depending on these data and \(m,\delta\), put
\[
                    D_\lambda=\exp(c\lambda^{-1/\gamma}).
\]
For all sufficiently small \(\lambda\), there is a finite **polynomial** column \(B\), with no prescribed length, satisfying
\[
  \boxed{\quad \|B\|_\infty\le1,\qquad
      \Re\int B^{\mathsf T}B\,d\nu\ge1-\epsilon,\qquad
      \left\|\int B B^*\,d\nu\right\|\le D_\lambda^{-1}.\quad}    \tag{DNP2}
\]
Here the last norm is operator norm. In particular \(\int|\Im B|^2\le\epsilon/2\), and \(\int(1-|B|^2)\le\epsilon\). Both use standard Hermitian length with real and imaginary parts taken entrywise.

The following version allows the constant \(c\) and threshold on \(\lambda\) to depend also on a fixed integer \(q\ge2\). For **any prescribed list** of at most \(\exp(D_\lambda)\) complex Borel functions \(a\) of modulus at most one, there is a partition into \(q\) Borel sets \(E_j\) with \(|q\nu(E_j)-1|\le\epsilon\) and polynomials \(v_j\) such that, with \(\nu_j=|v_j|^2\nu\),
\[
 \begin{split}
     \|v_j\|_{2,\nu}=1,\qquad
     &\|v_j-\sqrt q\,1_{E_j}\|_{2,\nu}\le\epsilon,\quad
      \|\nu_j-q\,1_{E_j}\nu\|_{\rm TV}\le\epsilon,\\
     &\left|\int a\,d\nu_j-\int a\,d\nu\right|\le\epsilon
                                \qquad\text{for the entire list},\\
     &\inf_{FG=1}\int|G|\,d\nu_j\ge(1-\epsilon)/\lambda,\\
     &\left|\int FG\,d\nu_j\right|
           \le\lambda\int|G|\,d\nu_j+\epsilon\|G\|_{2,\nu_j}
                                   \qquad(G\in A^m).
 \end{split}                                                     \tag{DNP3}
\]
The total variation norm is full mass. Thus these witnesses have pairwise overlap at most \(2\epsilon\) and their average is within \(\epsilon\) of the initial probability. The simultaneous accuracy concerns a family fixed before the partition. The actual restrictions need not have the cost assertion for unbounded solutions. All bounds hold without a degree limit on the parent.

## 2. Penalizing arbitrary extra mass

Let \(\pi\) be any probability on the closed bidisk. Fix \(0<\alpha<1/4\) and use
\[
         \rho=\nu+\alpha\pi,\qquad X=\overline A^{L^2(\rho)}.
\]
Take the two commuting coordinate multipliers on \(X\), which are contractions even with interior mass. Form \(H:\overline X\to X\) by
\[
                \langle u,H\bar v\rangle_\rho=\int uv\,d\nu,
\]
using conjugate functions for the domain and first argument linear in the pairing. It is contractive, and it intertwines the conjugate coordinate multipliers into the coordinate adjoints by the displayed identity. Moreover
\[
           \|H\|\ge (1+\alpha)^{-1},\qquad \|R^*H\|\le\lambda,
                 \quad R=M_F .
\]
For the first bound use the two constant inputs. The norm is detected by a unit vector on the input side: the constant gives norm at least the stated threshold. For the second bound use (DNP1) on products \(Gv\) and Cauchy–Schwarz in \(\nu\) followed by domination by \(\rho\), first for algebra entries and then by continuity. Thus R367 §2 applies with \(t=(1+\alpha)^{-1}\) and \(b=1-\alpha^2\). In particular the singular count at
\[
                       \beta=(1-\alpha^2)/(1+\alpha)=1-\alpha
\]
is at least \(d=\lceil\exp(c_\alpha\lambda^{-1/\gamma})\rceil\), by decreasing \(c_\alpha>0\) and taking \(\lambda\) sufficiently small, uniformly in \(\pi\).

By the symmetric form argument of R367 §3 take \(d\) orthonormal functions \(u_i\) in \(X\) with \(\Re\int u_i^2\,d\nu\ge1-\alpha\). Since \(\|u_i\|_{2,\rho}=1\), they satisfy
\[
                     \int |u_i|^2\,d\pi\le1 .
\]
For the column \(U=d^{-1/2}(u_i)\) the synthesis norm of its entries from Euclidean coefficients into \(L^2(\nu)\) is at most \(d^{-1/2}\). By polynomial approximation in \(X\) there is a polynomial column \(P\) with
\[
    \Re\int P^{\mathsf T}P\,d\nu\ge1-2\alpha,\quad
    \left\|\int PP^*d\nu\right\|\le 2/d,\qquad
    \int |P|^2\,d\pi\le 1+\alpha .
\]
Indeed choose the column error in \(L^2(\rho)\) smaller than both \(\alpha^{3/2}/4\) and \(1/(4\sqrt d)\). The synthesis error is bounded by the column error, and both scalar integrals follow by the triangle inequality and Cauchy–Schwarz.

Consider the convex hull of the continuous real functions \(|P|^2\) satisfying the **first two** inequalities, with no condition involving \(\pi\). It contains a function everywhere below \(1+2\alpha\). Otherwise separate it from the open convex set of functions strictly below that constant. Since the latter is downward closed, the separating functional is positive. After normalization it gives a probability \(\pi\) contradicting the last bound above. For a resulting finite combination of columns stack \(\sqrt{\theta_i}P_i\) with the convex coefficients \(\theta_i\). The first inequality is retained by linearity. The synthesis bound \(\sqrt{2/d}\) is retained by triangle and Cauchy–Schwarz across the blocks, regardless of any correlations between them. Divide by \(\sqrt{1+2\alpha}\). This yields (DNP2) by taking \(4\alpha\le\epsilon\) and reducing the exponential constant.

Even without \(S_z\le1\), R363 and the unconditional part of R367 give this argument at a fixed smaller threshold. For instance take \(\rho=\nu+\pi,\ t=1/2\) and an admissible fixed \(b>0\) from R367. Now \(\beta=b/2\), still with \(\int |u_i|^2d\pi\le1\). Polynomial approximation with slack \(b/4\) and the same separation, using final square bound two, give the conclusion with \(1-\epsilon\) replaced by \(b/8\) and \(\gamma\) as in R359 (LRC1). This variant gives no near-reality for use below.

## 3. A balanced partition from one projection

Fix an auxiliary accuracy \(\zeta>0\), to be chosen sufficiently small in terms of \(q,\epsilon\). Use (DNP2) with accuracy \(h\) as small as needed in terms of \(q,\zeta\). Denote its exponential lower bound by \(D=\exp(c_h\lambda^{-1/\gamma})\). Take a real standard Gaussian vector \(g\) of the dimension of \(B\), and set
\[
    Y=g^{\mathsf T} B,\qquad X=\Re Y,\qquad U=\Re B,\qquad V=\Im B .
\]
At each point \(X\) has law \(|U|Z\), \(Z\) standard real normal, allowing \(|U|=0\). Also \(\int(1-|U|^2)\,d\nu\le h,\ \int|V|^2\,d\nu\le h\).

Take consecutive real intervals \(I_j\), partitioning the line with any fixed endpoint convention, each of standard normal probability \(1/q\). For each interval take bounded Lipschitz approximants \(0\le l_j\le1\) to its indicator, with error bounded by a function \(0\le e_j\le1\) which is also Lipschitz and has \(\mathbb E e_j(Z)<\zeta\). This is possible by short linear ramps supported near the finitely many finite endpoints for the error majorant.

For any such profile \(l\) and \(|a|\le1\) the quantity \(\int a\,l(X)\,d\nu\) has expectation within
\[
      \operatorname{Lip}(l)\,\mathbb E|Z|\int(1-|U|)\,d\nu
           \le h\operatorname{Lip}(l)
\]
of \((\int a\,d\nu)\mathbb E l(Z)\). Its Lipschitz constant as a function of \(g\) is at most \(\operatorname{Lip}(l)/\sqrt D\), by Cauchy–Schwarz in \(\nu\) and the covariance bound in (DNP2) on real inputs. Apply the elementary Gaussian estimate in R367 §4 to both real and imaginary parts, including also \(a=1\) among the tests. With probability tending to one as \(\lambda\downarrow0\), simultaneously for all profiles and all prescribed tests of list length at most \(\exp(\sqrt D)\), every deviation from expectation is at most \(\zeta\). This uses the union bound against \(C\exp(-c_{q,\zeta}D)\) with the profiles fixed before \(\lambda\).

Taking \(h\) small, for \(E_j=\{X\in I_j\}\) we obtain on this event
\[
      \left|\int a\,1_{E_j}\,d\nu-q^{-1}\int a\,d\nu\right|
          \le 6\zeta,\qquad \int e_j(X)\,d\nu\le3\zeta.         \tag{DNP4}
\]
The result includes possible masses exactly at endpoints. Reducing the final exponent to at most \(c_h/2\) allows the announced list size.

To implement the partition analytically, for each \(j\) choose a real polynomial \(p_j\) with \(\mathbb E|p_j(Z)-l_j(Z)|^2<\zeta^2\). The density used here follows because an \(L^2\) function orthogonal to every polynomial gives, after multiplying by the normal density, a finite measure with entire Laplace transform by Cauchy–Schwarz. All derivatives at zero vanish, so uniqueness of the Fourier transform gives zero measure. Then
\[
        \mathbb E_g\int|p_j(Y)-l_j(X)|^2\,d\nu\le 2\zeta^2       \tag{DNP5}
\]
for \(h\) small enough. In detail, the pointwise Gaussian expectation is a continuous bounded function of \((|U|^2,U\cdot V,|V|^2)\) on the compact set of covariance matrices with trace at most one. Use their continuous positive square roots on a two-dimensional standard Gaussian input and polynomial growth for dominated convergence. In \(\nu\)-mean these triples tend to \((1,0,0)\) as \(h\) decreases, since \(|U\cdot V|\le|V|\). Uniform continuity now gives (DNP5). All choices of the polynomials and profiles precede the final choice of \(h\).

By Markov choose a single \(g\) giving (DNP4) and for which the sum over \(j\) of the squared errors in (DNP5) without expectation is at most \(8q\zeta^2\). Thus
\[
       \|p_j(Y)-1_{E_j}\|_{2,\nu}\le\sqrt{8q}\,\zeta+\sqrt{3\zeta}.
\]
Each \(p_j(Y)\) is an algebra polynomial, whereas \(X\) was used only to define the sets. Normalize these polynomials in \(L^2(\nu)\) to obtain \(v_j\). By (DNP4) at \(a=1\), their distances to \(\sqrt q\,1_{E_j}\) tend uniformly to zero as \(\zeta\downarrow0\) for fixed \(q\). Consequently so do the first-norm errors between the squared moduli and \(q1_{E_j}\), by Cauchy–Schwarz. This and (DNP4) give the first two lines of (DNP3) with arbitrary slack.

Finally take \(\zeta\) small enough that \(\|v_j-\bar v_j\|_{2,\nu}\le\epsilon\). Then
\[
 \left|\int FG v_j^2\,d\nu\right|\le\lambda\int|G|\,d\nu_j,
 \qquad
 \left|\int FG(|v_j|^2-v_j^2)\,d\nu\right|
                     \le\epsilon\|G\|_{2,\nu_j}.
\]
The first is (DNP1), the second uses \(|F|\le1\). In particular \(|\int v_j^2\,d\nu|\ge1-\epsilon\) by Cauchy–Schwarz. Use the first inequality alone on exact solutions. This proves the last two assertions of (DNP3). The average and overlap follow by the triangle inequality and disjointness of the sets.

## 4. Scope

The hypothesis allows taking the same law in the interior and at the boundary by applying the argument separately before and after Poisson transport. One can similarly impose finitely many weighted balance tests on the original law after fixing the row. For example if the law has finite support one can list all sign patterns on its atoms whenever their number fits the list bound. A partition with two balanced cells cannot be balanced against all such patterns, by taking the sign of the partition. This is consistent with the exponential lower count in R367.

A restriction of \(\nu\) can have very different division properties from a nearby positive law when columns are unbounded. Also the scalar polynomial normalization in §3 is solely a second-norm normalization. The weighted error in the last line of (DNP3) does not yield a first-norm test for unrestricted columns. A next test is to localize (DNP2) by additional restrictions on the analytic functions being synthesized, especially one-coordinate or bounded-length matrix products. The rank argument as given uses invariance under the full coordinate action in both axes. No full inverse estimate is proved.
