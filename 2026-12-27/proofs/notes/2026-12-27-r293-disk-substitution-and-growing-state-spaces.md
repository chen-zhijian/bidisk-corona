# R293. Disk substitution and growing state spaces

27 December 2026, endpoint. Working proof. We prove two estimates with no restriction on state dimension. The first reduces bounded rank **variation** of an operator to a fixed number of feedback states. The second controls a power of the state operator up to a Hilbert-Schmidt error. Their hypotheses differ. We then give three obstructions to specific attempts to remove restrictions on the states. There is no conclusion for arbitrary state contractions.

Use a countable disjoint union \(X\) of bidisks. Write \(U_X\) for the complement in \(M(H^\infty(X))\) of the closure of the point evaluations. Use nonempty compact connected sets \(C\subset U_X\). A scalar family is uniformly rigid if every assignment to the copies has constant character value on every such \(C\). A family of maps \(p:\mathbb D^2\to\mathbb D\) has **disk substitution** if \(H(p)\) is uniformly rigid with arbitrary disk Schur functions \(H\) varying by copy. These are [R287 §5](2026-12-27-r287-connected-lifts-detected-by-a-summable-family.md) and [R292 §1](2026-12-27-r292-moving-powers-disk-substitutions-and-finite-feedback.md). Open disk constants are allowed. Constants on the circle are separated before an arbitrary disk operation.

We use [R282 §§1–3](2026-12-27-r282-contracting-words-rational-slices-and-one-state-feedback.md) and [R292 §6](2026-12-27-r292-moving-powers-disk-substitutions-and-finite-feedback.md) on the original coordinates. To replace the two coordinates by any two parameters with disk substitution we use the separate graph argument in [R294 §§1–3](2026-12-27-r294-using-disk-substitutions-as-inputs-to-further-observations.md). All dimension reductions and numerical estimates below are on independent variables before using any character argument.

## 1. A bounded rank of variation

Let \(W(x)=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)\) be a holomorphic disk family of contractions on \(\mathbb C\oplus\mathcal H\), with arbitrary Hilbert space \(\mathcal H\). Let \(Y(y)\) be a holomorphic disk family of contractions on \(\mathcal H\). Here and below holomorphy on each input suffices. Assume \(I-d(x)Y(y)\) is invertible pointwise on the open bidisk. Define
\[
       P(x,y)=a(x)+b(x)Y(y)(I-d(x)Y(y))^{-1}c(x),\qquad
       \operatorname{rank}(d(x)-d(0))\le e\quad (|x|<1).          \tag{HF1}
\]
Then \(P\) is a scalar transfer of a word of contractions of length bounded by an absolute constant on \(x,y,x\), with at most \(e+2\) feedback states and pointwise invertible state denominator. In particular \(P\) has disk substitution with uniformity for fixed \(e\). This includes arbitrary constant \(d\). The finite rank subspaces may move freely. The norms of \(d(0)\) and \(Y(y)\) may equal one. One can replace the base point zero by any chosen point in the disk via a disk automorphism. Holomorphy of a contraction on fixed inputs gives operator norm holomorphy as well, since the Taylor coefficients on vectors are bounded operators by the local Cauchy estimates and their series converges in operator norm on smaller disks.

**Changing the state variables.** Write \(d_0=d(0)\),
\[
 D=(I-d_0^*d_0)^{1/2},\qquad D_*=(I-d_0d_0^*)^{1/2}.
\]
For scalar input \(s\), state input \(h\), and outputs \((r,k)^t=W(x)(s,h)^t\), put
\[
       k=D_*u+d_0 h,\qquad t=D h-d_0^*u .                       \tag{HF1a}
\]
We will show that \(u\) can be taken in \(\overline{\operatorname{ran}D_*}\) and that there is a holomorphic disk contraction \(K(x)\) on \(\mathbb C\oplus\mathcal H\) with
\[
    (r,u)^t=K(x)(s,t)^t,\qquad \operatorname{rank}K(x)\le e+2,
                       \qquad \|K_{22}(x)\|\le |x|.              \tag{HF1b}
\]
The identity is required for every original input. The block
\[
             \begin{pmatrix}-d_0^*& D\\ D_*&d_0\end{pmatrix}
\]
is unitary by \(D d_0^*=d_0^*D_*\), obtained by polynomial approximation of the square root. Thus \(\|t\|^2+\|k\|^2=\|u\|^2+\|h\|^2\).

