# R511. Polynomial extremizers and shorter ray jets

28 December 2026. Endpoint. Fix \(p=n+1\) and a probability \(\sigma\) as in R509, with \(q\) active rays and the same notation \(a_i,b_i,\theta_i,h,g\). Indices here run over active rays. The first part needs only the polynomial density with zero-free factors. For both a power of one coordinate and a total-degree ideal we obtain an attained version of R494 (DF2) with explicit degree information. For the actual (EP2) we also obtain a simultaneous norm estimate on the shorter jets.

## 1. Attainment with a degree bound

Take \(0\le k<n\), put \(l=n-k\), and choose \(\mathcal I=z^k A\) or \(\mathcal I=(z,w)^k\) (closed ideal of functions with vanishing coefficients below total degree \(k\)). Define
\[
 \alpha=\sup\{|\int H\,d\sigma|:\ H\in\mathcal I,\
                       \int |H|\,d\sigma\le1\},\qquad
 D=\begin{cases}
       \max(l,q-1)&\text{for }z^k A,\\
       l&\text{for }(z,w)^k .
   \end{cases}
\]
Assume \(\alpha>0\). There are polynomials \(u_i,v_i\) of degrees below \(D\), each \(v_i\) either zero or zero-free in the open disk, with
\[
       |u_i|=|v_i|\text{ on }\mathbb T,\qquad
       \sum_i\|v_i\|_2^2=1,\qquad
       H_i=t^k u_i v_i/a_i^2 .                                \tag{SJ1}
\]
The \(H_i\) define an extremizer in the \(L^1(\sigma)\) closure of \(\mathcal I\), normalized by \(\int H\,d\sigma=\alpha\). The probability \(\tau=|H|\sigma\) has densities \(|v_i|^2dm\). In particular
\[
 \int H X\,d\sigma=\alpha\int X\,d\tau\quad(X\in A),\qquad
 \tau\perp(z,w)^l,\qquad d(\tau)\le h/\alpha .                 \tag{SJ2}
\]
The last inequality assumes (EP2), and \(d\) is as there. The total moment assertion holds even if an individual density has degree \(\ge l\).

For the proof use the isometry \(H\mapsto y_i=t^{-k}H_i a_i^2\) into the sum of disk \(H^1\) spaces with sum norm. Its closed range from the ideal closure is described just by the first \(D\) jets belonging to the corresponding finite-dimensional image. Indeed any such jets have a polynomial lift. At order \(D\) and above, independent tails \(t^D a_i^2 A(\mathbb D)\) occur on the rays. For \(z^k A\) use interpolation in the \(q\) angles at degrees up to \(q-1\), paid from \(D\). For total order pay from \(k+D=n\ge q-1\). The resulting polynomials multiplied by independent disk functions give algebra lifts as in R509. Each \(a_i^2 A(\mathbb D)\) is dense in \(H^1\) by the bounded root ratios in R510 §1 and polynomial density. This proves the range assertion.

Set
\[
           U_i=t^{n-1}\bar a_i/a_i
\]
on the circle. It extends to a rational disk algebra inner function, cancelling boundary zeros. Integration on the range is the functional
\[
                  \sum_i[t^{l-1}] U_i y_i .                    \tag{SJ3}
\]
Choose a normalized maximizing sequence from polynomials with positive integrals tending to \(\alpha\), using polynomial approximation in the ideal. Factor each nonzero polynomial \(y_i=u_i v_i\) into Hardy factors of equal boundary modulus, \(v_i\) outer, by taking the analytic square root of the outer part and putting the inner factor in \(u_i\). Here one can reflect the roots inside the disk and take the zero-free square root in the open disk. These factors need not yet be polynomials. Use two zeros for the zero input. Each vector of factors has Hardy norm one. Pass to limits of the coefficients below \(D\) of both vectors, keeping only these coefficients to form polynomials \(u_i,v_i\). Their product has the required jets and gives the value \(\alpha\), since \(l\le D\). Consequently
\[
         1\le\sum_i\|u_i v_i\|_1
                \le\|u\|_2\|v\|_2\le1 .
\]
Equality gives the moduli in (SJ1) and forces convergence in Hardy norm of the original factors, since the retained coefficients already exhaust the norms. Local uniform convergence gives the zero-free assertion. This proves attainment and the degree bound. No minimality of \(D\) is asserted.

For (SJ2) differentiate the first-mean extremum on \(H(1+\epsilon X)\) for real \(\epsilon\) and use also \(iX\), or apply the norming density in R494 (DF2). Every product \(HX\) for \(X\in(z,w)^l\) has zero integral by approximation, because its total order is at least \(n\). Finally apply (EP2) to \(HJ\) by approximation.

## 2. Tests with the same parent on shorter jets

Assume now all of R509. On each ray put
\[
           V_i=t^{n-1}\overline{b_i}/a_i .
\]
These are analytic columns of boundary norm one. By (EP1),
\(V_i^{\mathsf T}\theta_i=U_i\) as analytic functions. For an algebra column \(J\), (EP2) gives
\[
     \alpha\int FJ\,d\tau
          =h\sum_i[t^{l-1}]V_i^{\mathsf T}u_i v_i J_i.           \tag{SJ4}
\]
If \(FJ=1\bmod(z,w)^l\), then
\[
      \boxed{\quad
         \alpha/h\le
         \left(\sum_i\|P_{<l}(J_i v_i)\|_2^2\right)^{1/2}.
            \quad}                                             \tag{SJ5}
\]
This follows by pairing the shortened output with the coefficient reversals of \(P_{<l}(V_i u_i)\), whose summed squared norm is at most one. The roles of \(u,v\) can be interchanged. In particular \(\alpha\le h L_{p,l}\), where \(L_{p,l}\) is (JG1) on the original \(p\) nodes truncated below \(l\) with congruence at \(l\). The estimate uses only the truncated multiplier norm. An extension on all rays at that cost is unnecessary.

Taking \(J=g/h\) and using \(g_i=\theta_i\bmod t^n\) gives
\[
 \sum_i \|P_{\ge l}v_i\|_2^2
   \le \sum_i\|P_{\ge l}(\theta_i v_i)\|_2^2
   \le 1-\alpha^2 .                                             \tag{SJ6}
\]
Indeed the full multipliers are isometries and truncation is contractive on truncated inputs. In particular as \(\alpha\to1\) the new polynomial densities are close to shorter ones even with the one-coordinate ideal. This estimate controls the column output as well. The estimates are not based on continuity of outer factors in the law, which fails as in R510.

For \(k=0\) one can use \(u=v=a\) with positive constant normalization of the factors. Then (SJ5) gives the original norming inequality and (SJ6) its vanishing tail. At \(k=n\) the integration functional is zero and normalization at a positive extremum no longer applies.

The shortening loses a factor \(\alpha\) in testing a lower bound on the new cost. A near-unit value can occur on an arbitrarily short relative advance in \(k\). A next check is whether the **shared angular jets** of \(u_i v_i/a_i^2\) and the simultaneous small tails in (SJ6) force a non-negligible advance on some near-norming probability.
