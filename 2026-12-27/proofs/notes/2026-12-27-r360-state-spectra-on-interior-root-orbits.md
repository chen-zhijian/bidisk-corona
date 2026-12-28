# R360. State spectra on interior root orbits

27 December 2026, endpoint. Unconditional working proof. We test passive realizations against the interior probabilities of [R351](2026-12-27-r351-one-family-of-interior-laws-for-ordered-words.md). At each sample one may choose the better coordinate, after observing both, and remove a low dimensional subspace separately on every orbit of rotations. A small remaining state in that coordinate bounds the mixed correlation. We also construct an obstruction. For a nonconstant initial parent the resulting parent can have nearly full state rank on both orbits through most samples, with a quantitative lower bound on the singular values. This occurs even with a constant right inverse of bounded norm.

## 1. Setup and statements

Use \(A=A(\mathbb D^2)\), Euclidean and Hilbert norms, operator norms, and normalized angular Haar measures. Take \(m\ge1,\ 0<\delta<1\). All parents are rows in \(A^{1\times m}\) with \(\delta\le|F|\le1\) on the **closed** bidisk. Write \(C_F=\inf_{FG=1}\|G\|_\infty\) over algebra columns. Given \(F_*,\ k\ge1,\ 0<\alpha<1,\ \epsilon>0\), use the construction R351 (OWC2)–(OWC5) with \(\lambda=1/C_{F_*}\). We have \(C_F\le C_{F_*}\) and, with one choice of parameters before the tests below,
\[
  \nu=\frac1k\sum_i \operatorname{law}_{\mu_i}(r_i x),
  \quad x=(\zeta,\omega),\quad
  d\mu_i=\rho_0(\zeta^{J_i},\omega^{J_i})\,dm_2,\quad
  J_i=R^i,\quad r_i=\exp(-\theta/(D J_i))>1-\alpha .              \tag{RS1}
\]
Here \(1\le i\le k\), the positive trigonometric probability density \(\rho_0\) has both marginals Haar, and \(D\ge1\) bounds its two degrees and those of \(V_0\) in (OWC4). We can keep (OWC3) for any prescribed finite strip width. Write \(\mathbb E\) for the average over \(i\) uniform and \(x\sim\mu_i\).

Take any contractive column \(B\in A^n\) and matrix \(H\in A^{m\times n}\) of operator norm at most one, with no bound on \(n\). Fix \(i,x\), put \(J=J_i\), and choose a coordinate \(q\) from \(z,w\). Write \(\xi=x_q\) for its phase. Its orbit has that phase replaced by \(\xi\exp(2\pi\mathrm i l/J)\), \(0\le l<J\), keeping the other phase fixed. This is the uniform conditional law given the other phase and \(\xi^J\), directly by invariance of \(\mu_i\) under all the rotations.

Freeze the other coordinate of \(B\) at its sampled value. Use **any** passive realization in the variable \(t\) of coordinate \(q\),
\[
  U=\begin{pmatrix}a&b\\c&d\end{pmatrix}:
     \mathbb C\oplus\mathcal E\longrightarrow
                   \mathbb C^n\oplus\mathcal E,\qquad \|U\|\le1,
  \quad s(t)=(I-t d)^{-1}c,\qquad B(t)=a+t b s(t).              \tag{RS2}
\]
The space may be infinite dimensional. The data may depend on the orbit but are the same for its \(J\) points. Denote \(s_q=s(r_i\xi)\). Select a finite dimensional subspace \(L_q\subset\mathcal E\) per orbit, of dimension \(e_q\). Use measurable data in expectations, for instance measurable operators and projections on separable spaces. Assertions on a given good set below hold for **all** realizations there, with no measurability issue.

The first estimate is
\[
\boxed{\displaystyle
 \left|\int F H\overline B\,d\nu\right|
 \le \lambda+\epsilon+\sqrt{2/k}
   +\left(\mathbb E\,
     \frac{4(e_z+e_w)+\min_{q=z,w}\operatorname{dist}(s_q,L_q)^2}
          {J_i}\right)^{1/2}.}                                  \tag{RS3}
\]
The overline is entrywise. For a single axis omit the other rank and the minimum, and replace \(\sqrt{2/k}\) by \(1/\sqrt k\). The pointwise choice in the minimum does not have to be analytic. For instance a rule may use both states or switch coordinates on different points of the very same orbit. All of this bounds a single analytic test. No column is assembled by the rule.