First suppose \(\|d_0\|<1\). Then
\[
   u=D_*^{-1}\big(c(x)s+(d(x)-d_0)h\big),\qquad
   t=D^{-1}\big((I-d_0^*d(x))h-d_0^*c(x)s\big) .
\]
For fixed \(s,t\) this uniquely determines \(h\), hence \(r,u\), holomorphically. Contractivity of \(W\) and the unitary identity give
\(|r|^2+\|u\|^2\le |s|^2+\|t\|^2\). The range of the \(u\) part has dimension at most \(1+e\). At \(x=0,\ s=0\) it is zero, giving the last estimate of (HF1b) by scalar Schwarz tests.

For general \(d_0\) apply this construction to \(\alpha W\), \(0<\alpha<1\), with blocks \(D_\alpha,D_{*,\alpha}\) defined using \(\alpha d_0\). Take a common weak operator limit of \(K_\alpha(x)\) along a subnet as \(\alpha\uparrow1\) of all Taylor coefficients. Explicitly, use weak operator compactness of each coefficient ball by bounded scalar pairings and product compactness. Each coefficient has norm at most one by Cauchy estimates, so summation on compact subdisks gives a holomorphic contraction \(K(x)\) and pointwise weak operator convergence. The rank bound persists by vanishing of all scalar minors of size \(e+3\), and the block norm bound persists by testing pairings.

Here one needs **strong** control of the varying inputs in (HF1b). Expand \(c(x)=\sum c_j x^j,\ d(x)=\sum d_j x^j\). Contractivity of the lower row gives, by testing its adjoint on a vector and integrating on circles increasing to the boundary,
\[
         \sum_{j\ge0}c_j c_j^*+\sum_{j\ge1}d_jd_j^*\le D_*^2
\]
as quadratic forms. In particular for each fixed \(s,h,x\) the vector
\(w=c(x)s+(d(x)-d_0)h\) satisfies
\[
      |\langle w,v\rangle|\le
         \frac{(|s|^2+\|h\|^2)^{1/2}}{\sqrt{1-|x|^2}}\|D_*v\|
\]
by Cauchy–Schwarz. Thus \(w=D_*u\) for unique \(u\in\overline{\operatorname{ran}D_*}\) by representing the resulting functional on that subspace. On the original input \((s,h)\) the corresponding vector for \(\alpha W\) is
\[
        u_\alpha=\alpha D_{*,\alpha}^{-1}D_*u\longrightarrow u
                         \quad\text{in norm}.
\]
Indeed \(A_\alpha=\alpha D_{*,\alpha}^{-1}D_*\) is a positive contraction. It commutes with \(D_*\) and
\[
  D_*^2(I-A_\alpha)^2\le D_*^2(I-A_\alpha^2)
        =(1-\alpha^2)D_*^2D_{*,\alpha}^{-2}\le(1-\alpha^2)I .
\]
Use density of \(\operatorname{ran}D_*\) in its closure. Also \(D_\alpha\to D\) in norm by continuous functional calculus. Consequently \(t_\alpha=D_\alpha h-\alpha d_0^*u_\alpha\to t\) in norm, and taking weak limits in \(K_\alpha(x)(s,t_\alpha)^t=(\alpha r,u_\alpha)^t\) proves (HF1b). We have never used a uniform bound on the original state inverses.

