# R361. Sharp growth for ordered coordinate words on the interior laws

27 December 2026, endpoint. Unconditional working proof. This tests the last question of [R356](2026-12-27-r356-directional-tests-for-the-ordered-interior-laws.md). The proposed aggregate estimate of order \(d\) fails for admissible choices of the templates there. The sharp order of the sum of squared increments is \(\min(d^2,k)\). For length two the limiting supremum is two when \(k\ge2\). The same construction gives a lower bound of order \(\delta^2\min(d/\sqrt k,1)\) for the actual mixed correlation when \(d\ge2\).

The key is to use increasing sequences of labels from \(1,\ldots,k\). A contraction can append a label to a sequence that has yet to reach the tested scale, and prepend a label to one that already ends at that scale. The two contributions then occupy the same coordinates and have the same phases. Subtracting the mean over siblings with zeros for missing children keeps the operation contractive. We estimate its loss using the number of short sums of independent positive integers. The matrices can be very large.

## 1. Quantifiers and conclusions

Use [R351](2026-12-27-r351-one-family-of-interior-laws-for-ordered-words.md) and R356 with \(A=A(\mathbb D^2)\), Euclidean norms, operator norms and normalized Haar measures. Fix \(m\ge1,\ 0<\delta<1\) and an initial row \(F_*\in A^{1\times m}\) with \(\delta\le|F_*|\le1\) on the **closed** bidisk. Write \(C_F=\inf_{FG=1}\|G\|_\infty\) over \(G\in A^m\) and \(\lambda=1/C_{F_*}\). Take \(k\ge1,\ 0<\alpha<1,\ \eta>0\), and any prescribed finite complexity and strip bounds \(K,W\) in R356. There is a choice of the composed parent and laws of R356 satisfying its conclusions with error \(\eta\), also satisfying all estimates below. In particular
\[
 \begin{aligned}
     &\delta\le |F|\le1,\quad C_F\le C_{F_*},\quad
       \nu=\frac1k\sum_{i=1}^k\operatorname{law}_{\rho_i\,dm_2}(r_i x),
       \quad x=(z,w)\in\mathbb T^2,\\
     &J_i=R^i,\quad \rho_i(x)=\rho_0(x^{J_i}),\qquad
       r_i=r^{1/J_i},\qquad s_i=(1+r_{i-1})/2,\quad r_0=0,\\
     &1-\alpha<r_1,\qquad 0<s_1<r_1<\cdots<s_k<r_k<1 .
 \end{aligned}
\]
Powers on points act coordinatewise. The \(\rho_i>0\) are trigonometric polynomial probability densities with both marginals Haar. Write \(\mathbb E_i\) for expectation against \(\rho_i\,dm_2\), and \(\|\cdot\|_{2,i},\|\cdot\|_2\) for weighted and Haar norms on the torus.

For \(d\ge1\) use coordinate words \(B=A_d\cdots A_1 v\), \(\|v\|\le1\) numerical. Each letter is a disk algebra matrix contraction of either \(z\) or \(w\), with arbitrary finite compatible dimensions. Define
\[
 \begin{aligned}
     L_d&=\sup_B\sum_i\|B(r_i\,\cdot)-B(s_i\,\cdot)\|_{2,i}^2,\\
     T_d&=\sup_{B,H}\left|\int FH\overline B\,d\nu\right|,
 \end{aligned}
\]
where the conjugation is entrywise and \(H\) is a compatible bidisk algebra matrix contraction into \(\mathbb C^m\). These symbols refer only to this note. The bounds hold simultaneously for all \(d\). Let \(C_{\rm disk}=C_{\rm disk}(m,\delta)\) be any common disk algebra inverse bound for this row length and gap on the closed disk.
\[
 \begin{aligned}
      &1-\eta\le L_1\le1,\qquad
                  \min(k,2)-\eta\le L_2\le\min(k,2)+\eta,\\
      &\frac1{2000}\min(d^2,k)\le L_d
                            \le\min\big(4k,(2d-1)^2+\eta\big),\\
      &\max\left(\lambda,\frac{1}{2C_{\rm disk}\sqrt k}\right)
                   \le T_1\le \min(1,\lambda+1/\sqrt k+\eta),\\
      &\max\left(\lambda,\frac{\delta^2}{100}\min(1,d/\sqrt k)\right)
          \le T_d\le \min\left(1,\lambda+\frac{2d-1}{\sqrt k}+\eta\right)
                      \qquad(d\ge2).
 \end{aligned}                                                     \tag{AWK1}
\]
All word estimates hold even if the order is prescribed to alternate starting with either coordinate. Consecutive letters in the same coordinate combine to one, and identity letters pad shorter words. The lower bounds concern a particular family of choices within the construction. They impose no lower bound of this size on the infimum over all laws. In particular the inverse bound and the strict endpoint remain unresolved.

