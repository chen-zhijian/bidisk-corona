# R514. Label-dependent graph tests and overlap of laws

28 December 2026. Endpoint, all row lengths. We prove necessary restrictions for small mixed correlation. They allow different lists of graphs for different outcomes of a measurement on the two disk columns, without paying for the number of outcomes. We also give the scalar overlap curve and the cost of its use on growing families. We do not get the strict lower bound at the square-root scale.

## 1. Simultaneous testing

Use \(A=A(\mathbb D^2)\), \(\delta\le |F|\le1\) throughout the closed bidisk, fixed length \(m\), and any probability \(\nu\) there. Denote (ICT1) of R347 by \(\mathcal T\), with the same formula allowed on the boundary. Fix
\[
  s=S_z(m,\delta)\ge1,\quad S>s,\quad
  a=1/S,\quad q=(S+s)/(2S),\quad
  \gamma>\gamma_0=1-(2/\pi)\arcsin(1/s).
\]
The case \(s<1\) already has uniform inversion. Set \(L_B=[\log(2B)]^\gamma\), \(B\ge1\). Constants can depend on \(m,\delta,S,\gamma\). Take a finite list of labels \(\ell\). At each one choose at most \(B\) disk algebra graphs \(w=\psi(z)\) with \(\|\psi\|\le1\), including repetitions, or a list with the coordinates interchanged. Write \(\mathcal I_\ell\) for the ideal of multiples of the corresponding full product of \(w-\psi(z)\) or its transpose. We use nonempty lists.

