# R336. Gram bounds for packed vector kernels

27 December 2026, endpoint. Working proof of a disk lemma independent of any corona hypothesis. The question arises when synthesizing the indexed kernels of [R334 §§2–4](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md). The packing used here counts each index separately with its full scalar mass. The argument gives a norm bound also after retaining only pairs at pseudohyperbolic distance at least a fixed \(r<1\).

## 1. Data and enlarged intervals

Use normalized arc length \(dm\) on \(\mathbb T\), angles in turns and circular distance \(d\). Use the inner product linear in the first entry. Take any finite list \(b_i\in\mathbb D\), with angles \(\theta_i\) (arbitrary at zero), and unit vectors \(v_i\) in a common Hilbert space \(E\) of arbitrary dimension. Write
\[
 u_i=1-|b_i|^2,\qquad k_i(z)=\frac{\sqrt{u_i}}{1-\bar b_i z},\qquad
 G_{ij}=\langle k_j v_j,k_i v_i\rangle_{H^2(E)}
      =\frac{\sqrt{u_i u_j}\langle v_j,v_i\rangle}{1-\bar b_j b_i}.
\]
For an arc \(Q\), put \(T(Q)=\{i:\theta_i\in Q,\ u_i\le |Q|\}\). Assume
\[
             \sum_{i\in T(Q)} u_i\le D |Q|                        \tag{GME1}
\]
including the full circle. Using \(1-|b_i|\) as depth and mass instead gives equivalent bounds up to absolute constants by enlarging arcs. Take \(D\ge1\). Set
\[
 \rho_{ij}=\left|\frac{b_i-b_j}{1-\bar b_j b_i}\right|,\quad
 \mathcal F_r=\{(i,j):i\ne j,\ \rho_{ij}\ge r\},\qquad
 \epsilon_r^2=\sup_i \sum_{j:(i,j)\in\mathcal F_r}|G_{ij}|^2 ,
                  \qquad 0\le r<1 .                              \tag{GME2}
\]
The constants below are uniform in every list and dimension, at fixed \(D,r\) and fixed smoothness constants in §2.

For later use,
\[
     |1-\bar b_j b_i|\asymp u_i+u_j+d(\theta_i,\theta_j).
\]
Indeed the radial defect \(1-|b_i b_j|\) is comparable to \(u_i+u_j\). If both moduli exceed \(1/2\) use the cosine identity, and otherwise the radial defect bounds the angle up to an absolute factor. Each row and column contains at most \(C_{D,r}\) pairs outside \(\mathcal F_r\). To see this, for \(\rho_{ij}<r\),
\[
    1-r^2<1-\rho_{ij}^2=\frac{u_i u_j}{|1-\bar b_j b_i|^2}.
\]
Hence \(u_i\asymp_r u_j\) and \(d(\theta_i,\theta_j)\le C_r u_i\). Apply (GME1) on a suitable arc about \(\theta_i\), or on the whole circle if that arc is too long. Include the diagonal separately. This argument allows repeated points.

Fix \(L\ge2\). In §§1–2 use only indices with \(L u_i\le1\), or any subset of these. Give each of them an arbitrary arc \(I_i\ni\theta_i\) with \(|I_i|=L u_i\). Choose a containing dyadic arc \(J_i\) with
\[
                 L u_i\le |J_i|\le 6 L u_i
\]
from one of three fixed dyadic grids on the circle. For example translate the ordinary grid by \(0,1/3,2/3\). At a proper dyadic length \(h\) the combined endpoints have spacing \(h/3\), so one can use the smallest dyadic length strictly greater than \(3|I_i|\), or the whole circle. Work separately on each grid.