## 2. Simultaneously available data

In the proof, “arbitrarily small” or \(o(1)\) for design errors means the following. For fixed \(k,\delta,m,F_*,K,W,\alpha\) one may impose any prescribed positive error in the finite list of tests below by the parameter choices in this section and §3. Bounds depending on \(k\) are harmless in terms tending to zero. The numerical coefficients in the main terms of (AWK1) are absolute. All upper bounds over dimensions are uniform.

Use the full template of R356 §2. Its analytic maps are
\[
             X=z^M w^J\Delta,\qquad
             Y=z^J w^M\Delta^{H_*},
\]
where \(J,H_*\) and the rational inner \(\Delta\) are fixed before taking \(M\) sufficiently large. Put \(X_l(x)=X(x^{J_l})\), and similarly \(Y_l\). In R351 (OWC6)–(OWC9) the disk gates \(b,c\) satisfy \(|b|+|c|\le1\), \(b(1)=1,\ c(1)=0\). In particular
\[
  c(t)=\left(\frac{(1+a)(1-t)}{2(1-at)}\right)^2,\quad
  |1-t|\le 2\sqrt{|c(t)|},\qquad 0<a<1,\quad |t|\le1.
\]
Use also \(g=|b|+|1-c|,\ h=|1-b|+|c|\) and the row \(F^\circ=F_*(\xi^{-1},(\xi')^{-1})\) there. Define
\[
 \chi_l=X_l(x),\quad
 f_i(x)=F^\circ(X_i(x),Y_i(x)),\qquad
 h_i(x')=b(X_i(x'))\prod_{l<i}c(X_l(x')) .
\]
Here \(x\) denotes a torus point and \(x'\) may be any closed-bidisk point. Thus \(|\chi_l|=1,\ |f_i|\ge\delta\), and \(\sum_i|h_i(x')|\le1\) by telescoping. We will use
\[
 \begin{aligned}
 &\mathbb E_i\left[ h(X_i)+h(Y_i)+
                  \sum_{l<i}\big(g(X_l)+g(Y_l)\big)\right]=o(1),\\
 &\mathbb E_i|F(r_i x)-f_i(x)|=o(1),\qquad
                     \mathbb E_i|1-h_i(r_i x)|=o(1).
 \end{aligned}                                                     \tag{AWK2}
\]
The first line is (OWC7)–(OWC8), with the parameter \(\beta\) in R351 taken arbitrarily small also in relation to \(k\). The second uses the recursion (OWC9). Indeed at \(r_i x\) the two coordinate functions fed to \(F_*\) differ from \(\xi^{-1}(X_i(r_i x)),(\xi')^{-1}(Y_i(r_i x))\) in sum by at most the expression in the first line at that point. This comparison uses later terms only through their norms. For \(l\le i\) the radial arguments of \(X,Y\) are at radii \(r^{J_l/J_i}\in[r,1]\). Once the template and automorphisms are fixed take \(r\) sufficiently close to one to use uniform continuity for the gates, the automorphisms and the maps. The choice of \(\beta\) using the modulus of continuity of \(F_*\) now gives the first estimate of the second line, and the product formula for \(h_i\) gives the other. In particular no uniform boundary modulus for the eventual \(F\) as \(R\) increases is required.

We can impose (QWC4) of R356 with arbitrarily small tolerance. In addition, if \(D\ge1\) bounds the degrees of its template, \(r=\exp(-\theta/D)\) can be taken arbitrarily close to one **after** selecting all the finite disk approximations in §3. This decreases the error in (OWC13). Next \(R\) is sufficiently large for all requirements, including those of R356 §§3–5 which use fixed \(D,\theta\). Then
\[
           J_i(1-s_i)\to\infty,\qquad
           r_i^{J_l}\to0\quad(l>i)
\]
uniformly in the indicated finite ranges. For \(l<i\), \(s_i^{J_l}\) need not tend to one at fixed \(r\). We will use only bounds explicitly recorded below at these radii.

## 3. Disk letters for the data

Here are two elementary constructions, in the order \(z,w\) or \(z,w,z\). For an integer \(n\ge1\) and the \(L\)-th roots of unity \(\xi\) (a fresh index), \(L\ge n\), put
\[
          U_\xi(z)=\frac{1}{\sqrt{Ln}}\sum_{q=0}^{n-1}(z\bar\xi)^q .
\]
This column has norm one on the circle by discrete orthogonality. Given a fixed continuous contractive column \(Q\in A^p\) (a \(p\)-component column), it is possible to have
\[
       \sup_{(z,w)\in\mathbb T^2}
          \sum_\xi |U_\xi(z)|^2\|Q(\xi,w)-Q(z,w)\|^2
                              \quad\text{arbitrarily small}.       \tag{AWK3}
\]
Indeed for \(|z-\xi|>\epsilon_0\) the sum of the weights there is at most \(4/(n\epsilon_0^2)\). Use uniform continuity on the other terms and then large \(n\). It suffices to take \(L=n\). The two letters \(U(z)\) followed by the block diagonal \(Q(\xi,w)\) give a column close to \(U(z)\otimes Q(z,w)\) on the torus. For an integer \(m'\ge n-1\) use as a third letter the polynomial row with boundary entries \(z^{m'}\overline{U_\xi(z)}\), tensored with \(I_p\). The full word approximates \(z^{m'}Q(z,w)\) uniformly on the closed bidisk by (AWK3), Cauchy–Schwarz and the maximum principle. Each letter is individually contractive. All claims also apply with variables interchanged.

At each label \(l\) we implement both functions below to arbitrarily small uniform error by three letters each.
\[
       X_l,\qquad
       G_l=X_l\binom{c(Y_l)}{b(Y_l)}.                              \tag{AWK4}
\]
For example take \(m'=M\) and \(Q=w^J\Delta\,(c(Y),b(Y))^{\mathsf T}\) for \(G\). The modulus of continuity in \(z\) in (AWK3) is uniform in \(M\) because the varying power \(w^M\) is held fixed, and \(J,\Delta,H_*,b,c\) have already been chosen. This also applies to \(Q=w^J\Delta\). Take \(M\) sufficiently large for \(M\ge n-1\), as well as for the carrier requirements of R356 §2. Substitute \(z^{J_l},w^{J_l}\) for the two disk inputs. In the reverse order use \(Y_l\) in place of \(X_l\) for the common phase and \(X_l\) instead of \(Y_l\) inside \(b,c\). Now the delay is \(w^M\), and \(Q\) has a uniform modulus of continuity in \(w\). Both choices can use the same \(M\). Throughout the rest of the proof the first order is used. To reverse it interchange the roles of the common phase and the gate parameter as just described, retaining the original \(f_i,F,h_i\).

We also need a two-letter column at label \(i\) for \(Q=(F^\circ(X,Y))^{\mathsf T}\). This time (AWK3) is applied **after** \(M\) is fixed, with no third letter or bound on \(n\). On the active circle at \(r_i\), the output of the resulting two letters at powers \(J_i\) is uniformly close to
\[
                       U(z^{J_i})\otimes f_i(x)^{\mathsf T} .     \tag{AWK5}
\]
Indeed the approximation on the torus extends to that circle with arbitrarily small additional error by taking \(r\) close to one for the fixed finite functions. Likewise \(U((r_i z)^{J_i})\) is close to \(U(z^{J_i})\). This use of continuity concerns the original fixed functions, since \(r_i^{J_i}=r\).

The ideal values of \(G_l\) on the \(i\)-th sample circle are
\[
       \begin{cases}
          (\chi_l,0)^{\mathsf T},&l<i,\\
          (0,1)^{\mathsf T},&l=i,\\
          (0,0)^{\mathsf T},&l>i .
       \end{cases}                                                \tag{AWK6}
\]
The expected errors in norm are arbitrarily small by (AWK2), \(|1-X_i|\le2\sqrt{|c(X_i)|}\), and \(r_i^{J_l}\to0\) for \(l>i\). At \(s_i\) both entries are uniformly small for \(l\ge i\), by the common phase and \(s_i^{J_i}\to0\). For \(l<i\) at \(r_i\) the scalar \(X_l\) itself is uniformly close to \(\chi_l\). The approximations (AWK4) retain all these estimates. They work in parallel on any number of orthogonal copies of the label spaces, using direct sums of the three letters. The norm error in such a sum is bounded by the maximum over the \(k\) labels, hence its expected value by the sum of the \(k\) expected errors. An identity on additional summands can be included at every letter.

## 4. The upper bounds, including length two

The bound for \(T_d\) from above is R351 (OWC3) retained in R356. The lower bound \(\lambda\) follows by using the constant word and normalizing inverse columns approaching \(C_F\). For length one the Haar marginal and Parseval on disjoint radial intervals give \(L_1\le1\). More generally, for any bidisk algebra column \(B\) of norm at most one, the Haar sum is at most one. At total degree \(n\) its multipliers \(r_i^n-s_i^n\) are nonnegative and sum to at most one.

For a coordinate word with prefixes \(B_j\), \(B_0=v\), use the telescoping of R351 §6. In changing the law on
\[
 (A_j(r_i\,\cdot)-A_j(s_i\,\cdot))B_{j-1}(s_i\,\cdot)
\]
the weighted and Haar norms differ by \(o(1)\), uniformly in all dimensions. Indeed the low-radius column is uniformly approximated by a contractive Fejér mean of both degrees below \(J_i\) since \(J_i(1-s_i)\to\infty\). For this polynomial the unused variable has degree below \(J_i\) in the squared norm and every nonconstant frequency of \(\rho_i\) has both absolute indices at least \(J_i\). Under Haar the displayed expression has square-sum norm over \(i\) at most two by the difference identity for \(B_j,B_{j-1}\), and at most one for \(j=1\). Later factors at \(r_i\) are contractions. The triangle inequality in the direct sum over \(i\) gives \(L_d^{1/2}\le2d-1+o(1)\) for each fixed \(d\). It suffices to impose the resulting estimate with error \(\eta\) in the square for \(d\le 2\sqrt k\), since \(L_d\le4k\) always.

For two letters write \(B=b_2(w)a_1(z)\) with a contractive column \(a_1\) and matrix \(b_2\). In this paragraph subscripts \(r,s\) denote dilation at \(r_i,s_i\) of the indicated letter. Write the increment as \(U+V\) with
\[
        U=(b_2)_r((a_1)_r-(a_1)_s),\qquad
        V=((b_2)_r-(b_2)_s)(a_1)_s .
\]
We have \(\sum_i\|U\|_{2,i}^2\le1\) by the first marginal. For \(V\) the preceding change of law applies. For the cross term one has
\[
             \mathbb E_i\langle U,V\rangle
                  =\int\langle U,V\rangle\,dm_2+o(1).             \tag{AWK7}
\]
Indeed on each small square of side \(2\pi/J_i\) freeze the occurrence of \((a_1)_s\) in \(V\), with uniform error \(o(1)\) by Cauchy. Move \((b_2)_r\) to the other side of the inner product by its adjoint. The result is a pairing of a function of the first angle with a function of the second, both bounded by two in Hilbert norm. The discrepancy for scalar products on the rescaled square is arbitrarily small by R356 (QWC4).

For completeness the Hilbert version here follows by randomization with no dimension factor. For a standard complex Gaussian vector \(g_0\) with independent entries of second moment one, express the pairing of \(u,v\) as the expectation of the product of their scalar pairings with \(g_0\), one conjugated. Truncate each scalar pairing to zero above modulus \(A_0\). Each has fourth moment at most \(2\cdot 2^4\), so the integrated truncation error under either probability is \(O(1/A_0)\) by Cauchy–Schwarz. The truncated discrepancy is bounded by \(A_0^2\) times the scalar tolerance. Choose \(A_0\) first and the tolerance next. Each square has equal mass for the two laws, so summing gives (AWK7). This is an additional finite accuracy requirement on (QWC4), before the template is chosen.

Consequently
\[
 \sum_i\|U+V\|_{2,i}^2
       \le 1+\sum_i\big(\|U+V\|_2^2-\|U\|_2^2\big)+o(1)
       \le 2+o(1).
\]
This uses the same word at every radius, with no summation over its entries in the discrepancy constant. Also on each single circle,
\[
 \mathbb E_i\langle B(r_i\,\cdot),B(s_i\,\cdot)\rangle
     =\int\langle B(r_i\,\cdot),B(s_i\,\cdot)\rangle\,dm_2+o(1).
\]
Freeze \(B(s_i\,\cdot)\) on the small squares and apply the same argument. Its squared norm likewise changes by \(o(1)\). The real part of the displayed Haar integral is at least \(\|B(s_i\,\cdot)\|_2^2\) by Parseval. Thus each weighted squared increment is at most \(1+o(1)\), giving the stated upper bound also for \(k=1\). The reverse order is identical with axes exchanged, and a single coordinate repeated reduces to length one.

## 5. The first two lengths from below

The single monomial \(z^{J_1}\) has first increment tending to one as \(r\to1\) and \(R\) increases. For \(k\ge2\), fix \(l=1\) and use two letters to form two output blocks. Apply (AWK3) with \(Q=(b(Y),c(Y))^{\mathsf T}\), now with \(M\) already fixed. Use the inputs \(z^{J_l},w^{J_l}\), multiply the entire first letter by \(z^{J_l}\), and multiply the second output block by \(w^{J_{l+1}}\) in the second letter. These are contractions. At \(r_l\) the first block has norm near one in mean by (AWK2)–(AWK3) and continuity. At \(s_l\) it has norm \(o(1)\) by the first shift. At \(r_{l+1}\) the second block has norm near one in mean by the earlier-label estimate in (AWK2), continuity at the powers \(J_l\) and \(r_{l+1}^{J_{l+1}}=r\). At \(s_{l+1}\) this block has norm \(o(1)\) by its own shift. These two increments give \(L_2\ge 2-o(1)\). This also proves that a single two-letter word can have excess over the aggregate Haar sum of at least \(1-o(1)\).

For the actual mixed test there is a simple two-letter lower bound for every \(k\). Start in the uniform unit vector on the \(k\) labels and perform (AWK5) diagonally by label. For \(H\) use on block \(l\) the analytic row with entries \(h_l(x')U_\xi((x'_1)^{J_l})\), tensored with \(I_m\), where \(x'_1\) is the first coordinate. Its full operator norm is at most one by \(\sum_l|h_l|\le1\). Under \(\mathbb E_i\) at \(r_i x\) all blocks except \(i\) contribute total absolute value \(o(1)\) by (AWK2), and block \(i\) gives
\[
               k^{-1/2}\mathbb E_i |f_i|^2+o(1)
                          \ \ge\ \delta^2/\sqrt k+o(1)            \tag{AWK8}
\]
in real part. Indeed \(H\) pairs \(U\) with its conjugate and \(F\) with \(\overline{f_i}^{\mathsf T}\). This calculation will be used again after increasing the amplitude on the active label.

For one letter, apply the ordinary disk corona theorem on the slices of \(f=F^\circ(X,Y)\), as in the slice use of the theorem in [R291 §5](2026-12-27-r291-constancy-of-adaptive-disk-observations.md). A finite common disk algebra bound exists. Indeed for any algebra row on the closed disk, dilate its bounded holomorphic inverse by a radius close to one. The scalar residual is bounded by the uniform dilation error of the row times the common holomorphic bound. Divide the dilated inverse by its product with the row when this residual is below \(1/2\). For each of the finitely many roots \(\xi\) choose a column \(g_\xi\) with
\[
            f(\xi,w)g_\xi(w)=1,\qquad
                  \|g_\xi\|_\infty\le C_{\rm disk}.
\]
Use \(B=k^{-1/2}\bigoplus_l U(z^{J_l})\) and take the \((l,\xi)\)-th column of \(H\) equal to
\[
              h_l(x')U_\xi((x'_1)^{J_l})\,
                        g_\xi((x'_2)^{J_l})/C_{\rm disk}.
\]
Even the sum of squared column norms is at most one. Choose the grid after \(M\) using (AWK3) for \(f^{\mathsf T}\), then the inverses, and \(r\) close enough to one for these finitely many continuous functions. On the \(i\)-th circle use (AWK2) and replace the row by \(f_i\) and block \(i\)'s powers by their boundary values. In the weighted sum with weights \(|U_\xi(z^{J_i})|^2\), replacing \(f(z^{J_i},w^{J_i})\) by \(f(\xi,w^{J_i})\) costs \(o(1)\) by (AWK3) and the uniform inverse bound. The real part of the integral is thus \(1/(C_{\rm disk}\sqrt k)+o(1)\). The symmetric construction uses inverses on the other family of disk slices.

## 6. A contraction on increasing sequences

Fix an integer \(T\ge1\) with \(32T^2\le k\) and set \(N=16T\). For \(1\le t\le T\) let \(\mathcal H_t\) have orthonormal basis all sequences \(p=(p_1,\ldots,p_t)\) in \(\{1,\ldots,k\}\) with successive differences in \(\{1,\ldots,N\}\). The following construction uses no knowledge of \(i\) or of the sampling radius.

Start on \(\mathcal H_1\) with the uniform vector and apply \(G_{p_1}\) from (AWK4), obtaining two copies of \(\mathcal H_1\), called unmarked and marked in that order. Given two such vectors \((u,c')\) at length \(t\), first extend the marked vector by prepending a label,
\[
       (\mathcal D_t c')_{(a,p)}=N^{-1/2} X_a c'_p
                 \qquad(1\le p_1-a\le N).
\]
This is the numerical contraction that distributes over the available predecessors with coefficients \(N^{-1/2}\), followed by the diagonal actions \(X_a\). Keep \(u\) unchanged. Define the numerical contraction \(P_t:\mathcal H_t\to\mathcal H_{t+1}\) by appending a label with the same coefficient \(N^{-1/2}\) on every available child. Form
\[
                P_t u+(I-P_tP_t^*)\mathcal D_t c' .                       \tag{AWK9}
\]
The row \([P_t,\ I-P_tP_t^*]\) has norm at most one because \(A'=P_tP_t^*\) satisfies \(A'+(I-A')^2\le I\). At the upper boundary a sequence may have fewer than \(N\) available children, so \(A'\) need not be a projection there. Apply \(G_{p_{t+1}}\) to each resulting coordinate to obtain the two vectors of length \(t+1\). At length \(T\) keep only the marked vector.

Every operation can be made with contractive coordinate letters using the approximations in (AWK4). Numerical contractions can be absorbed into neighboring letters. There are \(T\) gates and \(T-1\) prepending operations with three letters each. Adjacent end and initial \(z\)-letters combine, giving at most \(4T-1\) alternating letters starting and ending in \(z\). Appending (AWK5) on the final label then requires at most \(4T\) letters in total. All copies of a given operation run in parallel.

For analysis on the \(i\)-th sample circle at \(r_i\), replace each gate by (AWK6), and the prepended phases by \(\chi_a\) for \(a<i\). At all other prepended labels one may retain the true scalar \(X_a(r_i x)\), since the ideal marked inputs end at \(i\) and use only predecessors below \(i\). The ideal operations are still contractions. The expected norm error at the output is \(o(1)\) by telescoping the finite product, using (AWK2), (AWK4) and (AWK6). At \(s_i\) the actual marked output restricted to sequences ending at \(i\) has norm \(o(1)\) just by the final gate. This last assertion uses no approximation for the preceding states there.

Write \(a_t=k^{-1/2}N^{-(t-1)/2}\). The ideal unmarked entries vanish unless \(p_t<i\), and marked entries vanish unless \(p_t=i\). On these supports respectively write them as
\[
   a_t u_t(p)\prod_{j=1}^t\chi_{p_j},
   \qquad
   a_t c_t(p)\prod_{j=1}^{t-1}\chi_{p_j}.
\]
The numbers \(u_t,c_t\) are real, depending also on \(i\). Initially \(u_1=c_1=1\) on their respective supports. For an unmarked prefix \(p\) let \(p^-=(p_2,\ldots,p_t)\), empty at \(t=1\). The exact recurrence for available children is
\[
 \begin{aligned}
    u_{t+1}(p,q)
       &=u_t(p)-N^{-1}\mathbf1_{\{i-p_t\le N\}}c_t(p^-,i),
                       && q<i,\\
    c_{t+1}(p,i)&=u_t(p)+(1-N^{-1})c_t(p^-,i).
 \end{aligned}                                                     \tag{AWK10}
\]
The indicated term in the first line is zero without evaluating \(c_t\) on an inadmissible sequence. To check the formulas, the prepended vector among the children of \(p\) is supported only at child \(i\), if it is available. Its phase product, including the prepended phase, is exactly \(\prod_{j=1}^t\chi_{p_j}\). The operator \(P_tP_t^*\) on siblings has every entry \(1/N\), even at the upper boundary. Subtracting it and then applying (AWK6) proves both formulas. In particular, no inverse of a phase multiplier was used.

## 7. Estimating the loss

Restrict now to labels
\[
                   i>(T-1)N ,
\]
at least half the labels. For every \(t\le T\) all \(N^{t-1}\) backward choices from \(i\) are available. Use \(\mathbf E\) for the uniform average over such sequences, equivalently taking successive backward differences independent and uniform on \(1,\ldots,N\). This is an average over coordinates of the vectors, independent of the angular expectation. Put
\[
           D_t'=\mathbf E|c_t-t|,\qquad A_t'=\mathbf E|c_t|.
\]
For a backward sequence \((p_1,\ldots,p_t,i)\) of length \(t+1\), (AWK10) gives
\[
 |u_t(p)-1|\le
       \frac1N\sum_{j=1}^{t-1}
          \mathbf1_{\{i-p_j\le N\}}|c_j(p_2,\ldots,p_j,i)| .
\]
For \(j=1\) the coefficient is \(c_1(i)\). For \(j\ge2\), \(i-p_j\) is the sum of \(t+1-j\) independent differences. At \(1\le a\le N\) its probability is
\[
         N^{-(t+1-j)}\binom{a-1}{t-j}
                         \le\frac{1}{N(t-j)!}
\]
by counting compositions into positive parts. Earlier backward differences used in \(c_j\) are independent of this sum. Compared to the usual backward law for \(c_j\), the first backward difference therefore costs at most \(1/(t-j)!\) in the expectation with the indicator. For \(j=1\) sum the same estimate in \(a\). Applying the second recurrence with the suffix of length \(t\), which has the usual backward law, gives
\[
   D_{t+1}'\le D_t'+\frac1N\sum_{j=1}^t\frac{A_j'}{(t-j)!}
               \le D_t'+\frac eN\max_{j\le t} A_j'.
\]
Since \(D_1'=0\) and \(A_j'\le j+D_j'\), induction gives \(D_t'\le t/2\) for \(t\le T\). Indeed each induction increment is at most \(3et/(2N)<1/2\). In particular
\[
                    \mathbf E c_T\ge T/2 .                        \tag{AWK11}
\]
As direct checks, \(c_2=2-1/N\), and \(c_3=3-3/N+1/N^2\) minus \(1/N\) when the two backward differences sum to at most \(N\). The mean in (AWK11) controls the signed coefficient needed in the mixed test.

A separate numerical diagnostic uses a small example outside the asymptotic parameter restriction. Put \(k=20,\ i=14,\ N=4\), set all \(\chi_a=1\), start with entries \(1/\sqrt{20}\) and use the ideal gates. For each step prepend on the marked entries, subtract the sum of the prepended entries over each sibling set divided by four from each such entry, and add half the corresponding unmarked parent entry. Keep children below 14 as unmarked and children at 14 as marked. Multiplying the mean marked entry by \(\sqrt{20}\,2^{t-1}\) gives \(1,\ 1.75,\ 2.21875,\ 2.484375\) for \(t=1,2,3,4\). This small finite computation checks the bookkeeping of (AWK9), independently of the estimate.

For each of the selected \(i\), the ideal marked vector at \(r_i\) has norm \((\mathbf E|c_T|^2/k)^{1/2}\ge T/(2\sqrt k)\), independent of the angular variables. On the subspace of sequences ending at \(i\) the vector at \(s_i\) is negligible, and the approximation at \(r_i\) has small expected error. By the triangle inequality and Jensen,
\[
                     L_{4T-1}\ge T^2/8-o(1).                     \tag{AWK12}
\]
One and the same word was used for every \(i\).

## 8. The correlation lower bound

Use the marked output followed by (AWK5) on its final label. Denote the components of the input to \(H\) by sequence \(p\) of length \(T\), root \(\xi\) and a vector in \(\mathbb C^m\). Let \(H\) be zero on sequences whose last label \(i=p_T\) does not satisfy \(i>(T-1)N\). On the others use the scalar block times \(I_m\)
\[
      h_i(x')\,N^{-(T-1)/2}
            \left(\prod_{j<T} X_{p_j}(x')\right)
                            U_\xi((x'_1)^{J_i}) I_m .             \tag{AWK13}
\]
This belongs to the bidisk algebra. Its operator norm is at most one by summing the squared scalar coefficients, using the at most \(N^{T-1}\) paths per final label, the column norm of \(U\), and \(\sum_i|h_i|\le1\).

On the \(i\)-th sampled circle the ideal marked output is supported only on the sequences ending at \(i\). All errors in passing to the ideal output in the mixed integral are \(o(1)\), by the expected norm estimate of §6 and contractivity of \(F,H\) and the two appended letters. For a selected \(i\) the phases in (AWK13) may be replaced by \(\chi_{p_j}\), the root column by \(U(z^{J_i})\), the gate \(h_i\) by one, and \(F\) by \(f_i\) with total expected error \(o(1)\). This uses (AWK2), the fixed number of phases and the same continuity choices as in §3. The \(N^{-(T-1)/2}\) factor bounds the row norm of errors across the paths by the maximum per-path error before that factor. By (AWK5) the ideal result after pairing \(U\) with its conjugate and the phases with their conjugates is
\[
             \frac{1}{\sqrt k}\,(\mathbf E c_T)\,
                                       \mathbb E_i|f_i|^2 .
\]
For the other \(i\) the ideal result is zero. The signed bound (AWK11) and the gap give
\[
                      T_{4T}\ge\frac{\delta^2 T}{4\sqrt k}-o(1).
                                                                    \tag{AWK14}
\]
The row \(H\) is a single analytic test at all scales. The analysis used the label \(i\) to compute its integral only.

For \(d\ge2\) put \(T=\lfloor\min(d/4,\sqrt{k/32})\rfloor\). If \(T\ge1\), then \(T\ge\min(d,\sqrt k)/12\). Use (AWK12) and (AWK14). Otherwise \(\min(d,\sqrt k)<6\) and the single monomial and (AWK8) suffice. All needed lower-bound constructions concern just finitely many \(T\) for fixed \(k\). The reverse order uses the same backward averages and the reverse implementation in §3. Choose the design errors sufficiently small for (AWK1), using the slack in \(1/2000,1/100\) and the prescribed \(\eta\). Explicitly, first impose the scalar tolerance in (AWK7) and the tolerances in R356, then the gate concentration in (AWK2), then the template with \(M\) large for (AWK4), then the remaining finite approximations in (AWK3) and (AWK5) and the disk inverses in §5, then \(r\), and finally \(R\). Each earlier step can satisfy any finite target error required for the bounded products, since their lengths and the number of labels are bounded in terms of \(k\). This proves the simultaneous conclusions.

## 9. Scope

The difference between two and many letters persists even though the usual Haar increments of the whole word have square sum at most one. An operator-valued martingale estimate that implied an absolute \(O(d)\) upper bound under just the hypotheses of R356 would contradict (AWK12) as \(T\to\infty\). Likewise an upper bound \(\lambda+C\sqrt{d/k}+o(1)\) for the mixed tests on all these templates would contradict (AWK14) **under hypothetical failure** by taking \(\lambda\to0\) and \(T\) comparable to \(\sqrt k\). Without such a hypothesis the positive baseline in the mixed estimate must be kept.

This construction uses the two concentrated analytic phases with widely separated carrier degrees in §3 and radii close enough to one for the chosen finite letters. It leaves open whether another choice of laws can preclude the same growth. A concrete next check is whether the three-letter approximation of the gate in (AWK4) survives when the angular modulation degree in each variable is comparable to, or much larger than, the available analytic delay in that variable, while preserving the shifted annihilation in (OWC5). No conclusion on unrestricted approximation or the strict corona endpoint follows here.