For the second assertion put \(B=F^{\mathsf T}\). On a \(q\)-orbit define the operator \(S_q:\mathbb C^J\to\mathcal E\) by its columns
\[
              S_q e_l=J^{-1/2}s(r_i\xi e^{2\pi\mathrm i l/J}),
                         \qquad 0\le l<J .                      \tag{RS4}
\]
Here \(e_l\) denotes a standard basis vector. Put \(\Delta=\operatorname{diam} F_*(\mathbb T^2)\). If \(\Delta>0\), for every \(0<\tau<1\) we can choose the construction also to give the following for **each** \(i\) and **every** \(h>0\). On a measurable set of \(\mu_i\)-probability at least
\[
                         1-\tau-24h/\Delta,
\]
for **both** \(q\) through the sampled point and **every** passive realization (RS2),
\[
       \#\{j:\sigma_j(S_q)\ge h\}\ \ge (1-\tau)J_i .             \tag{RS5}
\]
The singular values include multiplicities and zeros up to \(J_i\). One choice of the law serves all thresholds. Also \(\Delta\ge\delta-\lambda\). We give the additional choices in §5. The background value at the end of R351 (OWC9) is free here.

## 2. Realizations and a contraction on the list of prefixes

For a disk column \(B\) as above the kernel
\[
             \frac{1-B(u)^*B(t)}{1-t\bar u}
\]
is positive. Indeed multiplication by \(B^{\mathsf T}\) from vector to scalar Hardy space is a contraction by boundary integration, and applying \(I-MM^*\) for this multiplier to kernel vectors gives the Gram inequality. Realize the kernel by vectors \(s(t)\) with inner product linear in the first argument. The identity of Gram matrices gives an isometry taking \((1,t s(t))\) to \((B(t),s(t))\) on their closed span. Extend by zero on its orthogonal complement. Its blocks give (RS2) by the geometric series. This also applies on the open disk by the circle norm bounds.

In a joint Schur–Agler realization, first apply a constant contraction to
\((1,z s_z,w s_w)\) to obtain \((B,s_z,s_w)\). Such a contraction is obtained by conjugating the Gram construction in [R097 §1 (AG1)](2026-12-26-agler-defect-at-moving-scales.md) for the row \(B^{\mathsf T}\). To leave only the \(w\)-state, impose the first feedback equation with \(z\) frozen. For each external and \(w\)-state input its solution exists uniquely since \(|z|<1\). Cancel the state norms in the contraction inequality, dropping the nonnegative term \((1-|z|^2)\|s_z\|^2\) on the output side. This gives the contraction in (RS2) with the original \(w\)-state at equilibrium. The other elimination works in the same way. Thus (RS3) and (RS5) apply to the original joint states. The proofs need only the slice representations.

For the chosen slice let \(B^q_{<j}\) denote truncation to powers \(0,\ldots,j-1\) in \(t\), with the other variable untouched. The geometric series gives
\[
           B(t)-B^q_{<j}(t)=t^j b d^{j-1}s(t),\qquad j\ge1 .
\]
Define
\[
   O v=(r_i^j b d^{j-1}v)_{j=1}^J,\qquad
   W_\xi y=J^{-1/2}(\xi^{-j}y)_{j=1}^J .
\]
The first operator is contractive by telescoping
\(\|b v\|^2\le\|v\|^2-\|d v\|^2\). The second is an isometry, and its ranges on the \(J\) different phases form an orthogonal decomposition of \((\mathbb C^n)^J\) by the finite Fourier identity. Hence for any vector \(u\in\mathbb C^n\),
\[
 \left\|O s_q/\sqrt J-W_\xi(B(r_i x)-u)\right\|^2
        =\frac1J\sum_{j=1}^J\|B^q_{<j}(r_i x)-u\|^2 .           \tag{RS6}
\]
The same identity holds with any target \(y\) in place of \(B(r_i x)-u\) by putting \(u=B(r_i x)-y\). The truncations individually need no supremum bound.