**Factoring the finite rank disk map.** Put \(\mathcal G=\mathbb C\oplus\mathcal H\). We claim
\[
             K(x)=M(x)N(x),\quad
      N(x):\mathcal G\to E,\quad M(x):E\to\mathcal G,\qquad
                  \dim E\le e+2,                                 \tag{HF1c}
\]
with both factors holomorphic contractions. For a proof, let \(\mathcal V\) be the closed span in \(H^2(\mathcal G)\) of \(x^j K(x)v\) for \(j\ge0,\ v\in\mathcal G\), and \(E=\mathcal V\ominus x\mathcal V\). Orthogonality gives \(\mathcal V=\bigoplus_{j\ge0} x^j E\), since \(\bigcap_j x^j\mathcal V=0\). Hence \(M(x)e=e(x)\) defines an isometric multiplication operator from \(H^2(E)\) onto \(\mathcal V\). This follows first on polynomials by the orthogonal sum and then by continuity of evaluations. Multiplication by \(K\) is a contraction into \(\mathcal V\) by integration over circles and polynomial density. Composing with the inverse isometry gives a contraction commuting with shifts, hence multiplication by \(N\). Indeed use its values on constant inputs and then extend from polynomials. For either operator, applying the adjoint to a scalar reproducing kernel times a vector gives the same kernel times the adjoint of the pointwise operator, proving pointwise contractivity.

Every value \(M(x)e\) belongs to \(\operatorname{ran}K(x)\), by continuity of evaluation and closedness of this finite dimensional space. For any finite orthonormal list \(e_1,\ldots,e_b\) of \(E\), pointwise \(\sum\|M(x)e_j\|^2\le e+2\) by rank and contractivity. Integrating over circles and increasing the radii to one gives \(b\le e+2\) by the isometry. This proves (HF1c).

**Closing the feedback.** Define the holomorphic disk contraction
\[
         T(y)=-d_0^*+D Y(y)(I-d_0Y(y))^{-1}D_* .                 \tag{HF1d}
\]
The indicated inverse exists by the hypothesis at \(x=0\). In (HF1a) impose \(h=Y(y)k\). Then \(t=T(y)u\), and the unitary identity proves \(\|t\|\le\|u\|\) for every \(u\), by first solving \(k=(I-d_0Y(y))^{-1}D_*u\). For the original equilibrium \(k=(I-d(x)Y(y))^{-1}c(x)s\), (HF1b) therefore gives \(r=P(x,y)s\) from
\((r,u)^t=K(x)(s,T(y)u)^t\).

Write \(M=(M_1,M_2)^t,\ N=(N_1,N_2)\) in the external scalar and state blocks. The new colligation on \(\mathbb C\oplus E\) is
\[
             \begin{pmatrix}
                0&M_1\\ N_1&N_2 T M_2
             \end{pmatrix}.                                      \tag{HF1e}
\]
It is a word of contractions. On \((s,\xi)\) apply \(M(x)\) to \(\xi\), apply \(T(y)\) to the second output while keeping \(s,M_1\xi\), and apply \(N(x)\) to \(s,T(y)M_2\xi\), using constant permutations. For the lower right block \(A=N_2 T M_2\) one even has
\[
         A^j=N_2 T(K_{22}T)^{j-1}M_2,\qquad
                     \|A^j\|\le |x|^{j-1}\quad (j\ge1)
\]
with the zeroth power convention, since \(K_{22}=M_2N_2\). A fixed state for the lower right block would give \(u=M_2\xi=K_{22}Tu\), hence \(u=0\) by (HF1b) and \(\xi=0\). Thus the denominator is invertible by finite dimensionality. At the original equilibrium choose \(\xi=N(x)(s,T(y)u)^t\). Then \(M_1\xi=r,\ M_2\xi=u\), so the new transfer gives exactly \(P\). This proves the reduction. If \(E=0\) the output is zero. Use R292 §6, or R294 §§1–3 for further substitutions, with this bound on the number of states.