Write \(P_i v=\langle v,v_i\rangle v_i\) and \(B_J=\sum_{i:J_i=J}u_i P_i\) within the grid. For every dyadic \(Q\) one has, with inclusion allowing equality,
\[
 \sum_{J\subset Q}\operatorname{tr} B_J\le D|Q|,\qquad
 \left\|\sum_{J\subset Q}B_J\right\|\le \alpha |Q|,
 \qquad \alpha=C_{D,r}(L^{-1}+L\epsilon_r^2)^{1/2}.             \tag{GME3}
\]
The trace bound follows from (GME1). For the second bound put
\[
     W_Q(t)=\sum_{i:J_i\subset Q}\frac{u_i}{|J_i|}\mathbf1_{J_i}(t)P_i .
\]
Expand \(\int_Q\operatorname{tr}(W_Q^2)\,dm\). Orient intersecting pairs so \(u_j\le u_i\), paying at most a factor two. Each contribution is at most
\[
       \frac{u_j}{L}|\langle v_i,v_j\rangle|^2.
\]
For pairs outside \(\mathcal F_r\) their bounded number gives a total at most \(C_{D,r}L^{-1}\sum_{i:J_i\subset Q}u_i\). For the remaining pairs, \(d(\theta_i,\theta_j)\le12 L u_i\), so each contribution is at most \(C L u_i |G_{ij}|^2\). Thus
\[
       \int_Q\operatorname{tr}(W_Q^2)\,dm
           \le C_{D,r}(L^{-1}+L\epsilon_r^2)|Q|.
\]
Use \(\int_Q W_Q\,dm=\sum_{J\subset Q}B_J\), Cauchy–Schwarz and the bound of the operator norm by the Hilbert–Schmidt norm. This proves (GME3).

## 2. Smooth probability bumps on the enlarged intervals

On each \(I_i\) take any nonnegative \(C^1\) function \(q_i\) on the circle, supported in \(I_i\), with
\[
      \int q_i\,dm=1,\qquad
      \|q_i\|_\infty\le C_0/|I_i|,\qquad
      \|q_i'\|_\infty\le C_0/|I_i|^2.
\]
The functions can differ even on equal arcs. For \(f\in L^2(\mathbb T;E)\) define
\[
   (\mathcal B_L f)_i=\sqrt{u_i}\left\langle\int q_i f\,dm,v_i\right\rangle ,
\]
with zero for omitted indices. Then
\[
 \boxed{\displaystyle
     \|\mathcal B_L\|_{L^2(E)\to\ell^2}
        \le C_{D,r,C_0}(L^{-1}+L\epsilon_r^2)^{1/8}.}           \tag{GME4}
\]
In particular, along tests with (GME1) uniform and \(\epsilon_r\to0\) for the one fixed \(r<1\),
\[
         \lim_{L\to\infty}\limsup_{\rm tests}
             \sup_{I_i,q_i}\|\mathcal B_L\|=0.                  \tag{GME5}
\]
The limit over tests is taken first. The adjoint estimate for sums of \(\sqrt{u_i}q_i v_i\) has the same norm. The bounds still hold for comparable lengths with constants depending on the comparison bounds, provided the containing dyadic arcs have lengths between \(c L u_i\) and \(C L u_i\) and \(u_i\le |J_i|\).

We prove (GME4) for one grid. Let \(f_J\) be the mean on \(J\). For \(0<\eta\le1\) mark the whole circle and stop from a marked \(J\) at the first proper descendants \(K\) with \(\|f_K-f_J\|>\eta\|f_J\|\). Work to the maximum depth needed for the finite data. Orthogonality of stopped martingale differences gives
\[
   \sum_{J\ {\rm marked}}|J|\|f_J\|^2\le C\eta^{-2}\|f\|_2^2 .
\]
Indeed each new mean is bounded by \((1+\eta^{-1})\) times the jump, and the jump squares weighted by child lengths sum to at most \(\|f\|_2^2\). For the latter inequality one can complete each stopping partition by the remaining intervals at maximum depth, include their nonnegative jump costs and telescope the squared means. Keep the initial mean as a separate term.

