# R376. Schwarz transfer for Hankel counts at a wandering law

27 December 2026, endpoint. Working proof. We give a lower count at every threshold below \(1/\max(1,S_z)\) for arbitrary two-sided kernels, and an upper comparison at extremal laws when \(S_z>1\). The latter uses a disk of probabilities. Its singular value estimate is sharp on actual torus laws without the small-row condition. We give a separate necessary condition on the *one-variable marginal* for improving the cost in [R373 (FLP1)](2026-12-27-r373-factoring-every-target-through-linear-constraints.md). No counterexample to uniform division is asserted.

Use \(A=A(\mathbb D^2)\), Euclidean norms and fixed \(m,\delta\), with \(\delta\le |F|\le1\) throughout the closed bidisk for \(F\in A^{1\times m}\). Put \(s=S_z(m,\delta)\), \(s_0=\max(1,s)\). For a torus probability \(\rho\) put \(X_\rho=\overline A^{L^2(\rho)}\) and let \(J_\rho:\overline{X_\rho}\to X_\rho\) be orthogonal projection restricted to conjugate functions. Its bilinear pairing is \(\int fg\,d\rho\) with the first argument of the inner product linear. The same notation on one circle uses the disk algebra. Write \(a_{n+1}(H)\) for distance to operators of rank at most \(n\), or equivalently the infimum of the norm restricted to closed subspaces of codimension at most \(n\). For \(t>0\) let \(n_H(t)\) count the spectral subspace of \(|H|\) on \([t,\infty)\), allowing infinity. We use strict slack when passing from approximation numbers to counts.

## 1. A short absolute comparison

Let \(S_1,S_2\) be commuting contractions on a Hilbert space \(X\), \(N_i=S_i^*\), \(R=F(S_1,S_2)\), and let \(H:Y\to X\) be bounded with
\[
             N_1HH^*N_1^*\le HH^*,\qquad \|R^*H\|\le\lambda .
\]
Only one axis inequality is needed. For every \(\gamma>1-(2/\pi)\arcsin(1/s_0)\), \(\epsilon>0\), uniformly in \(n\ge0\),
\[
  \boxed{\displaystyle
  \|H\|\le (s_0+\epsilon)a_{n+1}(H)
                 +C_{\epsilon,\gamma}\lambda[1+\log(1+n)]^\gamma .}
                                                               \tag{SHT1}
\]
Constants throughout can also depend on \(m,\delta\).

Indeed \(N_1H=HT\) for a contraction \(T\) on \(Y\). Define \(T^*\) by \(H^*v\mapsto H^*N_1^*v\), extend continuously and use zero on the orthogonal complement. Take a unit \(y\in Y\) and a subspace \(U\subset Y\) of codimension at most \(n\). Use [R374 (TPC1)](2026-12-27-r374-single-products-exact-moments-and-bounded-balanced-cuts.md) at \(k=2\) with the first factor \(Q\) in \(z\), requiring \(\widetilde Q(T)y\in U\), where \(\widetilde Q(z)=\overline{Q(\bar z)}\). The conjugates of the equations against an orthonormal basis of \(U^\perp\) are linear in \(Q\). They extend to polynomial tests by setting \(w=0\) first. Thus
\[
  1=FG+QB,\qquad \|Q\|_\infty\le1,\quad\|B\|_\infty\le s_0+\epsilon,
  \quad\|G\|_\infty\le C_{\epsilon,\gamma}[1+\log(1+n)]^\gamma .
\]
Take adjoints on \(Hy\). By the commuting two-contraction calculus as in [R270 §3](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md), the first term costs at most \(\lambda\|G\|_\infty\). The second costs at most \((s_0+\epsilon)\|H|_U\|\), since \(Q(S_1)^*Hy=H\widetilde Q(T)y\). Infimize in \(U\), then take the supremum in \(y\).

For each fixed \(0<b<1/s_0\), \(0<t\le\|H\|\), \(\lambda>0\), this gives
\[
       n_H(bt)\ \ge\ C^{-1}\exp(c(t/\lambda)^{1/\gamma}).       \tag{SHT2}
\]
Choose \((s_0+\epsilon)b<1\), and if \(n=n_H(bt)\) is finite, substitute \(a_{n+1}(H)\le bt\). Also \(n\ge1\). This improves the unconditional permitted *absolute* threshold in R373 (FLP3), within the stated exponent range. It does not give the factor \(n_H(t)\) of [R367 (ARN2)](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md). In R373 §§2–3 choose \(1/L<b<1/s_0\) for any \(L>s_0\), recovering that constant in (FLP1). R374 §7 already gives this latter conclusion directly with length control.

