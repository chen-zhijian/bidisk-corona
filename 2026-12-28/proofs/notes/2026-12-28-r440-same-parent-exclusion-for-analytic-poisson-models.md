# R440. Same-parent exclusion for analytic Poisson models

28 December 2026. Endpoint, relaxed quadratic moments. The large matching blocks of [R428 §6](2026-12-27-r428-relaxed-moments-after-finite-rank-removal.md) by themselves are possible. Here we exclude saturation (RHM8) for **any parent with the gap** if the positive-order analytic moments of the law are close to those of the explicit models. This also applies after the specified smoothing and curve transfer with sufficiently small smoothing errors. We use two published inputs on product Haar measure. No uniform division theorem for arbitrary weights is assumed.

## 1. What saturation forces on the same parent

Use \(A=A(\mathbb D^2)\), normalized product Haar measure \(m_2\), and all \(F\in A^{1\times m}\) with \(0<\delta\le |F|\le1\) on the whole closed bidisk. Fix \(m,\delta\) and \(0<r<1\), in particular \(r=1/2\). For a finite measure \(\nu\) set
\[
 d_z(\nu,\mu)=\sup_{v\in zA,\ \|v\|_\infty\le1}
                         \left|\int v\,d(\nu-\mu)\right|.
\]
This uses just one ideal. Assume \(s=S_z(m,\delta)\ge1\), \(a=1/s\) and write \(E=E(s,r)\) as in R428 §1. Consider a sequence of torus probabilities \(\nu\) with
\[
 \left|\int v\,d\nu\right|\le r\|v\|_{2,\nu}\quad(v\in zA),
 \qquad
 \liminf\|1-FJ\|_{2,\nu}\ge E
       \quad\text{whenever } h\|J\|_\infty\to0,\qquad h\downarrow0 .
\]
Then
\[
 \boxed{\quad
 \sup_{J\in A^m,\ \|J\|_\infty\le1}
       \left|\int zFJ\,d\nu\right|\to0,\qquad
 d_z(\nu,0)\ge
 \begin{cases}
 r^2-o(1),&r<a,\\
 a-o(1),&r\ge a .
 \end{cases}
 \quad}                                                        \tag{SPE1}
\]
The first bound also applies to \(FJv,\ v\in zA\) contractive by division by \(z\). The column and scalar must test the very same row.