## 3. A common low column for both lists of prefixes

Set \(r_0=0,\ s_i'=(1+r_{i-1})/2,\ N_i=\lfloor J_i/\sqrt R\rfloor\). These \(s_i'\) are radii. Take the double Fejér polynomial \(P_i\) of \(B(s_i'\,\cdot)\) of degrees \(N_i\). It is a contraction. For fixed preceding parameters and \(R\to\infty\),
\[
  \sup_i\|B(s_i'\,\cdot)-P_i\|_\infty=o(1),\qquad
  \sum_i\|B(r_i\,\cdot)-B(s_i'\,\cdot)\|_2^2\le1
\]
uniformly in \(B,n\), with Haar second norms. These are R351 §6 with our degree choice, since \(J_i(1-s_i')\ge R(1-r)/2\) for \(r=e^{-\theta/D}\), and the radii intervals are disjoint for large \(R\). The second estimate is Parseval applied to the nonnegative radial multiplier increments whose sum at each degree is at most one.

Let \(E_q(i,x)\) denote the square root of the right side of (RS6) for \(u=P_i(x)\). Every squared term has frequencies in \(q\) of absolute value \(<J_i\). The nonconstant frequencies of \(\rho_i=d\mu_i/dm_2\) have both absolute indices at least \(J_i\). Thus its integral under \(\mu_i\) is exactly its Haar integral, even with no cutoff on the other variable. Under Haar the sharp truncation is orthogonal. In the decomposition
\[
  B^q_{<j}(r_i\,\cdot)-P_i
  = [B(r_i\,\cdot)-P_i]^q_{<j} - [P_i]^q_{\ge j}
\]
the two terms are orthogonal and the second vanishes for \(j>N_i\). Therefore
\[
                \big(\mathbb E E_q^2\big)^{1/2}
                           \le 1/\sqrt k+o(1) .                  \tag{RS7}
\]
Indeed the extra averaged squared cost is at most \(\sup_i N_i/J_i\le R^{-1/2}\).

For each \(i\) we have
\[
   \left|\int (F H)(r_i x)\overline{P_i(x)}\,d\mu_i(x)\right|
                  \le\lambda+\gamma+C\theta\log(e/\theta).
\]
As in R351 §7 (OWC13), move the radial product Poisson smoothing to \(\rho_i\overline{P_i}\), of first norm at most one and both degrees at most \(2D J_i\). The first-norm change is at most \(C\theta\log(e/\theta)\) by the trigonometric translation bound there. The remaining torus pairing can replace \(F\rho_i\) by \(F\rho_i-V_i\), since each frequency of \(V_i\) has one positive index at least \(J_i>N_i\), and \(H\) is analytic. Now apply (OWC5). There is no degree bound on \(F,H\).

## 4. Removing states before selecting an axis

On each orbit let \(Q_q\) project orthogonally onto \(O L_q\). Then
\[
        \mathbb E_{\rm orbit}\|Q_q W_\xi\|_{\rm op}^2
         \le \mathbb E_{\rm orbit}\|Q_q W_\xi\|_{\rm HS}^2
         =\operatorname{rank}(Q_q)/J\le e_q/J
\]
by the orthogonal decomposition in §2. For \(y=B(r_i x)-P_i(x)\) split \(W_\xi y\) by this projection. Its first part has norm at most \(2\|Q_q W_\xi\|_{\rm op}\). In the orthogonal complement use (RS6) and contractivity of \(O\). The triangle inequality on the two components gives
\[
    |y|\le
    \sqrt{4\|Q_q W_\xi\|_{\rm op}^2+
                      \operatorname{dist}(s_q,L_q)^2/J}
                      +E_q(i,x) .
\]
Use the axis with smaller squared distance, bounding the leverage term by the sum of the two squared operator norms and the last error by \((E_z^2+E_w^2)^{1/2}\). Take expectations using Cauchy–Schwarz, the orbit identity and (RS7). Since \(\|F H\|\le1\), the preceding low-column pairing proves (RS3). For one coordinate use only its terms throughout.

Choose \(\gamma,\theta\) sufficiently small and \(R\) sufficiently large for the additive errors to total less than \(\epsilon\). These requirements can be imposed alongside the choices in R351 §7. In particular neither rank nor state norm enters the choices. If an expectation on the right diverges the inequality is vacuous.

For the one-axis estimate the infimum of its squared state and rank term is exactly
\[
          \mathbb E\left[\frac1J
                    \sum_{l=1}^J\min(4,\sigma_l(S_q)^2)\right] . \tag{RS8}
\]
Indeed the conditional squared distance averaged before division by \(J\) is \(\|(I-P_{L_q})S_q\|_{\rm HS}^2\). In an eigenbasis of \(S_q S_q^*\), a projection can save at most the sum of the eigenvalues on the selected directions, with fractional weights between zero and one of sum at most its rank. Subtract the rank price 4 per direction. The spectral projection above 4 realizes the optimum, measurable for measurable orbit data by bounded approximation of the spectral cutoff. One can take projections on the finite span of the orbit columns. In the two-axis estimate one must retain the minimum **inside** the expectation for the pointwise choice.

Equivalently, for fixed realizations the infimum in the two-axis version is
\[
  \inf_{\chi_z+\chi_w=1,\ \chi_q\ge0}
  \mathbb E\left[\frac1J\sum_{q=z,w}\sum_{l=1}^J
       \min\big(4,\sigma_l(S_q D_q^{1/2})^2\big)\right],
\]
where the \(\chi_q\) are measurable on samples and \(D_q\) is diagonal with their respective \(\chi_q\)-values on the columns' orbit points. To see this, replace the pointwise minimum by the weighted sum of squared distances and first minimize over the selectors. The smaller distance can be chosen measurably, including ties. Equally one may first minimize over the subspaces, using (RS8) on the weighted lists since the conditional squared costs are now \(\|(I-P_{L_q})S_q D_q^{1/2}\|_{\rm HS}^2\). These are two orders of taking an infimum over a product of choices. Restricting the selectors to zero and one leaves the infimum unchanged.

**Mixtures.** For a finite probability list \(p_l\) and separate contractive columns \(B_l\), take the single test column \((\sqrt{p_l}B_l)_l\) with an arbitrary compatible analytic matrix contraction \(H\). In (RS3) the squared state and rank term under the radical may be replaced by the \(p_l\)-average of those quantities for the **individual** columns, with independent choices of axis per column per point. Indeed the low polynomials are the corresponding weighted stack, so the low pairing estimate is unchanged. Stack the pointwise bounds in §4 with weights \(\sqrt{p_l}\) and apply the Hilbert triangle inequality in the list and the sample variable. The summed squared errors from (RS7) are at most \(2/k+o(1)\) by uniformity. This avoids charging unweighted ranks in a direct sum. It does not allow the weights \(p_l\) themselves to be arbitrary functions of the sample.

## 5. Keeping the parent close to a chosen background in Haar norm

We prove (RS5) by refining the choices of R351 §§2–4. Use its norming probability \(\sigma\) for \(F_*\), so \(\left|\int F_*\,d\sigma\right|\le\lambda\) by (JL5) as recalled there. For any fixed torus value of \(F_*\), the norm of its difference from this mean is at most \(\Delta\) and at least \(\delta-\lambda\), as asserted.

Choose a row \(u\in F_*(\mathbb T^2)\) satisfying
\[
             \sigma\{|F_*-u|\le a\}\le12 a/\Delta
                                      \qquad(a>0).                \tag{RS9}
\]
Indeed choose a value \(u_0\) at one end of a diameter. The continuous function \(|F_*-u_0|\) takes all values of \([0,\Delta]\) by connectedness. For its law \(\pi\) under \(\sigma\), some \(t\) in this interval satisfies \(\pi([t-a,t+a])\le12 a/\Delta\) for all \(a>0\). Otherwise at each center enlarge a violating interval slightly to an open one retaining strict violation. From a finite cover of the interval by these, greedily take longest intervals disjoint from those already chosen. Their triples cover the whole interval, but their lengths sum to at most \(\Delta/6\) by the probability bound. This is impossible. Take \(u\) with \(|u-u_0|=t\) and use the reverse triangle inequality.

Given arbitrarily small \(b_0>0\) and \(\kappa>0\), the construction can impose, for each \(i\),
\[
 \begin{aligned}
  &\|F-u\|_{L^2(dm_2)}<\kappa,\qquad
      \|F(r_i\,\cdot)-Y_i\|_{L^2(\mu_i)}<\kappa,\\
  &\mu_i\{|Y_i-u|\le a\}
            \le 12(a+2 b_0)/\Delta+\kappa\quad (0\le a\le 2),\\
  &Y_i(x)=F^\circ\big(\Pi(\zeta^{J_i},\omega^{J_i})\big).
 \end{aligned}                                                    \tag{RS10}
\]
Here \(Y_i\) is a row, using R351's \(F^\circ=F_*(\xi_1^{-1},\xi_2^{-1})\) and map \(\Pi=(X,Y)\). The \(\xi_j\) in this paragraph are the disk automorphisms of R351 §2. The row is constant on each orbit in either coordinate.

Here are details of the parameter order for (RS10).

1. At the terminal position \(k+1\) in R351 (OWC9) use the two coordinates of a torus point mapping to \(u\), in place of the two zeros. Every subsequent step is still contractive. The comparison in R351 §4 to the active inverse maps at position \(i\) used only contractivity of later gates. To compare instead to the terminal point, telescope through **all** positions, at cost at most the sum of the \(g\) terms from that section in each coordinate. Their Haar integrals are \(\int g\,dm\), since the two components of \(\Pi\) are inner and zero at zero. These integrals can be made arbitrarily small before the automorphisms are selected. Uniform continuity of \(F_*\) and boundedness by one give the first bound of (RS10).
2. More precisely choose a tolerance \(\beta>0\) for the sum of the two input distances in expectation so that a cost below \(\beta\) gives both the error required in R351 §2 and an output second norm below \(\kappa\). This is possible by splitting at a small distance and using the bound 2 outside it. Choose the gates there with \(\int g\,dm<\beta/(16k)\). Impose (OWC6)–(OWC8) with this \(\beta\). Then on the torus under \(\mu_i\) the sum of the expected earlier \(g\)'s and the active \(h\)'s in the two coordinates is below \(\beta/4+\beta/2\). At \(r_i x\) the same telescoping is valid, using \(g,h\) on the closed disk by the same absolute value formulas as on the circle. In these terms, for \(l\le i\), the arguments in \(\Pi\) move radially by the factor \(r_i^{J_l}\in[e^{-\theta/D},1]\). The active inverse maps incur the additional change to their values on the torus at level \(i\). For the fixed template all maps here are uniformly continuous on their compact domains. Choose \(\theta\) small enough for these finitely many costs together to add less than \(\beta/4\), uniformly in \(R\). No radial comparison of any later gate is needed. This proves the second bound of (RS10).
3. For the distribution estimate use finitely many continuous functions of \(|F_*-u|\), equal to one up to a grid value and zero beyond the next, linear between these, on a grid of mesh \(b_0\) from zero past \(2+b_0\). The integrals against the pushed norming measure in R351 §2, with \(F^\circ\) replacing \(F_*\), are exactly the original integrals. Their change under the product Fejér smoothing and small positive mixing giving \(P\) can be made less than \(\kappa/3\) by continuity, after choosing the automorphisms. In R351 §3 include \(P\) times these tests of \(F^\circ\) in the finite list for trigonometric approximation, with uniform errors below \(\kappa/8\). Increase \(D_*\) there to include their degrees. The carrier choices in that proof give exact Haar mean preservation of the approximating polynomials under \(\Pi\), so composition costs less than \(\kappa/4\) in these integrals. Require also \(\|\rho_0-P\circ\Pi\|_\infty<\kappa/4\) during the packet truncations. These choices do not affect the earlier smallness of \(\int g\,dm\). The Haar power map at \(J_i\) preserves integrals. Bounding the indicator at \(a\) by the test at the first grid value at least \(a\) gives the last inequality in (RS10) from (RS9). All choices of template precede \(\theta\) and \(R\).

## 6. A lower bound on almost all singular values

Continue with the terminal choice of §5. Write \(B=F^{\mathsf T}\) and \(y_i(x)=(Y_i(x)-u)^{\mathsf T}\). For each axis set
\[
      A_q(i,x)=\frac1J\sum_{j=1}^J
          \|B(r_i x)-B^q_{<j}(r_i x)-y_i(x)\|^2 .
\]
For each \(j\) the second norm of \(B^q_{<j}(r_i\,\cdot)-u^{\mathsf T}\) under \(\mu_i\) equals its Haar second norm by the same frequency gap as in §3. That norm is at most \(\|F-u\|_{L^2(dm_2)}\) by orthogonal truncation and radial contraction. Hence (RS10) gives
\[
             \int A_q(i,x)\,d\mu_i(x)\le4\kappa^2 .              \tag{RS11}
\]
Unlike (RS7), this estimate is small separately at every \(i\).

Let \(\overline A_q\) denote the average of \(A_q\) on the \(q\)-orbit. Make a matrix \(T_q\) with columns \(W_{\xi e^{2\pi\mathrm i l/J}} y_i(x)\). They are orthogonal, each of length \(\|y_i(x)\|\). The operator \(O\) is common on the orbit. By (RS6),
\[
                    \|O S_q-T_q\|_{\rm HS}^2=J\overline A_q .
\]
If \(\|y_i(x)\|>2h\), each unit vector in the spectral subspace of \(S_q^*S_q\) below \(h^2\) gives an error greater than \(h\) by contractivity of \(O\). Thus the dimension of that subspace is at most \(J\overline A_q/h^2\). This implication uses a set defined solely by the observed column, independent of the realization.

Take \(b_0=\tau\Delta/200\), \(h'=\max(h,b_0)\), and choose \(\kappa>0\) so small that
\(\kappa+8\kappa^2/(\tau b_0^2)<\tau/2\). If \(2h'>2\) the claimed probability bound is vacuous. Otherwise omit points with \(\|y_i(x)\|\le2h'\) or with either \(\overline A_q>\tau b_0^2\). By (RS10)–(RS11), invariance and Markov, their total probability is at most
\[
          24h/\Delta+48b_0/\Delta+\kappa+
                    8\kappa^2/(\tau b_0^2)\le 24h/\Delta+\tau .
\]
Apply the spectral conclusion at \(h'\) on the retained set. This proves (RS5). On these orbits any rank \(e\) choice of \(L_q\) gives average squared distance of the unscaled states at least \(h^2((1-\tau)J-e)_+\), by (RS4) and projection onto the complement.

## 7. Scope and checks

If uniform division fails, one can take \(\lambda\to0,\ k\to\infty,\ \epsilon\to0\). For a nonvanishing mixed correlation, (RS3) then excludes a simultaneous low cost description by states, even with arbitrary changes of orbit subspaces and a pointwise choice of axis. For the parent column the left hand side with \(H=I_m\) is at least \(\delta^2\), so its cost cannot vanish. The stronger (RS5) also distinguishes a single very large state direction from a whole list of independent directions.

For a check independent of hypothetical failure, let \(m=2,\ F_*=(\delta,\sqrt{1-\delta^2}\,z)\). Its cost is \(1/\delta\) by evaluation at \(z=0\) and the constant inverse \((1/\delta,0)^{\mathsf T}\). The diameter is \(2\sqrt{1-\delta^2}\). The construction keeps this constant inverse and gives (RS5) at every scale. Thus high state ranks of the parent itself can coexist with a fixed positive correlation from a constant test. The state obstruction does not force small correlations for other tests.

The unresolved step for [R347 (ICT3)](2026-12-27-r347-a-mixed-test-on-interior-circles.md) is to produce a uniform correlation, or a sequence defeating all its tests with actual gapped parents. A concrete further test is to seek a correlated column different from the parent whose low-dimensional state directions can be chosen on these orbits. Such a construction would need estimates independent of \(J_i\) and the angular template. Equations (RS3) and (RS5) do not establish it, nor settle the uniform inverse bound or strictness at the slice endpoint.