**Without the rank bound.** The same construction still gives (HF1a)–(HF1b) except for the rank claim, and (HF1d). In particular the output of any such system is exactly
\[
        K_{11}(x)+K_{12}(x)T(y)(I-K_{22}(x)T(y))^{-1}K_{21}(x)
                \quad\text{with}\quad \|K_{22}(x)\|\le |x| .
\]
The inverse exists by that inequality. This is useful on a fixed smaller \(x\)-disk. It gives no uniform geometric tail as \(|x|\uparrow1\). The argument through (HF1c) needs the rank bound for a uniform dimension.

## 2. A power estimate up to Hilbert-Schmidt error

Let \(W(x)\) be a holomorphic disk family of contractions on \(\mathbb C\oplus\mathcal H\) with arbitrary Hilbert space \(\mathcal H\). Holomorphy on fixed inputs suffices. Use the block notation
\[
          W=\begin{pmatrix}a&b\\ c&d\end{pmatrix},\qquad
          P(x,y)=a(x)+y b(x)(I-y d(x))^{-1}c(x).                 \tag{HF2}
\]
Take \(|x|,|y|<1\). The inverse exists by the geometric series, and the contraction sends \((1,yv)^t\) to \((P,v)^t\) for \(v=(I-yd)^{-1}c\), giving \(|P|\le1\).

Suppose that for fixed \(m\ge1,\ \rho<1,\ L<\infty\), at each \(x\) one has
\[
        d(x)^m=R+B,\qquad \|R\|\le\rho,\qquad
                               \|B\|_{\rm HS}\le L.             \tag{HF3}
\]
The decomposition need not vary analytically or even measurably with \(x\). For example if \(d(x)^m\) is within \(\rho\) in norm of rank at most \(e\), one can use \(L=2\sqrt e\) whenever the indicated approximant exists, or slightly enlarge \(\rho\) first if given only an infimum.

Then the following two bounds hold simultaneously for every \(t\in\mathbb D\), with \(x\) arbitrary. Write
\[
 \phi_t(P(x,y))=\sum_{j\ge0}h_j(x)y^j,\qquad
                  M=(3\sqrt m+L)/(1-\rho).
\]
We have
\[
 \sup_N\|(h_{i+j+1}(x))_{0\le i,j<N}\|_{S_1}\le M^2,\qquad
                    \sum_{j\ge0}|h_j(x)|\le1+2M^2 .             \tag{HF4}
\]
In particular (CR4) of R282 gives (LE2) for \(P\) on independent variables if nonconstant. R294 §1 allows \(P\) to be applied to any two parameters having disk substitution, retaining that property. Steps in this paragraph also allow \(P\) constant with the stated convention.

**Proof.** Fix \(x\). Put \(D=1-\bar t a,\ \lambda=\sqrt{1-|t|^2}\). A contraction realizing \(\phi_t(P)\) has blocks
\[
     a_t=(a-t)/D,\quad b_t=\lambda b/D,\quad
     c_t=\lambda c/D,\quad d_t=d+\bar t c b/D.                    \tag{HF5}
\]
Indeed, feed a scalar \(s\) and a state \(h\) into the system
\[
       (v,k)^t=W(u,h)^t,\qquad
       (u,r)^t=\begin{pmatrix}\lambda&\bar t\\-t&\lambda\end{pmatrix}(s,v)^t.
\]
The second matrix is unitary. The scalar equations are uniquely solvable since \(D\ne0\). Cancellation of \(|u|^2,|v|^2\) gives \(|r|^2+\|k\|^2\le |s|^2+\|h\|^2\), and the map \((s,h)\mapsto(r,k)\) has blocks (HF5). Setting \(h=yk\) gives \(v=P u\), hence \(r=\phi_t(P)s\).