On \(J\) let \(K\) be its last marked ancestor, possibly itself. Replacing \(f_J\) by \(f_K\) in the sum of the quadratic forms costs at most \(C\alpha\eta^{-2}\|f\|_2^2\) for the resulting constant parts by (GME3). For the errors use
\(\|f_J-f_K\|\le\eta\|f_K\|\le\eta\inf_J M\|f\|\), where \(M\) is the uncentered arc maximal operator. The trace estimate of (GME3) bounds the summed error squares by \(C D\eta^2\|f\|_2^2\). In detail, for each level bound the sum of traces over intervals with infimum above that level by \(D\) times the lengths of the maximal such intervals. Integrate the levels for the square and apply the scalar \(L^2\) maximal inequality. Therefore
\[
 \sum_J\langle B_J f_J,f_J\rangle
       \le C(\alpha\eta^{-2}+D\eta^2)\|f\|_2^2.                 \tag{GME6}
\]
If \(\alpha\le1\), take \(\eta=\alpha^{1/4}\). For \(\alpha>1\) the same trace argument using \(\|f_J\|\le\inf_J M\|f\|\) suffices.

It remains to estimate the differences of bump averages from \(f_J\). Let \(\Delta_n f\) be the dyadic difference from generation \(n\) to \(n+1\), and \(h(J)\) the generation of \(J\). For \(n=h(J)+k\) with \(k\ge0\), write \(q_{i,n}\) for the function of its generation-\(n\) means on \(J\), when \(J_i=J\). The difference \(q_i-q_{i,n}\) is bounded on \(J\) by \(C C_0 2^{-k}/|J|\), since \(|J|\le6|I_i|\). Integrals against \(\Delta_n f\) on \(J\) annihilate \(q_{i,n}\). By Minkowski and (GME3),
\[
 \begin{split}
 \left(\sum_{i:J_i=J}u_i
   \left|\left\langle\int_J q_i\Delta_n f\,dm,v_i\right\rangle\right|^2
                                               \right)^{1/2}
 &\le \frac{C C_0 2^{-k}}{|J|}
       \int_J\left(\sum_{i:J_i=J}u_i|\langle\Delta_n f,v_i\rangle|^2
                                              \right)^{1/2}dm\\
 &\le C C_0 2^{-k}\sqrt{\alpha}\,\|\Delta_n f\|_{L^2(J)} .
 \end{split}
\]
Summing squares over \(J\) at fixed \(k\) uses each dyadic difference at most once at each point. Sum the norms over \(k\) by the geometric series. This bounds the norm of the difference array by \(C C_0\sqrt{\alpha}\|f\|_2\), using dyadic convergence in \(L^2\). Combine with (GME6) for \(\alpha\le1\). When \(\alpha>1\), use \(\|\int q_i f\,dm\|\le C C_0\inf_{J_i} M\|f\|\) and the trace bound directly. This gives a norm bound \(C_{D,C_0}\alpha^{1/4}\) throughout, proving (GME4) after summing the three grids.

The restriction \(L u_i\le1\) matters. Capping the length by one and retaining all indices with arbitrary probability bumps would fail even for one node at zero and constant \(f=v_i\).

## 3. Gram theorem and one-sided subtraction

Under (GME1)–(GME2), the matrix \(G^{(r)}=(\mathbf1_{\mathcal F_r}(i,j)G_{ij})_{ij}\) satisfies
\[
 \boxed{\displaystyle
     \|G^{(r)}\|_{\ell^2\to\ell^2}
       \le C_{D,r}\left\{ L\epsilon_r^{2/3}
                   +(L^{-1}+L\epsilon_r^2)^{1/8}\right\}
                       \qquad (L\ge2).}                         \tag{GME7}
\]
Consequently \(\epsilon_r\to0\) implies \(\|G^{(r)}\|\to0\), taking limits as in (GME5). For \(0<\epsilon_r\le1/4\), choosing \(L=\epsilon_r^{-1/2}\) gives the bound \(C_{D,r}\epsilon_r^{1/16}\). At \(r=0\) this proves
\[
             \sup_i\sum_{j\ne i}|G_{ij}|^2\longrightarrow0
        \quad\Longrightarrow\quad \|G-I\|\longrightarrow0 .     \tag{GME8}
\]
The reverse implication follows by testing unit coordinate vectors.

