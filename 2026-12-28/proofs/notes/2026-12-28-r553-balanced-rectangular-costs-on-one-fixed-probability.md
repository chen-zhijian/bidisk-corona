# R553. Balanced rectangular costs on one fixed probability

28 December 2026. Endpoint. We can keep one original probability, with no tilting at any step. Instead of propagating the relative test (RB1), we charge the two residuals in the primal problem throughout. This gives a partition of one finite table of conditional mutual informations. At \(S_z\le1\) the factor lost per split can be made arbitrarily close to \(2^{1/p}\) in the \(p\)-th norm.

## 1. Costs and the split

Fix the row class \(m,\delta\), put \(s=S_z(m,\delta)\), use \(1\le p\le\infty\), and write \(p'\) for the conjugate exponent. Fix an arbitrary torus probability \(\sigma\). At finite endpoints \(0\le a\le b,\ 0\le c\le e\) put
\[
 K_p(a,b;c,e)=\inf_{z^a w^c=FJ+z^bU+w^eV}
          \big\|\, |J|+\kappa|U|+\kappa |V|\,\big\|_{L^p(\sigma)}.
                                                                  \tag{BC1}
\]
Use algebra inputs and a common \(\kappa\ge1\) below. Write \(M_p=\inf_{FJ=1}\|J\|_{p,\sigma}\). Then \(K_p\le M_p\) by multiplying a solution by the two lower powers. For sufficiently large \(b,e\) depending only on the individual row, \(K_p(0,b;0,e)=M_p\), simultaneously in \(p,\sigma\). Indeed by R486 §1 every sufficiently high power in either variable lifts at uniform cost \(K_0\). Replace \(z^b U,w^e V\) by their lifts times \(U,V\) and take \(\kappa\ge K_0\).

Restrict endpoints to the list \(0,2,4,8,\ldots\). There are \(A_0,D>1\) and \(\kappa\ge1\), depending only on the fixed class, which work simultaneously for all \(p\). For \(s\le1\) both \(A_0,D\) may be prescribed arbitrarily close to one from above, with \(\kappa\) chosen afterwards. If \(K=K_p(a,b;c,e)>2^{1/p}A_0 D\kappa\), one can split at an interior endpoint of the list, **in either specified variable**, with both child costs at least
\[
                             \frac{K}{2^{1/p}A_0 D}.            \tag{BC2}
\]

For the proof, fix any first split \(d\) and let \(n=d-a\). Use a cut
\[
          u\in z^n A,\qquad z^n(1-u)=FG,\qquad
                   \|u\|\le B,\quad\|G\|\le B_1
\]
as in R545 (SP5). In particular if \(s\le1\) we may impose \(\operatorname{dist}(u,[0,1])\le\eta\) for any prescribed \(\eta>0\). Given two child representations with subscripts \(l,r\), multiply the left by \(1-u\) and the right by \(u/z^n\) and add. The new column and two residual coefficients are
\[
    (1-u)J_l+z^a G U_l+(u/z^n)J_r,\quad
            (u/z^n) U_r,\quad (1-u)V_l+(u/z^n)V_r .
\]
Writing \(X_l,X_r\) for the two pointwise costs in (BC1), the new pointwise cost is at most
\[
       \max(|1-u|,B_1/\kappa)X_l+|u|X_r
                     \le A_0\max(X_l,X_r).
\]
Here \(A_0\) bounds the sum of the two coefficients, possible with \(A_0=1+2\eta+B_1/\kappa\) for the interval cuts. In general take \(A_0>1+2B+B_1/\kappa\). Therefore
\[
              K\le A_0\|(K_l,K_r)\|_{\ell^p}.                  \tag{BC3}
\]
Take approximants separately and then pass to the infima. This only uses the maximum inside the integral before the elementary two-term estimate.

The left cost \(K_l(d)=K_p(a,d;c,e)\) increases weakly with \(d\) by absorbing extra powers into its first residual. It begins at most \(\kappa\) for \(d=a\), and ends at \(K\). At consecutive entries \(j,j'\) of the list one has \(K_l(j')\le D K_l(j)\). Indeed take \(z^j=FL+z^{j'}H\) with \(\|L\|\le B_2,\ \|H\|\le B_3\) uniformly, by bounded-ratio transfers (including \(0\) to \(2\)). Then replace \(z^j U\) by \(F L U+z^{j'}H U\). We need \(D\ge\max(1,B_2/\kappa+B_3)\). At \(s=1\) take \(B_3=1+\eta\) by R353 (EOC1), and at \(s<1\) use uniform inversion. In the general case P01 (11) suffices. Choose \(\kappa\) large after these bounds.

