# R387. One critical factor and simultaneous shifts

27 December 2026, endpoint. Working proof. A single critical factor on the target gives exact, degree-independent division by products of shifts of an arbitrary finite Blaschke product. At the non-strict endpoint the sharp last coefficient is governed by **simultaneous** constant limits of the outer disk functions. We allow a moving vector in the proof, split the critical factor into two analytic arrays, and correct a small additive error while paying for just one copy of that factor.

## 1. The estimate

Let \(A=A(\mathbb D^2)\), \(m\ge1,\ 0<\delta<1\) fixed, \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk. Use Euclidean norms, uniform function norms and \(s=S_z=S_w\). Write \(x\) for either axis and \(y\) for the other. Let \(a(x)\) be any nonconstant finite Blaschke product and \(C_a\) the finite Blaschke product formed from the zeros of \(a'\) in the disk, with multiplicities. Use any phase and take \(C_x=1\).

Fix a nonempty family \(\mathscr B\) of \(r\)-tuples \(B=(B_1,\ldots,B_r)\) of disk algebra contractions, \(r<\infty\). Write
\[
 \mathcal C=\left\{c:\ B_n\circ\alpha_n\longrightarrow c
       \ \text{locally uniformly on the open disk},\
       B_n\in\mathscr B,\ \alpha_n\in{\rm Aut}(\mathbb D)\right\},
                                                               \tag{OCF1}
\]
where \(c\) is constant and the same automorphism is used on every component. This set is compact by diagonal choice and contains the boundary values of every tuple by continuity. Let \(t=(t_1,\ldots,t_h)\) consist of arbitrary bidisk algebra contractions, \(h\ge0\) fixed. Fix \(P,Q\) in the polydisk algebra of \(r+h\) variables with
\[
  Q(c,v)\ne0\quad(c\in\mathcal C,\ v\in\overline{\mathbb D}^{\,h}),
 \qquad A_*=\max_{c,v}\left|\frac{P(c,v)}{Q(c,v)}\right|         \tag{OCF2}
\]
on this compact set. Put \(P_0=P(B(a),t)\), \(Q_0=Q(B(a),t)\). For arbitrary integers \(j,D\ge0\) with \(D\le K(j+1)\), \(K<\infty\) fixed and positive, we have
\[
 \boxed{\quad C_a\,a^j P_0=F G+a^D Q_0 H,\qquad
              \|G\|+\|H\|\le C.\quad}                          \tag{OCF3}
\]
The coefficients are in \(A\), with the bound depending only on \(m,\delta,K,\mathscr B,P,Q,r,h\). There is no dependence on \(a,B,t,j,D,F\) beyond the stated restrictions.

If \(s=1\), for every \(\epsilon>0\) one can take
\[
          \|G\|\le C_\epsilon,\qquad \|H\|\le A_*+\epsilon .
                                                               \tag{OCF4}
\]
Under hypothetical failure with \(s=1\) this last bound is sharp in the sense that the limit as the common column budget tends to infinity of the worst individual infimum of \(\|H\|\) is \(A_*\). This holds even for any fixed admissible pair \(j,D\), provided \(a=x\) is among the tests and \(F,B,t\) vary independently. At \(s<1\) uniform inversion gives \(H=0\).

For example, let each \(B_i\) be a finite Blaschke product from a family as in [R382 (EDP1)](2026-12-27-r382-exact-delays-for-blaschke-products-of-moving-powers.md), and write \(d_i=\min_{\mathcal C}|c_i|>0\). Tuples may have further joint restrictions. For \(0\le\rho_i<d_i\), set \(J_i=B_i(a)-\rho_i t_i\). For fixed integers \(0\le e_i\le f_i\), (OCF3)–(OCF4) apply with
\[
 P_0=\prod_i J_i^{e_i},\quad Q_0=\prod_i J_i^{f_i},\qquad
 A_*=\max_{c\in\mathcal C}\prod_i(|c_i|-\rho_i)^{e_i-f_i}.
                                                               \tag{OCF5}
\]
This uses only the indicated individual norm bounds on the added analytic functions. In particular, for \(I=a^k B(a)\), \(k\ge0\) and fixed \(M\ge2\), we obtain
\[
      C_a I=FG+I^M H,\qquad
                 A_*=\left(\min_{c\in\mathcal C}|c|\right)^{1-M}.
                                                               \tag{OCF6}
\]
Here \(j=k,\ D=Mk,\ K=M\). The bound is uniform also at \(k=0\), including arbitrarily small nonzero \(B(0)\). The high coefficient need not contain \(C_a\). Dropping the critical factor on the left includes the shifted-power obstruction of [R232 §3](2026-12-26-recursive-inner-tests-and-an-exactness-obstruction.md).

## 2. A Carleson estimate for simultaneous limits

Use [R381 (NED1)–(NED3)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md) with \(a'=C_a O\), \(O\) zero-free on the closed disk. Define
\[
 L=\frac{1-|a|^2}{(1-|x|^2)|O|},\qquad
 u=\frac{(1-|x|^2)|a'|}{1-|a|^2}.
\]
Both lie in \([0,1]\). Write \(dA\) for normalized area. The Carleson norm uses the boxes of depth equal to normalized arc length, including the whole disk. For every open neighborhood \(V\) of \(\mathcal C\) and \(\alpha>0\),
\[
 \left\|\mathbf1_{\{B(a)\notin V\}} L^\alpha
                 \frac{dA(x)}{1-|x|}\right\|_{\rm Carl}
             \le C_{V,\mathscr B}(1+\alpha^{-1}).               \tag{OCF7}
\]

First work in the input disk of \(B\), denoting its variable by \(z\). The dyadic Whitney boxes \(W_I\) over arcs \(I\), of depths in \((|I|/2,|I|]\), meeting \(\{B\notin V\}\) have a uniform packing bound
\(\sum_{I\subset J}|I|\le C|J|\), summing only the selected boxes. Here and below the center belongs to the root box. This is the simultaneous argument of [098 §§5,9](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex). For details, some fixed pseudohyperbolic radius \(R<1\) and \(\eta>0\) give
\(\int_{\Delta(z,R)}\sum_i |B_i'|^2dA\ge\eta\) at every bad point. Otherwise recenter and take \(R\uparrow1,\eta\downarrow0\), obtaining by normal families and conformal invariance a simultaneous constant outside \(V\). Choose one bad point \(b_I\) per selected box. The disks of radius \(R\) about these points have bounded overlap because depths are comparable to the center depth and horizontal distances are \(O_R(|I|)\). For \(I\subset J\) they lie in a fixed enlargement of the box over \(J\). Apply the Carleson bound for \((1-|z|^2)\Delta\sum_i |B_i|^2\,dA\) from R381 §2 to obtain the packing. The collection is finite for each tuple since all its boundary values are in \(V\).

Put \(\beta_b(z)=(z-b)/(1-\bar b z)\). Packing implies
\[
   \sup_z\sum_I(1-|\beta_{b_I}(z)|^2)\le C,\qquad
   \mathbf1_{\{B(z)\notin V\}}\le C\sum_I(1-|\beta_{b_I}(z)|^2)^2 .
\]
Indeed \(\sum(1-|b_I|^2)\delta_{b_I}\) is Carleson by packing and dyadic covering. For the first estimate sum the kernel \((1-|z|^2)/|1-\bar z b_I|^2\) over successive doubled boxes above the direction of \(z\), starting at depth \(1-|z|\). Each term of this box sum costs \(O(2^{-l})\) at doubling number \(l\). For the second estimate two points of one Whitney box have pseudohyperbolic distance bounded away from one by the formula for \(1-|\beta_b|^2\).

Now \(U(x)=\sum_I (|\beta_{b_I}(a(x))|^2-1)\) is uniformly bounded subharmonic. The derivative formula for automorphisms gives
\[
 (1-|x|^2)\Delta U(x)=
   \frac{4u(x)^2}{1-|x|^2}
                     \sum_I (1-|\beta_{b_I}(a(x))|^2)^2 .
\]
The Carleson bound for this Laplacian measure handles the part of (OCF7) multiplied by \(u^2\), even omitting \(L^\alpha\). For \(1-u^2\) use \(\Delta L^\alpha\ge4\alpha L^\alpha(1-u^2)/(1-|x|^2)^2\) from (NED2). This proves (OCF7).

## 3. The rough lift and a factorization

Put \(q=a^D Q_0\). Take an integer \(b\ge0\) such that \(D\le 2K(b+1)\). For a vector \(g\) of any finite length in the algebra with \(|g(x,y)|\le\sqrt L\,|a|^b\) we have
\[
           g=U F^{\mathsf T}+q W,\qquad
                 \|U\|_{\rm HS}+\|W\|\le C .                   \tag{OCF8}
\]
Vectors here are columns. The array norm takes the supremum of the pointwise Hilbert–Schmidt norm. A fixed multiplicative constant in the domination of \(g\) costs that same factor.

Indeed choose a neighborhood \(V\) as in (OCF7) on which \(|Q(c,v)|\ge\kappa>0\) for all \(v\) in the closed polydisk. On the \(x\)-circle \(|q|\ge\kappa\). For \(\min_y|q|<\kappa/2\) one has either \(B(a)\notin V\) or \(|a|^D<1/2\). The second set is absent at \(D=0\). On the first use (OCF7), and on the second use (NED3) with \(n=b+1,\alpha=1/2\). This bounds the Carleson integral in [R233 (ECI1)–(ECI3)](2026-12-26-exact-division-from-a-carleson-integral.md) after a fixed normalization of \(q\). Apply its vector proof as in (NED4). In detail, the local inverse and cutoff are common to every entry, the skew equation has only \(m+1\) scalar indices and its boundary integral is bounded by integrating the Euclidean norm. The support of the correction is compact in the open \(x\)-disk for each instance. This proves (OCF8), including the algebra assertion.

Let \(N=\deg a\). For an orthonormal basis \((e_i)\) of \(H^2\ominus a H^2\), use the two columns \(E=(e_i)/\sqrt O\) and \(\widetilde E=(\tilde e_i)/\sqrt O\) from [R384 §2](2026-12-27-r384-additive-scalar-division-on-finite-blaschke-covers.md), with \(\tilde e_i=a\bar x\,\bar e_i\) on the circle. Then
\[
   |E|^2=|\widetilde E|^2=L,\qquad \widetilde E^{\mathsf T}E=C_a .
                                                               \tag{OCF9}
\]
In fact conjugation as displayed is an antiunitary involution on this model space by the strictly negative Fourier support of \(\bar a e_i\). Use the kernel formula of R381 for both bases. On the circle the pairing is \(a\bar x |a'|/O=a'/O\) by positivity of \(x a'/a\), and the functions extend analytically.

Take \(b=\lceil j/2\rceil,\ b'=j-b\), and
\[
          f=a^b E P_0,\qquad g=a^{b'}\widetilde E .
\]
Then \(g^{\mathsf T}f=C_a a^j P_0\) and both meet (OCF8) up to fixed constants. Apply (OCF8) to \(f\) and multiply by \(g^{\mathsf T}\) to get (OCF3). We will use the other lift to correct the sharp approximate identity.

## 4. Where the singular image can lie

Assume \(s=1\). For a regular torus probability (density bounded above and below by positive constants for each instance), let \(\mathcal H=\overline A^{L^2}\). Test with \(X\in\mathcal H^N\), \(\|X\|\le1\), on any sequence with
\[
       \|(M_F^*)^{\oplus N} X\|\longrightarrow0 .
\]
Identify the coordinate isometry \(M_x\) with a pure shift on \(H^2(\mathcal W)\) and use \(X\) also for the corresponding vector Hardy function, with values in \(\mathcal W^N\). Purity follows by equivalence of each norm with the usual product Hardy norm. Put \(\ell(x)=\log(1/|x|^2)\),
\[
         Y=M_{a^b E}^* X,\qquad
   d\lambda= |a|^{2b}\|(E^*\otimes I_{\mathcal W})X'\|^2\ell\,dA .
\]
The scalar-space vector \(Y\) is singular by adjoint commutation and \(|a^b E|\le1\). For every moving disk algebra scalar \(R(x)\) of uniformly bounded norm,
\[
        \|M_R^* Y\|^2=\int |R|^2 d\lambda+o(1),\qquad
            d\lambda\le L |a|^{2b}\|X'\|^2\ell\,dA .            \tag{OCF10}
\]

Here are details for the varying-rank step. The packed-area conclusion of [098, Lemma 2 and (12)](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex) holds for the measure \(\|X'\|^2\ell\,dA\), and \(\|X(0)\|\to0\). To see this, use the scalar-space estimate on the normalized nonzero components whose relative parent errors are at most a threshold tending to zero slowly. The sum of squared norms of the remaining components is bounded by the squared parent error divided by the threshold squared and tends to zero. The estimate for the retained components is uniform by sequence choice. Sum using the squared component weights and use the Green identity for the discarded part.

For the adjoint formula apply [R002 (P7)–(P10)](2026-12-26-physical-projections.md) to the **column** \(A_1=R a^b E\), rescaled to be contractive. The input now has \(N\) copies of the parent constraint. Explicitly, at any center \(z\) write \(\mathbb E_z\) for Poisson averaging in the shift variable, \(A_F\) for the parent symbol, \(h=P_+((A_F^{\oplus N})^*X)\). The estimate for
\[
        D_1(z)=X(z)^*(A_1(z)\otimes I)-\mathbb E_z[X^*(A_1\otimes I)]
\]
is still \(2(2e)^{1/3}(\mathbb E_z\|X\|^{3/2})^{2/3}+2K_e\mathbb E_z\|h\|\) in the notation of (P7). Indeed the operator disk bound and the conditional second moment estimate for \(I-A_{Q_z}\) on constant vectors hold after taking \(N\) copies by summing squares. In the term containing \(A_1\) commute the copies through \(A_1\otimes I\), leaving one \(I-A_{Q_z}\) on the constant vector. The row \(X^*A_F^{\oplus N}-h^*\) is analytic, and the remainder paired through the copies of the common inverse column in (P2) costs at most \(K_e\|h\|\) pointwise. This gives the displayed bound by Hölder exactly as in (P7). Its nontangential maximal second norm tends to zero with \(e\) decreasing sufficiently slowly. For \(Z=M_{A_1}^* X\),
\[
 \bar\partial D_1=X'^*(A_1\otimes I)-Z'^*,\qquad
 \partial\bar\partial D_1=X'^*(A_1'\otimes I).
\]
The measure \(\ell|A_1'|^2dA\) is uniformly Carleson by the Green estimate applied to \(A_1 f\) and \(f\) for scalar Hardy \(f\), using \(A_1'f=(A_1 f)'-A_1 f'\). Thus (P8) bounds the integrated cross term by \(o(1)\). Green applied to \(\|D_1\|^2\) as in (P9) now gives \(\int\ell\|\bar\partial D_1\|^2dA=o(1)\), using the uniform small radial second norm on every radius before passing to the limit. Also \(Z(0)=o(1)\) by the bound at zero and \(X(0)=o(1)\). The Green norm identity for \(Z\) gives (OCF10) without a factor of \(N\).

For each neighborhood \(V\) of \(\mathcal C\) and each fixed \(0<\tau<1\),
\[
     \lambda\{B(a)\notin V\}\longrightarrow0,\qquad
     \lambda\{|a|^D\le1-\tau\}\longrightarrow0 .                 \tag{OCF11}
\]
Indeed restrict either set first to \(\sqrt L\,|a|^b\ge\eta>0\). The rest costs at most \(\eta^2\) by the second part of (OCF10) and Green. Choose a smaller neighborhood \(V'\) with closure inside \(V\). About each remaining bad point take a disk of sufficiently small fixed pseudohyperbolic radius. Throughout that disk \(\sqrt L\,|a|^b\ge\eta/2\), since this is the norm of the contractive holomorphic column \(a^b E\). For the uniform estimate on its norm one can pair with the constant unit vector attaining the norm at the center and apply Schwarz–Pick. On the first type of disk \(B(a)\notin V'\), and on the second \(|a|^D<1-\tau/2\), by Schwarz–Pick on each fixed component. The second type is absent for \(D=0\). Use (OCF7) with \(\alpha=1/2\) on the first and (NED3) with \(n=b+1,\alpha=1/2\) on the second. The corresponding measures have mass \(\gtrsim_\eta |I|\) on such a disk centered in \(W_I\), with the constant also depending on the fixed radius. One disk per affected Whitney box gives bounded overlap and a packed collection by the Carleson bounds. Apply the packed-area estimate just proved and let \(\eta\downarrow0\). This proves (OCF11).

## 5. The sharp comparison

Along any free ultrafilter pass to the ultraproduct of the scalar spaces and take the singular subspace \(\mathcal K=\ker (M_F^*)_{\mathcal U}\). Write \(\pi(g)=M_g^*|_{\mathcal K}\) for the induced conjugate-linear action of uniformly bounded analytic symbols. These preserve the space by commutation. By [R231 §§2–3](2026-12-26-moving-monomial-actions-and-delayed-slices.md) with parameter the coordinate \(x\), all moving disk algebra contractions of \(x\) act normally there. Their joint spectral projections commute with all analytic actions by normal intertwining. This step uses normality only on the scalar singular space.

For the tuple \(\pi(B_i(a)),\pi(a^D)\), the vector \(Y\) is spectrally supported on
\[
                    \mathcal C^*\times\mathbb T,
                  \qquad \mathcal C^*
                         =\{(\bar c_i)_i:c\in\mathcal C\}.
\]
In fact (OCF10) applied to scalar polynomials in the tuple and polarized gives all mixed moments of its vector spectral measure as ultralimits of the corresponding moments of \((\overline{B(a)},\overline{a^D})\) against \(\lambda\). These measures have mass at most one. Approximate continuous functions on the closed polydisk by polynomials in the coordinates and their conjugates and apply (OCF11).

We claim
\[
                \|\pi(P_0)Y\|\le A_*\,\|\pi(Q_0)Y\| .          \tag{OCF12}
\]
Partition the conjugated constant set into finitely many disjoint Borel cells of diameter \(\theta\) or less, choosing one point \(\bar c\) in each. On the associated spectral subspace, \(\pi(P_0)\) differs from \(\pi(P(c,t))\) by \(o_{\theta\to0}(1)\) in operator norm, uniformly over the cells, and likewise for \(Q\). For polynomials this follows by telescoping since the restricted coordinate differences have norm at most \(\theta\), the remaining actions are contractions and the spectral projections commute with all those actions. Use uniform polynomial approximation for the fixed \(P,Q\). The function \(P(c,t)/Q(c,t)\) belongs to the bidisk algebra with norm at most \(A_*\), by (OCF2). Hence on each cell the claimed inequality holds up to \(o(1)\) times the norm of the corresponding component of \(Y\). Sum in square norm using the orthogonal decomposition and let \(\theta\downarrow0\). This proves (OCF12) even though the analytic actions of \(t_i\) need not be normal.

Since \(\pi(a^D)\) acts unitarily on the indicated support and \(\pi(Q_0)\) preserves it, (OCF12) yields on the original sequences
\[
   \|M_f^* X\|\le A_*\,\|(M_q^*)^{\oplus N}X\|+o(1).             \tag{OCF13}
\]
Indeed \(M_f^* X=M_{P_0}^*Y\), while \(M_q^*Y=M_{a^b E}^*(M_q^*)^{\oplus N}X\). The ultrafilter argument applies on any subsequence violating the estimate.

## 6. A uniform algebra lift followed by exact correction

Fix \(\tau>0\), put \(A_\tau=A_*+\tau\) (a positive numerical bound), and let \(e>0\). On all regular laws we have, with some common \(K_e<\infty\),
\[
  M_fM_f^*\le K_e^2 (M_FM_F^*)^{\oplus N}
                +(A_\tau)^2(M_q M_q^*)^{\oplus N}+e^2 I .       \tag{OCF14}
\]
If this failed, take violating unit vectors at budgets tending to infinity. They are singular since \(f\) is bounded, contradicting (OCF13). The right side is \(D_0 D_0^*\) with the three scaled blocks. Apply \(D_0^*(D_0 D_0^*)^{-1} M_f\) to the scalar constant \(1\). Its norm is at most one by (OCF14). Approximation in the analytic closures by algebra entries with the error returned to \(Z\) gives infimum at most one of the integrated pointwise cost
\[
 \frac{|U|_{\rm HS}^2}{K_e^2}
       +\frac{|V|^2}{(A_\tau)^2}+\frac{|Z|^2}{e^2},\qquad
                 f=U F^{\mathsf T}+q V+Z.                      \tag{OCF15}
\]
As in [R382 §4](2026-12-27-r382-exact-delays-for-blaschke-products-of-moving-powers.md) this holds for every probability. With all data fixed, convolve a given law with smooth probability densities supported near the identity and add a vanishing positive fraction of Haar measure. Pick algebra arrays approaching the infimum and use averaging to find rotations approaching identity of cost at most \(1+o(1)\) for the original law. Replacing the rotated \(F,q,f\) by the original data changes the equation by \(o(1)\) in second norm by uniform continuity and the integrated budgets. Absorb this in \(Z\). Separation of the convex upward closed set of continuous majorants of the costs from the open set strictly below \(1+e\) would give a positive probability contradicting the infima. Thus one algebra identity has pointwise cost at most \(1+e\) on the torus, hence throughout by the maximum principle.

Use (OCF8) for \(g=W F^{\mathsf T}+q L_0\), at a common bound chosen before \(e\). Pair (OCF15) with \(g\) and substitute this rough lift only in the error term. This gives (OCF3) with
\[
            G=U^{\mathsf T}g+W^{\mathsf T}Z,\qquad
            H=g^{\mathsf T}V+L_0^{\mathsf T}Z .
\]
Since \(\|g\|\le1\), the last norm is at most \((A_*+\tau+C e)\sqrt{1+e}\). Choose \(\tau\) and then \(e\) small to prove (OCF4). In particular there was no cancellation by \(C_a\) or division by an analytic array.

## 7. Sharpness, joint behavior and boundary graphs

Suppose uniform inversion fails. Choose \(c,v\) giving \(A_*\), excluding the trivial lower bound at \(A_*=0\). Take \(a=x,\ t=v\) constant. In (OCF1) we can require that also \(\alpha_n\to\zeta\) locally uniformly for some \(|\zeta|=1\). Indeed pass to a subsequence of the automorphisms tending to a boundary constant or to an automorphism. In the latter case first compose on the right by a fixed automorphism \(\gamma_l\) from a sequence tending to a boundary point. Then choose \(n(l)\) large enough on the disk of radius \(1-1/l\) to approximate \(c\) and the limiting automorphism composed with \(\gamma_l\) within \(1/l\).

For fixed \(j,D\) any common column budget and common last bound \(A'<A_*\) give, for each fixed parent, after using that parent precomposed by \(\alpha_n^{-1}\), changing variables back and passing to bounded analytic limits,
\[
       \zeta^j P(c,v)=F G+\zeta^D Q(c,v)H .
\]
The pairing is bounded below by \(|P(c,v)|-|Q(c,v)|A'>0\). Divide by the pairing for a common bounded analytic inverse. Dilation of that inverse and correction of the pairing using uniform continuity of each individual parent give a common algebra bound, a contradiction. This proves the asserted sharpness, allowing slack in any infimum. The same argument shows that if \(Q(c,v)=0,\ P(c,v)\ne0\) at an allowed simultaneous limit, a uniform pair of finite bounds already implies the full theorem for this parent class. It gives no classification when both functions vanish there.

**Joint example.** Fix \(0<d<1,\ n\ge2,\ r_n=1-n^{-3}\). Take the family of pairs
\[
         B^{(n)}(z)=
       \big(\beta_d(z^n),\ \beta_d(\beta_{r_n}(z)^n)\big).
\]
Each component alone has minimum modulus \(d\) on its constant limits. Indeed a constant limit of powers of automorphisms has modulus zero or one, by the derivative estimate in R382 §5. Explicitly the hyperbolically normalized derivative at zero for such a power is \(n r^{n-1}(1-r^2)/(1-r^{2n})\ge r^n\), \(r\) the modulus of the base value there. Each zero limit before the shift is attained by taking the identity or the inverse inner automorphism as the recentering. The two powers cannot simultaneously tend to zero. For unbounded \(n\) pass to \(n\to\infty\). At a point \(z_n\) giving both powers tending to zero we would have \(n(1-|z_n|)\to\infty\) and \(n(1-|\beta_{r_n}(z_n)|)\to\infty\), whereas
\[
    (1-|z|^2)(1-|\beta_{r_n}(z)|^2)
      = (1-r_n^2)\frac{(1-|z|^2)^2}{|1-r_n z|^2}
      \le4(1-r_n^2).
\]
For bounded \(n\) only unimodular constant limits occur. With identity recentering the first power tends to zero and the second tends along even \(n\) to one locally uniformly by the automorphism formula. Thus for \(P_0=1,\ Q_0=B_1(a) B_2(a)\) in the notation of (OCF5) the joint sharp bound is \(d^{-1}\), strictly smaller than \(d^{-2}\).

**Boundary test.** In (OCF5) a uniform bound on \(H\) for a graph reaching the circle cannot be inferred by taking \(\rho_i\uparrow1\). Already \(a=x,\ B_1(z)=z,\ P=1,\ Q_0=x-y,\ j=D=0\) would imply uniform inversion if both coefficients were uniformly bounded. This holds even with the graph fixed. Precompose each coordinate of a fixed parent by the inverse of a disk automorphism approaching \(1\), then return to the original variables. The difference of the two automorphisms tends to zero on compacta, so Montel limits give \(F G=1\). Use dilation as above. More quantitatively for \(x-\rho y,\ 0<\rho<1\), under failure the same test gives the last lower bound \((1-\rho)^{-1}\), sharp at \(s=1\) by (OCF4). A bound for the residual \((x-y)H\) alone has a different status. For instance [R377 (ESG1)](2026-12-27-r377-ordered-cuts-by-effective-graph-count.md) with one graph \(y=a(x)\), followed by multiplication by \(C_a\), yields \(C_a=F G+(a-y)H\) with uniform column and residual bounds even for arbitrary \(a\) when \(s\ge1\).

These results leave unrestricted division and strictness open. A next test is the residual alone for several boundary shifts on one common cover. The sublevel proof here uses a uniform lower bound on the \(x\)-circle, and the boundary test explains precisely why controlling the whole last coefficient there is stronger.
