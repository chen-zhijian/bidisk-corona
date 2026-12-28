# R463. Two independent inner coordinates and common slice bounds

28 December 2026. Endpoint. Consequence of [R462](2026-12-28-r462-ambient-approximation-for-powers-of-a-positive-real-function.md) for boundaries, including singular probabilities on continuous families of fibers. Here the ambient bounds and the rate do not depend on degrees or the number of sheets. The hypotheses do not require rationality in the absolutely continuous case.

## 1. Product weights in analytic coordinates

Let \(P,Q\) be scalar inner functions of the bidisk such that their joint distribution under product Haar \(m_2\) is product Haar. For \(F\) in the closed-bidisk class of R462 and **arbitrary** probability densities \(f,g\) on the circle, there exists \(G\in A^m\), for \(M\ge2\), with
\[
 \|G\|_\infty\le CM,\quad \|1-FG\|_\infty\le C,\quad
 \int |1-FG|^2 f(P)g(Q)\,dm_2\le C e^{-cM}.                     \tag{IIC1}
\]
The same assertion for one inner \(P\) with \(P(0,0)=0\) needs no \(Q\) and has weight \(f(P)\). Constants depend only on \(m,\delta\).

Indeed let \(U\) be the analytic Herglotz integral of \(\sqrt f\) with real value at zero. Its real part on the boundary is \(\sqrt f\) and \(\|U\|_2^2\le2\), directly by the Fourier coefficients. Define \(V\) in the same way from \(\sqrt g\). Then \(U(P),V(Q)\) have boundary values given by the compositions a.e. To verify this, composition with either inner function is isometric from disk \(H^2\) to bidisk \(H^2\) by the Haar image, first for polynomials and then by completion and boundedness of interior evaluation. Thus
\[
     T=(U(P)V(Q))^{1/2},\qquad
     |T|^4\ge f(P)g(Q),\qquad \int |T|^4 dm_2\le4 ,
\]
where the branches mean the product of the two principal square roots. Apply (PRA1) at power four. For one function take \(U(P)\) and power two. For bounded \(M\) below the threshold use \(G=0\) and enlarge the constants.

## 2. Singular parts of the parameter laws

From here onward take **algebra inner** coordinates. The following fact also applies to a single arbitrary nonconstant algebra inner \(P\), without any Haar condition. If \(K\subset\mathbb T\) is compact of measure zero, then \(E=\{P\in K\}\) on the torus is a peak set, and for every \(e>0\) one has \(U\in A^m\) with
\[
               \sup_E |1-FU|<e,\qquad \sup_E|U|\le C .           \tag{IIC2}
\]
In the use below we may assume \(E\ne\varnothing\).

Indeed take a disk algebra peak \(b\) for \(K\), equal to one there and strictly smaller in modulus elsewhere. To see existence, sum analytic Herglotz integrals of nonnegative smooth cutoffs equal to one near \(K\), supported in shrinking neighborhoods with summable lengths. The sum \(L\) has nonnegative real part, converges locally uniformly off \(K\) on the closed disk by the kernel estimate, and \(\Re L\to+\infty\) uniformly at \(K\) by each finite partial sum. Then \(b=L/(1+L)\), extended by one, works. In particular \(b(P)\) peaks on \(E\), and \(\bar P\) on \(E\) belongs to the restriction algebra, using
\[
                   \frac{b(P)-b(0)}{P(1-b(0))}.
\]
Choose a coordinate, say \(w\), in which the boundary slices of \(P\) have positive degree, as in [R461 §3](2026-12-28-r461-relative-laws-after-reweighting-one-inner-coordinate.md). We have \(\sup_z|P(z,0)|<1\). In the uniform closure on \(E\) the function
\[
          \bar w=\frac{P(z,w)-P(z,0)}w\,
                     \bar P\sum_{j\ge0}(P(z,0)\bar P)^j
\]
is therefore available. This closure contains all continuous functions of \(w\). For each fixed \(w\) choose a disk algebra inverse of \(F(\cdot,w)\) of uniform norm. It remains accurate on a neighborhood of \(w\); combine a finite list with a nonnegative continuous partition of unity in \(w\) and approximate on \(E\) by an algebra column. This proves (IIC2). The same proof with axes exchanged handles the other choice of coordinate.

