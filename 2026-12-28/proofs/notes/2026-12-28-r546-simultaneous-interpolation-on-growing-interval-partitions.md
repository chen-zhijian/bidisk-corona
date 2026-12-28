# R546. Simultaneous analytic interpolation on growing interval partitions

28 December 2026. Endpoint. We bound two of the aggregate errors left in R496 (MCF7). The losses depend on tree depth and the absolute sums at **one** cut. We use R545 to realize all the coordinates with large lifting cost on one parent and give a relative moment estimate on every coordinate. These results apply also to matrices of arbitrary size.

## 1. An ordered partition

Use the bidisk algebra, row and norms of R545. For an algebra matrix \(Y\) with \(r\) rows, let \(L(Y)\) be the infimum norm of a lift through \(F\) acting on the first factor of \(\mathbb C^m\otimes\mathbb C^r\), with operator norms for the lift and the output. In particular \(L(1)=M,\ L(Y)\le M\|Y\|\). For conformable products
\[
                   L(XY)\le\min(L(X)\|Y\|,\|X\|L(Y)).
\]
The second inequality acts by \(I_m\otimes X\) after the lift. Use slack in all infima.

Let \(0=a_0<a_1<\cdots<a_q=\infty,\ q=2^d,\ d\ge1\). At every interior boundary use
\[
 e_j\in z^{a_j}A,\qquad z^{a_j}(1-e_j)=FG_j,\qquad
 \|G_j\|\le K,\quad |e_j|+|1-e_j|\le D,\qquad K,D\ge1.       \tag{BI1}
\]
Uniform fixed constants are available by R545 §3. At \(s=S_z\le1\) take any fixed \(D>1\), with the corresponding \(K\), by R438 (NRB3). The cuts here are at the **absolute** boundary exponents. They need not be the cuts used in selecting the partition.

On the half-open index range \([i,b)\) split at the midpoint \(j\) and combine the left and right values by
\[
                 (1-e_j)\Phi_l+e_j\Phi_r .
\]
Use \(U_i\) at leaf \(i\). The root map has the form
\[
 \Phi(U)=\sum_{i<q}p_iU_i,\qquad
          \sum_i p_i=1,\qquad\sum_i|p_i|\le D^d.               \tag{BI2}
\]
The last two assertions follow by induction. The product \(p_i\) of the branch factors contains \(e_i\) for \(i>0\) and \(1-e_{i+1}\) for \(i+1<q\). Indeed the left boundary changes only on entering a right child, and the right boundary only on entering a left child. In particular \(p_i\in z^{a_i}A\). Removing any branch factor leaves a product of norm at most \(D^{d-1}\).

## 2. Lifting errors for the entire list

For matrix lists with entries of norm at most one,
\[
 \begin{split}
 L(\Phi(U)\Phi(V)-\Phi(UV))&\le 4 K d D^{2d},\\
 L\left(\Phi(U)-\sum_i p_i^2 U_i\right)&\le 2 K d D^{2d},\\
 L\big(p_i(\Phi(U)-U_i)\big)&\le 4 K d D^{2d} \quad(i<q).
 \end{split}                                                   \tag{BI3}
\]
Here \(UV\) is pointwise multiplication of the lists. At a cut \(e=e_j\), \(L(e(1-e))\le KD\) by (BI1). For the first claim the two child errors are combined as in (BI2), with additional term
\[
    -e(1-e)(\Phi_l(U)-\Phi_r(U))(\Phi_l(V)-\Phi_r(V)).
\]
At height \(t\) the lifting bound therefore satisfies the recursion with coefficient \(D\) and additive term \(4KD^{2t-1}\). For the second claim the two child errors now have coefficients \((1-e)^2,e^2\) with absolute sum at most \(D^2\). The additional term is \(e(1-e)(\Phi_l(U)+\Phi_r(U))\) of cost at most \(2KD^t\). These two recursions starting at zero imply the displayed bounds. Combining child lifts pointwise before estimating their norm is valid for either pair of coefficients. The last line follows from the first with one list the coordinate indicator.

It follows that
\[
 \begin{split}
 L(\Phi(U))&\le D^d \max_i L(p_i U_i)+2 KdD^{2d},\\
 \max_i L(p_i U_i)&\le D^d L(\Phi(U))+4 KdD^{2d}.
 \end{split}                                                   \tag{BI4}
\]
Lift the products \(p_i U_i\), multiply again by \(p_i\), and add for the first bound. The other direction follows by the last line of (BI3). In contrast with summing the individual costs in (MCF7), these estimates need no separate factor \(q\).