By telescoping powers, \(d_t^m-d^m\) has rank at most \(m\). Its norm is at most two by contractivity of both powers. Thus \(d_t^m=R+B_t\), with \(\|B_t\|_{\rm HS}\le L+2\sqrt m\), uniformly even when \(D\) is tiny.

Let \(O_N:\mathcal H\to\mathbb C^N\) have rows \(b_t d_t^j\) and \(C_N:\mathbb C^N\to\mathcal H\) have columns \(d_t^j c_t\), \(0\le j<N\). Both have norm at most one. For the first, telescope \(|b_t v|^2\le\|v\|^2-\|d_t v\|^2\) on forward iterates. For the second, apply the same argument to the adjoint system. If \(N>m\), the first \(m\) rows of \(O_N\) have Hilbert-Schmidt norm at most \(\sqrt m\), and the remaining rows are \(O_{N-m}d_t^m\). Therefore
\[
 \|O_N\|_{\rm HS}
       \le \sqrt m+\rho\|O_N\|_{\rm HS}+\|O_{N-m}\|\|B_t\|_{\rm HS}.
\]
For \(C_N\) the last columns are \(d_t^m C_{N-m}\), giving the same inequality. For smaller \(N\) the bound \(\sqrt m\) suffices. Thus both Hilbert-Schmidt norms are at most \(M\).

The matrix in (HF4) is \(O_N C_N\) since \(h_{j+1}=b_t d_t^j c_t\). The trace norm bound follows by Cauchy–Schwarz in the Hilbert-Schmidt pairing against contractions. Also
\[
 |h_{2j+1}|+|h_{2j+2}|
              \le 2\|b_t d_t^j\|\,\|d_t^j c_t\| .
\]
Summing by Cauchy–Schwarz and using \(|h_0|\le1\) proves (HF4). The passage to disk parameters uses the scalar coefficient factorization in R282 (CR5) in the **one** disk \(x\), followed by a length-three word on \(x,y,x\). We make no factorization assertion on a higher dimensional base.

One may also start with the external space \(\mathbb C^{k+1}\) instead of \(\mathbb C\) in (HF2). For every pair of unit input and output vectors the corresponding coefficient of the external transfer is a scalar transfer with unchanged \(d\). Compress the colligation on the external spaces alone, leaving the states intact. Hence all these coefficients have disk substitution, allowing independent choices by copy. After the substitution, close any fixed \(k\) external coordinates as feedback states provided the new state denominator is invertible pointwise. The resulting scalar has disk substitution by the final induction in R292 §6. This permits both an infinite block under (HF3) and a bounded number of additional states with no inverse norm hypothesis.

All these rigid entries, and the sums allowed in R287 (CL5), may be used with one further arbitrary scalar in a row of fixed finite length with \(\delta\le |F|\le1\). R287 §5 gives a bounded holomorphic inverse with a single bound for fixed class data. For bidisk algebra parents the gap is on the closed bidisk. Dilating the column sufficiently close to radius one for the individual parent makes its pairing differ from one by at most \(1/2\) there. Dividing by this pairing gives an algebra column at cost at most twice the holomorphic bound.

## 3. Why normality alone cannot give (HF4)

If \(d(x)\) is normal for every \(x\), the bounds (HF4) hold at \(t=0\) with \(M=1\) without (HF3). In fact at fixed \(x\) put \(D=(I-d^*d)^{1/2}=(I-dd^*)^{1/2}\). Contractivity implies \(b^*=D u,\ c=Dv\) for unit ball vectors \(u,v\) by \(|b h|,\ |c^* h|\le\|Dh\|\) and representation on \(\overline{\operatorname{ran}D}\). Hence
\[
      \sum_{j=0}^{N-1}\|d^{*j}b^*\|^2
       =\sum_{j=0}^{N-1}\|D d^{*j}u\|^2
       =\|u\|^2-\|d^{*N}u\|^2\le1
\]
and likewise for \(d^j c\). The same factorization in §2 gives the stated bounds. This yields absolute oscillation trees in the independent variables by R282 (CR5), hence rigidity for the output after disk substitutions by R294 and uniform division with one free scalar by R287. The normalized coefficient assertion for all \(t\) is different.

