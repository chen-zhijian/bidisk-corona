# R448. Sharp threshold for finite shift multiplicity

28 December 2026, approximation. Working proof. [R447 (DR1)](2026-12-28-r447-sharp-transfer-at-a-prescribed-degree-ratio.md) gives the relative count of [R446 (OC1)](2026-12-28-r446-relative-singular-counts-under-one-shift.md) with every enlargement \(L>s\) and a multiplicity factor. At \(s>1\) this boundary is optimal, even for scalar shifts. A separate sharpness test of (DR1) works with **every** denominator and with the lower-degree target allowed to depend on the row.

## 1. A finite rank comparison

Fix \(m,\delta,F\) as in R447, \(s=S_z(m,\delta)\ge1,\ \gamma>1-(2/\pi)\arcsin(1/s)\). Use any commuting contractions \(S_1,S_2\) on a separable Hilbert space \(X\), \(N=S_1^*, R=F(S_1,S_2)\). Suppose a bounded \(H:\mathcal D\to X\) satisfies
\[
               N H=H U,\qquad U^*U=I,\qquad
               p=\max(1,\dim\ker U^*)<\infty .
\]
No action of the other axis on \(\mathcal D\) is required. As in R446 let \(n_T(t)\) count the spectral subspace of \(|T|\) at and above \(t>0\). Put \(Z=R^*H\). For every \(L>s\), all \(t,\lambda>0\), with constants independent of \(p\),
\[
   \boxed{\quad n_H(t)\le n_Z(\lambda)+
          C p\,\exp[-c(t/\lambda)^{1/\gamma}]\, n_H(t/L).\quad} \tag{FM1}
\]
More precisely take \(a>0\) with \(b=n_H(a)<\infty\) and \(d=n_H(t)-n_Z(\lambda)>0\) finite, \(0<a<t\). Then for every \(\epsilon>0\)
\[
   t\le(s+\epsilon)a+
       C_\epsilon\lambda [1+\log(1+p b/d)]^\gamma .             \tag{FM2}
\]
Constants here and below can also depend on the fixed row parameters and exponent.

First apply R446 §2 invariant selection to \(Z\) at \(\lambda\), using \(Z U=N^{\oplus m} Z\). Restrict to the invariant input \(\mathcal D_0\) where \(\|Z\|\le2\lambda\); its codimension is at most \(n_Z(\lambda)\). There remains a subspace of dimension \(d\) where \(\|Hf\|\ge t\|f\|\). The isometry restricted to \(\mathcal D_0\), still denoted \(U\), has the same defect dimension, by computing the codimension of \(U\mathcal D_0\) in the original domain in two ways.

Now select for the restricted \(H\) an invariant subspace \(\mathcal M\subseteq\mathcal D_0\) of codimension \(\le b\) on which \(\|H\|\le(1+\eta)a\), with a fixed small \(\eta>0\). This uses \(NH=HU\) and the stated variant in R446 §2. The compression of \(U\) to \(\mathcal D_0\ominus\mathcal M\) is a finite contraction. All its unimodular eigenvectors are eigenvectors of \(U\) by equality of norms in compression and reduce \(U\) by isometry. On their span \(\mathcal E\),
\[
                        \|H|_{\mathcal E}\|\le C_{m,\delta}\lambda.
\]
Indeed \(H\) sends eigenvectors into the corresponding eigenspaces of \(N\), and \(R^*\) is bounded below there by the uniform disk estimate of R445 §2. Distinct such spaces and their images are orthogonal. No bound for \(H\) on a general infinite unitary input is needed.

Write \(\widetilde Q(z)=\overline{Q(\bar z)}\). Choose \(\widetilde Q\) as the finite Blaschke product of all interior eigenvalues of the remaining compression, using their algebraic multiplicities. Its degree \(n\) is at most \(b\); the empty product is one. By the characteristic polynomial and invariance of \(\mathcal M\),
\[
     \widetilde Q(U)\mathcal D_0\subseteq\mathcal M\oplus\mathcal E,\qquad
     \|H\widetilde Q(U)\|\le (1+\eta)a+C_{m,\delta}\lambda .    \tag{FM3}
\]
The compression represents the quotient calculus since \(\mathcal M\) is invariant. The denominators are invertible.

Put \(d_0=\lfloor(d-1)/p\rfloor\). If \(d_0<n\) take \(P=F G+Q B\) from (DR1) at degree \(d_0\) and slack \(\eta\). If \(d_0\ge n\) take \(P=Q,\ G=0,\ B=1\). In either case \(\widetilde P(U)\) is an isometry of range codimension at most \(p d_0<d\). Indeed \(\phi_c(U)\) is an isometry by expanding the squares. Its range codimension is \(\dim\ker U^*\) by the shift decomposition, since on a unilateral shift the kernel of the adjoint of \(U-c\) consists of geometric sequences determined by their first entry and the unitary summand contributes none. Codimensions add under products of isometries.