## 2. A disk of laws and a sharp singular value estimate

Let \(\nu\in\mathcal P_z\), so \(\int zA\,d\nu=0\), and take any \(q\in zA\) with \(\|q\|_\infty\le1\). For \(a\in\mathbb D\) define
\[
 \frac{d\mu_a}{d\nu}
       =\Re\frac{1+\bar a q}{1-\bar a q}
       =\frac{1-|a q|^2}{|1-\bar a q|^2},\qquad
             T_r(b)=\frac{r+b}{1+rb}\quad(0\le r,b\le1).
\]
These are probabilities, and \(a\mapsto\int p\,d\mu_a\) is analytic for \(p\in A\). Indeed all the terms containing positive powers of \(q\) vanish in the integral. We claim, uniformly at every \(n\ge0\),
\[
 \boxed{\displaystyle
       a_{n+1}(J_{\mu_a})\le T_{|a|}\big(a_{n+1}(J_\nu)\big).}  \tag{SHT3}
\]
An inner assumption on \(q\) is unnecessary.

Lift to the joint law \(\pi\) of \(x=(z,w)\sim\nu\) and a circle point \(\xi\) conditionally distributed by the Poisson measure at \(q(x)\), taking a point mass for boundary values. The marginal of \(\xi\) is Haar since \(\int q^k\,d\nu=0\) for \(k>0\). The lift of \(\mu_a\) is \(\pi_a=P_a(\xi)\pi\) with \(P_a(\xi)=(1-|a|^2)/|1-\bar a\xi|^2\), by the Poisson formula. Let \(X\) be the closure of polynomials in \(z,w,\xi\) for \(\pi\). Its set of functions is unchanged under \(\pi_a\), with equivalent norms for each fixed \(a\). Denote the corresponding Hankel operators by \(\mathcal J_a\). Restriction of the bilinear form to functions of \(x\) gives \(a_j(J_{\mu_a})\le a_j(\mathcal J_a)\) by isometric inclusion and its adjoint. At \(a=0\) there is equality. In fact conditional expectation \(E\) given \(x\) is a contraction \(X\to X_\nu\), equal on polynomials to evaluation at \(\xi=q(x)\), and
\[
                       \int fg\,d\pi=\int (Ef)(Eg)\,d\nu.
\]
The polynomial identity extends by continuity. This factors \(\mathcal J_0\) through \(J_\nu\) by two contractions.

Use the isometry \(M_\xi\) on \(X\) with its original norm and let \(W=X\ominus\xi X\). Write
\[
                  X=\bigoplus_{j\ge0}\xi^j W\ \oplus\ X_u,
                 \qquad X_u=\bigcap_{j\ge0}\xi^jX .
\]
This follows by successive orthogonal differences. For \(f,g\in X\), the function \(A_{f,g}(\xi)=\mathbb E_\pi(fg\mid\xi)\) has no negative Fourier coefficients, since \(\int \xi^j fg\,d\pi=0\) for \(j\ge1\), first on polynomials and then by continuity. If \(f\in X_u\), all Fourier coefficients vanish by writing \(f=\xi^k f_k\) for arbitrarily large \(k\). For \(f,g\in W\),
\[
        \mathbb E_\pi(|f|^2\mid\xi)=\|f\|_\pi^2,\qquad
                    |A_{f,g}(\xi)|\le\|f\|_\pi\|g\|_\pi .
\]
The first statement uses orthogonality to all positive shifts of \(f\) and conjugation. The second uses conditional Cauchy–Schwarz. Poisson extension therefore gives a bounded analytic bilinear form \(A(a)\) on \(W\) with norm at most one. Use the same notation for its operator \(\overline W\to W\).

On finite sums \(f=\sum_{j\ge0}\xi^j f_j+f_u\), define \(E_a f=\sum_j a^j f_j\in W\). This map is contractive in the norm for \(\pi_a\). Indeed the conditional inner products of \(W\)-vectors are constant by polarization, so the squared norm of the sum without \(f_u\) is the Poisson integral of \(\|\sum_j \xi^j f_j\|_W^2\), which dominates the squared evaluated norm. Its cross term with \(f_u\) vanishes even conditionally. All integer translates of a vector of \(X_u\) remain in \(X_u\) and are orthogonal to \(W\). Thus \(E_a\) extends by density, and inclusion of \(W\) is an isometric right inverse. By the preceding Fourier identities,
\[
                 \int fg\,d\pi_a=A(a)[E_a f,E_a g].
\]
Consequently \(\mathcal J_a\) and \(A(a)\) have the same approximation numbers by the two contractive factorizations.