Here are constant colligations with \(d=rU\) for finite dimensional unitary \(U\) on which the normalized coefficient sum in (HF4) diverges. The output depends only on \(y\).

For \(N=2^n\) use polynomials \(A_0=B_0=1\) and
\[
       A_{j+1}=A_j+z^{2^j}B_j,\qquad B_{j+1}=A_j-z^{2^j}B_j .
\]
Both at stage \(j\) have \(2^j\) coefficients of modulus one by disjoint supports. Their squared moduli on the circle sum to \(2^{j+1}\) by induction. Hence
\[
       G(z)=zA_n(z)/(2\sqrt{2N})
\]
is bounded by \(1/2\) on the disk, with \(G(0)=0\). For \(H=(1+G)/(1-G)\) use the probability \(\Re H(\bar\xi)\,dm(\xi)\) on the unit circle with normalized Haar measure. Its moments give
\[
        \int (1-z\xi)^{-1}\Re H(\bar\xi)\,dm(\xi)
                    =(1+H(z))/2=1/(1-G(z))
\]
by Fourier expansion. Replace the probability by a finite one \(\mu\) matching the first \(N\) moments. Indeed the integral of \((\xi,\ldots,\xi^N)\) is a limit of convex combinations, and each finite combination reduces to at most \(2N+1\) points by eliminating a weight along a real affine dependence. The latter set of combinations is compact.

Let \(U\) be diagonal with the atoms of \(\mu\) as entries and \(v\) the unit vector of square roots of the masses. Write
\[
    J(z)=v^*(I-zU)^{-1}v,\qquad G_\mu=1-1/J .
\]
Here \(\Re J>1/2\), and \(G_\mu\) agrees with \(G\) through degree \(N\). For \(r=1-1/(2N)\) put
\[
      W=\begin{pmatrix}
          r&-\sqrt{1-r^2}\,v^*U\\
          \sqrt{1-r^2}\,v&rU
         \end{pmatrix}.
\]
After the unitary change of state input \(h\mapsto Uh\), this acts by a two dimensional rotation on the scalar and the \(v\) channel, and scales the remaining channels by \(r\). It is a contraction. Directly
\[
  P(y)=r-(1-r^2)(J(ry)-1)/r,\qquad
                        \phi_r(P(y))=-G_\mu(ry)/r .
\]
The first \(N\) nonconstant coefficients of the last function have absolute sum at least \(\sqrt N/(4\sqrt2)\), since \(r^{N-1}\ge1/2\). This rules out the normalized sum bound under normality alone. It is no obstruction to disk substitution for these one-variable examples.

## 4. Simultaneous scalar compressions can require linearly many queries

We test a proposed replacement for the three scalar tests of [R288 (FL12)–(FL15)](2026-12-27-r288-character-localization-for-finite-state-feedback.md). At each node allow an arbitrary scalar probe
\[
                   H(e^*W f),                                    \tag{HF6}
\]
where \(e,f\) are any constant unit vectors and \(H\) any disk Schur function, followed by a partition [R281 (LE1)](2026-12-27-r281-iterating-the-scalar-level-extension.md) with bounds \(B,K\ge1\). The choices may use the entire analytic example and all earlier labels. Constant probes need no query. This includes rotated quadratic compressions and moving normalizations. It excludes direct queries of the original disk variable and probes of products of several copies of \(W\).

