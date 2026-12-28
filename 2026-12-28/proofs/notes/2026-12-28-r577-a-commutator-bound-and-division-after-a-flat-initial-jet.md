# R577. A commutator bound and division after a flat initial jet

28 December 2026. Endpoint. Working proof. We enlarge the moving test of R575–R576 to derivatives of scalar bidisk functions, with arbitrary analytic input vectors. There is an independent division estimate for the same matrices. We keep the dependence on the order of first variation.

## 1. The bound for the commutator

Take \(p\ge2\), \(B\) satisfying R508 (PM1), \(B(t)^p=t^p I\), and \(d\in[1,p]\) an integer such that \(B(t)-B(0)=O(t^d)\). Write \(\mathcal H=H^2(\mathbb C^p)\), use normalized disk area and \(\ell(t)=\log(1/|t|^2)\). For a scalar bidisk algebra contraction \(f\), put \(A_f(t)=f(t,B(t))\). For a disk algebra contraction \(h\), put \(H(t)=h(B(t))\). All these matrix functions are contractive by boundary diagonalization. We claim
\[
 \|[A_f'(t),H(t)]\|
    \le C\min\{p|t|^{d-1},(1-|t|)^{-1}\}.                  \tag{FC1}
\]
In particular, for every \(x\in\mathcal H\),
\[
 \int_{\mathbb D}\ell(t)\sup_h\|A_f'(t)h(B(t))x(t)\|^2\,dA(t)
     \le C (1+\log(p/d))\|x\|_{\mathcal H}^2 .             \tag{FC2}
\]
For the equal-weight \(p\)-root model of R508 §4 one can take \(d=p\). These estimates allow arbitrary degrees even in \(w\). The second argument \(h\) moves inside the integral. The first argument \(f\) stays fixed.

For polynomials use \(tD\Theta=\Theta B\) and \(n=p-1\) as in R508. On the boundary, differentiation gives
\[
 A_f'=\Theta^{-1}\operatorname{diag}\big((f(t,\lambda_i t))'\big)\Theta
                              +[A_f,\Theta^{-1}\Theta'] .
\]
The diagonal term in this basis commutes with \(H\), and \(\|\Theta^{-1}\Theta'\|\le n\) there by R508 (PM5) and the derivative bound on the inner \(\Theta\) of degree at most \(n\). Thus the commutator has boundary norm at most \(4n\). Its order at zero is at least \(d-1\): the derivative with respect to the explicit first argument commutes with \(H\) everywhere, and every term left has a factor \(B'\). Apply the maximum principle after division by \(t^{d-1}\). Interior Cauchy estimates on \(A_f\) give the other term. Approximate in both algebras, first on the boundary for the undifferentiated calculus and then locally in the disk for its derivatives. This proves (FC1).

For (FC2), \(\int\ell\|A_f'x\|^2\le4\|x\|^2\) by differentiating \(A_fx\), as in R575 §1. The remaining commutator acts on \(x\), whose second radial means are bounded by \(\|x\|^2\). To check the logarithm, the maximum principle on radius \(R=(1+|t|)/2\) with the Cauchy estimate also gives
\[
 \|[A_f',H]\|\le C(1-|t|)^{-1} e^{-(d-1)(1-|t|)/2}.
\]
On \(r=|t|\le1/2\) use just Cauchy's estimate. On \(1/2<r<1\), put \(u=1-r\). Integrate \(Cp^2u\) on \(u<1/p\) and \(C e^{-(d-1)u}/u\) on the rest, splitting at \(1/d\). This gives (FC2). The pointwise suprema are measurable by separability.

## 2. A separate division estimate

Let \(F\) be any parent of fixed length and gap as in the restart prompt and \(K(B)\) be the Hardy right inverse cost of R508. For any transfer exponent available in R359 (LRC1),
\[
                 K(B)\le C(1+\log(p/d))^\gamma .           \tag{FC3}
\]
In fact it suffices for this assertion that **the row** \(A_F(t)=F(t,B(t))\) agree to order \(d\) (difference in \(t^d\)) with a contractive analytic row having Hardy right inverse cost \(\le K_0\), allowing dependence on \(K_0\).

In the setting of §1 use \(F(t,B(0))\) for this comparison. Since \(B(0)^p=0\), the isometry in R468 §2 with \(T=B(0)\) intertwines its adjoint with the backward shift. The product Haar right inverse of R468 §2 applied to \(F(t,u)\), tensored with \(\mathbb C^p\), gives the required adjoint lower bound on the embedded space, hence a Hardy right inverse. This uses the undistorted parent in the two independent coordinates \(t,u\).

Given \(x\in\mathcal H\), solve the comparison equation with \(\|y\|\le K_0\|x\|\). Then
\[
    x-A_F y=t^d v,\qquad \|v\|\le(1+K_0)\|x\|.
\]
For \(d<n=p-1\) use \(t^d=F G+t^n b\) from R359, evaluated at \((t,B(t))\). Apply to \(v\). The \(G\) cost has the asserted bound, and the remaining term is \(t^n v_1\) with \(\|v_1\|\le C\|v\|\). For \(d\ge n\) start with that remaining form directly. The tail can be solved at uniform cost. Indeed for \(u=\Theta v_1\) use the scalar disk inverses of \(F(t,\lambda_i t)\) separately on its coordinates, producing a column \(U\) with \(\operatorname{diag}(F(t,\lambda_i t))U=u\) in the componentwise row notation. Then \((I_m\otimes t^n\Theta^{-1})U\) solves for \(t^n v_1\) because of the intertwining. The multiplier \(t^n\Theta^{-1}\) is analytic and inner by R508 §1. This proves (FC3), including the two shortest cases.

An approximate form uses \(r=\exp(-1/d)\). It suffices that on \(|t|=r\) the difference from the comparison row have norm at most \(1/(2e K_0)\). Indeed the compression of this difference to the first \(d\) coefficients has norm at most \(e\) times that circle bound: conjugate the compression of the radially contracted function by \(\operatorname{diag}(1,r,\ldots,r^{d-1})\) with the inverse on the left. The compressed comparison right inverse exists by adjoint invariance, and perturbation gives a right inverse of norm \(\le 2K_0\) on these coefficients. Use its polynomial output on the initial part of \(x\), and continue as above. No estimate on \(\|B(t)-B(0)\|\) alone was substituted for closeness of the full row.

## 3. Tests and limits

For the equal-weight grid the factor \(t^{p-1}\) in (FC1) can also be seen by reducing powers of \(B\) modulo \(p\) with \(B^p=t^p I\). Differentiating the scalar coefficients commutes with \(H\); each reduced matrix power has only a constant part and a part multiplied by \(t^p\). The boundary argument controls the whole commutator without summing the reduced coefficients.

For general (PM1) the first variation can have order 1. Even in the homogeneous model of R575, the \((0,0)\) entry of \(B\) has a term linear in \(t\) if the first angular moment is nonzero. Neither (FC2) nor (FC3) gives a dimension-free bound then. Nor is (FC3) inferred from (FC2). The latter estimate concerns differentiation with a scalar multiplier in the disk calculus, and does not on its own control the derivative applied to the minimal pointwise inverse. A next test is whether the commutator itself has a bounded integrated moving norm for arbitrary angular profiles or detects a genuine obstruction.