Restrict the first input of \(A(0)\) to a closed subspace of codimension at most \(n\) on which the norm is at most \(b\). For any unit vector therein and any unit second input the scalar analytic pairing is Schur, with absolute value at zero at most \(b\). Schwarz–Pick bounds its value at \(a\) by \(T_{|a|}(b)\). Infimizing gives (SHT3).

**Sharpness on actual laws.** Fix \(0\le b<1\) and \(D\ge2\), take \(z\) Haar and \(w\) uniformly distributed on the \(D\) roots of
\[
                           w^D=\frac{b+z}{1+bz}.
\]
Then \(\nu\in\mathcal P_z\) by averaging in \(w\), and take \(q=z\). The space \(W\) above has basis \(1,w,\ldots,w^{D-1}\). Indeed the root average makes these powers conditionally orthonormal, and reduction by the displayed identity gives the orthogonal Hardy sum of their \(z\)-translates. Here \(\xi=z\) almost surely so the enlarged space is the original one. The form \(A(a)\) on this basis has the \(1,1\) entry for the two constants equal to one, and the remaining block is the reversal permutation multiplied by \((b+a)/(1+ba)\). Thus apart from the leading one there are \(D-1\) singular values \(b\) at zero and \(T_r(b)\) at \(a=r\in[0,1)\), counting zero entries of this block if \(b=0\). This attains (SHT3) at all indices \(2,\ldots,D\). The example checks only the law comparison. It supplies no parents with small row action.

## 3. Realizing the comparison at an extremal test

For the rest assume **\(s>1\)**, put \(r=1/s\), \(d^2=1-r^2\). By [P01, the dual test (1)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) take a sequence of torus laws \(\sigma\) and unit vectors \(x\in X_\sigma\), with moving parents, such that
\[
                 \|M_F^*x\|\longrightarrow0,\qquad
                 \|M_z^*x\|\longrightarrow r .
\]
Use the convention of [Extremal targets (ET1)–(ET2)](2026-12-26-extremal-targets.md). Put \(\tau=|x|^2\sigma\), \(u=(I-M_zM_z^*)x\), \(d_x=\|u\|\to d\), \(\nu=|u|^2\sigma/d_x^2\). Then \(\nu\in\mathcal P_z\) since \(u\perp zX_\sigma\). Set
\[
                  h=D_F(\tau)=
            \sup_{\|G\|_\infty\le1}\left|\int FG\,d\tau\right|.
\]
Here \(0<h\le\|M_F^*x\|\) by individual inversion and by testing on \(Gx\).

The simple version of the extremal tilt suffices. From the definition of \(s\), choose \(r_j\uparrow r\) slowly and Schur \(q=r_j(1-FG)\in zA\) with \(\|G\|_\infty\|M_F^*x\|\to0\). This uses one uniform budget at each fixed slack before choosing the diagonal. Then \(M_q^*x=rx+o(1)\), \(qx\perp u\), and \(\|(x-u)/r\|\to1\). Pairing \(qx\) with \((x-u)/r\) gives limit one, whence
\[
       (1-rq)x=u+o(1),\qquad \int(1-|q|^2)d\tau=o(1).
\]
The first equality is in the Hilbert norm. Taking squared absolute values gives \(|1-rq|^2\tau=d_x^2\nu+o_{\rm TV}(1)\), using Cauchy–Schwarz. In particular \(\int(1-|q|^2)d\nu=o(1)\). The denominators are bounded away from zero since \(r<1\). We obtain
\[
       \|\tau-\mu_r\|_{\rm TV}=o(1),\qquad
       D_F(\mu_r)=o(1),\qquad
       a_{n+1}(J_{\mu_r})\le T_r(a_{n+1}(J_\nu)) .               \tag{SHT4}
\]
The total variation norm is the integral of the absolute density. Here the final comparison is exact for every \(n\), including moving \(n\). Total variation proximity alone does not compare the projections for \(\tau,\mu_r\), and \(D_F(\mu_r)=O(h)\) has not been shown.