Fix any \(0<\tau\le1/4\) and put \(a=1-2\tau\). For every \(n\) there is a polynomial disk contraction \(W(z)\) with \(n\) states, \(d=0\), whose scalar transfer \(P=a(z)+b(z)c(z)\) satisfies the following. If a tree of (HF6) has depth at most \(D\) and
\[
                         n>256 B^2K^2D,                           \tag{HF7}
\]
then some leaf contains both a zero of \(\phi_a(P)\) and a point where \(|\phi_a(P)|\ge1/3\). Thus even at a fixed target scale this model cannot give a dimension independent (LE2) tree at radius \(1/3\).

Use the \(n\) coordinate vectors \(v_j\) of the state space and the values
\[
      W_0=\begin{pmatrix}a&0\\0&0\end{pmatrix},
      \qquad
      W_j=\begin{pmatrix}a&\sqrt\tau\,v_j^*\\
                              \sqrt\tau\,v_j&0\end{pmatrix},
                            \quad 1\le j\le n .
\]
They are strictly contractive since \(1-a-\tau>0,\ 1+a-\tau>0\) give positivity of \(I\mp W_j\) on the active two dimensional space. These are values of a single contraction at **interior** points. Take the \(n+1\) roots of unity \(\xi_j\) and
\[
     l_j(z)=\left(\frac1{n+1}\sum_{k=0}^n(\bar\xi_j z)^k\right)^2 .
\]
Then \(l_j(\xi_i)=\mathbf1_{i=j}\) and \(\sum|l_j(z)|\le1\) on the closed disk by orthogonality of the finite Fourier matrix. Hence \(W(z)=\sum l_j(z/r)W_j\) is strictly contractive there for \(r<1\) sufficiently close to one by uniform continuity for this finite polynomial. It takes the listed values at \(r\xi_j\). The corresponding transfer values are \(a\) and \(a+\tau\), so the normalized values are zero and \(1/(3-2\tau)\). The first column entry \(a(z)\) here means the upper left entry of the polynomial, equal to the constant target \(a\) at the test points.

For one probe let \(s_j=e^*W_j f\) and \(A=\|e_{\rm st}\|^2+\|f_{\rm st}\|^2\), where the subscript denotes the state part. Then
\[
       1-|s_0|\ge 2\tau+A/4,\qquad
                 \sum_{j=1}^n |s_j-s_0|^2\le2\tau A .
\]
Indeed the product of the two scalar input and output moduli is at most \(1-A/2\). With pseudohyperbolic distance \(d_{\mathbb D}\) this gives
\[
 \sum_{j=1}^n d_{\mathbb D}(H(s_j),H(s_0))^2
       \le \frac{2\tau A}{(2\tau+A/4)^2}\le1                   \tag{HF8}
\]
by Schwarz–Pick and \(|1-\bar s_0 s_j|\ge1-|s_0|\). On the path at \(r\xi_0\) choose a largest label at each step. Its weight is at least \(1/B\). It remains positive within pseudohyperbolic distance \(h=1/(16BK)\). In fact the segment from the probe value \(s\) to any such point has length at most \(2h(1-|s|)/(1-h)\) and boundary distance at least \((1-|s|)/2\). Integrate the derivative bound of (LE1). By (HF8) at most \(256 B^2K^2\) other test points can be lost at each query. This proves (HF7), even for adaptive choices.

On arbitrary constant input matrices there is also an exact measurement obstruction. For a deterministic algorithm using fewer than \(n/2\) bilinear probes chosen from the preceding numerical answers, follow its queries on \(W_0\). A state unit vector orthogonal to the state parts of all the input and output vectors gives exactly the same answers on the corresponding matrix \(W_j\) with that vector in place of \(v_j\). This version presumes access to the unknown matrix only through those answers. The polynomial example concerned a known analytic function and the partition model.

These failures do not preclude character selection, which can choose labels and domains before the scalar tests. Indeed this example depends only on one disk, and with \(d=0\) the term \(bc\) is already a short product of blocks.

## 5. An obstruction to a universal sparse choice of state directions

