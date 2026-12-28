# R309. Radial labels and simultaneous delayed masks

27 December 2026, endpoint. Conditional working proof under \(s=S_z(m,\delta)\le1\) and failure for that same class. The objective is to compare the frequencies in [R306](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md) with the original physical order in [R180](2026-12-26-order-on-conditional-fiber-samples.md), allowing a measurable choice of frequency among arbitrarily many possibilities.

## 1. Hypotheses and conclusions

Fix \(m\) and \(0<\delta<1\), put \(A=A(\mathbb D^2)\), and take rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**. All limits are along a sequence of tests. In the first coordinate assume (19) of [P01](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with the regularity of R180. Thus \(\mu\) has a strictly positive trigonometric polynomial density relative to product Haar, \(d\mu=dm(\zeta)d\mu_\zeta(w)\) with normalized Haar \(dm\), and there is an error row \(E\) with
\[
 \operatorname*{ess\,sup}_\zeta
    \left(\int |E|^2\,d\mu_\zeta\right)^{1/2}\le\rho\to0,\qquad
                 \int(F-E)G\,d\mu=0\quad(G\in A^m).
\]
For simultaneous conclusions in both directions use [R191](2026-12-26-two-stopped-coordinates.md), requiring these conditions also with the coordinates exchanged. One may use a fixed finite list of laws at the same parent and take \(\rho\) to be the largest error bound.

Use the first Wold model of \(H=\overline A^{\,L^2(\mu)}\), with \(X\) representing \(1\), and put \(x(c)=\|X(c)\|^2\). Here \(X\) is a vector polynomial for each test, \(x=1\) on the circle, \(0\le x\le1\) in the disk, and \(x(0)=o(1)\). Let \(U=U(\zeta,w)\) be the label in R180 (OSF6), exactly uniform on \([0,1]\) given \(\zeta\). Define
\[
 \boxed{\quad a_0=0,\qquad a_n(\zeta)=\max_{0\le r\le1-1/n}x(r\zeta),\qquad
 N_z=\min\{n\ge1:U\le a_n(\zeta)\}.\quad}                         \tag{RLM1}
\]
Use \(\min\emptyset=\infty\), an event of probability zero since \(a_n\uparrow1\). These are measurable quantities, and the conditional CDF of \(N_z\) at \(n\ge1\) is exactly \(a_n\). The second coordinate uses \(y,V,b_n(\omega),N_w\) in place of \(x,U,a_n(\zeta),N_z\). The maximum in (RLM1) enforces exact monotonicity.

For an integer \(K\ge1\) consider arrays, over **all positive integers** \(n\), satisfying
\[
 q_n\in z^{Kn} A,\qquad z^n(1-q_n)=FJ_n,\qquad J_n\in A^m,\qquad
 \sup_n\|\operatorname{dist}(q_n,[0,1])\|_\infty+
            \rho\sup_n\|J_n\|_\infty=o(1).                       \tag{RLM2}
\]
All range estimates can be checked on the torus, since a closed convex range bound passes inside by Poisson integration. The lift budget here is slow relative to the error in (19). This implies the small-budget product in (SFR5) since \(D_F(\mu)\le\rho\). The reverse comparison of these errors is not assumed.

For **every** array as in (RLM2), even if \(\rho\) in its budget product is replaced by \(d=D_F(\mu)=\sup_{\|G\|_\infty\le1,\ G\in A^m}|\int FG\,d\mu|\),
\[
          \sup_{n\ge1}\int|q_n-\mathbf1_{\{N_z>n\}}|^2\,d\mu=o(1).
                                                                    \tag{RLM3}
\]
For a **suitable choice** in (RLM2) one has, for every fixed \(\eta>0\),
\[
 \boxed{\quad
 \int\sup_{n\ge1}
    \mathbf1_{\{|U-a_n(\zeta)|>\eta\}}
             |q_n-\mathbf1_{\{N_z>n\}}|^2\,d\mu=o(1).
       \quad}                                                       \tag{RLM4}
\]
Consequently for this choice
\[
 \boxed{\quad
 \int\sup_{n\ge1}\int |q_n-\mathbf1_{\{N_z>n\}}|^2\,
                     d\mu_\zeta(w)\,dm(\zeta)=o(1).
       \quad}                                                       \tag{RLM5}
\]
All three conclusions hold for the rounded masks \(\mathbf1_{\{\Re q_n>1/2\}}\) as well, since a wrong decision costs at least \(1/4\) in the squared error. The choice in (RLM4) can serve the whole fixed finite list of laws in that coordinate, with each law's own \(U,x,N_z\). One can let \(K\to\infty\) sufficiently slowly. Use separate arrays on the two axes. The estimates are simultaneous, so a fixed number of factors on either axis may be compared by telescoping. There is no assertion of independence between labels on the two axes of one sample.

## 2. Radial comparisons with a stopped point

We use (RDP1)–(RDP2) of [R227](2026-12-26-radial-and-dyadic-projection-levels.md). In particular for each fixed \(0<R<1\), writing \(\varrho\) for pseudohyperbolic distance, the two quantities
\[
 e_R(\zeta)=
 \sup_{0\le r<1}\ \sup_{\varrho(c,r\zeta)\le R}|x(c)-x(r\zeta)|,
 \qquad
 v(\zeta)=\sup_{0\le r\le s\le1}(x(r\zeta)-x(s\zeta))_+
\]
have Haar first means \(o(1)\). Points on a radius whose depths \(1-r\) have ratio between \(1/L\) and \(L\) have pseudohyperbolic distance at most \(1-1/L\), for \(L\ge1\). It follows that, for every fixed \(L\ge1\),
\[
 \int\sup_{n\ge1}(a_{\lceil Ln\rceil}-a_n)\,dm=o(1),\qquad
                      \int a_{\lceil L\rceil}\,dm=o(1).           \tag{RLM6}
\]
For the first bound compare the newly included radial segment to the old last point, using the ratio bound \(L+1\). For the second compare to \(0\) and use \(x(0)=o(1)\).

Let \(c\) be any Brownian stopping point before exit in the first disk, started at zero. Write \(\beta\) for its law and \(\zeta\) for the exit. Then the joint law is \(d\beta(c)P_c(\zeta)dm(\zeta)\), and the exit is Haar. Put \(d_c=1-|c|\). For fixed \(M>1,\alpha>0\), the following implications hold **simultaneously over all** \(n\ge1\), except on a set of that joint law of mass \(o(1)\):
\[
 \begin{array}{ll}
 n d_c\le M       &\Longrightarrow\quad x(c)\ge a_n(\zeta)-\alpha,\\
 n d_c\ge 1/M     &\Longrightarrow\quad x(c)\le a_n(\zeta)+\alpha .
 \end{array}                                                       \tag{RLM7}
\]
Indeed \(|\zeta-c|\le Ld_c\) except for probability \(O(1/L)\) by the Poisson tail. On this event \(c\) and \((1-d_c)\zeta\) have pseudohyperbolic distance bounded by \(R_L<1\), since \(|1-\bar c(1-d_c)\zeta|\le (L+1)d_c\) and the numerator in \(1-\varrho^2\) is at least \(d_c^2\). Replace \(x(c)\) by \(x((1-d_c)\zeta)\) with error at most \(e_{R_L}\). In the first line, if \(d_c\le1/n\), use \(v\). If \(1/n<d_c\le M/n\), compare with \(x((1-1/n)\zeta)\) at fixed depth ratio and use \(v\) for the maximum. In the second line, a depth at least \(1/n\) is already included in the maximum. Otherwise compare at ratio at most \(M\). The exceptional bounds are uniform in the stop. Take the sequence limit at fixed \(L\), then \(L\to\infty\). In particular (RLM7) applies to a hit defined using the profile of a different law in the list, with \(x,a_n\) still those of the law being tested.

## 3. Arbitrary masks at a single moving index

Let \(P_{\ge n}\) be the orthogonal projection in \(H\) onto \(z^n H\), and \(P_{<n}=I-P_{\ge n}\). Since \(q_n\in z^nH\),
\[
 \|P_{\ge n}1-q_n\|_2
 \le 2\|\Im q_n\|_\infty+\rho\|J_n\|_\infty .
\]
In fact test \(1-\bar q_n\) against \(z^n h\) with \(h\in A\) of second norm at most one. Replacing \(\bar q_n\) by \(q_n\) costs the first term. The integral left is \(\int FJ_n h\,d\mu=\int EJ_n h\,d\mu\), giving the other term. Use density and isometry of the shift.

Take \(r=e^{-1/n}\) and let \(c\) be the first hit of this circle. Its angular law is Haar. Write \(V_c\) for the physical wandering function of the constant vector \(X(c)\), as in R180. By [R002, proof of (P11)](2026-12-26-physical-projections.md), the joint sample from the hit, exit and conditional physical law satisfies
\[
 \mathbb E |P_{<n}1-V_c|^2
  =\sum_{k<n}(1-r^{2k})\|X_k\|^2+
          \sum_{k\ge n}r^{2k}\|X_k\|^2=o(1)
\]
uniformly in \(n\), where \(X_k\) are the Taylor coefficients. Here (19) implies \(\|M_F^*1\|\le\rho\), so R002 (P3) applies. The two outside ranges \(k<\lambda n,\ k>Ln\) cost at most \(2\lambda+e^{-2L}\), and the intervening range meets boundedly many octaves for fixed \(0<\lambda<1<L\).

By R180 (OSF3) and [R183 (CLL2)](2026-12-26-changing-the-law-of-the-label.md), \(V_c\) differs from \(\mathbf1_{\{U\le x(c)\}}\) by \(o(1)\) in joint second norm. The first comparison is uniform at fixed \(c\) under \(P_c\,d\mu\). The second is between indicators. Now \(1-e^{-1}\le n d_c\le1\), so (RLM7) shows \(x(c)-a_n(\zeta)=o(1)\) in joint first mean. The threshold change costs exactly this mean absolute difference in squared norm, since \(w\) is sampled from \(\mu_\zeta\) independently of the hit given \(\zeta\). This proves (RLM3) for (RLM2). The argument does not interchange the supremum over \(n\) and the physical integral.

For the weaker budget assumption \(d\sup_n\|J_n\|_\infty=o(1)\), take a comparison array \(\widehat q_n\) with delay at least \(n\) and the full (RLM2) budget, available by the default construction in §5. As in R306 (SFR6), \(q_n(1-\widehat q_n)\) and \(\widehat q_n(1-q_n)\) are row pairings with analytic columns, since the high factor cancels all \(n\) negative powers needed for the other factor's lift. The moduli of their integrals are at most \(2d\sup_n(\|J_n\|_\infty+\|\widehat J_n\|_\infty)=o(1)\). Both products are uniformly within \(o(1)\) of \([0,1]\), so the integrals of their moduli are also \(o(1)\). Subtract the products and use boundedness to get \(\sup_n\int|q_n-\widehat q_n|^2d\mu=o(1)\), proving the extension.

## 4. Two analytic factors for a level

We construct the array giving (RLM4). Start with a fixed integer \(K\), a fixed rational mesh of \([0,1]\) with interior levels \(t\), and the fixed list of laws. Use one index \(j\) per law and interior level. Denote their total number by \(J\), set \(D=K+J\), and take a fixed \(M>2\), to be made large after \(D\) is fixed. For each \(j\) let \(\beta_j\) be the law of the first hit of level \(t\) in that law's first profile. The levels exceed all initial values for sufficiently late tests. Each hit set is compact in the disk for that test by polynomial continuity and unit boundary norm. The identity
\[
                  \int P_c(\zeta)\,d\beta_j(c)=1                  \tag{RLM8}
\]
holds everywhere on the circle by the exit law and continuity.

Use the Borel filters from R180 §5,
\[
 Q_c=FG_c,\quad Q_c(c,w)=1,\qquad
 \sup_c\|\operatorname{dist}(Q_c,[0,1])\|_\infty+
                   \rho\sup_c\|G_c\|_\infty=o(1).
\]
One common slow choice is allowed by R183 (CLL2). In particular, for each **target** law in the list, with its own \(U,x\), and **every** \(j\),
\[
 \int\!\int P_c(\zeta)
    |Q_c(\zeta,w)-\mathbf1_{\{U(\zeta,w)\le x(c)\}}|\,
                     d\beta_j(c)d\mu(\zeta,w)=o(1).              \tag{RLM9}
\]
Indeed R180 §5 gives the second norm approximation to the rounded filter uniformly at fixed \(c\) under \(P_c\,d\mu\). R183 (CLL2) applies to the Brownian stopping time defining \(\beta_j\) even when this uses a different profile. Its error is integrated against the ordinary hit and exit law and the target conditional sample. This is the only comparison between different laws needed below.

### Broad Poisson kernels

Let \(\widehat P_{c,n}\) be the convolution in the angular variable of \(P_c\) with the square of the Fejér kernel of order \(\lfloor n/2\rfloor+1\), normalized to have integral one after squaring. Use the convention that order \(l\) means degree \(l-1\). This is a positive trigonometric approximation of degree at most \(n\). Its convolution kernel has first and second absolute angular moments bounded by \(C/n,C/n^2\). Indeed the Fejér kernel before squaring is \(l^{-1}|\sum_{h<l,\ h\ge0} e^{ihu}|^2\), bounded by \(Cl(1+l|u|)^{-2}\) on \([-\pi,\pi]\) and at least \(cl\) on \(|u|\le1/l\). Hence the normalized square is bounded by \(Cl(1+l|u|)^{-4}\). For the Poisson kernel itself,
\[
 \left|\frac{P_c(\zeta e^{iu})}{P_c(\zeta)}-1\right|
             \le 2|u|/d_c+|u|^2/d_c^2
\]
by comparing the two squared distances in the quotient, using \(|\zeta e^{iu}-c|\ge d_c\). Thus for \(nd_c\ge M\),
\[
                  |\widehat P_{c,n}-P_c|\le(C/M)P_c.
\]
Define boundary functions
\[
 B_{nj}=\int_{nd_c\ge M}\widehat P_{c,n}Q_c\,d\beta_j(c)
       =F\widetilde G_{nj},\qquad
 \widetilde G_{nj}=\int_{nd_c\ge M}\widehat P_{c,n}G_c\,d\beta_j(c).
\]
Then \(z^n\widetilde G_{nj}\in A^m\), and by (RLM8)
\[
 \|\widetilde G_{nj}\|_\infty\le(1+C/M)\sup_c\|G_c\|_\infty,\qquad
 \|\operatorname{dist}(B_{nj},[0,1])\|_\infty\le C/M+o(1).        \tag{RLM10}
\]
The shifted integral is an algebra integral, using Borel choices in a separable algebra and the compactness for each individual hit law. The range bound here is on the torus since the factors can have negative powers.

### Narrow Poisson kernels

Put
\[
 C_{nj}=\int_{nd_c\le1/M} P_c(1-Q_c)\,d\beta_j(c).
\]
Its distance from \([0,1]\) is uniformly \(o(1)\) by (RLM8). As in R180 (OSF11), \(P_c(1-Q_c)\) extends in \(zA\) since
\[
 P_c(\zeta)=\frac{(1-|c|^2)\zeta}{(\zeta-c)(1-\bar c\zeta)}
\]
on the circle and \(1-Q_c\) vanishes at \(z=c\). Compactness gives \(C_{nj}\in zA\). We need a much larger delay. Divide \(1-Q_c\) by \((z-c)/(1-\bar c z)\), with quotient norm at most \(1+o(1)\) by the boundary norm. For \(b\in\mathbb D\),
\[
 |C_{nj}(b,w)|\le(1+o(1))|b|
 \int_{nd_c\le1/M}\frac{1-|c|^2}{|1-\bar c b|^2}\,d\beta_j(c).
\]
This is the estimate of [R188 (RSS3)](2026-12-26-the-range-on-every-stopped-slice.md) restricted to the indicated centers. The integral over all centers of
\((1-|c|^2|b|^2)/|1-\bar c b|^2\) equals one by Poisson extension of (RLM8). On \(|b|=e^{-1/(Dn)}\) the ratio of the two integrands is at most \(2d_c/(1-|b|^2)\le C D/M\) on the narrow set. We obtain
\[
                   \sup_{|b|=e^{-1/(Dn)},\,|w|\le1}
                          |C_{nj}(b,w)|\le C D/M.
\]

Fix \(\phi\in C^\infty_c(\mathbb R)\) equal to one on \([-1,1]\) and supported in \([-2,2]\), and let \(S_l\) have multiplier \(\phi(k/l)\) in the first coordinate. The boundary function \(S_l C_{nj}\) is obtained from the values at radius \(e^{-1/l}\) by the multiplier \(e^{k/l}\phi(k/l)\). Its convolution norm is uniformly bounded. Indeed the kernel has pointwise bounds \(Cl\) by summation and \(C/(l|1-e^{iu}|^2)\) by two finite differences of the smooth compactly supported symbol. Integrating the minimum proves the assertion. With \(l=Dn\) this gives
\[
 H_{nj}=C_{nj}-S_{Dn}C_{nj}\in z^{Dn}A,\qquad
                     \|H_{nj}-C_{nj}\|_\infty\le C D/M .         \tag{RLM11}
\]
The subtraction enforces the delay. No lifting through \(F\) is required of the subtracted part.

## 5. Combining the factors and preserving the exact lift

Take a default array \(q_n^0\) as in (RLM2) with delay \(Dn\) and columns \(J_n^0\). For clarity, use P01 (16) with a polynomial \(h(0)=0,\ h(1)=1\) mapping the disk of radius \(1+\lambda\) into a small neighborhood of the real unit interval. The neighborhood tends to zero with the ellipse slack there. Apply P01 (11) with powers \(n,(D+1)n\) and slack smaller than \(\lambda\), obtaining \(z^n(1-v_n)=FG_n^0\) with \(v_n\in z^{Dn}A,\ \|v_n\|_\infty\le1+\lambda\). Then \(q_n^0=h(v_n)\), \(J_n^0=G_n^0[(1-h(v_n))/(1-v_n)]\) with the bracket evaluated as a polynomial. For fixed parameters the budget is independent of \(n\), so the accuracy can decrease slowly relative to \(\rho\).

Use any ordering of the \(J\) indices and set
\[
 A_n=1-(1-q_n^0)\prod_{j=1}^J(1-H_{nj}),\qquad
               q_n=A_n\prod_{j=1}^J(1-B_{nj}).                   \tag{RLM12}
\]
Here \(A_n\in z^{Dn}A\) since all nonconstant terms of the expansion contain a delayed factor. As \(z^n B_{nj}\in A\), \(q_n\in z^{(D-J)n}A=z^{Kn}A\). The identity \(z^n(1-q_n)=FJ_n\) holds with
\[
 J_n=J_n^0\prod_{j=1}^J(1-H_{nj})
        +\sum_{j=1}^J z^n A_n\widetilde G_{nj}
                                      \prod_{i<j}(1-B_{ni}).
                                                                    \tag{RLM13}
\]
The \(j\)-th summand can use at most \(jn\) negative powers before multiplication by \(z^n A_n\), so every column belongs to \(A^m\). This is an exact algebra identity by telescoping on the torus. At fixed \(D,J\) and \(M\) sufficiently large,
\[
 \begin{split}
 \sup_n\|J_n\|_\infty
   &\le C_J\left(\sup_n\|J_n^0\|_\infty+\sup_c\|G_c\|_\infty\right),\\
 \sup_n\|\operatorname{dist}(q_n,[0,1])\|_\infty
   &\le C_J D/M+o_{J,D,M}(1).
 \end{split}                                                       \tag{RLM14}
\]
These follow from (RLM10)–(RLM11) by bounded products. For the range claim replace each input by a nearest real value in \([0,1]\) and telescope. The real formula maps the full input cube into \([0,1]\).

## 6. Simultaneous errors for the chosen array

Fix one target law \(\mu\). Define the real functions
\[
 \begin{split}
 B^*_{nj}(\zeta,w)&=\int_{nd_c\ge M}P_c(\zeta)
                  \mathbf1_{\{U(\zeta,w)\le x(c)\}}\,d\beta_j(c),\\
 H^*_{nj}(\zeta,w)&=\int_{nd_c\le1/M}P_c(\zeta)
                  \mathbf1_{\{U(\zeta,w)> x(c)\}}\,d\beta_j(c).
 \end{split}
\]
They lie in \([0,1]\). By (RLM8)–(RLM11), at each \(j\)
\[
 \int\sup_{n\ge1}
         (|B_{nj}-B^*_{nj}|+|H_{nj}-H^*_{nj}|)\,d\mu
                                 \le C D/M+o(1).                 \tag{RLM15}
\]
Indeed in the term involving \(Q_c\) take the absolute value inside the \(c\)-integral and discard the width restriction. The same integrable error in (RLM9) dominates every index. The remaining two errors are uniform.

Fix \(0<\eta<1\), take mesh less than \(\eta/3\), and let \(\alpha=\eta/4\). Write \(p_j(\zeta)\) for the probability, under \(P_c(\zeta)d\beta_j(c)\), that either implication of (RLM7) fails for **some** \(n\). Thus \(\int p_j\,dm=o(1)\). For fixed \((\zeta,w)\) the next estimates hold for all \(n\) using exactly those errors.

* If \(U<a_n-\eta\), choose an interior grid level \(U+\alpha<t<a_n-\alpha\) belonging to the target law, with index \(j\). Outside the exceptional centers, \(x(c)=t\) forces \(nd_c>M\) by the first line of (RLM7). Thus \(B^*_{nj}\ge1-p_j(\zeta)\).
* If \(U>a_n+\eta\), choose a target level \(a_n+\alpha<t<U-\alpha\). Now \(x(c)=t\) forces \(nd_c<1/M\) by the second line, so \(H^*_{nj}\ge1-p_j(\zeta)\). Moreover at **every** index \(i\), on the broad set \(nd_c\ge M\) one has \(x(c)\le a_n+\alpha<U\) outside its exceptional centers. Hence \(B^*_{ni}\le p_i(\zeta)\), even when the hit defining \(\beta_i\) uses a different law.

To see the effect on (RLM12), first replace the default input by its nearest real value in \([0,1]\), and the other factors by \(H^*,B^*\). For that real formula the first case makes the output at most \(p_j\). The second makes it at least \(1-p_j-\sum_i p_i\), by \(1-\prod(1-u_i)\le\sum u_i\) for \(u_i\in[0,1]\). Restore the inputs using (RLM15) and telescoping. Squared errors are bounded by a fixed multiple of absolute errors for bounded outputs. Thus the left side of (RLM4) is at most
\[
                             C_J D/M+o_{J,D,M,\eta}(1).
\]
There is no summation over \(n\). This calculation proves the claim simultaneously for each law in the fixed list.

Choose a sequence of tolerances tending to zero. At each stage first fix \(\eta\) tending to zero, the mesh, and \(K\) (either fixed or increasing), hence \(J,D\). Then take \(M\) large enough for all fixed range and comparison errors, and take the test index sufficiently late for all remaining errors, including \(\rho\sup_n\|J_n\|_\infty\) by (RLM14). Increasing the stage sufficiently slowly gives (RLM2) and (RLM4) for every fixed \(\eta>0\), by monotonicity of the restricted supremum. Take a common diagonal for both axes when required.

For (RLM5), for each \(n\) the conditional probability of \(|U-a_n|\le\eta\) is at most \(2\eta\). Bound the complement by the conditional integral of the supremum in (RLM4), take the supremum of the conditional errors over \(n\), then integrate. The upper limit is at most \(C\eta\), proving (RLM5) as \(\eta\downarrow0\).

## 7. Partitions, independent pairs and the limits on cycles

For every countable measurable partition \(\{I_l\}\) of the first circle and arbitrary integers \(n_l\ge1\), (RLM5) yields
\[
 \sup_{\{I_l,n_l\}}\sum_l \int_{\{\zeta\in I_l\}}
          |q_{n_l}-\mathbf1_{\{N_z>n_l\}}|^2\,d\mu=o(1).          \tag{RLM16}
\]
More generally one may choose the index by any extra variable conditionally independent of \(w\) given \(\zeta\), since the conditional error is then an average of the errors under the supremum in (RLM5). A selector \(n\) depending on the entire physical pair is allowed by (RLM4) if
\(\lim_{\eta\downarrow0}\limsup\Pr(|U-a_n|\le\eta)=0\).
For example the supremum estimate does not justify selecting the very index \(N_z\) at the transition.

For independent pairs at arbitrary laws satisfying the assumptions of §1, even (RLM3) suffices for
\[
 q_{N_z^{(2)}}^{(1)}=\mathbf1_{\{N_z^{(1)}>N_z^{(2)}\}}
                         +o_{L^2(\mu^1\otimes\mu^2)}(1).         \tag{RLM17}
\]
Here the array on the left belongs to the first pair, evaluated at its own physical point. The assertion follows by conditioning on the second pair. For independent pairs one may use either axis on each side. At a common first fiber the comparison of the two \(N_z\)'s holds for conditionally independent samples by (RLM5) with the chosen arrays, and similarly for two \(N_w\)'s at a common second fiber. For any fixed \(C\ge1\) the probability that the two indices are within a factor \(C\) is \(o(1)\) in these settings. Indeed the conditional probability for the first index at a fixed second index \(n\) is
\[
              a_{\lfloor Cn\rfloor}-a_{\lceil n/C\rceil-1}.
\]
The first mean of the supremum over \(n\) tends to zero by (RLM6). For \(n\le2C\) use \(a_{\lceil 2C^2\rceil}\), and otherwise the ratio of the two integer subscripts is at most \(2C^2\). For samples at a common vertex with the same conditional law, the ordering of these indices therefore agrees with that of the R180 labels up to vanishing mass, by monotonicity in \(U\) and the tie estimate.

Consequently on any fixed finite graph of independent physical pairs, including a cycle, the incident order comparisons in either axis can be read simultaneously by (RLM17). For comparisons of conditionally independent samples from one fiber in [R302](2026-12-27-r302-ordered-conditional-samples-on-alternating-trees.md), use the chosen arrays and (RLM5). These are comparisons in probability or second norm, and the selected index can be merely measurable. Such substitution in an analytic array need not yield an analytic function in all graph variables.

In particular R306's finite frequency cuts on an original law satisfying §1 may use the events \(N_z>n\) and \(N_w>n'\) in place of the rounded masks, at vanishing error for any fixed list, using (RLM3). On increasing finite lists a slow diagonal is available. The proof does not transfer \(N_z,N_w\) as physical functions to the smoothed law in R306 (SFR9). That comparison tests an analytic class, and the original labels are measurable. Nor does the argument supply R180 labels on a general (SFR1) law without the hypotheses of §1.