Take the last \(d\) with \(K_l(d)\le K/(2^{1/p}A_0)\). It exists and precedes \(b\), and the jump bound gives \(K_l(d)>K/(2^{1/p}A_0 D)>\kappa\), so \(d>a\). For finite \(p\), (BC3) yields \(K_r(d)\ge K/(2^{1/p}A_0)\). For \(p=\infty\) choose the strict threshold \(K_l(d)<K/A_0\) instead, with a non-strict lower bound from the next entry. This proves (BC2). Interchanging variables gives exactly the same argument.

## 2. A finite partition using the original law

For any integer depth \(l\) with
\[
               M_p>\kappa (2^{1/p}A_0 D)^l ,
\]
start at a large finite root as in §1. Split each node by (BC2) with axis choices allowed to vary at each node. For \(q=2^l\), all leaves satisfy
\[
        K_p\ge M_p q^{-1/p-\xi},\qquad \xi=\log_2(A_0 D)>0 .
                                                                  \tag{BC4}
\]
The constants and \(\xi\) can be chosen independently of \(p,\sigma\). No change of law or comparison between two laws is used. At an R099 law of \(F\), \(M_p=C_F=M\) for every \(p\), by the relative test at an exact inverse and the individual sup-norm infimum.

In particular at \(s\le1\), for any \(P,\epsilon>0\) with \(\epsilon<1\), choose a fixed finite \(p\) sufficiently large and \(\xi\) sufficiently small. For every sufficiently large \(M\) we can take at least \(M^P\) leaves at cost at least \(M^{1-\epsilon}\) in that **fixed** \(p\)-th norm on the same original law. For instance use \(l=\lceil P\log_2 M\rceil\) and \(P(1/p+\xi)<\epsilon\). In the first norm the factor \(q^{-1}\) in (BC4) remains. Unconditionally for every fixed \(p\) we can take \(q\ge M^\alpha\) with all costs at least \(\sqrt M\) for some fixed \(\alpha>0\).

## 3. What the information table must contain

For \(p=1\), (MF6) followed by (LI2) gives for every finite nondegenerate rectangle and every \(\sigma\)
\[
       K_1(a,b;c,e)\le C\big(1+\kappa+\mathcal I_\sigma[a,b;c,e]\big).
                                                                  \tag{BC5}
\]
Indeed subtract \(z^a w^c dW\) from the column in (MF6). This is an analytic kernel column and the residuals stay uniformly bounded. On our list of endpoints the grid sizes of R552 are \(L=\max(1,a), K_{\rm grid}=\max(1,c), B_0=b,E_0=e\).

With fixed dyadic origins let \(Z_i,W_j\) denote the entire prefixes of \(i,j\) bits, starting with the trivial prefix. Write \(t(0)=0,\ t(d)=\log_2 d\) for positive list entries. Put
\[
                 m_{ij}=I_\sigma(Z_i;W_j\mid Z_{i-1},W_{j-1})
                                    \quad(i,j\ge1).
\]
These numbers are nonnegative and at most \(\log2\). For the leaf with endpoints \(a,b,c,e\) we have
\[
        \mathcal I_\sigma[a,b;c,e]
            =\sum_{t(a)<i\le t(b),\ t(c)<j\le t(e)}m_{ij}.      \tag{BC6}
\]
Indeed nested prefixes and the entropy chain rule give the rectangular difference of \(I_\sigma(Z_i;W_j)\) at the four corners, both for a single entry and for the entire block. Equivalently expand each mutual information using the entropies of the joint prefixes. Thus the leaves partition a **single** table, in any order of cuts. All origins work with the same endpoints and costs. For each \(i\), \(\sum_j m_{ij}\le\log2\) by telescoping in \(j\), and analogously for columns.

This directly forces many large disjoint blocks of one law under large first cost. But summing (BC5) with (BC4) at \(p=1\) gives only a term of order \(M_1 q^{-\xi}\) before subtracting the constant charges. For \(p>1\) a large cost need not force a large expected information. One should test the **probability** of a high information density on each block and the possibility of common caps on the costs. The next check is to smooth an exact sectional solution of R551 or an ambient approximate solution of R319 at the upper endpoints, and control the two residual coefficients pointwise on each fine cell.