A different proposed strategy is a single family of analytic functions of the matrix data which would choose a bounded dimensional subspace seeing the equilibrium, as the lattice functions of R288 and R292 do in one state dimension. There is a topological obstruction even to continuous functions with a uniform absolute tail at small values.

Fix \(0<\sigma<1\). For \(x\) on the **real** unit sphere \(S^{n-1}\), consider
\[
          V_x=\begin{pmatrix}0&\sqrt{1-\sigma}\,x^t\\
                                 \sqrt{1-\sigma}\,x&0\end{pmatrix}.
\]
These are strict contractions with \(I-d=I,\ S=1-P=\sigma\) and normalized equilibrium \(u=\sqrt{(1-\sigma)/\sigma}\,x\). Suppose that for every \(n\) there are countably many continuous functions \(J_i(x)\) with
\[
 \sum_i |J_i(x)|\le K,\qquad
 \left|\sum_i J_i(x)\right|\ge b>0,\qquad
     \lim_{h\downarrow0}\ \sup_{n,x}\sum_{|J_i(x)|<h}|J_i(x)|=0 . \tag{HF9}
\]
Here constants can depend on the fixed scale. This includes any uniform bound on \(\sum|J_i|^p\) for \(0<p<1\) together with the lower bound on the sum. Choose \(h>0\) so the tail below \(2h\) is less than \(b\).

For each index suppose a fixed real subspace \(L_i\) of dimension at most \(D\) is given, possibly depending on \(n\). If
\[
        |J_i(x)|>h\quad\Longrightarrow\quad
                         \operatorname{proj}_{L_i}x\ne0,          \tag{HF10}
\]
then \(n\le DK/h\). Complex subspaces of dimension \(D_0\) may be used at cost \(D=2D_0\) by spanning the real and imaginary parts of a basis.

Indeed the open sets \(\{|J_i|>h\}\) cover the sphere by (HF9), with at most \(K/h\) of them at any point. Take a finite subcover and smooth nonnegative weights \(\psi_i\) subordinate to it summing to one. For instance normalize finitely many smooth bumps from a cover by smaller spherical caps, grouping by index. Put
\[
             T(x)=\sum_i\psi_i(x)\operatorname{proj}_{L_i}x .
\]
Then \(x\cdot T(x)>0\) by (HF10), so \(T/\|T\|\) is homotopic to the identity by normalizing the straight segments. If \(n>DK/h\), its range is contained in a finite union of proper subspaces, one for each possible active set. It misses a point on the sphere and is homotopic to a constant by stereographic projection. This is impossible for \(n\ge2\), since the integral of the pullback of a volume form over the sphere is invariant under smooth homotopy by Stokes' theorem, and the identity and the constant give different integrals. In dimension one the nonzero projection requirement already gives the result.

Thus no dimension independent version of (HF9) can select even a nonorthogonal direction by a bounded dimensional list for each large index at this scale. In particular the condition would hold if every such index supplied a fixed center approximating \(u\) within error strictly smaller than its norm. This tests a universal analytic formula on the matrix data. It does not exclude functions chosen separately on an individual bidisk realization with no continuity requirement across the family \(V_x\), or tests which estimate the scalar output without detecting any direction. The scalar output on this sphere is constant.

## 6. Remaining question

The rank condition (HF1) restricts how the whole state operator varies. The power condition (HF3) controls the two finite matrices of orbit vectors in §2 after every scalar normalization. The normal example defeats that route through uniform coefficient sums alone. The other examples limit the types of simultaneous scalar or sparse directional tests. An open test is to find a dimension independent procedure using the actual disk variables for transfers (HF2) with \(d(x)\) normal for every \(x\), allowing its norm to approach one, and with both inputs having disk substitution. For that question we want disk substitution of the output as well. The one-variable examples in §3 do not test that dependence. Nothing above resolves unrestricted uniform division, the weighted estimate in P01 (3), or strictness at the slice endpoint.