Here is a verification from the slice construction. For \(r<a\) let \(s'\downarrow s\) slowly and \(W=(1-FG)/s'\in zA\) contractive with a common finite column budget at each slack. Set
\[
 a'=1/s',\quad A_0=\sqrt{(1-r^2)/(1-a'^2)},\quad
 d=a'-r/A_0,\quad U=\frac{1}{A_0(1-dW)},\quad V=WU,\quad
 e=(1-da')A_0 .
\]
Thus \(d\in(0,1),\ U=1/A_0+dV,\ e\to E,\ V\in zA,\ |V|\le|U|\le1/r\), and \(eU=1-FJ_0\) by the removable quotient in (RHM11). Choose the slack slowly enough that \(h\|J_0\|_\infty\to0\). This is the fixed \(D=1,k=0\) case. For moving powers and restrictions satisfying (RHM9) the same proof works with the constrained choices of (RHM6), uniformly in the restrictions. No convergence of the choices themselves is required.

The quadratic expansion
\[
 1-\|U\|_2^2=2d A_0^{-1}(r-\Re\int V\,d\nu)+d^2(1-\|V\|_2^2)
\]
and \(\Re\int V\le r\|V\|_2,\ |V|\le |U|\) imply \(\|U\|_2\le1\). Saturation gives \(\|U\|_2\to1\), hence \(\|V\|_2\to1\). For any bounded sequence of algebra columns \(J\), perturb \(J_0\) by fixed scalar multiples of \(J\). The limiting first variation gives
\[
        \int FJ\,\bar U\,d\nu=o(1).
\]
The analogous variation by \(J_0 U\) is allowed since \(U\) and \(FJ_0\) are bounded and \(h\|J_0\|_\infty\to0\). It gives
\(\int(1-eU)|U|^2d\nu=o(1)\), including at \(s=1\). In each variation use both real and imaginary multiples of arbitrarily small fixed modulus, with a uniform bound on the quadratic term.

At \(s>1\) the expansion gives \(\int V\to r\). At \(s=1\) the coefficient \(2d/A_0\) degenerates. Instead \(R=eU\) has supremum at most \(1+o(1)\), hence
\(\int |1-R|^2|R|^2d\nu=o(1)\) by the second variation identity above and expansion. Therefore \(\int R=\int |R|^2+o(1)\to r^2\). As \(U-V=o(1)\) uniformly this again gives \(\int V\to r\). For \(g=P_{\overline{zA}}1\) in the current second norm, we obtain \(V=g/r+o_{L^2}(1)\) by \(\|g\|\le r\) and \(\int V=\langle V,g\rangle\). Consequently
\[
 o(1)=\int zFJ\,\bar U\,d\nu
   =(A_0^{-1}+d/r)\int zFJ\,d\nu+o(1).
\]
The coefficient equals \(a'/r\). The second claim of (SPE1) follows by testing with \(rV\). These conclusions need neither a comparison between different Hilbert norms nor a limit of the optimal columns on different laws.

For \(r\ge a,\ E=1\), vary the trivial residual by \(FJ\) for bounded columns. This gives the first claim even without \(z\). To see the second, for each fixed \(s'>s\) take the bounded slice column giving \(W\) above. Then \(\int W\to1/s'\). Let \(s'\downarrow s\). This proves (SPE1).

## 2. A bounded truncation for the unweighted problem

For any \(f\in H^4(\mathbb T^2)\) and \(L\ge1\) there is \(J\in H^\infty(\mathbb D^2)^m\) with
\[
     \|J\|_\infty\le C L,\qquad
     \|f-FJ\|_{2,m_2}\le C\|f\|_{4,m_2}^2/L .                    \tag{SPE2}
\]
All constants in this section depend only on \(m,\delta\).

Indeed [Treil and Wick, Theorem 0.2, p. 5](https://arxiv.org/pdf/math/0409494#page=5) gives \(FY=f,\ \|Y\|_4\le C\|f\|_4\) for this row, reducing the gap to \(\min(\delta,1/2)\) if needed. Use the unweighted \(K\)-closedness of \((H^2,H^\infty)\) inside \((L^2,L^\infty)\) on the **two-dimensional** torus, as stated and verified in [Kislyakov and Zlotnikov, introduction (i) and §2.1.2](https://arxiv.org/pdf/1903.09959#page=4). For each component, the part of \(Y_i\) above modulus \(L\) has second norm at most \(\|Y_i\|_4^2/L\) and the remaining part is bounded by \(L\). The theorem replaces this split by an analytic split with each bound enlarged by a fixed factor. Take the bounded parts as \(J\), using \(\|F\|_\infty\le1\) and the fixed length. This proves (SPE2). For \(f\in A\) one can use \(J\in A^m\) with arbitrarily small added second-norm error by radial dilation of \(J\) at fixed data, preserving its uniform bound. This passage only concerns Haar norms and, subsequently, fixed bounded densities.

## 3. The analytic Poisson models admit bounded approximation

Let \(\Theta\in A\) be inner, with \(\Theta(0,0)=0\). Its image of \(m_2\) is Haar by the moments of its positive powers. For \(0\le b<1\) let
\[
     d\mu_b=P_b(\Theta)dm_2,\qquad
     P_b(t)=\frac{1-b^2}{|1-bt|^2}.
\]
For every \(\epsilon>0\) there is \(C_\epsilon=C(m,\delta,\epsilon)\) such that for every \(F,\Theta,b\) there is a **single** \(J\in A^m\) with
\[
        \|J\|_\infty\le C_\epsilon,\qquad
        \|1-FJ\|_{2,m_2}+\|1-FJ\|_{2,\mu_b}\le\epsilon .          \tag{SPE3}
\]
Rotation of \(\Theta\) is allowed. No dependence on degree or concentration is involved.

First take \(J_0\) by (SPE2) for \(f=1\), so the Haar error is at most \(\epsilon/8\) and \(\|1-FJ_0\|_\infty\le M_\epsilon\). For \(u=1-b,\ T\ge1\), put \(v=\min(1,Tu)\) and
\[
                f=\frac{v}{1-(1-v)\Theta}.
\]
Then \(\|f\|_\infty\le1,\ \|f\|_4^4\le\|f\|_2^2=v/(2-v)\le Tu\). If \(v=1\) then \(f=1\). Otherwise
\[
       \|1-f\|_{2,\mu_b}^2\le 2\int(1-\Re f)d\mu_b
          =2\left(1-\frac{v}{v+(1-v)u}\right)\le 2/T .
\]
Take \(T\) so large that \(M_\epsilon\sqrt{2/T}\le\epsilon/4\). Apply (SPE2) to \(f\), getting \(J_1\) with both Haar and \(\mu_b\) errors for \(f\) at most \(\epsilon/8\) by taking \(L\ge C\sqrt T/\epsilon\). Here \(P_b\le2/u\) and dilation errors can be made arbitrarily small for the current \(u>0\). Then \(J=(1-f)J_0+J_1\) works by
\[
          1-FJ=(1-f)(1-FJ_0)+(f-FJ_1).
\]
In particular one can take \(C_\epsilon\le C\epsilon^{-3}\) for \(0<\epsilon<1\), using \(M_\epsilon=O(1/\epsilon)\), \(T=O(\epsilon^{-4})\). The same constants, with a change in the requested accuracy, work for measures dominated by a fixed multiple of \(m_2+\mu_b\).

## 4. Consequences, actual and smoothed matching laws

Suppose \(\mu\) is a sequence of probabilities with \(d_z(\nu,\mu)\to0\). For \(v\in zA\) contractive and \(J\) of a fixed uniform bound, (SPE1) implies
\[
 \left|\int v\,d\nu\right|
   \le \int |1-FJ|\,d\mu+
          (1+\|J\|_\infty)d_z(\nu,\mu)+o(1).                     \tag{SPE4}
\]
This follows by transferring just \(\int v(1-FJ)\). Therefore saturation is impossible whenever \(\mu\) admits bounded approximation in the first norm with uniformly bounded columns at each accuracy. It suffices to have one such bound at an error strictly below the corresponding second quantity in (SPE1). In fact the distance \(d_z\) to any such class stays bounded below by a fixed positive number, by (SPE4).

For (RHM17), \(\Theta=(zw)^M,\ b=a_{\rm model}\in(r_{\rm model},1)\) and the probability is \((1-c_{\rm model}/b)m_2+(c_{\rm model}/b)\mu_b\) by (RHM16). Both coefficients are nonnegative and sum to one. Thus (SPE3) applies for arbitrary model parameters, including \(b\uparrow1\), with no need to match them to \(s\) or \(r\). The Fejér smoothings in R428 §7 can be taken with relative uniform error below one, so the same bounded-approximation conclusion applies to them. After choosing \(N\) with both degrees below \(N\) and within the envelope, the curve laws have the same analytic moments as their polynomial torus laws, since no nonzero lattice shift \((N+1,-N)\) or its multiple survives. R428 §7 checks the second-norm tolerance also on every \(t^N h,\ h\in A_{\Gamma_N}\), by the disk projection calculation before averaging rotations. In applying (SPE4) to the curve it is this separate tolerance, or the stipulated simultaneous tolerances of R213 §4, which gives the hypothesis of §1. The second norm in (SPE3) is **not** transferred by quadrature. Only the analytic integral in (SPE4) transfers.

At \(r=1/2,\ s=1\) this excludes the error threshold \(1/4\) on those moment classes with a uniform margin. In detail, otherwise take growing budgets, with the best squared errors at least \(1/4-o(1)\). This gives (RHM8) with \(h\) the reciprocal budget, also for second-norm budgets since uniform bounds suffice. At \(s>1\) the analogous exclusion is for \(E^2\), which need not yield an error below \(1/4\). For the model probabilities themselves (SPE3) gives arbitrarily small errors unconditionally.

On \(3\nu_0/4+\sigma/4,\ \nu_0\in\mathcal P_z\), the entire seminorm \(d_z\) sees only \(\sigma/4\). For example, the argument excludes saturation for arbitrary \(\nu_0\) if \(\sigma\) has the \(zA\)-moments of a model probability, using \(\mu=3m_2/4+\mu_{\rm model}/4\). An unrestricted \(\sigma\) need not have such a representation. Abstract singular counts, or the existence of a partial matching of some singular vectors without information on the functional, do not suffice to identify these moments. A next test is to localize the same argument in the analytic real part of a representing density, especially for norming laws with a relative annihilation estimate.