There is therefore a unit \(f\) with \(\|H\widetilde P(U)f\|\ge t\). As \(\widetilde P(U)\) acts on the input, the two-contraction calculus gives
\[
 \begin{split}
 t&\le \|P(S_1)^*H f\|\\
  &\le 2\lambda\|G\|_\infty
          +(s+\eta)\big((1+\eta)a+C_{m,\delta}\lambda\big).
 \end{split}
\]
In the first term we used the small norm on the selected invariant input, and in the second we commuted \(Q(S_1)^*\) past the last coefficient before (FM3). Since \(d_0+1\ge d/p\), choosing \((s+\eta)(1+\eta)\le s+\epsilon\) proves (FM2). Use \(a=t/L,\ s+\epsilon<L\) and rearrange to get (FM1), enlarging \(C\) for bounded \(t/\lambda\). If either count on the right is infinite the claim is automatic. For large \(p\) one can independently use R446 with its original enlargement.

## 2. A lower test for every denominator

Use any finite Blaschke product \(Q\) of degree \(n\ge1\) and \(P\) of degree \(d<n\). In the disk Hardy space write \(K_Q=H^2\ominus Q H^2\). It has dimension \(n\) by the elementary one-factor calculation and \(K_{AB}=K_A\oplus A K_B\). There is a unit \(f\in K_Q\) with \(g=P f\in K_Q\). Indeed \(P K_Q\subset K_{PQ}=K_Q\oplus Q K_P\), and the last summand has dimension \(d<n\). All these functions are regular on the closed disk.

For \(J\in A\) define on \(|\tau|=1\)
\[
       \mathcal L J(\tau,w)
       =\sum_{Q(z)=\tau,\ |z|=1}
            f(z) J(z,w)\overline{g(z)}/|Q'(z)|.
\]
This operator is contractive on scalar and Euclidean vector functions. For every \(u\in K_Q\), the weighted sum of \(|u(z)|^2\) over this fiber equals \(\|u\|_2^2\) identically. Indeed the change of variables on the boundary gives all nonconstant Fourier coefficients zero by \(u\perp Q^j u\) for \(j\ge1\). The sums are continuous by the absence of critical points on the circle. Use Cauchy–Schwarz with \(f,g\). Also \(\mathcal L J\in A\), since all negative frequencies in \(\tau\) vanish by \(Q^j f J(\cdot,w)\perp g\) for \(j\ge1\), and analyticity in \(w\) is preserved. Product Fejér approximation suffices. Finally \(\mathcal L P=1\), and functions of \((Q,w)\) come out of the sum evaluated at \((\tau,w)\).

Consequently for every original parent \(F_*\) of the class,
\[
     P=F_*(Q,w)G+Q B
       \quad\Longrightarrow\quad
     1=F_*(\tau,w)\mathcal L G+\tau\mathcal L B.                \tag{FM4}
\]
All bounds are preserved and \(F_*(Q,w)\) retains the gap on the whole closed bidisk. Both the product and the target may vary with the data. Taking worst parents at any given budget shows that the slice residual at that budget is a lower bound in (DR1), even if arbitrary targets of degree strictly below \(n\) are allowed. For families with bounded \(n/(d+1)\), this and (DR1) give sharp limiting residual \(s\).

## 3. The exact law and a strict barrier to improving (FM1)

Use [P04](../../output/pdf/finite-budgets-and-inexact-moments-in-corona-division.tex) with \(I=zA\), penalty \(u>0\) and \(C(u)>1\). Write \(\alpha=C(u)^{-1/2}\), use \(\sigma,W,v\) from (9)–(11) there, and let \(X=X_\sigma\) be the analytic closure. Use \(S_1,S_2\) multiplication by \(z,w\), \(R=M_F\). Let \(X_z\) be the closure of polynomials in \(z\) only and take
\[
     H:\overline{X_z}\longrightarrow X,\qquad
                    H\bar f=P_X\bar f .
\]
Here the bar on a space denotes conjugate functions. This input carries the isometry of multiplication by \(\bar z\), of defect at most one by cyclicity. It intertwines into \(N=S_1^*\). In fact the marginal is bounded above and below by positive multiples of Haar for the individual law by P04 (18), so it is a unilateral shift of multiplicity one. We have \(\|H\|=1\), attained on constants. For all \(f\in X_z\) and for \(f\in zX_z\) respectively,
\[
 \begin{split}
    R^* H\bar f &= \alpha\sqrt u\, P_{X^m}(v\bar f),\\
        H\bar f &= \alpha P_X(W\bar f)\qquad(f\in zX_z).
 \end{split}
\]
Test (9) and (10) first on polynomial products and extend by density, using boundedness of the symbols. Since \(|W|^2+|v|^2=1\),
\[
 \begin{split}
  \|H\bar f\|^2+u^{-1}\|R^*H\bar f\|^2
     =\alpha^2\big(\|f\|^2
       -\|(I-P_X)W\bar f\|^2-\|(I-P_{X^m})v\bar f\|^2\big),
                        \qquad f\in zX_z .                    \tag{FM5}
 \end{split}
\]
In particular \(n_H(b)=1\) for every \(\alpha<b\le1\), while \(\|R^*H\|\le\alpha\sqrt u\).