## 8. Failure of the adaptive estimate for arbitrary masks

Conditionally on the same sequence of regular tests, begin with any array (RLM2), even with an increasing integer delay \(K\). Fix \(\epsilon>0\) tending to zero. For each individual test choose a finite list of distinct indices \(n\) so large that \(a_n\ge1-\epsilon\) everywhere, possible by continuity at the circle. The number of indices may be chosen arbitrarily large. For these indices set
\[
 g_n(z)=\epsilon\log\frac{1}
    {1-(1-e^{-1/\epsilon})e^{-i\theta_n}z^{Kn}},
 \qquad       q'_n=q_n+(1-q_n)g_n ,
\]
using the branch with logarithm zero at \(z=0\). Keep \(q'_n=q_n\) elsewhere. The power series gives \(g_n\in z^{Kn}A\). Its real part is between \(-\epsilon\log2\) and \(1\), and its imaginary part has modulus at most \(\pi\epsilon/2\), because the denominator is in the right half-plane with modulus in \([e^{-1/\epsilon},2]\). The new array satisfies (RLM2) with columns \(J_n(1-g_n)\) on the changed list. The range bound follows by comparison with the same formula on the real unit square.

On the set where the angle of \(e^{-i\theta_n}\zeta^{Kn}\) is within \(e^{-1/\epsilon}\) of zero, the modulus of the denominator is at most \(2e^{-1/\epsilon}\), hence \(|1-g_n|\le C\epsilon\). There \(|1-q'_n|\le C'\epsilon\) for **all** \(w\). Choose the phases independently and uniformly. At each \(\zeta\) the probability of missing every such set in a list of length \(L\) is \((1-e^{-1/\epsilon}/\pi)^L\). With a finite sufficiently large \(L\), averaging gives a deterministic choice covering at least half the first circle. Select the first covering index on the union and any index off it. This gives a finite measurable partition. On its covered part the desired target is zero with conditional probability at least \(1-\epsilon\), so the left side of (RLM5) for \(q'\) is at least
\[
                   \tfrac12(1-\epsilon)(1-C'\epsilon)^2 .
\]
This refutes (RLM5) and (RLM16) for general arrays, and hence also (RLM4) as a statement for every array at every fixed \(\eta>0\). It is consistent with (RLM3), where an index is chosen before the first angle. The obstruction concerns the choice of masks under hypothetical failure and makes no assertion of a counterexample to division.

## 9. First open step

The radial labels allow arbitrary first-angle partitions at the level of physical errors. A missing implication for the cycle problem is a uniform analytic test after selecting a frequency from another incident sample. Even when all required comparisons are separated by large ratios, the selectors in (RLM17) need not preserve the balanced Fourier conditions of R306 (SFR10). A concrete next test is the two-edge comparison with one selector replaced by bounded trigonometric approximants at the preceding sample's frequency, checking both negative-power allowances and the **sum** of column costs over all selected cells. The present proof also gives no positive lower bound on the probability of simultaneous dominance on two axes for an oppositely ordered joint table. Strictness and the full corona bound remain open.