We can preserve the original rate \(h\) in a **two-sided kernel**, as in R373. For each fixed \(\eta>0\), along the same sequence there are Hilbert spaces of analytic functions with a bounded operator \(H\) from the conjugate space into the analytic space such that, for both coordinates \(N_i=M_i^*\) on the output and \(R=M_F\),
\[
 \begin{split}
   &\|H\|=1,\qquad N_iHH^*N_i^*\le HH^*,\qquad
                     \|R^*H\|\le C_\eta h,\\
   &a_{n+1}(H)\le T_r(a_{n+1}(J_\nu))+\eta
                    \qquad\text{for all }n\ge0 .              \tag{SHT5}
 \end{split}
\]
These hold eventually for each \(\eta\), with the same \(H\) for all \(n\).

Indeed choose a column measure \(E\) on the torus of variation \(h\) representing \(G\mapsto\int FG\,d\tau\) on algebra columns, by Hahn–Banach and the measure representation theorem. For small fixed \(\xi>0\) use
\[
          \omega=\mu_r+\xi^{-1}|\tau-\mu_r|+\xi |E|/h ,
           \qquad
          \langle v,H_0\bar f\rangle_\omega=\int fv\,d\tau
\]
on the closures for this finite measure. Its mass is \(1+\xi+o(1)\). The form for \(\mu_r\) is a restriction by two contractions from the closures for \(\omega\), so every approximation number is at most the corresponding one of \(J_{\mu_r}\). The difference of the forms has norm at most \(\xi\) by the chosen domination. The constant pair gives \(\|H_0\|\ge1/\omega(\mathbb T^2)\). Intertwining follows from multiplication in the bilinear form as in R373. Testing \(R^*H_0\) on algebra inputs gives the pairing \(\int f FG\,d\tau=\int f G^{\mathsf T}dE\), bounded by \((h/\xi)\|f\|_{2,\omega}\|G\|_{2,\omega}\). Normalize by \(\|H_0\|\), taking \(\xi\) sufficiently small depending on \(\eta\) and then the sequence index sufficiently large. This proves (SHT5).

