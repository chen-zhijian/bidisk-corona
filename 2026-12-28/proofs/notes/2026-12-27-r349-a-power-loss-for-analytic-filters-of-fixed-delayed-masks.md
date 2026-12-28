# R349. A power loss for analytic filters of fixed delayed masks

27 December 2026, endpoint. Working proof. This is an obstruction to improving the cost in [R348](2026-12-27-r348-mixed-inverses-on-arbitrarily-placed-radial-bands.md) by refactoring the same mixed inverse or by replacing its tree with analytic filters of the same masks subject to a frequency condition. The loss is a **positive power** beyond \(\sqrt k\) for each fixed filter domain. We give actual admissible masks, even of the transformed form used in (RBI3), realizing the independent inputs in the obstruction. The parent in this example has inverse cost one. The result concerns the choice of construction and does not lower bound the optimal cost for the parent.

## 1. An estimate on the ordered vertices of a polydisk

Take \(k=2^p,\ p\ge1\), and \(s^j\in\{-1,1\}^{k-1}\) given by \(s^j_i=1\) if \(i<j\) and \(-1\) otherwise, for \(1\le j\le k\). Let \(f=(f_j)_{j=1}^k\) be a bounded holomorphic map on the open unit polydisk of dimension \(k-1\), valued in an orthogonal sum of Hilbert spaces \(X_j\), and put \(M=\sup\|f\|\). For \(1/6\le t<1\),
\[
  \left(\sum_{j=1}^k\|f_j(t s^j)\|^2\right)^{1/2}
     \le k^{1/2-\beta(t)} M,\qquad
  \beta(t)=
    \left(\tfrac12-\log_2(1+\sqrt{2/35})\right)
                   \frac{\log(1/t)}{\log 6}>0 .                  \tag{OM1}
\]
Thus even approximate interpolation \( \|f_j(ts^j)\|\ge1/2\) costs at least \(k^{\beta(t)}/2\). There is no degree or coefficient bound in (OM1).

Use the complete binary tree on the leaves \(1,\ldots,k\), splitting into equal halves. Regard the coordinates \(i\) as the splits between leaves \(i,i+1\). For fixed \(j\), each depth \(l=1,\ldots,p\) on its path assigns a block of coordinates. At the current node take its own split and all the splits in the child **not** containing \(j\). These blocks partition the \(k-1\) coordinates. On each block the sign \(s^j_i\) is constant, determined just by the choice of child. Let \(x^j(v)\) have entries \(s^j_i v_l\) on this block for \(v\in\mathbb D^p\). Expand
\[
             f_j(x^j(v))=\sum_{\alpha\in\mathbb N_0^p} c_{j,\alpha}v^\alpha .
\]
We claim for every \(S\subset\{1,\ldots,p\}\) that
\[
            \sum_j\sum_{\operatorname{supp}\alpha=S}
                     \|c_{j,\alpha}\|^2 \le 2^{|S|}M^2 .          \tag{OM2}
\]

Start with the root retained. At each depth in \(S\) retain just one child of each retained node, chosen uniformly and independently. At other depths retain both children. For a given outcome introduce a separate disk variable \(u_v\) for **each retained node** \(v\) at which a single child is chosen. Assign its split and all splits in its discarded child the signed variable \(u_v\), with the sign for the retained child. Those sets of coordinates are disjoint, because the discarded children are never visited. Set the other coordinates to zero. This gives one vector \(x(u)\) for the entire outcome.

For any surviving leaf \(j\), set the variables of the nodes off its path to zero. The restricted \(x(u)\) is then exactly \(x^j(v)\) with \(v_l=0\) for \(l\notin S\) and the remaining \(v_l\) given by the successive single-child variables on its path. Thus the coefficients for this \(j\) on the left of (OM2) occur among the coefficients of \(f_j(x(u))\). Distinguishing variables **within** a depth is needed for this restriction. Parseval on polytori of radius increasing to one, applied before the restrictions, shows that the sum over surviving \(j\) is at most \(M^2\). This also covers the empty set by constant evaluation. The probability of survival of each \(j\) is \(2^{-|S|}\), proving (OM2).