Write \(S c=\sum_i c_i k_i v_i\). Then \(G=S^* S\), and \(\|S\|\le C\sqrt D\). Indeed
\(\|S^* f\|^2\le\sum_i u_i\|f(b_i)\|^2\). The Poisson estimate gives \(\|f(b_i)\|\le C\inf_{Q_i}M\|f\|\) on the arc \(Q_i\) of length \(u_i\) centered at \(\theta_i\), by concentric doublings. At each level the arcs with this infimum above the level lie in the open maximal superlevel set. Each associated node is in the tent over one component of that set. Use (GME1), integrate the levels for the square and apply the scalar maximal theorem. This proves the claimed bound by duality.

For \(L u_i\le1\) choose \(I_i\) of length \(L u_i\) centered at \(\theta_i\) and a smooth scaled bump as in §2, also with \(\|q_i''\|_\infty\le C/|I_i|^3\) for an absolute constant. Use
\[
             G=\mathcal B_L S+R .
\]
The term \(\mathcal B_L S\) is bounded in norm by \(C_{D,r}(L^{-1}+L\epsilon_r^2)^{1/8}\). Retaining only \(\mathcal F_r\) costs a bounded factor here. By §1 the complement has at most \(C_{D,r}\) entries per row and column. On this complement apply the Schur bound using the operator norm as the entrywise bound, then subtract.

For \(s_{ij}=\max(u_i,u_j)\), \(d_{ij}=d(\theta_i,\theta_j)\), the remainder has the pointwise bound
\[
 |R_{ij}|\le CL\sqrt{u_i u_j}\,
          \frac{s_{ij}}{(s_{ij}+d_{ij})^2}
                     |\langle v_j,v_i\rangle| .                 \tag{GME9}
\]
In a retained bump row, compare \((1-\bar b_j b_i)^{-1}\) with the \(q_i\)-average of \((1-\bar b_j t)^{-1}\) on the circle. If \(d_{ij}+u_j\ge C'|I_i|\) for a sufficiently large absolute \(C'\), both denominators are comparable to \(s_{ij}+d_{ij}\) on the support. The difference is bounded by \(C|I_i|/(s_{ij}+d_{ij})^2\), using \(|t-b_i|\le C|I_i|\). Otherwise \(s_{ij}+d_{ij}\le C''|I_i|\). The averaged term has norm at most \(C/|I_i|\), by expansion in powers of \(t\) and \(\sum_{n\ge0}|\widehat q_i(-n)|\le C/|I_i|\). The latter bound follows from \(|\widehat q_i(n)|\le1\) and two integrations by parts giving \(C/(|n||I_i|)^2\) for \(n\ne0\). Thus the difference is at most \(C/(s_{ij}+d_{ij})\), enough for (GME9) in this case. In an omitted row \(L u_i>1\), the original kernel alone satisfies (GME9), since \(s_{ij}+d_{ij}\le2L s_{ij}\).

## 4. Summing the remainder

Use the measure \(\nu\) giving index \(j\) mass \(u_j\), and define
\[
  \mathcal M_\nu h(i)=\sup_{Q:\ i\in T(Q)}
                       \frac1{|Q|}\sum_{j\in T(Q)}u_j |h_j|.
\]
This operator is bounded on \(L^{4/3}(\nu)\), with a constant depending only on \(D\). For a superlevel set at height \(\lambda>0\) take one witnessing arc per index there. Greedily select disjoint arcs in decreasing length. Each omitted arc lies in a triple of a selected arc at least as long, with the enlargement capped by the circle. Thus its tent is contained in the enlarged tent. By (GME1) the mass of the superlevel set is at most \(3D\) times the sum of selected lengths, at most \(3D\|h\|_{L^1(\nu)}/\lambda\). The \(L^\infty\) bound is \(D\). For the strong bound one may apply the weak estimate to the part with \(|h|>\lambda/(2D)\) at height \(\lambda/2\), then integrate the levels for exponent \(4/3\).