By R377 (ESG1) there are \(Q_\ell=(1-FG_\ell)/S\in\mathcal I_\ell\) with \(\|G_\ell\|\le C L_B,\ \|Q_\ell\|\le q<1\). Take any contraction \(x=U(b(z)\otimes c(w))\) where the columns are disk algebra contractions and \(U\) is a constant contraction into a finite orthogonal sum \(\bigoplus_\ell E_\ell\). Allow \(y\) to be **any** bidisk algebra column contraction in that sum. For analytic \(f_\ell\) on the disk with \(\max_{|v|\le q}|f_\ell'(v)|\le1\),
\[
 \left|\int\sum_\ell x_\ell^* y_\ell
             [f_\ell(Q_\ell)-f_\ell(a)]\,d\nu\right|
                       \le C L_B\mathcal T.                       \tag{LG1}
\]
In fact write the bracket as \(F G_\ell r_\ell\) by a removable divided difference, \(\|r_\ell\|\le 1/S\). The test matrix acts on \(v\) by
\[
       \sum_\ell G_\ell r_\ell y_\ell^{\mathsf T}
                                        (\overline U v)_\ell .
\]
Its operator norm is at most \(C L_B\) by Cauchy–Schwarz over the labels, since \(\sum |y_\ell|^2\le1\). This uses the actual bilinear transpose and constant conjugate of \(U\). With \(c\) constant one can replace \(\mathcal T\) by \(T_z\) of R435. With \(x\) constant use simply \(\sup_{\|J\|\le1}|\int FJ\,d\nu|\). The same reasoning works for a single allowed conjugate word in R351 and the corresponding supremum, since the constant contraction can be included in the test matrix.

## 2. Positive consequences

Put \(d_\ell=|x_\ell|^2,\ m_\ell=\int d_\ell\,d\nu\), so \(\sum m_\ell\le1\). This allows \(d_\ell=(b\otimes c)^*P_\ell(b\otimes c)\) for arbitrary positive matrices with \(\sum P_\ell\le I\), by stacking their square roots. Write \(P_v(\xi)=(1-|v|^2)/|\xi-v|^2\) on the unit circle with normalized Haar. Then
\[
 \sum_\ell\sup_{\xi\in\mathbb T}
  \left|\int P_{Q_\ell}(\xi)d_\ell\,d\nu-m_\ell P_a(\xi)\right|
                                      \le C L_B\mathcal T .        \tag{LG2}
\]
Indeed use \(y=x\) and the real parts of \(\pm(\xi+v)/(\xi-v)\) in (LG1), choosing maximizing points and signs separately and rescaling by \(2/(1-q)^2\). The bound holds even inside each integral with an additional analytic contraction weight in the following sense. For each scalar analytic \(h_\ell\in A,\ \|h_\ell\|\le1\), use \(y_\ell=x_\ell h_\ell\) in (LG1) and keep the **analytic** kernels before taking real parts. This latter form does not allow a freely chosen nonanalytic weight.

A hit of a graph is the event \(|(w-\psi(z))/(1-\overline{\psi(z)}w)|\le r<1\) for an interior value of the center, or equality \(w=\psi(z)\) if the center has modulus one, with the transposed convention when appropriate. Let \(A_\ell\) mean at least one hit on its list. Repeat each graph \(N\) times, \(N\ge1\), in making the transfers. On \(A_\ell\), \(|Q_\ell|\le q r^N\) by division by a disk Blaschke factor \(N\) times with the other coordinate fixed, or by vanishing at a boundary center. Apply (LG2) at \(\xi=-1\) and retain only the positive contribution on the events. This gives
\[
 \boxed{\ \frac{1-q r^N}{1+q r^N}\sum_\ell\int_{A_\ell}d_\ell\,d\nu
    \le\frac{S-1}{S+1}\sum_\ell m_\ell+C L_{NB}\mathcal T .\ }   \tag{LG3}
\]
Along a sequence with \(L_B\mathcal T\to0\), for any fixed \(r<1\) the upper limit of the excess of the weighted hit mass over \((s-1)/(s+1)\) times total label mass is nonpositive. First take the upper limit with \(S,N\) fixed, then \(N\to\infty\), then \(S\downarrow s\). At \(s=1\) the assertion holds for any \(\log(2B)=O(\mathcal T^{-P})\), fixed \(0<P<\infty\), by taking \(\gamma<1/P\).

## 3. The overlap curve

For each \(\ell\) let \(\pi_\ell\) be a probability annihilating \(\mathcal I_\ell\). For positive measures use \(\wedge\) for the measure with the smaller density against a common dominating measure. For arbitrary numbers \(t_\ell\ge0\),
\[
 \sum_\ell\|(d_\ell\nu)\wedge(t_\ell\pi_\ell)\|
    \le\sum_\ell\int_{\mathbb T}\min(m_\ell P_a,t_\ell)\,dm
                                      + C L_B\mathcal T .         \tag{LG4}
\]
Indeed the Markov kernel sending a point to \(P_{Q_\ell}\,dm\) sends \(\pi_\ell\) to Haar since all the positive powers of \(Q_\ell\) integrate to zero. It sends the common part to a measure of the same mass dominated by the two images. Now use (LG2). The scalar choice \(t_\ell=m_\ell\) uses
\[
                 \int \min(P_a,1)\,dm=\tfrac2\pi\arccos a.
\]
To check this, \(P_a>1\) on the arc \(|\arg\xi|<\arccos a\), of Haar measure \(\arccos(a)/\pi\), and its Poisson measure from \(a\) is \(1-\arccos(a)/\pi\) by the tangent half-angle substitution. In the limit \(S\downarrow s\) the overlap coefficient is exactly \(\gamma_0\). In particular for a scalar label, these restrictions hold on an original torus norming probability with \(\mathcal T\) replaced by \(1/C_F\), by §1. They hold also with \(K/D\) for the variation of a norming annihilator in R513 when \(D>0\). Indeed (DM1) with \(Y=\epsilon e^{i\theta}J\), differentiation at \(\epsilon=0+\) and choice of phase give
\[
          \left|\int FJ\,d|\sigma|\right|
                        \le(K/D)\int|J|\,d|\sigma| .
\]

## 4. Limitation

A column splitting its squared norm equally over \(k\) disjoint groups contributes at most \(1/k\) from the group matching an observed radius. Thus even perfect predictions by those groups in (LG3) may give less than the square-root scale. The off-diagonal estimate (LG1) permits a joint analytic \(y\) to put its full length on a single group at a time. The next issue is whether that extra freedom yields strict improvement on the R435 or R436 scores when the angular marginals are Haar. Positivity of the Poisson kernel alone does not make this step.
