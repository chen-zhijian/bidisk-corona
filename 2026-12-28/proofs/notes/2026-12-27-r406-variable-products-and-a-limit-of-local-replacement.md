# R406. Variable products and a limit of local replacement

27 December 2026. Endpoint. Working proof. We allow an unbounded number of factors in [R401 (RGP1)](2026-12-27-r401-products-and-compositions-without-common-level-windows.md) under two conditions on their input scales and contributions to the output depth. Both conditions need only be checked where the output has modulus at least \(1/2\). The image windows may now depend on the input label. Section 6 gives examples escaping the common list in R401 §2 on both sides.

There is also an obstruction. Even if one side is uniformly nonconstant in the hyperbolic metric **everywhere**, a decomposition by regular replacements and packed images at bounded partition cost forces bounded critical-point packing on that side. We construct products with this nonconstancy and unbounded critical-point packing, using just one new postcomposed power at a time. This rules out a general partition proof of the stated type. It leaves the graph assertion open.

## 1. Uniform graph estimate

Use \(\rho\) for pseudohyperbolic distance, \(D(a,r)\) for its open disks, \(\phi_a(z)=(z-a)/(1-\bar a z)\) and
\[
    o_P(a,R)=\sup_{z\in D(a,R)}\rho(P(z),P(a)).
\]
A map in the following product means a nonconstant finite Blaschke product. Use the continuous functions of [R381 (NED1)–(NED2)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md)
\[
  P'=C_P O_P,\qquad L_P=|E_P|^2
    =\frac{1-|P|^2}{(1-|z|^2)|O_P|},\qquad
  h_P=\frac{(1-|z|^2)|P'|}{1-|P|^2},
\]
where \(C_P\) is inner, \(O_P\) is zero-free on the closed disk and \(E_P\) is the normalized model evaluation row. In particular \(0<L_P\le1\), with value one on the circle, and \(\Delta L_P\ge4L_P(1-h_P^2)/(1-|z|^2)^2\).

Fix \(0<l\le1\), finite constants \(D,H\ge0\), and take
\[
 B=\tau\prod_{i=1}^r P_i,\qquad
 P_i=U_i\circ p_i,\qquad p_i=V_i^{n_i},\qquad |\tau|=1,\quad
 n_i\ge1,\quad \inf L_{U_i},\inf L_{V_i}\ge l .                   \tag{VPR1}
\]
Here \(r\) is any positive integer, \(n_i\) are integers and \(U_i,V_i\) are maps. Set
\[
 I(z)=\{i:n_i=1\text{ or } |p_i(z)|>1/4\},\qquad
 w_i(z)=\frac{1-|P_i(z)|^2}{1-|B(z)|^2}\le1 .
\]
Our two conditions, for all \(z\in\mathbb D\) with \(|B(z)|\ge1/2\), are
\[
 \boxed{\quad
    \sum_{i:n_i>1}(1-|p_i(z)|^2)\le D,\qquad
    \sum_{i\in I(z)} W(w_i(z))\le H .
 \quad}                                                          \tag{VPR2}
\]
One may use \(W(u)=u^\alpha\) with
\(\alpha=(\log 2)/(40000(1+\log(1/l)))\). If all \(U_i,V_i\) are automorphisms one may instead use
\[
                       W(u)=\sqrt u\,(1+\log(1/u)).
                                                                    \tag{VPR3}
\]
The exponent in the general case is a convenient sufficient one. There is no optimality claim. The first condition counts the possible factors near the centers of their power maps. The second controls the combined derivative of the remaining product. Neither constant involves the number of labels to be used.

Let \(t\) be any disk algebra contraction. As in R401, assume for fixed \(0<\epsilon,R<1\)
\[
   \rho(B(x),t(y))<\epsilon\quad\Longrightarrow\quad
          \max(o_B(x,R),o_t(y,R))\ge\epsilon
                    \qquad(x,y\in\mathbb D),                     \tag{VPR4}
\]
with the premise false for a unimodular constant \(t\). For \(A=A(\mathbb D^2)\), use Euclidean norms and any \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**, \(0<\delta<1\).

**Claim.** There exist \(G\in A^m,\ D_0\in A(\mathbb D^3)\), the latter polynomial in its last variable, with
\[
 \boxed{\begin{aligned}
  1-FG&=D_0(x,y,B(x))-D_0(x,y,t(y)),\\
   \|G\|_\infty+\|D_0\|_\infty
        &\le K(m,\delta,l,D,H,R,\epsilon).
 \end{aligned}}                                                   \tag{VPR5}
\]
Thus R401 §1, including the converse under hypothetical failure, applies to these families with \(r\) unrestricted. For the angular consequences use [R391 (UGD16)](2026-12-27-r391-uniform-graph-differences-with-one-critical-factor.md). No assertion about strictness at \(S_z=1\) is needed here.

## 2. Summing the derivatives

At \(a\in\mathbb D\) write \(\gamma_a=\phi_a^{-1}\). On the unit circle let
\[
 Y_{P,a}=\frac{|(P\circ\gamma_a)'|}{1-|P(a)|^2},\qquad
 q_{P,a}=\phi_{P(a)}\circ P\circ\gamma_a .
\]
All circle integrals and probabilities use normalized Haar measure. These quantities satisfy
\[
 Y_{P,a}=\frac{|q_{P,a}'|}{|1+\overline{P(a)}q_{P,a}|^2},\quad
 \int\log Y_{P,a}=-\log L_P(a).
\]
Indeed \(q_{P,a}\) is inner with zero at zero, so its circle distribution is Haar by its analytic moments. Also \(L\) is invariant at corresponding centers under input and output automorphisms by the derivative formula. The mean of \(\log|q_{P,a}'|\) on the circle equals \(\log|O_{q_{P,a}}(0)|\).

For any nonempty subset \(I\subseteq I(a)\) set \(A_I=\prod_{i\in I}P_i\) and \(u_i=(1-|P_i(a)|^2)/(1-|A_I(a)|^2)\). On the circle the logarithmic angular derivatives of the factors add with the same sign. Thus
\[
 Y_{A_I,a}=\sum_{i\in I}u_iY_{P_i,a}.
\]
We will prove, for the corresponding \(W\),
\[
   \sum_{i\in I}W(u_i)\le H'
            \quad\Longrightarrow\quad
                L_{A_I}(a)\ge c(l,H')>0 .                        \tag{VPR6}
\]
No product of individual lower bounds will be taken.

**General case.** For a map \(f\) with \(\inf L_f\ge l\), every \(q=q_{f,a}\) has the same lower bound. We first check
\[
                         \int |q'|^{4\alpha}\le C.
\]
Put \(g=\log |q'|\) on the circle. At \(b\in\mathbb D\) its mean absolute deviation under Poisson probability \(P_b\) from \(\log((1-|q(b)|^2)/(1-|b|^2))\) is at most \(\log(1/l)+8\log 2\). Indeed after the substitution \(\xi=\gamma_b(\zeta)\), the difference is
\[
 \log |q_{q,b}'(\zeta)|+
    2\log|1+\bar b\zeta|-2\log|1+\overline{q(b)}q_{q,b}(\zeta)|.
\]
The first term is nonnegative by the zero at zero and the boundary derivative formula of R381 §1, with mean \(-\log L_q(b)\). Each undoubled logarithm has mean zero and upper bound \(\log 2\).

For an arc \(J\) in turns center \(b\) below its midpoint at depth \(|J|\). Its Poisson density on \(J\) is at least \(1/((1+\pi)^2|J|)\). Thus the average deviation of \(g\) from its own average \(g_J\) on \(J\) is at most \(M=1000(1+\log(1/l))\). To check exponential integrability directly, start with the circle and in each selected dyadic interval \(J\) select the maximal proper subintervals on which the average of \(|g-g_J|\) exceeds \(2M\). Their total length is at most \(|J|/2\), and their averages of \(g\) differ from \(g_J\) by at most \(4M\), by the parents' averages. Off these intervals \(|g-g_J|\le2M\) almost everywhere. Iteration gives the desired bound by summing
\(\sum_{k\ge0}2^{-k}\exp(4\alpha(\log(1/l)+2M+4kM))\), since \(g_{\mathbb T}\le\log(1/l)\).

For \(f(z)=z^n\), at \(|a|^n>1/4\) or \(n=1\), we have
\[
 Y_{f,a}(\xi)=
       \frac{n(1-|a|^2)}{1-|a|^{2n}}\,\frac1{|1+\bar a\xi|^2}
       \le\frac{16}{|1+\bar a\xi|^2}.
\]
The bound follows by summing the geometric series. Hence \(|q_{f,a}'|\le4Y_{f,a}\) has a common \(4\alpha\)-moment as well. Here \(\int |1+\bar a\xi|^{-8\alpha}\) is uniformly bounded, by the elementary angular estimate and \(8\alpha<1\).

For \(P_i=U_i\circ(z^{n_i})\circ V_i\) center each successive factor at the output of its predecessor, starting at \(a\). Their centered maps compose to \(q_{P_i,a}\), and each preserves Haar measure on the circle. The three derivative factors in \(|q_{P_i,a}'|\) therefore have the preceding marginal moment bounds when \(i\in I(a)\). The fourth factor \(|1+\overline{P_i(a)}q_{P_i,a}|^{-2}\) does also. Hölder gives \(\int Y_{P_i,a}^{\alpha}\le C\), without an independence assumption. Subadditivity at this exponent and Jensen now give
\[
       -\log L_{A_I}(a)\le \alpha^{-1}\log(C H').
\]
This proves (VPR6) in the general case.

## 3. The stronger sum for automorphisms

Suppose \(U_i,V_i\) are automorphisms. We claim, for \(i\in I(a)\),
\[
    \mathbb P(Y_{P_i,a}>t_0)
              \le C\frac{1+\log t_0}{\sqrt{t_0}}
                                    \qquad(t_0\ge1).             \tag{VPR7}
\]
Write \(u=V_i(a)\), \(n=n_i\), \(U_i\) a phase times \(\phi_\beta\). The point \(\zeta=V_i(\gamma_a(\xi))\) has Poisson distribution \(P_u\). By the automorphism derivative formula,
\[
 Y_{P_i,a}=
 \frac{n(1-|u|^2)}{1-|u|^{2n}}
 \frac{|\zeta-u|^2}{(1-|u|^2)^2}
 \frac{|1-\bar\beta u^n|^2}{|1-\bar\beta\zeta^n|^2}.
\]
The leading factor is at most 16. Write \(d=1-|u|\) and use shells \(L/2\le|\zeta-u|\le L,\ L=2^{k+1}d,\ k\ge0\), stopping at the first \(L\ge2\). Each has probability at most \(C2^{-k}\).

For \(s\ge1\), the part of \(|\zeta-u|\le L\) on which
\[
       |1-\bar\beta u^n|/|1-\bar\beta\zeta^n|>s
\]
has circle length at most \(CL/s\). Indeed write \(b=|1-\bar\beta u^n|\). If \(b>2nL\) the ratio is at most two by \(|\zeta^n-u^n|\le nL\). Otherwise \(b\le2\min(1,nL)\). The arc meets at most \(C(1+nL)\) periods of the power map. Within each period \(|1-\bar\beta\zeta^n|<b/s\) occupies length at most \(Cb/(ns)\), by the angular diameter of the disk about one (or the whole period for \(b/s\ge1/2\)). This proves the length estimate in both cases, including \(\beta=0\).

The Poisson density on the shell is at most \(C d/L^2\). The event in (VPR7) requires the ratio above to exceed \(c\sqrt{t_0}\,2^{-k}\), so its probability is at most
\[
 C\sum_{k\ge0}2^{-k}\min(1,2^k/\sqrt{t_0}),
\]
which proves (VPR7). Consequently for \(0<u_i\le1,\ t_0\ge1\),
\[
 \begin{split}
  \mathbb P(Y_{A_I,a}>t_0)
   &\le\sum_i\mathbb E\min(1,u_i Y_{P_i,a}/t_0)\\
   &\le C\sum_i\sqrt{u_i/t_0}\,(1+\log(t_0/u_i))
      \le C H'(1+\log t_0)/\sqrt{t_0}.
 \end{split}
\]
The middle inequality integrates the tail up to \(t_0/u_i\). Integration against \(dt_0/t_0\) from one gives \(\int\log^+ Y_{A_I,a}\le C H'\), proving (VPR6) with (VPR3).

## 4. A partition selecting the factors

Use the disk partitions and the Jones gluing for differences of [R396 §§3–4,8](2026-12-27-r396-one-regular-side-at-each-blaschke-level.md), recalled in R401 §3. A disk partition means here a finite smooth nonnegative partition of unity with uniformly bounded overlap and
\[
     \sigma=\sum_j|\nabla\theta_j|,\qquad
     (1-|z|)\sigma(z)\le K_0,\qquad
                 \int_{S_J}\sigma\,dA\le K_0|J|                  \tag{VPR8}
\]
for the tents over boundary arcs, including the disk. The area normalization affects only absolute constants. We will need to run one stage of gluing with the glued coordinate \(x\) restricted to a relatively open subset \(X\) of the closed disk. Suppose the partition is on the full disk but each local pair is supplied only on a neighborhood of its support **intersected with \(X\)**, times the closed \(y\)-disk. Assume all pairs satisfy the identity with a uniformly bounded difference function in the third variable, continuous up to the relative boundaries and holomorphic inside. Then the same conclusion holds for one pair throughout \(X\) at uniform cost. In the subtraction of R396 §8 form the derivative data only for \(a\in X\cap\mathbb D\), using zero data elsewhere. Their lifts use \(F\) on the full bidisk and the frozen inverse at \(a\), as before. The integral estimates and continuity are unchanged. Inside \(X\) the derivative is cancelled by the same kernel identity. No assertion across the boundary of \(X\) in the open disk is needed. The third variable is kept holomorphic with the same uniform bound throughout the construction. Polynomial approximation is needed only after the final gluing on the whole disk.

Choose a smooth \(0\le\theta\le1\) supported where \(|B|<3/4\), equal to one on a neighborhood of \(|B|\le1/2\), with \(|\nabla\theta|\) satisfying (VPR8). Use R396 §4 for the row \(B\) at oscillation below \(1/32\) and sum the labels whose supports meet \(|B|\le9/16\). For \(n_i>1\) put \(\chi_i=\chi(|p_i|^2)\) with a fixed smooth cutoff equal to one on \(|p_i|\le1/3\) and zero on \(|p_i|\ge1/2\), with values in \([0,1]\). For \(n_i=1\) take \(\chi_i=0\). Use the primary partition consisting of \(\theta\) and
\[
          (1-\theta)\prod_{j\in J}\chi_j\prod_{i\notin J}(1-\chi_i)
                                                                    \tag{VPR9}
\]
for all subsets \(J\), omitting vacuous labels. On the support of any such label the number of frozen indices \(|J|\) is at most \(k=\lceil 2D+1\rceil\). In fact all indices with \(n_i>1,\ |p_i|\le1/2\) have cardinality at most \(4D/3\) there, by (VPR2). This also bounds overlap by \(1+2^k\). For each label there is a relatively open neighborhood \(X_J\) of its support with
\[
   |B|>1/2,\qquad |p_j|<3/4\ (j\in J),\qquad
   I:=\{i:i\notin J\}\subset I(z) \quad(z\in X_J\cap\mathbb D).
                                                                    \tag{VPR10}
\]

We verify (VPR8) uniformly. By the product rule it suffices to control \(\sum_i|\nabla\chi_i|\) restricted to \(|B|\ge1/2\). The pointwise bound follows from Schwarz–Pick and the count just used. At any transition point \(z\) for index \(i\), R401 (RGP11) gives
\[
        L_{p_i}(z)\ge l |p_i(z)|^2\ge l/9.
\]
Consequently for some \(0<R_*<1,\ c_*>0\) depending only on \(l\),
\[
                 \int_{D(z,R_*)}|p_i'|^2\,dA\ge c_* .             \tag{VPR11}
\]
Indeed a positive lower bound for \(L\) gives fixed positive normalized oscillation in a fixed disk by R396 §2. Here \(|p_i(z)|\le1/2\), so this gives Euclidean oscillation as well. Centering the input, use a segment and submean on the derivative in a slightly larger disk, and conformal invariance of the integral.

Write \(\mu=\sum_{i:n_i>1}|p_i'|^2\). At each \(a\) with \(|B(a)|\ge1/2\),
\[
       \int (1-\rho(a,v)^2)\mu(v)\,dA(v)\le C D                 \tag{VPR12}
\]
by the radial mean formula for the bounded subharmonic summands \(|p_i|^2\) and their deficits at \(a\), using \(1-s^2\le2\log(1/s)\). To check the tent condition first take a dyadic tent. Select the maximal dyadic subarcs \(J\) whose upper boxes of depths \([|J|/2,|J|]\) meet the restricted transition set. Choose such an \(a\) in each. The tents \(S_J\) cover the test set and the bases are disjoint up to endpoints. On a fixed enlargement of \(S_J\), with constant depending on \(R_*\),
\[
         1-\rho(a,v)^2\ge c_{R_*}(1-|v|)/|J|.
\]
Use an enlargement containing \(D(z,R_*)\) for each \(z\in S_J\). By (VPR11), the gradient integral on the restricted part of \(S_J\) is at most
\[
   C_l\int_{S_J}\frac{1}{1-|z|}
             \int_{D(z,R_*)}\mu(v)\,dA(v)\,dA(z)
      \le C_l\int_{\mathrm{enlargement}}(1-|v|)\mu(v)\,dA(v)
      \le C_l D |J|.
\]
The middle estimate interchanges integrals and uses comparable depths and diameter on a fixed pseudohyperbolic disk. The last uses (VPR12) at the selected point. Summing and covering an arbitrary arc by comparable dyadic arcs proves (VPR8). This proof uses no bound for the total deficit at preimages of the smaller output disk.

## 5. Division on each primary label

Here are the two local tools and their order of use.

* A map \(Q\) on the first axis has the uniform row estimate R401 (RGP8), obtained from R391 (UGD1). Thus if a constant unit column \(u\) satisfies \(|E_Q u|\ge\sqrt{l_*}/2\) on an \(x\)-neighborhood, division gives a pair for target one with \(Q\) instead of \(B\), bounded by \(M=2 C_{m,\delta}/\sqrt{l_*}\). Choose \(\eta>0\) so \(2M\eta<1/2\). If \(\rho(Q,B)\le\eta\) on the open part there, the error in replacing \(Q\) by \(B\) has modulus at most \(2M\eta\) by Schwarz–Pick in the last variable. Divide both entries of the pair by one minus this error, as in R401 §3. Maximum norms include the whole \(y\)-disk. Unit phases in \(Q\) do not change the model space or \(E_Q\) up to a scalar phase.
* If the values of \(B\) on an \(x\)-label lie in a union of a bounded number of bands \(s\le 1-|B|\le C_0s\), one may solve on this label by further disk partitions at uniform cost depending on their number and ratio as well as \(m,\delta,R,\epsilon\). Indeed cover the bands by uniformly packed windows by R401 §2. Use R401 §3 for second-alternative labels. More explicitly, localize the points of normalized oscillation at least \(\epsilon\) in either input over the enlarged windows by the bumps of R396 §6, with an exact frozen inverse on every noncomplementary bump. On remaining rectangles (VPR4) forces distance at least \(\epsilon\). The separating row in R396 (ORS22) composed with \(B,t\) supplies disk partitions of both axes on which a single projection of the row difference is bounded away from zero. Use that projection divided by its difference as the function of the third variable, and zero column. These choices and the partitions work over the full \(y\)-disk before gluing, using neighborhoods of the label in \(x\) where the band bounds hold, with fixed enlargement if necessary. This includes unimodular constant \(t\). Only the fixed list for this use of the construction enters the estimates.

The primary label \(\theta\) has the second tool with \(s=1/4\). Consider now (VPR9) on \(X_J\). For \(j\in J\) put \(d_j=1-|U_j(0)|>0\). Throughout \(X_J\),
\[
      d_j/10\le1-|P_j|\le10d_j
\]
by Schwarz–Pick and (VPR10). Put \(d=\max_{j\in J}d_j\) or \(d=0\) for empty \(J\). When \(d>0\), \(1-|B|\ge d/10\).

Take \(K_1\ge 100 k\), to be increased below. On the region
\[
                        1-|B|\ge K_1 d,                          \tag{VPR13}
\]
the product \(A_I\) from §2 is nonempty because \(1-|B|\le10 k d\) if \(I\) is empty. When \(d=0\) all factors are active. On open input points in (VPR13),
\[
    1-|A_I|^2\ge1-|B|^2-20 k d\ge(1-|B|^2)/2 .
\]
Thus \(w_i\le u_i\le2w_i\) for the indices used in (VPR6). In both versions \(W(u_i)\le2W(w_i)\). It follows that \(L_{A_I}\ge l_*=c(l,2H)>0\), independently of later choices. Use this \(l_*\) in the first tool, choose \(\eta<1/8\) as there, and now increase \(K_1\) so \(20k/K_1<\eta/2\).

For each fixed \(J\) make further full-disk partitions in \(x\) as follows. If \(d>0\) use the single power \(B^M,\ M=\lceil1/(K_1d)\rceil\) at oscillation below \(1/32\) when \(K_1 d<1/4\). By R401 (RGP14) on each neighborhood either (VPR13) holds or \(1-|B|\le4K_1d\) throughout. To see the split, compare the modulus of the power at a representative with \(1/8\). In the small case a depth below \(K_1d\) would give modulus greater than \(5/32\), and in the large case modulus above \(3/32\) forces depth below \(4K_1d\). For \(K_1 d\ge1/4\) just use the depth upper bound. Together with \(d/10\) this is a single band, so use the second tool there. If \(d=0\) use only (VPR13).

On (VPR13) include partitions for \(E_{A_I}\) at oscillation below \(\sqrt{l_*}/4\), and for all \(p_j,\ j\in J\), with oscillation so small that \(\rho(P_j(x),P_j(a))<\eta/(2k)\) on each neighborhood for a representative \(a\) in it. This is uniform by (VPR10), the distance formula and Schwarz–Pick. These partitions may be made on the whole disk before intersection with \(X_J\), omitting the evaluation row when \(I\) is empty. For
\[
        c=\tau\prod_{j\in J}P_j(a),\qquad Q=(c/|c|)A_I
\]
one has \(1-|c|\le10 k d\) and \(c\ne0\) by (VPR13). Also
\[
    \rho(B,cA_I)<\eta/2,\qquad
    \rho(cA_I,Q)\le \frac{1-|c|}{1-|A_I|}
                    \le \frac{20 k d}{1-|B|}\le20k/K_1 .
\]
In this display the middle fraction is read as zero for \(d=0\) on the open disk. The bound uses \(1-|A_I|\ge1-|B|-10 k d\). For the first inequality change one factor at a time, using the contractivity of multiplication by a disk scalar. At the representative take \(u\) norming \(E_Q(a)\). The evaluation partition gives the projection bound in the first tool on the whole neighborhood. This solves on the indicated label. All interior inequalities needed at the boundary for continuous functions extend by continuity, or one can take interior representatives for the nonempty relatively open intersections.

For clarity on the count, the second-tool bands for a fixed \(J\) all use the one depth \(d/10\), with ratio \(40K_1\). Thus the same additional partition systems there may be used on the whole disk for that \(J\). The number of partition systems at this stage is bounded in terms of the fixed constants. Products of these partitions have (VPR8) by the product rule. Glue first in \(y\) on the whole disk for each refined \(x\)-label inside \(X_J\), and then in \(x\) restricted to \(X_J\) as in §4. This leaves one uniform pair for each primary label, even though the refined partitions for different primary labels can be unrelated. Use the primary partition to glue once more in \(x\) on the full disk. The final third-variable function belongs to the tridisk algebra. Uniform polynomial approximation in that variable and correction of the difference error times an individual algebra inverse of \(F\) costs at most one extra by R396 §8. This proves (VPR5).

## 6. Many unrelated values along one radius

We verify that the new conditions can treat arbitrarily many prescribed nearly constant levels on each axis, including lists that violate R401 §2 on both sides. The centers of the input regions can approach the **same** boundary point.

Use the two lists of R401 §8 indexed by \(j\to\infty\). Before their common disk automorphism they are
\[
        (1-s)e^{2\pi ih/4^q},\quad (1-2s)e^{2\pi ih/4^q},
        \qquad s=4^{-q},\quad 1\le q\le j,\quad 0\le h<4^q.
\]
Move the finite lists into \(|v-\mathrm i|<1/20\) by the same automorphism at each \(j\). Their cross distances are at least \(1/3\) by the original depth ratios. For the two lists use signs \(\tau=1,-1\), respectively, and denote a list by \((v_i)\). We construct a product \(P=\tau\prod_iP_i\) for each list. Put \(h_i=\bar\tau v_i\), \(\beta_i=(|h_i|^2-h_i)/(1-h_i)\) and choose a phase \(\mu_i\) so that \(\mu_i\phi_{\beta_i}(1)=1\). Then \(-\mu_i\beta_i=h_i\), by substitution using \(|\beta_i|=|h_i|\). Take
\[
     a_i=1-b_i,\qquad V_i=\phi_{a_i},\qquad
     P_i=\mu_i\phi_{\beta_i}(V_i^n)
\]
with \(0<b_i<1/2\) rapidly decreasing. Choose \(R_j\uparrow1\) and an even \(n\ge2\) so \(R_j^n<1/j\), separately for each \(j\ge2\).

For \(u=|1-z|\), the automorphism formula gives
\[
 \begin{split}
 |1-V_i^n|&\le C n\min(u/b_i,b_i/u),\\
  1-|V_i|^2&\asymp b_i(1-|z|^2)/\max(u,b_i)^2 .
 \end{split}                                                       \tag{VPR14}
\]
Indeed \(|1-a_i z|\asymp\max(b_i,u)\) since \(\Re(1-z)>0\). Compare \(V_i\) with one for \(u\le b_i\) and with minus one otherwise. Evenness of \(n\) is used here.

Take \(A_j\to\infty\) sufficiently large and define
\[
      T_i=\{b_i/A_j\le u\le A_j b_i\},\qquad
      T_i^+=\{b_i/A_j^2\le u\le A_j^2 b_i\}.
\]
For the fixed finite instance, choose \(A_j\) so \(D(a_i,R_j)\subset T_i\) by the automorphism formula, and so
\[
 \sum_{i:z\notin T_i}|1-P_i(z)|\le j^{-2}\min_i(1-|v_i|),\qquad
  1-|P_i(z)|^2\asymp
       c_i n\,\frac{b_i(1-|z|^2)}{\max(u,b_i)^2}
                      \quad(z\notin T_i),                        \tag{VPR15}
\]
where \(c_i=(1-|\beta_i|^2)/|1-\bar\beta_i|^2\) and the comparison constants are absolute. These choices are independent of the \(b_i\). For the first estimate use (VPR14) and continuity of the finitely many postcompositions at one. For the second take \(C n/A_j\) below \(\min_i|1-\bar\beta_i|/4\) and \(1/4\), so the denominator in the output automorphism is comparable to its value at one and \(1-|V_i|^{2n}\asymp n(1-|V_i|^2)\).

Increase \(A_j\) if needed so \(n/A_j\le1\). Choose the \(b_i\)'s next. Require the \(T_i^+\) disjoint and
\[
  b_i,\ c_i b_i \ \text{decrease by factors of at least four},\qquad
  1/b_i,\ c_i/b_i \ \text{increase by factors of at least four}.
\]
Also require
\[
   \sum_{k\ne i}(1-|P_k(z)|^2)\le j^{-1}(1-|P_i(z)|^2)
                          \quad (z\in T_i^+).                    \tag{VPR16}
\]
All requirements hold for sufficiently small successive ratios. Indeed on \(T_i^+\) the denominator \(1-|P_i|^2\) is at least \(c_j'(1-|z|^2)/b_i\) by (VPR14) and \(1-|V_i|^{2n}\ge1-|V_i|^2\), with \(c_j'>0\) depending on the finite instance including \(A_j\). In (VPR15) the terms \(k<i\) are at most \(C_j'(1-|z|^2)/b_k\) and those for \(k>i\) are at most \(C_j' b_k(1-|z|^2)/b_i^2\). This proves feasibility.

Both sums of (VPR2) now have absolute bounds with (VPR3). For the first, at most one \(T_i\) contains the point. Outside its own \(T_i\), \(1-|V_i|^{2n}\le Cn\min(u/b_i,b_i/u)\). Sum the two geometric tails beginning at most at \(Cn/A_j\). For the second sum, outside their own \(T_i\)'s the terms \(1-|P_i|^2\) are comparable by (VPR15) to two geometric tails, one on each side of the input scale \(u\). After division by \(1-|P|^2\) every term is at most one. Thus each tail after normalization has \(k\)-th term bounded by \(C4^{-k}\) starting at \(k=0\), counting from its largest model term. Use \(W(s)\le C s^{1/4}\), and include the one possible extra index at bounded cost. This even estimates the sum with all indices retained.

On \(D(a_i,R_j)\) we have \(\rho(P_i,h_i)\le1/j\). The other factors have product differing from one by at most the first bound in (VPR15), since the \(T_k\)'s are disjoint. As \(1-|P_i|\ge c(1-|v_i|)\) there, this gives
\[
                \rho(P,v_i)\le1/j+C/j^2
                                      \quad\text{on }D(a_i,R_j).
                                                                    \tag{VPR17}
\]
Consequently neither family satisfies R401 §2. To recall the obstruction from its §8, inside each of these disks a Schur row with any fixed oscillation allowance is nearly constant on some disk of any prescribed fixed radius, for large \(j\), by its uniformly bounded integral \(\int(1-|z|)|U'|^2dA\) after centering and the submean argument there. If the lower bound for replacement lengths is fixed, choose that radius for the oscillation forced by R396 §2 and take replacement accuracy smaller than one tenth of that oscillation. The nearly constant levels then force the second alternative of R401 §2 for each \(i\). A common uniformly packed window list cannot cover the \(v_i\)'s even with a fixed enlargement. Undo the common automorphism and count original weights \(s\). Each fixed-radius window of center depth \(d\) meets only \(O(1)\) levels with \(s\asymp d\) and \(O(1)\) points per level. A packed list has bounded sum of center depths, but total weight of either grid is \(j\).

It remains to check (VPR4) for the two constructed products. Suppose some sequence of input centers \(x\) gives normalized maps tending locally to zero on the disk, meaning that \(\phi_{P(x)}\circ P\circ\gamma_x\to0\). Bounded \(j\) cannot occur along a subsequence by the fixed minimum lengths. If \(|P(x)-\tau|\ge1/8\), then \(x\in T_i\) for some \(i\) by (VPR15). Write \(Z=\prod_{k\ne i}P_k\), \(\omega=Z(x)/|Z(x)|\) for large \(j\). By (VPR16) at \(x\) and Schwarz–Pick, for each fixed \(R'<1\) and \(z\in D(x,R')\),
\[
 |Z(z)-\omega|\le C_{R'}(1-|Z(x)|^2)
         \le C_{R'}j^{-1}(1-|P_i(z)|^2).
\]
Here the last step uses depth comparability under \(P_i\). It follows that \(\rho(P(z),\tau\omega P_i(z))\to0\) uniformly in that disk. Hence \(P_i\) at \(x\) also has normalized maps tending locally to zero. Its lengths tend to zero by R396 §2, whereas \(L_{P_i}(x)\ge|V_i(x)|^{2n}\) by R401 (RGP11). Thus \(\rho(P_i(x),h_i)\to0\). Also \(|1-\omega|\le 2j^{-2}\min_k(1-|v_k|)\) by (VPR15), so \(\rho(P(x),v_i)\to0\).

Consequently a normalized constant limit on either side must have centers with outputs in \(|P-\tau|<1/8\) or at vanishing pseudohyperbolic distance from the corresponding list. The two sets of options are separated from each other across the two sides, by the signs, the placement near the imaginary unit and the cross distances of the lists. This excludes simultaneous constant limits with a common output normalization, proving (VPR4) by R401 §1. The pairs therefore have (VPR5).

## 7. A necessary packing bound for local replacements

We now address whether a similar decomposition can always be found under nonconstancy alone.

Let \(P\) range over maps. Assume disk partitions satisfying (VPR8) at uniform cost and with overlap at most \(N\) as in §4. On the support of each label in the open disk require one of the following alternatives, with fixed \(\lambda>0,\ \eta<1,\ b<1,\ D_1<\infty\).

* There is a map \(Q\) for the label with \(L_Q\ge\lambda,\ \rho(P,Q)\le\eta\) there.
* There is a finite list \(\Lambda\) for the label with \(\sup_v\sum_{\omega\in\Lambda}(1-\rho(v,\omega)^2)\le D_1\), and the values of \(P\) there lie in \(\bigcup_{\omega\in\Lambda}\overline{D(\omega,b)}\).

The data \(Q,\Lambda\) may be chosen separately on every label. A single input disk of fixed pseudohyperbolic radius qualifies for the second alternative by Schwarz–Pick. Thus one can include cells solved directly by freezing an input. These assumptions hold in particular under R401 §2 by partitioning its Schur row once at a fixed accuracy.

**Claim.** For every fixed \(R_0<1,\ e_0>0\), count those critical points \(c\) of \(P\), with multiplicity, for which \(o_P(c,R_0)\ge e_0\). Then
\[
             \sup_a\sum_{c\ \mathrm{counted}}(1-\rho(a,c)^2)
                       \le C(K_0,N,\lambda,\eta,b,D_1,R_0,e_0).   \tag{VPR18}
\]
In particular for families uniformly nonconstant at all input points, meaning \(o_P(x,R_0)\ge e_0\) throughout, these partition assumptions are equivalent to bounded packing of **all** critical points. Sufficiency follows just by using \(Q=P\) on one label, from [R385 (BMA12)](2026-12-27-r385-optimal-averaging-into-the-model-commutant.md).

Here is a proof using one fixed circle average in hyperbolic coordinates. For bounded continuous functions in the disk use
\[
       \mathcal D f(z)=\int_{\mathbb T} f(\gamma_z(\xi/2))\,dm(\xi)-f(z).
\]
This is nonnegative on bounded subharmonic functions. Write \(E\) for the set of \(z\) within distance at most \(3/4\) of a counted point. The number of counted points in each such disk is uniformly bounded in terms of \(R_0,e_0\). Indeed center the input at \(z\) and the output at \(P(z)\). If there is a counted point in the radius-\(3/4\) disk, every locally uniform limit along such a sequence is nonconstant. The oscillation test occurs inside a fixed compact disk by the triangle inequality, and the normalized outputs there stay in a fixed compact disk by Schwarz–Pick. A limit derivative that is not identically zero permits only boundedly many zeros with multiplicity on \(|\xi|\le3/4\), by convergence on a slightly larger circle avoiding its zeros.

For each label \(i\) take a bounded subharmonic function \(V_i\) on the **whole** disk. In the first case take \(L_Q\), and in the second take \(\sum_{\omega\in\Lambda}(|\phi_\omega(P)|^2-1)\). Thus \(|V_i|\le M_1=\max(1,D_1)\). There exist \(r_1<1,\ c_1>0\), with \(r_1>7/8\), such that
\[
 z\in E,\quad D(z,r_1)\subset\operatorname{supp}\theta_i
           \quad\Longrightarrow\quad \mathcal D V_i(z)\ge c_1 .   \tag{VPR19}
\]
For the second alternative, \(\phi_\omega(P(z))\) lies in \(|w|\le b\) for at least one \(\omega\). Its postcomposition of the normalized \(P\) differs by an automorphism moving zero into that compact disk. A subsequential limit in centered coordinates is nonconstant by the preceding paragraph. The circle average increment of its squared modulus at zero is strictly positive by the power series, giving a uniform lower bound by compactness. All other increments are nonnegative.

For the first alternative, if there were examples for \(r_1\uparrow1\) and increments tending to zero, center the inputs at \(z\) and the outputs of both maps at \(P(z)\). The limiting map of \(P\) has a critical point within \(|\xi|\le3/4\), by convergence of the derivatives. The limiting map of \(Q\) takes zero into \(|w|\le\eta\) and maps into the open disk. It must be an automorphism. Indeed \(L_Q\ge\lambda\) on the centered half disk, and the formula for \(\Delta L_Q\) in §1 with the circle mean formula forces the limiting hyperbolic derivative to equal one there. The two limits have distance at most \(\eta<1\) on the full disk. This forces equality, since
\[
                 |P-Q|\le \eta(1-|Q|^2)/(1-\eta)
\]
for the limits and the right side tends uniformly to zero on circles approaching the boundary for an automorphism \(Q\). This contradicts the limiting critical point. We have proved (VPR19) even without assuming a small approximation tolerance.

We give the localization details to retain a uniform estimate for arbitrarily many labels. Put \(dA_h=dA/(1-|z|^2)^2\) and \(s(z)=(1-|z|^2)\sigma(z)\). For any fixed \(r<1\) let
\[
             W_r(z)=\int_{D(z,r)}s(v)\,dA_h(v).
\]
These averages are uniformly bounded by (VPR8) and invariance of \(dA_h\), with constants allowed to depend on \(r\). Let \(\widetilde\theta_i(z)\) be the average of \(\theta_i\) over \(D(z,1/8)\) in \(dA_h\). Put \(r_2=(1+r_1)/2\). Then for \(\rho(z,w)\le1/2\)
\[
        \sum_i|\widetilde\theta_i(z)-\widetilde\theta_i(w)|
                            \le C_{r_2} W_{r_2}(z).               \tag{VPR20}
\]
Indeed after centering \(z\) at zero, both averaging disks are inside the radius-\(r_2\) disk and have fixed hyperbolic area. Compare both averages with the ordinary area average on that larger disk, use the \(L^1\) Poincaré inequality there and sum. The integral of the gradient sum in those coordinates is bounded by \(C_{r_2}W_{r_2}\) by the conformal change of variables.

Also if \(W_{r_2}(z)<c_2\) for a sufficiently small \(c_2=c_2(K_0,N,r_1)>0\), a label with \(\theta_i(z)\ge1/N\) satisfies \(\theta_i\ge1/(2N)\) throughout \(D(z,r_1)\). In centered coordinates the labels are uniformly Lipschitz on the larger disk by the pointwise part of (VPR8). A variation of \(1/(2N)\) on the smaller disk would give deviation from the larger-disk average of at least \(1/(4N)\) at one point, hence at least \(1/(8N)\) on a disk of fixed positive radius. This is excluded by the same Poincaré bound for small \(c_2\).

Take \(V=\sum_i\widetilde\theta_i V_i\), a continuous function of modulus at most \(M_1\). Freezing the weights at \(z\) in its circle increment incurs error at most \(C M_1 W_{r_2}(z)\) by (VPR20). The frozen increments are nonnegative, and at \(z\in E\) with \(W_{r_2}(z)<c_2\) they sum to at least \(c_1/(2N)\) by (VPR19) and the preceding paragraph. Absorbing the case \(W_{r_2}\ge c_2\) gives
\[
                \mathcal D V\ge c_3\mathbf1_E-C_3 W_{r_2}.        \tag{VPR21}
\]

There is a uniformly bounded positive correction potential. Take \(r_3=(r_2+1/4)/(1+r_2/4)\), and set
\[
       J(z)=\int \log(1/\rho(z,v)) W_{r_3}(v)\,dA_h(v).
\]
To verify the bound, the part \(\rho(z,v)<1/2\) costs a constant by boundedness and the integrable centered logarithm. Elsewhere use \(\log(1/\rho)\le C(1-\rho^2)\), interchange integrals and compare \(1-\rho(z,v)^2\) for \(v\) in a fixed disk about each point of integration for \(s\). It suffices to bound
\[
    \int (1-\rho(z,v)^2)s(v)\,dA_h(v)
         =\int\frac{1-|z|^2}{|1-\bar z v|^2}\sigma(v)\,dA(v)
         \le C K_0 .
\]
The last estimate sums (VPR8) over doubled tents starting at depth \(1-|z|\). Continuity inside follows by cutting off the local logarithmic singularity uniformly on compact subsets and dominating the outer part by the same estimate at zero, up to a compact-dependent factor. By the logarithmic circle mean formula,
\[
       -\mathcal D J(z)=\int_{\rho(z,v)<1/2}
               \log\!\frac{1/2}{\rho(z,v)}\,W_{r_3}(v)\,dA_h(v)
                       \ge c W_{r_2}(z).
\]
Indeed \(D(z,r_2)\subset D(v,r_3)\) for \(\rho(z,v)<1/4\). The mean identity follows by centering and using the mean log modulus of a single Blaschke factor. All logarithmic kernels before subtraction are nonnegative and integrable here. Thus \(\mathcal D(V-C_4J)\ge c_3\mathbf1_E\) for a fixed \(C_4\).

Finally put
\[
            T(z)=\sum_{c\ \mathrm{counted}}
                       -\log\max(1/8,\rho(z,c)).
\]
A summand is harmonic on the radius-\(1/2\) disk about \(z\) if \(\rho(z,c)>3/4\), by the triangle inequality. The bounded count already proved and the bound \(\log 8\) per summand imply \(\mathcal D T\ge-C_5\mathbf1_E\). Therefore \(T+(C_5/c_3)(V-C_4J)\) has nonnegative \(\mathcal D\). Its boundary upper limit is uniformly bounded since \(T\) tends to zero at the circle for each finite instance. The same upper bound holds inside by the maximum principle for this average, adding a small positive multiple of \(|z|^2\) to force a strictly positive increment before passing to zero. Boundedness of \(V,J\) now bounds \(T\), which dominates \(\tfrac12\sum_c(1-\rho(z,c)^2)\). This proves (VPR18).

The same obstruction applies if the choice of side is made on rectangles for \(B=t=P\). Suppose two partitions of the indicated cost have for each rectangle meeting the diagonal a choice of side with one of the two alternatives there. Restrict to \(x=y\) and multiply the two partition functions. Their products have bounded overlap and (VPR8), and each nonempty product support is contained in the corresponding diagonal intersection. The hypotheses of (VPR18) hold on that disk. A choice of different sides on different rectangles does not escape this test.

**Refinements chosen separately on different labels.** The obstruction still holds for a bounded number of successive full-disk partition stages, where every new partition can depend on all earlier choices and only the terminal supports must have the alternatives. This includes the choices in §§4–5. To prove this, write \((\theta_i)\) for the first partition and \((\varphi_{ik})_k\) for the partition chosen on label \(i\). Suppose the latter satisfy (VPR8) at common cost \(K_1\) with gradient sums \(\sigma_i\). Threshold the first partition by replacing \(\theta_i\) with
\[
   \theta_i^*=\psi(\theta_i)/\sum_j\psi(\theta_j),\qquad
                  c=1/(2N),
\]
using a smooth cutoff zero up to \(c\) and one from \(2c\) onward. The denominator is at least one, and the gradient sum is at most \(C_N\sigma\). The products \(\theta_i^*\varphi_{ik}\) have bounded overlap and smaller supports. Their gradient sum is bounded above by
\[
             C_N\sigma+\sum_i\mathbf1_{\{\theta_i\ge c\}}\sigma_i .
                                                                    \tag{VPR21a}
\]
The pointwise estimate is immediate. To prove the integral bound for the sum, take a dyadic arc \(J\) of length at most \(1/2\). For each \(i\) select maximal dyadic \(I\subseteq J\) whose upper box meets \(\{\theta_i\ge c\}\). Each such box has a subset of angles in \(I\) of length at least \(c'|I|\) for which \(\theta_i\) reaches \(c/2\) at a depth at most \(|J|\). Indeed at the witnessing radius apply the pointwise gradient estimate along the circle, using depth at least \(|I|/2\). At each angle the sum over \(i\) of the radial suprema up to depth \(|J|\) is at most one plus the radial integral of \(\sigma\), by the fundamental theorem of calculus from the deepest radius. Integrating over \(J\) costs at most \(C(1+K_0)|J|\), since the radii are at least \(1/2\). The selected bases are disjoint for each \(i\), so their total length summed over **all** \(i\) is at most \(C_{N,K_0}|J|\). On each selected tent spend \(K_1|I|\) for its \(\sigma_i\). These tents cover the required sets and give the bound. Larger tents follow by using the two half-circle tents and the pointwise bound for depths larger than \(1/2\). Arbitrary arcs use dyadic covers.

This proves (VPR8) for the product partition with constants depending only on the two sets of uniform constants. Iterate from the last stages. For successive choices on either axis of a rectangle, first restrict to the diagonal and apply the same argument to the resulting disk partitions. Thus even separately chosen refinements of bounded depth are covered by (VPR18) on the diagonal. The proof would not give a uniform cost for unrestricted depth.

## 8. An everywhere nonconstant product escaping the partition method

Set
\[
       P_0(z)=z,\qquad P_j(z)=P_{j-1}(z)\phi_{1-1/n_j}(z^{n_j})
                                                                    \tag{VPR22}
\]
with odd \(n_j\) chosen successively sufficiently large. There is a choice with
\[
  \inf_{j,z\in\mathbb D}o_{P_j}(z,1/2)>0,\qquad
                 L_{P_j}(0)\le(1+j/2)^{-1}.                     \tag{VPR23}
\]
Thus (VPR4) holds uniformly for **every** opposite side. Nevertheless no uniform partitions as in §7 exist, even allowing arbitrary lists selected after choosing each label. Indeed all critical points can be counted with the same oscillation threshold. By (VPR18) and R385 (BMA12) their packing bound would give a uniform positive minimum length. This also rules out the diagonal rectangle version with \(B=t=P_j\).

To prove (VPR23), for every \(s>0\) with \(s\le1\) fix \(b_s>0\) such that \(L_P(x)\ge s\) implies \(o_P(x,1/2)\ge b_s\). R396 §2 gives this with a radius depending on \(s\), and any prescribed positive radius works by the same compactness argument. Indeed convergence to zero on the centered half disk forces any local normal limit to vanish on the entire disk.

Write \(P=P_{j-1}\), \(Q_n=P\phi_{1-1/n}(z^n)\). On \(D(x,1/2)\) we have \(1-|z|\ge c(1-|x|)\) for an absolute \(c>0\), and \(|P(z)|\le|z|\) by its zero at zero. For \(n(1-|x|)\ge M\),
\[
 \sup_{z\in D(x,1/2)}\rho(Q_n(z),-P(z))
       \le e^{-cM}+1/(cM).
\]
First replace the power factor by \(-(1-1/n)\), at distance \(|z|^n\) before multiplication by \(P\). Then use
\(\rho((1-1/n)P,P)\le 1/(n(1-|P|))\). Fix \(M\ge1\) so the bound is below \(b_{1/2}/4\).

For this fixed previous \(P\), choose a boundary collar on which \(L_P\ge1/2\). In that collar, when \(n(1-|x|)\ge M\) the new oscillation is at least \(b_{1/2}/2\) by the triangle inequality. When \(n(1-|x|)<M\), take \(n\ge2M\) and use R401 (RGP10)–(RGP11) to get
\[
             L_{Q_n}(x)\ge |x|^{2n}/4\ge e^{-4M}/4 .
\]
Thus the collar oscillation is at least
\(e_*=\min(1/2,b_{1/2}/2,b_{e^{-4M}/4})>0\). Outside the collar the union of all the test disks has compact closure in \(\mathbb D\), and \(Q_n\to-P\) there. Choose \(n=n_j\) large enough that the loss in oscillation there is at most \(2^{-j-1} e_*\). This induction yields the common bound \(e_*/2\) starting from \(P_0\).

On the circle the angular derivatives add to
\[
         |P_j'|=1+\sum_{i=1}^j
             \frac{n_i(1-(1-1/n_i)^2)}{|1-(1-1/n_i)z^{n_i}|^2}
                     \ge 1+j/2 .
\]
The minimum principle for \(|O_{P_j}|\), and \(P_j(0)=0\), give the second estimate of (VPR23).

For a direct comparison with §1 one can require \(\sum_i(1/n_i+2(3/4)^{n_i})<1/4\) while choosing the exponents. Then \(|P_j(3/4)|>1/2\) for all \(j\) by the same comparison with the constant \(-(1-1/n_i)\). The first sum of (VPR2) in the displayed factorization diverges there. As \(z\to-1\) radially, each \(w_i\) for the postcomposed powers tends to its boundary derivative divided by the total derivative. Oddness gives individual derivatives \(1/(2-1/n_i)\) at \(-1\), so these ratios are comparable to \(1/(j+1)\). All indices are active sufficiently close to \(-1\), and both versions of the second sum are unbounded over this family.

**Scope and next test.** The obstruction concerns a method of decomposing maps. It gives no lower bound on the actual cost of (VPR5). In particular the diagonal pairs from (VPR22) remain candidates for a uniform solution by a different method. For every point \(v\) the fibers of \(P_j=v\) themselves have bounded packing with multiplicity, by the proof of R396 (ORS5) using the first bound of (VPR23) at all their roots. Thus one possible next test is to combine choices on these moving fibers with uniform control of the dependence on \(v\), without partitioning the input into the regular and packed-image alternatives. No conclusion for unrestricted (VPR4), uniform division for the full bidisk, or strictness at \(S_z=1\) has been established here.