The majorant in (GME9) restricted to \(\mathcal F_r\) is symmetric. Bound the part with \(u_j\le u_i\), then transpose. Let \(a_j=|c_j|/\sqrt{u_j}\) for the coefficient vector \(c\). For \(k\ge0\) use the index set
\[
   E_{ik}=\{j:(i,j)\in\mathcal F_r,\ u_j\le u_i,\
                                       d_{ij}\le 2^k u_i\}.
\]
The normalized kernel formula gives
\[
 \sum_{j\in E_{ik}}\frac{u_j}{u_i}|\langle v_j,v_i\rangle|^3
      \le C 2^{2k}\epsilon_r^2 ,
 \qquad
 \sum_{j\in E_{ik}}\frac{u_j}{u_i}|a_j|^{3/2}
      \le C 2^k\mathcal M_\nu(|a|^{3/2})(i).
\]
For the first use \(|\langle v_j,v_i\rangle|\le1\) and
\(|1-\bar b_j b_i|\le C 2^k u_i\). For the second use an arc centered at \(\theta_i\) of length \(\min(1, 2^{k+2}u_i)\). Hölder gives
\[
 \sum_{j\in E_{ik}}\sqrt{u_j/u_i}\,|c_j|\,|\langle v_j,v_i\rangle|
 \le C\sqrt{u_i}(2^{2k}\epsilon_r^2)^{1/3}
                    (2^k\mathcal M_\nu(|a|^{3/2})(i))^{2/3}.
\]
On \(E_{i0}\) and the successive shells \(E_{ik}\setminus E_{i,k-1}\) the extra multiplier in (GME9) is at most \(C L2^{-2k}\). Summing costs the geometric series \(\sum_{k\ge0}2^{-2k/3}\). Take the \(\ell^2\) norm on the output and use
\[
  \sum_i u_i[\mathcal M_\nu(|a|^{3/2})(i)]^{4/3}
            \le C_D\sum_i u_i |a_i|^2=C_D\|c\|_2^2 .
\]
Thus the restricted remainder has norm at most \(C_D L\epsilon_r^{2/3}\), including its other half by transposition of the majorant. With §3 this proves (GME7).

## 5. Checks and scope

All estimates are uniform over finite lists. Countable lists follow on finite submatrices by testing finitely supported coefficients and then extending by density. No positive lower bound on distances is used. The far-pair hypothesis with \(r>0\) only controls the indicated portion of the matrix. Two identical points with equal directions have \(\epsilon_r=0\) for \(r>0\) and \(\|G-I\|=1\). Even forbidding repeated points, take two distinct nodes converging to zero with a common direction.

Even with fixed scalar packing, entrywise smallness off the diagonal is insufficient. For an integer \(n\ge2\) take the origin and \(n\) circles indexed by \(k=1,\ldots,n\). On circle \(k\) take \(n^{2k-1}\) equally spaced points with \(u=n^{-2k}\). All directions are the same. The contribution to (GME1) from this circle, when \(u\le |Q|\), is at most \(|Q|/n+2n^{-2k}\). Summing the geometric tail and allowing for the origin gives a uniform \(D\). Distinct points on one circle give Gram entries bounded by \(C/n\) by the angular spacing, and different circles or the origin give the same bound by the ratio of the depths. Yet the off-diagonal sum of squares on the origin row is exactly \(\sum_{k=1}^n n^{2k-1}n^{-2k}=1\). For any fixed \(r<1\) these pairs all lie in \(\mathcal F_r\) eventually.

For [R334](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md), (GME7) can be used if one has (GME1) and a uniform vanishing **sum of squares per row** over the prescribed pairs for the coefficient directions in question. The weighted packing with arbitrarily small coefficients in (DP4) alone does not imply (GME1). These hypotheses require a separate argument in an application. No reduction of the whole singular space, strictness estimate or unrestricted approximation is claimed here.