For each leaf use \(N_i=N_{a_i,a_{i+1}}\) of R545. The following inequalities compare the unrestricted interval costs with the actual targets \(p_i\):
\[
        N_i\le L(p_i)+KdD^{d-1},\qquad
        L(p_i)\le D^d N_i+K D^{d-1}(1+N_i).                     \tag{BI5}
\]
For the first, telescope \(1-p_i\) along the path, with multipliers given by the preceding factors. After multiplication by \(z^{a_i}\), each right-branch discrepancy \(1-e_j\) has lift \(z^{a_i-a_j}G_j\), and every left-branch discrepancy \(e_j\) is in \(z^{a_{i+1}}A\). At the last leaf all branches go right. Add a lift of \(z^{a_i}p_i\). For the second, start with \(z^{a_i}=FJ+z^{a_{i+1}}U\). The first term after multiplication by \(p_i/z^{a_i}\) has cost at most \(D^d\|J\|\). At a finite upper boundary the remaining term has lift
\[
                \frac{p_i}{z^{a_i}(1-e_{i+1})}G_{i+1}U.
\]
The notation means to remove the actual branch factor and then divide by \(z^{a_i}\), permitted by the lower-boundary factor if \(i>0\). Its norm is at most \(D^{d-1}K(1+\|J\|)\) on the torus. This also covers a cut identically zero. At the last leaf this term is absent. Infimize to finish. In particular no division by a power is applied to an arbitrary column.

## 3. Relative interpolation and exact moments

Suppose probabilities \(\mu_i\) satisfy R545 (SP1) on their individual intervals with common \(h,\kappa\). Put \(C_0=\max(K,\kappa D)\). For every scalar \(Y\in A\),
\[
 \left|\int(e_j-{\bf1}_{j\le i})Y\,d\mu_i\right|
                       \le C_0 h\int |Y|\,d\mu_i.              \tag{BI6}
\]
For \(j\le i\), use the right-branch lift in (BI5). For \(j>i\), use the second input \(z^{a_i-a_{i+1}}e_jY\), analytic with modulus at most \(D|Y|\). On tracing the path to leaf \(i\), subtract the value on the correct child from the value at each node. The difference is the wrong branch coefficient times the signed difference of the two child maps. The sum telescopes **without** preceding factors. Thus for all input lists bounded by one,
\[
 \left\|\int(\Phi(U)-U_i)Y\,d\mu_i\right\|
   \le \rho\int |Y|\,d\mu_i,\qquad
           \rho=2C_0 h d D^{d-1}.                               \tag{BI7}
\]
For matrices use scalar pairings against constant unit vectors on both sides at each step.

On numerical lists take \(\mathcal T U=(\int\Phi(U)\,d\mu_i)_i\). In the maximum norm \(\|\mathcal T-I\|\le\rho\). If \(\rho<1\), \(\Psi=\Phi\mathcal T^{-1}\) on these lists has
\[
 \int\Psi(U)\,d\mu_i=U_i,\qquad
 \|\Psi(U)\|\le\frac{D^d}{1-\rho}\max_i\|U_i\|.                \tag{BI8}
\]
The inverse matrix of scalar moments does not depend on the numerical input or output dimensions. As a check, any complex scalars \(c_i\) satisfy
\[
    \left\|\sum_i c_i\mu_i\right\|_{A^*}
                     \ge (1-\rho)D^{-d}\sum_i|c_i|.
\]
This follows by interpolating the conjugate phases. A different check on actual mass uses \(\int|p_i|\,d\mu_i\ge1-\rho\). The sets \(\{|p_i|\ge1/2\}\) have overlap at most \(2D^d\) and individual \(\mu_i\)-mass at least \((1/2-\rho)D^{-d}\). No assertion of pairwise disjoint supports is needed.

## 4. Polynomially many labels at arbitrary fixed exponents

Assume \(s\le1\). For every fixed \(P>0,\ 0<\epsilon<1\), on **each** row of sufficiently large cost \(M\), we can take \(d=\lceil P\log_2 M\rceil\) in all these conclusions with
\[
 \begin{gathered}
    \min_i\{N_i,L(p_i)\}\ge M^{1-\epsilon},\quad
    D^d/(1-\rho)\le M^\epsilon,\quad \rho\le M^{-1+\epsilon},\\
                           4KdD^{2d}\le M^\epsilon.
 \end{gathered}                                                   \tag{BI9}
\]
Use (SP10) at tolerance \(\epsilon/4\), so \(h\le M^{-1+\epsilon/8}\), and choose \(D>1\) with \(P\log_2D<\epsilon/8\). All other constants are then fixed. The first bound follows also from (BI5). All \(\mu_i\) are absolutely continuous with respect to the original norming law. Thus the aggregate in (BI3) can be cheap even when each coordinate target costs at least \(M^{1-\epsilon}\). The lifting estimates in (BI3) concern the original \(\Phi\), not its exact moment correction \(\Psi\).

This gives no upper bound on how many such coordinates a fixed-gap parent can admit at cost \(M\). Nor does the bound \(D^d\) stay fixed with \(M\) at a fixed tolerance. A next test is to detect the intervals by actual changes of the row between the boundary scales and use one simultaneous estimate on these changes.