Here is a simultaneous extension rule. Let \(\lambda\) be a torus probability whose restriction off the two parameter-null sets \(\{P\in N_1\},\{Q\in N_2\}\) is a subprobability satisfying the approximation conclusion of (IIC1) in the integrated error norm. Either null set may be omitted. Then the **whole** measure satisfies that conclusion with changed absolute factors. Indeed choose compact null \(K_i\subset N_i\) missing arbitrarily little of the corresponding marginal mass, and put \(E_i=\{P\in K_1\}\) or \(\{Q\in K_2\}\), respectively. Use a column \(U_i\) of (IIC2) with \(e=e^{-cM}\), for the exponent of (IIC1). Starting with the good column \(G\), at each step replace it by
\[
                 (1-b_i^l)G+b_i^l U_i
\]
with \(b_i\) the corresponding composed peak. For sufficiently large \(l\), \(\|b_i^l U_i\|_\infty\le C+1\) by continuity near \(E_i\) and uniform decay away from it, even if the initial extension is large off \(E_i\). Hence both ambient bounds persist with fixed enlargement for at most two steps. On \(E_i\) the error is \(<e\), and off \(E_i\) the new column converges pointwise to the preceding column. Dominated convergence for the fixed finite law bounds the increase in integrated squared error on the complement by arbitrarily little. Apply this successively on the good part and the already treated sets. The small omitted mass costs at most the final ambient residual bound squared times that mass, which can be made \(\le e^{-cM}\). This also covers a zero good part by starting with \(G=0\).

## 3. A common column

Suppose now that the conditional probabilities \(\kappa_{s,t}\) of \(m_2\) given \((P,Q)=(s,t)\) have a weakly continuous version on the full parameter torus. They are supported on their respective fibers everywhere, by continuity applied to the squared distance of the image from the parameter. Fix **any** circle probability \(\beta\). There is a single algebra column with the same ambient bounds as (IIC1) and
\[
        \sup_{s\in\mathbb T}
        \int_{\mathbb T}\int |1-FG|^2\,d\kappa_{s,t}\,d\beta(t)
                                             \le C e^{-cM}.       \tag{IIC3}
\]
The one-inner assertion with Haar image and a continuous disintegration omits \(t,\beta\).

Indeed for every pair of probabilities \(\alpha,\beta\), let \(\lambda=\int\kappa_{s,t}d\alpha(s)d\beta(t)\). Its part off the singular parameter sets has product weight \(f(P)g(Q)\) for the densities of the absolutely continuous parts, by disintegration. Apply (IIC1) after normalization and then §2. For fixed \(\beta\), integrated squared error is now continuous affine in \(\alpha\) at each fixed column. As in [R257 §4](2026-12-26-ambient-approximation-for-product-probabilities.md), with strict slack a finite list of columns covers the compact space of these probabilities. Their vectors of integrated squared errors form a compact convex set disjoint from the orthant where every coordinate exceeds or equals the slack bound. Separation gives nonnegative coefficients summing to one, and the corresponding convex combination of columns works by convexity and testing point masses. This proves (IIC3). Weak continuity alone would not have justified passing varying columns to singular measures in (IIC1).

## 4. Examples and direction of the rotation

For \(P=z^a w^b,\ Q=z^c w^d\) with nonnegative integer exponents and \(ad-bc\ne0\), the fibers are translates of a finite subgroup with their uniform laws. The angular homomorphism is onto and has continuous local sections by its real linear inverse. The same holds for a single nonconstant monomial with Haar probability on its kernel. For instance \(P=zw,\ Q=z\) gives
\[
       \sup_s\int |1-FG|^2(z,s\bar z)\,d\beta(z)\le Ce^{-cM}
\]
for any fixed \(\beta\).

More generally take \(P=z,\ Q=B(z,w)\) algebra inner with \(B(z,0)=0\). Each boundary \(z\) gives a finite Blaschke product \(B_z\) of constant positive degree in \(w\). Its image of Haar is Haar. The conditional laws are
\[
       \kappa_{s,t}=\delta_s\otimes
          \sum_{B_s(u)=t}\frac{\delta_u}{|B_s'(u)|}.
\]
The angular derivative is positive everywhere and the change of variables gives the formula and total mass one. The zeros stay uniformly inside the disk, by continuity and unimodular boundary values. Their symmetric functions depend continuously on \(s\), for example by the argument principle on a common interior circle. Together with continuity of the phase at \(w=1\), this gives continuity of boundary derivatives and local inverse branches. Thus the measures vary weakly continuously. The constants in (IIC3) do not use degree or derivative ratios.

For \(B(z,w)=I(z) w\), \(I\) any disk algebra inner, one gets
\[
      \sup_{z\in\mathbb T}\int |1-FG|^2(z,\overline{I(z)}\,t)
                                                 \,d\beta(t)\le Ce^{-cM}.
\]
The conjugate direction matters. A weight with these rotating conditionals has anti-analytic positive conditional moments in \(z\), whereas the exact \(zA\) condition with Haar first marginal requires analytic moments. Both requirements together make those moments constant. Neither (IIC1) nor the separate estimates at each \(\beta\) permit a different arbitrary \(\beta_z\) at each \(z\).