For \(|\lambda|=a<1\), sum first within each support. Cauchy–Schwarz in the multiindex and then (OM2) give
\[
 \left(\sum_j\left\|\sum_{\operatorname{supp}\alpha=S}
                  c_{j,\alpha}\lambda^{|\alpha|}\right\|^2\right)^{1/2}
         \le M\left(\frac{\sqrt2 a}{\sqrt{1-a^2}}\right)^{|S|}.
\]
Summing over supports bounds the norm of the analytic vector
\((f_j(\lambda s^j))_j\) by \(M(1+\sqrt2 a/\sqrt{1-a^2})^p\).
At \(a=1/6\) the base is \(1+\sqrt{2/35}<\sqrt2\). The bound everywhere is \(\sqrt k M\) by separate evaluation. Apply the three-circles inequality between \(1/6\) and radii increasing to one, pairing the vector with unit vectors. This proves (OM1).

## 2. Admissible masks with independent values

Fix \(0<c<1/4\), an integer \(B\ge1\), \(\eta>0\), and a fixed function \(h\) holomorphic on a neighborhood of \(R\overline{\mathbb D}\), \(R>1\), satisfying
\[
 h(0)=0,\qquad h(1)=1,\qquad
             |h(v)|+|1-h(v)|\le1+\eta\quad(|v|\le R).           \tag{OM3}
\]
These include the polynomials in [P01 (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex), shrinking their radius of enlargement if necessary. Fix \(1<R_0<\min(R,2)\). Choose increasing primes \(n_1,\ldots,n_k\), put \(t_j=c/n_j,\ r_j=1-t_j\), and require
\[
 r_j^{B n_{j-1}}\ge 1/R_0\quad(1\le j\le k,\ n_0=1),\qquad
 r_j^{n_{j+1}}\le 1/k\quad(j<k).                                \tag{OM4}
\]
Here \(n_0\) is only an index for the starred delay. These choices are successive, since the next prime can be arbitrarily large. We may impose \(n_1>k^2\) as well. The radii exceed \(1/2\) and \(n_j=\lceil c/t_j\rceil\) as in R348.

Take \(F=(1,0,\ldots,0)\) of any fixed positive length \(m\). It satisfies every closed-bidisk gap \(0<\delta<1\). There are disk algebra functions \(a_*,a_1,\ldots,a_k\) of supremum norm at most \(R\) whose joint image of the circle contains the entire closed polydisk of radius \(R_0\).

Here are details of this last elementary interpolation. Work in the maximum norm of the finite tuple. Choose \(0<\chi<1,\ e>0\) so \((1+e)R_0/(1-\chi)<R\), and set \(d_s=R_0\chi^s\), \(s\ge0\). Begin with one circle point, the zero polynomial tuple \(A_0\), and all target tuples of norm at most \(d_0\). Inductively at each current point take a finite \(d_{s+1}/3\)-net of the closed ball of radius \(d_s\) about zero. Choose one new point for each net value extremely close to that parent point, with all new points distinct and the variation of \(A_s\) from the parent below \(d_{s+1}/3\). There is a polynomial tuple \(P_s\) of supremum at most \((1+e)d_s\) within \(d_{s+1}/3\) of the assigned net values at the new points. Indeed multiply the values by the peaks \(((1+\bar\xi w)/2)^N\) at their respective new points \(\xi\) and add. On the circle take disjoint arcs about these finitely many points and make the sum of the peaks in modulus off their respective arcs less than \(\min(e,\chi/3)\). Use the maximum principle for the disk bound. Put \(A_{s+1}=A_s+P_s\). Every target previously approximated at a parent within \(d_s\) is now approximated at some child within \(d_{s+1}\), by selecting the net value nearest its previous error. The series converges uniformly to a tuple of norm below \(R\). Every target is in its compact circle image by the approximation and the vanishing uniform tail.

Define
\[
 v_*=z^B a_*(w),\quad v_i=z^{B n_i}a_i(w),\qquad
 q_*=h(v_*),\quad q_i=h(v_i),\qquad q_0=1 .
\]
Write \(v(z,w)=(v_*,v_1,\ldots,v_k)\). The masks meet (RBI3) with \(J_*=e_1(1-q_*)\) and \(J_i=e_1 z^{n_i}(1-q_i)\) of norms at most \(1+\eta\), where \(e_1\) is the first coordinate column. They can be obtained by transforming the same identities with \(v\) instead of \(q\), using a fixed slack \(R-1\) before the transformation as in [R306 §2](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md). This uses the upper bound \(1+(R-1)\) for the untransformed coefficients and only the identities of (RBI3). It makes no assumption that the coefficients minimize any norm. We have the following two simultaneous properties.
* At each fixed \(|z|=1\), varying \(w\) on the circle gives every tuple in \(R_0\overline{\mathbb D}^{k+1}\) among the values of \(v(z,w)\).
* At each \(|z|=r_j\), the value
\[
              u^j=(1,\,(\mathbf1_{i<j})_{1\le i\le k})         \tag{OM5}
\]
is attained. The first coordinate in (OM5) is the starred one. Indeed the corresponding tuple of \(a\)'s is obtained by dividing the nonzero entries by the indicated powers of \(z\), and has norm at most \(R_0\) by (OM4). At these points the transformed tuple \(q\) has the same value.

## 3. A lower bound for an entire class of filters

For the data of §2 let \(W(z,v)\) be a row with any finite number of components, continuous on \(\overline{\mathbb D}\times R\overline{\mathbb D}^{k+1}\) and holomorphic inside. Let \(b\) be a disk algebra column of matching dimension. Consider the scalar pairing
\[
                  D(z,w)= W(z,v(z,w))\overline{b(z)}.
\]
Impose the following conditions, with normalized circle Haar \(dm\).
\[
 \begin{split}
    W(\cdot,u^j)&\in z^{n_j}A(\mathbb D)^{1\times\dim b},\\
 \frac1k\sum_{j=1}^k\left|\int W(r_j\zeta,u^j)
                               \overline{b(r_j\zeta)}\,dm\right|&\ge1/2 .
 \end{split}                                                     \tag{OM6}
\]
The second holds in particular when \(|1-D|\le1/2\) on all the observed \(z\)-circles and the whole closed \(w\)-disk, by (OM5). The first is a genuine restriction. For example, a term \(z^{n_i}(1-q_i)\) times a holomorphic coefficient of \((z,v)\) vanishes there for \(i<j\), and has the required order for \(i\ge j\). Analytic corrections vanishing on the ordered vertices do not affect this condition.

Take **any** factorization on a nonempty open subset of the open bidisk
\[
        D(z,w)=H(z,w)\overline{B_1(z,w)}
\]
by a bidisk algebra row and a bidisk algebra column of arbitrary common length. Then
\[
           \|H\|_\infty\|B_1\|_\infty\ge
                    \tfrac14 k^{1/2+\beta(1/R_0)} .             \tag{OM7}
\]
In particular, the bound applies to \(H=F\widetilde H\) and therefore to the cost of \(\widetilde H\), since \(\|F\|_\infty=1\). It includes a tensor column of the type in [R347 (ICT1)](2026-12-27-r347-a-mixed-test-on-interior-circles.md) by bounding its norm by the product of the two column norms. This use of two coordinates requires that one is **refactoring the same function** \(D\).

First reduce the factorization to a row \(\widetilde W(z,v)\) and disk column \(\widetilde b\) satisfying (OM6), with
\[
 \sup_{|z|\le1,\,|v_i|\le R_0}\|\widetilde W(z,v)\|
       \le\|H\|_\infty,\qquad \|\widetilde b\|_\infty\le\|B_1\|_\infty ,
                                                                    \tag{OM8}
\]
where the tuple bound includes \(v_*\). Polarization gives
\[
     H(z,w)\overline{B_1(t,s)}
             =W(z,v(z,w))\overline{b(t)}
\]
throughout the product of two bidisks. Indeed near any point of the open set the expansion in the analytic and conjugate increments on the diagonal has all coefficients of the difference zero by real differentiation. The resulting holomorphic identity in \((z,w,\bar t,\bar s)\) extends by connectedness and then by continuity. Put \(\widetilde b(t)=B_1(t,0)\). Project the row \(H\) viewed as a vector of its entries onto the span of the vectors \(\widetilde b(t)\), using the ordinary Hermitian projection. This preserves the pairings with \(\overline{\widetilde b(t)}\). The projection has the form \(T W(z,v(z,w))\) for a constant linear map \(T\) on rows. To obtain \(T\), take finitely many \(\widetilde b(t_l)\) forming a basis for that span, and solve in the span using the prescribed scalar pairings \(W\overline{b(t_l)}\). No estimate on the inverse Gram matrix is needed. With \(\widetilde W=T W\), the first property at the end of §2 and the projection bound give (OM8) on \(|z|=1\), hence everywhere by the maximum principle. The order in (OM6) is preserved by \(T\), and the second property of §2 preserves the integrals.

Use disjoint sets \(I_j=[n_j,n_{j+1})\cap\mathbb N\) for \(j<k\), and \(I_k=[n_k,\infty)\cap\mathbb N\). Let \(P_j\) be the corresponding orthogonal Fourier projection on circle functions. Write \(M=\|H\|_\infty\). The map whose \(j\)-th component is
\[
    f_j(x)=P_j\widetilde W(\cdot,\,
         (1,\,((1+R_0 x_i)/2)_{i=1}^{k-1},0))
\]
has norm at most \(M\) in the orthogonal sum of the circle second-norm spaces, by (OM8) and disjointness. It is holomorphic for \(|x_i|<1\), by Cauchy integration in these variables, since \((1+R_0)/2<R_0\). For the circle values in the first argument one can first take a smaller radius and use uniform convergence up to the boundary. At \(x=s^j/R_0\) the tuple is \(u^j\). Equation (OM1) gives
\[
            \sum_j\|P_j\widetilde W(\cdot,u^j)\|_2^2
                    \le k^{1-2\beta(1/R_0)} M^2 .
\]
For each integral in (OM6) using tildes, frequencies below \(n_j\) vanish. The \(I_j\) portion costs at most \(\|P_j\widetilde W(\cdot,u^j)\|_2\|P_j\widetilde b\|_2\) by Parseval, since radial weights are at most one. For \(j<k\) the higher frequencies cost at most \(r_j^{2n_{j+1}} M\|\widetilde b\|_\infty\) and for \(j=k\) there are none. Cauchy–Schwarz over \(j\) and (OM4) yield
\[
        \tfrac12\le
       (k^{-1/2-\beta(1/R_0)}+k^{-2}) M\|\widetilde b\|_\infty .
\]
This proves (OM7).

## 4. Application to the tree and a direct lower bound

Apply the formulas of R348 (RBI5) to the data of §2, with any ordered full binary tree on \(k+1\) leaves and any integer \(L\ge1\). Let \(g_i\) be the path product, with \(1-q_s\) on the earlier edge and \(q_s\) on the later edge at the split after \(s\). After row pairing the coefficients of \(D=FG\) are
\[
 \begin{split}
 W_0(z,v)&=1-q_*^L\sum_{i=1}^{k+1} g_i q_{i-1}^L,\\
 W_{i\ell}(z,v)&=(-1)^{\ell+1}\binom L\ell
                 q_*^L g_i q_{i-1}^L z^{\ell n_i},
             \qquad 1\le i\le k,\quad 1\le\ell\le L .
 \end{split}                                                     \tag{OM9}
\]
In (OM9), \(q_s=h(v_s)\) and \(q_0=1\). Indeed the analytic correction removes \(1-q_*^L\) and then \(q_*^L g_i(1-q_{i-1}^L)\) at each leaf by the geometric sums. In the mixed corrections \(FJ_i=z^{n_i}(1-q_i)\) restores the missing edge. Thus the result is holomorphic in the independent variables, including at \(z=0\). Take \(b=(1,(z^{\ell n_i})_{i,\ell})^{\mathsf T}\).

At \(u^j\) only the path \(j\) survives and \(q_* =q_{j-1}=1\). The constant entry is zero, and the pairing at radius \(r_j\) equals \(1-(1-r_j^{2n_j})^L\), which is at least \(r_j^{2n_j}\ge1-2c>1/2\). This verifies (OM6). The lower bound therefore holds for all these trees and even when the accuracy on the full bands in (RBI1) is enforced by the parameter choices in R348.

There is also a direct estimate displaying the loss from the branch products. Choose \(\theta>0\) so that \(-\theta,1+\theta\) both occur in \(h(R_0\mathbb D)\). This is possible by the open mapping theorem at \(0,1\). Then every factorization of this same \(D\) as in §3 has
\[
   \|H\|_\infty\|B_1\|_\infty
       \ge L(1+\theta)^{-2} k^{1/2+\log_2(1+\theta)} .            \tag{OM10}
\]
To prove it, use the polarized identity with \(s=0\) and compare the coefficient of \(\bar t^{n_j}\). By distinct primality no other \(\ell n_i\) equals \(n_j\). Writing \(b'_j=\widehat{\widetilde b}(n_j)\), the coefficient identity is
\[
          H(z,w)\overline{b'_j}
              = L q_*^L g_j q_{j-1}^L z^{n_j}.
\]
At \(z=1\) choose \(w\) by §2 so that \(q_*=1,\ q_{j-1}=1,\ q_j=0\), omitting the redundant \(q_0\) prescription. At all other splits on this path prescribe \(q_s=-\theta\) or \(1+\theta\) so that the chosen edge has value \(1+\theta\). These choices can be made separately for each \(j\). At most two edges were fixed in advance. If \(d_j\) is the depth of leaf \(j\), it follows that
\[
          \|H\|_\infty |b'_j|\ge L(1+\theta)^{d_j-2}.
\]
Square and add. Parseval bounds \(\sum_j|b'_j|^2\le\|B_1\|_\infty^2\). The first \(k\) leaves satisfy \(\sum_{j=1}^k 2^{-d_j}\le1\), by assigning the mass of each node equally to its children. Hence \(k^{-1}\sum_j d_j\ge\log_2 k\) by convexity. A second use of convexity with \((1+\theta)^{2d_j}\) proves (OM10).

When \(1\le L<n_1\), (OM10) holds with \(L\) on its right replaced by
\[
                    \left(\binom{2L}{L}-1\right)^{1/2}.
\]
Indeed the frequencies \(\ell n_j\) are then all distinct. A collision for distinct primes would force one prime to divide a positive multiplier strictly smaller than that prime. Use all the coefficients \(\bar t^{\ell n_j}\) in the same argument. Each contributes the square of \(\binom L\ell\) instead of \(L^2\), and their sum over \(1\le\ell\le L\) is the displayed quantity squared by the binomial identity. This case includes all sufficiently large \(k\) when \(n_1>k^2\) and \(L=O(\log(2k))\) with a fixed implicit constant.

## 5. Moving parameters and polynomial accuracy

There is a separate loss from the binomial coefficients even if \(R,h,B\) can depend on \(k\). Choose the primes after those parameters, as in §2. One may take \(\theta=0\) in the two direct bounds above, by using the ordered vertices alone. For \(L<n_1\) the cost is then at least
\[
       \sqrt{k}\left(\sum_{\ell=1}^L\binom L\ell^2\right)^{1/2}
                      \ge \sqrt{k}\,2^{(L-1)/2}.
\]
If the error of (OM9) on the observed circles is at most \((2k)^{-M_0}\), \(M_0>0\), evaluate it at (OM5). Since \(r_j^{2n_j}\le e^{-2c}\), this forces
\[
       (1-e^{-2c})^L\le(2k)^{-M_0},\qquad
       L\ge\frac{M_0\log(2k)}{\log(1/(1-e^{-2c}))}.              \tag{OM11}
\]
For fixed \(c\), even with a varying mask transformation, the cost for \(L<n_1\) is at least
\[
            \sqrt{k/2}\,(2k)^{M_0\log 2/(2\log(1/(1-e^{-2c})))} .
\]
If \(L\ge n_1>k^2\), (OM10) at \(\theta=0\) gives the lower bound \(k^{5/2}\). This argument requires polynomially small error. It does not independently force a power beyond \(\sqrt k\) at constant error.

More explicitly, suppose \(c\) may vary too, and a cost at most \(C\sqrt{k}\), \(C\ge1\), works for these exact pairings. Equation (OM10) with \(\theta=0\) gives \(L\le C\). Since \(1-e^{-2c}\ge c\) for \(0<c<1/4\), (OM11) forces \(c\le(2k)^{-M_0/C}\). Also one must have
\[
                          \log R_0 < 2Bc .                       \tag{OM12}
\]
Indeed if \(R_0 r_k^{B n_k}\ge1\), the joint image construction realizes the all-ones tuple at \(|z|=r_k\). Only the dummy path \(k+1\) then survives, giving \(D=0\) by (OM9). This contradicts any error below one. Thus \(\log R_0<-B n_k\log(1-c/n_k)\le2Bc\). The inequalities display the scale and slack that would have to move in this construction. They impose no rate on the availability of particular masks for arbitrary parents.

## 6. Scope and next test

These estimates allow all fixed choices of the mask slack and the transformation (OM3), with the positive exponent depending on the choice. In particular they do not contradict a bound with any prescribed positive exponent if the parameters may depend on it. Reweighting or refactoring (OM9) cannot eliminate the power uniformly over those admissible inputs. More generally (OM7) applies to filters satisfying (OM6) without a tree, even if they are chosen after the masks. It requires the dependence on \(w\) in the initial row \(W\) to be through \(v\), and an extension to independent mask variables with the indicated order. Additional dependence on \(w\) in a new construction, unconstrained by equality to that same \(D\), is outside the proof.

A next test is whether one can select the masks themselves, using the parent, to suppress independent values near the ordered vertices while preserving the delayed identities and a fixed column cost. Another possibility is to violate the first condition of (OM6) through extra low frequencies at those vertices. For the constant parent the pairing \(D=1\) already does so. No obstruction to the optimal mixed correlation in R347, or to uniform division, follows from this example.