In particular if an absolute lower count of the form (SHT2) at \(t=1\) holds for all two-sided kernels at a threshold \(b'>r\), then for **every** fixed \(0<b<1\) with \(T_r(b)<b'\) every such extremal sequence satisfies
\[
                    n_{J_\nu}(b)\ \ge\
                         C^{-1}\exp(c h^{-1/\gamma}).           \tag{SHT6}
\]
Choose \(\eta<b'-T_r(b)\) in (SHT5). If \(n=n_{J_\nu}(b)\) is finite then \(a_{n+1}(H)<b'\), hence \(n\ge n_H(b')\). This proves the assertion. A sequence with smaller growth would obstruct the stronger count. The existence of such a sequence is open.

## 4. Necessary one-variable counts for factorization

Write \(\beta=(\operatorname{pr}_w)_*\nu\), a probability on the second circle. The identity
\[
             \int p\,d\nu=\int p(0,w)\,d\beta(w)\qquad (p\in A)
\]
follows from the exact moment condition. It does **not** imply that \(p\mapsto p(0,\cdot)\) is contractive from \(X_\nu\) to \(X_\beta\). On the law \(w=z\) with \(z\) Haar, the polynomial \(w-z\) is zero on the joint law and nonzero after evaluation. We use pointwise bounds on the actual factors instead.

Suppose for a fixed \(L\ge1,\gamma>0\) that for every codimension at most \(n\) polynomial subspace \(Y\) one can achieve
\[
       1=FG+\sum_j u_j v_j,\qquad u_j\in Y,\qquad
       \sup\sum_j|u_j|^2,\ \sup\sum_j|v_j|^2\le L,
       \qquad \|G\|_\infty\le C[1+\log(1+n)]^\gamma .          \tag{SHT7}
\]
All factors are algebra functions with the constrained ones polynomial. Only one subspace, the constant target, and no synthesis estimate are used. The budget precedes the row and subspace. For every fixed \(0<b<1\) with \(L T_r(b)<1\), necessarily
\[
           \boxed{\displaystyle n_{J_\beta}(b)
                         \ \ge\ C'^{-1}\exp(c' h^{-1/\gamma}) .} \tag{SHT8}
\]
This is also necessary if the stronger all-kernel count at a threshold \(b'>T_r(b)\) in §3 holds. Indeed R373 §§2–3 then give (SHT7) for \(1/b'<L<1/T_r(b)\). If only counts for norm-one kernels are assumed, scale each kernel by its norm there, using its positive uniform lower bound in the separation step.

To prove (SHT8) suppose \(n=n_{J_\beta}(b)\) is finite, and require \(\overline{u(0,\cdot)}\) to be orthogonal to the corresponding high input subspace. These are at most \(n\) complex linear constraints after conjugation. For \(P=L^{-1}\sum_j u_jv_j\) we have \(\|P\|_\infty\le1\), and
\[
       \left|\int P\,d\nu\right|
       \le \frac bL
             \left(\sum_j\|u_j(0,\cdot)\|_{2,\beta}^2\right)^{1/2}
             \left(\sum_j\|v_j(0,\cdot)\|_{2,\beta}^2\right)^{1/2}
       \le b .
\]
Apply scalar Schwarz–Pick to \(a\mapsto\int P\,d\mu_a\), then (SHT4) and (SHT7), to get
\[
           1\le C h [1+\log(1+n)]^\gamma+L T_r(b)+o(1).
\]
The last error is uniform in the degrees, lengths and \(n\), since \(P\) is Schur. This proves (SHT8) eventually. For example if \(\beta\) has trigonometric polynomial density of degree \(D\), all input powers above \(D\) pair to zero and its rank is at most \(D+1\). A Haar marginal gives rank one.

## 5. Rigidity at the original cost

There is also a consequence requiring no improved count or factorization theorem. Take \(\gamma\) as in §1. Let \(0<b<1\) and \(k\ge0\) be allowed to move along the extremal sequence in §3. Suppose
\[
     n=n_{J_\beta}(b)<\infty,\qquad
             h[1+\log(1+n+k)]^\gamma\longrightarrow0.
\]
For arbitrary \(k\) additional linear tests on the individual factors as in R374 (TPC1), we can achieve
\[
 \begin{split}
  &1=FG+UV,\quad h\|G\|_\infty=o(1),\qquad U=U(w),\\
  &\|U\|_\infty\le1,\quad\|V\|_\infty\le L=s+o(1),\\
  &\|UV/L-q\|_{2,\nu}^2+\|UV/L-q\|_{2,\tau}^2
                                    \le C_r b+o(1).             \tag{SHT9}
 \end{split}
\]
The factor \(U\) is in the **opposite** coordinate from the wandering constraint. Both factors are polynomials and satisfy the tests exactly. Indeed impose also the \(n\) equations of §4 on \(U\), and apply R374 at the original cost \(L=s+\epsilon\) with slack tending to zero sufficiently slowly. The hypothesis first beats the budget for each fixed slack. Put \(P=UV/L\) and \(f(a)=\int P\,d\mu_a\). Then \(|c|=|f(0)|\le b\), \(f(r)=r+o(1)\) by (SHT4), and \(f'(0)=\int P\bar q\,d\nu\).

For \(b\le1/2\), the Schur function \(\psi(a)=(f(a)-c)/(a(1-\bar c f(a)))\) has \(|1-\psi(r)|\le C_r b+o(1)\). The nonnegative harmonic function \(1-\Re\psi\) has value at zero at most \((1+r)/(1-r)\) times its value at \(r\), by the Poisson formula or Harnack. Thus \(\Re f'(0)=(1-|c|^2)\Re\psi(0)\ge1-C_r b-o(1)\). Expanding the squared norm gives (SHT9) for \(\nu\). Use the bounded density of \(\mu_r\) relative to \(\nu\) and (SHT4) to include \(\tau\). The bound at \(b>1/2\) follows by enlarging \(C_r\). In particular an extremal with slowly growing marginal counts down to \(b\to0\) would force the same phase \(q\) to admit all these factorizations in the physical second norm. The conclusion is not a uniform algebraic division of \(q\) by \(U\).

**Boundary of the argument.** At \(L=s\) the inequality \(LT_r(b)<1\) already fails at \(b=0\) by equality. Indeed on the original extremal sequence any exact (SHT7) with \(\|G\|_\infty h\to0\) and \(P\in zA\) has \(\liminf L\ge s\) by the same calculation at zero. This applies to the single-axis method if a factor is required to vanish along that whole slice. It is consistent with the unconditional bound of R374. Vanishing on the entire slice is an infinite-codimension requirement. No proof here forces a low-complexity marginal \(\beta\) in an extremal sequence. The sharp examples in §2 do not have verified small row action, and (SHT5) compares a weighted kernel rather than the actual \(J_\tau\). A next test is whether one can choose an extremal sequence whose marginal has a smaller count in (SHT8), or use the large family of nearly real one-variable tests that would follow from all thresholds \(b'<1\) to improve division on the wandering law.
