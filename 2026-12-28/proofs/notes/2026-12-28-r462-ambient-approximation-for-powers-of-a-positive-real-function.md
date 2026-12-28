# R462. Ambient approximation for powers of a positive-real function

28 December 2026. Endpoint. Working proof extending the partition of [R257](2026-12-26-ambient-approximation-for-product-probabilities.md). The column is bounded on the entire bidisk, and the residual has an ambient bound independent of the power. This is stronger than control of the signed first moment on the indicated laws. The uniform claim is restricted by a majorant condition.

## 1. Weight and cost

Let \(m_2\) be normalized product Haar, \(F\) a length \(m\) algebra row with \(0<\delta\le |F|\le1\) on the closed bidisk. Take a holomorphic \(T\) with \(\Re T\ge0\) on the bidisk and finite radial limits a.e. Write \(T\) also for the boundary function. For all real \(p\ge1\) with \(0<\int |T|^pdm_2<\infty\), and
\[
                         M\ge C_0 p\log(2+p),
\]
there is a column \(G\in A(\mathbb D^2)^m\) such that
\[
 \boxed{\quad \|G\|_\infty\le CM,\quad \|1-FG\|_\infty\le C,\quad
    \int |1-FG|^2 |T|^pdm_2\le C e^{-cM}\int |T|^pdm_2 .\quad}     \tag{PRA1}
\]
All constants here depend only on \(m,\delta\). Thus under a probability density \(a\le |T|^p\) with \(\int|T|^p\le L\), the squared error is at most \(CL e^{-cM}\). If that law satisfies [R461 (RIC2)](2026-12-28-r461-relative-laws-after-reweighting-one-inner-coordinate.md), it follows by testing this very row that
\[
                  h\ge \frac{c}{p\log(2+p)+\log L}.              \tag{PRA2}
\]
The same is true using any probability with these analytic moments as the majorized law in the proof of the first moment lower bound. Indeed the two integrals of \(FG\) then agree, and \(h\|G\|_\infty\) suffices on the original law.

## 2. A bounded integral of analytic columns

We use [R319 §1 (NPA2)](2026-12-27-r319-the-negative-powers-after-conditional-averaging.md). For any analytic contraction \(v\) and dyadic \(P\ge4\) it supplies a bounded analytic column \(J\) with
\[
 \|J\|_\infty\le CM,\qquad \|v-FJ\|_\infty\le C,\qquad
 \|v-FJ\|_{2,m_2}^2\le C(C_1P/M)^P\int |v|^Pdm_2 .              \tag{PRA3}
\]
Only the unweighted \(O(P)\) division estimate and the fixed simultaneous splitting enter (PRA3). Take the largest dyadic \(P\le M/(2C_1)\), increasing \(C_0\) so \(P\ge2p+1\). The last prefactor is \(\le C e^{-c_1 M}\).

Let \(S=\sqrt T\) with the principal choice. For \(t>0\) put
\[
 u_t=S/t,\quad b_t=u_t e^{-u_t},\quad v_t=u_t/(1+u_t),
                   \qquad d\ell(t)=dt/t.
\]
Since \(\Re S\ge |S|/\sqrt2\), these are bounded analytic \(b_t,v_t\) with \(|v_t|\le\min(1,|S|/t)\). Wherever \(S\ne0\),
\[
   \int_0^\infty b_tv_t\,d\ell(t)=
        \int_0^\infty e^{-x}\frac{x}{1+x}\,dx=:c_*>0,
            \qquad \int_0^\infty |b_t|d\ell(t)\le C .            \tag{PRA4}
\]
Substitute \(x=S/t\) and rotate the ray within the sector, or use analytic continuation from positive \(S\). The same absolute bound holds for midpoint sums on a uniform logarithmic mesh \(0<\Delta\le1\) over a finite interval, since \(x e^{-x/\sqrt2}\) for \(x=|S|/t\) decays geometrically or faster on either tail in the logarithmic coordinate. Also
\[
 \begin{split}
 |S|^{2p}|b_t|&\le (C p)^{2p+1} t^{2p},\\
 \sum_i \Delta t_i^{2p}|v_{t_i}|^P&\le C |S|^{2p}.               \tag{PRA5}
 \end{split}
\]
The first inequality maximizes \(x^{2p+1} e^{-x/\sqrt2}\). In the second, sum the two tails with exponents \(2p\ge2\) and \(P-2p\ge1\), including the mesh width.

For each sampled \(v_{t_i}\) choose \(J_i\) from (PRA3) and form \(G_*=c_*^{-1}\sum_i\Delta b_{t_i}J_i\). Its norm is \(\le CM\), and that of \(FG_*\) is bounded by \(C\), by the absolute sum and (PRA3). Write \(H=c_*^{-1}\sum_i\Delta b_{t_i}v_{t_i}\). By Cauchy–Schwarz with weights \(\Delta |b_{t_i}|\), then (PRA5) and (PRA3),
\[
 \begin{split}
 \int|T|^p|H-FG_*|^2dm_2
 &\le C(Cp)^{2p+1}\sum_i\Delta t_i^{2p}\|v_{t_i}-FJ_i\|_2^2\\
 &\le C(Cp)^{2p+1}e^{-c_1M}\int |T|^p dm_2 .
 \end{split}
\]
Enlarge \(C_0\) to absorb the power loss into half the exponential. For the fixed \(T,M\), \(H\) tends to one in the weighted second norm by (PRA4), dominated convergence, and exhaustion by finite logarithmic intervals with mesh tending to zero. Points where \(S=0\) have zero weight. Select a finite sum with the required slack. Finally dilate \(G_*\) into the algebra. For this fixed sum, the weighted errors converge by dominated convergence, and the ambient residual bound persists up to arbitrary slack since \(F\) is uniformly continuous and \(\|G_*\|_\infty\le CM\). This proves (PRA1). No integration of an unspecified measurable selection is involved.

## 3. Factorizations and their limitation

For finitely many nonzero holomorphic \(T_i\) with \(\Re T_i\ge0\) and finite radial limits a.e., let \(p_i>0,\ p=\sum_i p_i\ge1\). Then \(T=\prod_i T_i^{p_i/p}\) using principal arguments has \(\Re T\ge0\) and \(|T|^p=\prod_i|T_i|^{p_i}\). One only needs the joint integral of the product. In particular, the factors need no independence. A holomorphic logarithm with imaginary part bounded by \(p\pi/2\) also gives this test by exponentiating its \(1/p\) multiple.

The requirement cannot majorize arbitrary probability densities at bounded cost. For example let \(a=K_n(z\bar w)\) with the Fejér kernel of height \(n\). It represents the origin. On a set of \(a\,dm_2\)-mass at least a fixed constant one has \(a\ge c n\). For \(|T|^p\ge a\), take \(0<\theta<1\). The sector bound, radial application of the origin identity to \(T^\theta\) and Fatou's lemma give
\[
 c_\theta n^{\theta/p}\le\int |T|^\theta a\,dm_2
                 \le C_\theta |T(0,0)|^\theta .
\]
Also \(|T(0,0)|^\theta\le C_\theta(\int |T|^p)^{\theta/p}\). For this last assertion \(T^\theta\) has uniformly integrable radial values, since \(\int |T(r\cdot)|^{\theta'}\le C_{\theta'}|T(0)|^{\theta'}\) for \(\theta<\theta'<1\) by the sector inequality. Pass to the boundary in its mean and use Hölder. Hence bounded \(p,L\) are impossible for this density, even though its analytic moments are just evaluation at zero. The next test is to keep track of *which* laws share analytic moments with a majorized probability, or to allow a different base measure.