Under \(s>1\), P04 (5) and its penalty limit allow \(u\downarrow0\) and changing parents with \(\alpha\to1/s\). Thus for any fixed \(1<L<s\), eventually
\[
                  n_H(1)=n_H(1/L)=1,\qquad n_Z(2\sqrt u)=0 .
\]
Even a factor tending to zero at this enlargement is impossible in (FM1). The role of \(\alpha\) is exact. This observation concerns the one-coordinate input, without an assertion about upper counts for all tests in the other coordinate.

## 4. Arbitrarily many directions with the same obstruction

The last example has a version with \(n_H(1)\) arbitrarily large, still of shift multiplicity one. For any finite Blaschke \(Q\) of degree \(q\ge1\) lift \(\sigma\) in the first coordinate to the positive measure \(\sigma'\) given by
\[
   \int J\,d\sigma'=\int\sum_{Q(z)=\tau} J(z,w)/|Q'(z)|\,
                                                       d\sigma(\tau,w).
\]
Its mass need not equal one. Its first marginal is comparable to Haar by change of variables and the old marginal condition. The spaces may equivalently be formed after dividing by total mass since this scales both norms together. Use the new parent \(F'=F(Q,w)\).

Let \(e_j\) be an orthonormal basis of \(K_Q\), \(1\le j\le q\). The old analytic space in each copy maps onto an orthogonal summand of the new space by \(a\mapsto e_j(z)a(Q(z),w)\), and this holds also for the spaces of the first variable alone. These maps preserve norms by the fiber identity of §2 and polarization. For surjectivity, each power \(z^n\) has fiber coefficients
\[
      h_j(\tau)=\sum_{Q(z)=\tau} z^n\overline{e_j(z)}/|Q'(z)|.
\]
They are continuous and analytic as in §2 using \(Q^l z^n\perp e_j\) for \(l\ge1\). At each fiber the \(q\) vectors form a basis by the polarized identity. Thus \(z^n=\sum e_j h_j(Q)\) there, which also gives surjectivity for polynomials involving \(w\). The same argument works with the orthonormal basis \(e_j^\#=Q\bar z\,\overline{e_j}\) on the circle. Conjugation of this form preserves \(K_Q\) since \(\bar Q e_j\) has only negative frequencies and \(\bar Q e_j^\#\) does also. It is an isometric involution.

On the lifted spaces use
\[
       H'\bar f=P_{X_{\sigma'}}\big(Q(z)\bar z\,\bar f\big).
\]
Multiplication by \(\bar z\) on its input still intertwines into \(M_z^*\), by invariance of the analytic space under \(z\). In the input basis given by the conjugates of the \(e_j\) and the output basis \(e_j^\#\), this operator is exactly the direct sum of \(q\) copies of \(H\), by the fiber calculation. In the output decomposition \(R'=M_{F'}\) likewise acts componentwise. Hence for every \(\alpha<b\le1\)
\[
                   n_{H'}(1)=n_{H'}(b)=q,\qquad
                   \|(R')^*H'\|\le\alpha\sqrt u.               \tag{FM6}
\]
One can take \(q\) as large as desired at each step of the sequence in §3. In particular, merely requiring the high dimension to tend to infinity does not allow \(L<s\) in this class. For \(Q=z^q\) the formula reduces to multiplication by \(z^{q-1}\) before projection and reversal of the \(q\) residues. The changed symbol is explicit. The conclusion does not assert \(q\) large singular values of the unmodified constant-symbol projection, nor of the conductor test without a separate comparison.

The first outstanding quantitative issue for this method is the multiplicity in (FM1). For a general input isometry a scalar product of degree one can discard its whole wandering subspace. An extension would need to save dimensions across channels or exploit extra relations of the actual input. Even an improvement there would still face (FM5)–(FM6). The law construction is conditional on \(s>1\), so it gives no example of failure in the original problem.
