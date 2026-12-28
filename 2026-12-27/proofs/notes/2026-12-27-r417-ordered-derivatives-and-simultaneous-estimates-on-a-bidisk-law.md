# R417. Ordered derivatives and simultaneous estimates on a bidisk law

27 December 2026. Endpoint. Working proof. We use a finite triangular system of equations on the original bidisk. It has ordered tensor slots. We prove exact formulas for the adjoints of all powers of the parent at a single probability, and projection decay for the **entire** normalized minimizing array at a selected scale. The row length and the gap of the parent stay fixed. The number of slots in the constraints increases. No uniform bound for the cost of the first inverse is obtained.

## 1. The system

Write \(A=A(\mathbb D^2)\). Take an algebra row \(F\) of length \(m\), with \(0<\delta\le |F|\le1\) on the closed bidisk. Use \(E_l=(\mathbb C^m)^{\otimes l}\) in ordered Euclidean coordinates, \(E_0=\mathbb C\), and let \(M_n\) be the infimum algebra inverse cost of \(F^{\otimes n}\), \(M=M_1\). Contraction \(F\) acts on the leftmost slot.

For an integer \(k\ge1\) and \(0<s<1\) let \(L=L_k(s)\) be the infimum uniform Euclidean norm of the whole array \(Y=(Y_0,\ldots,Y_k)\), \(Y_l\in A\otimes E_{l+1}\), subject to
\[
              F Y_0=1,\qquad F Y_l=sY_{l-1}\quad(1\le l\le k).
\]
This is [R415](2026-12-27-r415-one-derivative-on-the-base-bidisk.md) at \(k=1\). We do not impose symmetry. For \(1\le n\le k+1\),
\[
      s^{n-1} M_n\le L\le (1-s^2)^{-1/2} M_{k+1}.                \tag{ORD1}
\]
Use \(Y_{n-1}/s^{n-1}\) as a tensor inverse, and in the other direction contract the first \(k-l\) slots of one \((k+1)\)-slot inverse and multiply by \(s^l\) at level \(l\). The array norm is the Euclidean direct sum, both here and below.

As in R415 §1, separate continuous majorants on the torus of \(\sum |Y_l|^2\) from functions strictly below \(L^2\) to obtain a probability \(\mu\) realizing the full cost in second norm. For any such law define \(X=\overline A^{L^2(\mu)}\), \(P=P_X,\ J u=P\bar u,\ T=M_F^*\), extended entrywise so \(T\) prepends one slot. Its \(n\)-fold iteration \(T^n\) is the adjoint of multiplication by \(F^{\otimes n}\), with norm at most one. Set \(\lambda=L^{-1}\). The normalized minimum \(G\) satisfies
\[
        F G_0=\lambda,\quad F G_l=s G_{l-1},\quad
                    \sum_{l=0}^k |G_l|^2=1\quad\mu\text{-a.e.}    \tag{ORD2}
\]
To pass to \(X\) correct approximating algebra arrays successively from \(0\) up to \(k\), using a single fixed algebra inverse. All errors go to zero at this fixed finite system. Normalized uniform near-minimizers converge in second norm by orthogonal minimization, so the pointwise square sum is at most one and has integral one.

The function \(\log L_k(s)\) is nondecreasing and \(k\)-Lipschitz as a function of \(\log s\), by multiplying level \(l\) by the \(l\)-th power of the ratio. Wherever it is differentiable,
\[
          d=\frac{d\log L_k(s)}{d\log s}
                      =\sum_{l=0}^k l\|G_l\|_2^2                 \tag{ORD3}
\]
on every attaining law. Indeed the second norm minimum on a fixed law touches from below. In fixed coordinates \(s^{-l}Y_l\) the feasible set is fixed and the quadratic weights are \(s^{2l}\). For positive \(s\) the minimizer varies continuously by equivalence of nearby norms and orthogonal minimization: minimizers for nearby parameters are norm bounded and form a minimizing family for the limiting weights. Testing each minimizer at the other parameter proves the derivative formula, which transfers at a contact point of differentiability.

## 2. The adjoint formulas and the last level

Let \(\mathcal B\) be the bounded linear map with components \(F Y_l-sY_{l-1}\) and \(Y_{-1}=0\). It is onto the second norm array space of levels \(0,\ldots,k\) with values in \(E_l\), by the same successive solution. Put \(e=(1,0,\ldots,0)\) and \(Z=\lambda^2(\mathcal B\mathcal B^*)^{-1}e\). Then
\[
         Z_0=1,\qquad T Z_l=\lambda G_l+s Z_{l+1}
                   \quad(0\le l\le k),\qquad Z_{k+1}=0 .          \tag{ORD4}
\]
Indeed \(\mathcal B^* Z=\lambda G\) by the minimum property. The compression of \((\mathcal B\mathcal B^*)^{-1}\) to level zero is at most \(L^2 I\) by multiplying uniform near-minimizers by a scalar second norm input. Equality holds on \(1\), giving \(Z_0=1\).

For \(a\) valued in \(E_h\) and \(b\) in \(E_{h+j}\) let \([a^* b]\) contract the first \(h\) slots of \(b\) against \(\bar a\). Then
\[
 \begin{split}
  Z_j&=P\sum_{l=0}^{k-j}[G_l^*G_{l+j}],\\
  \|Z_j\|_2^2&\le\int e_j\,d\mu,\qquad
             e_j=\sum_{l=j}^k |G_l|^2,\qquad
             \int e_j\,d\mu\le d/j\quad(1\le j\le k).              \tag{ORD5}
 \end{split}
\]
In this and subsequent estimates define \(d\) by the sum in (ORD3) even without differentiability. To prove the formula start with \(\lambda Z_j=M_{G_0}^*T Z_j\), acting on the first slot and leaving \(j\) slots. Substitute (ORD4) and replace \(s M_{G_0}^*\) on the next term by \(M_{G_1}^*T\), since \(F G_1=sG_0\). Iterating gives exactly the displayed formula, with no term beyond \(G_k\). The adjoints here are compressions since the bounded entries of \(G\) in \(X\) are multipliers. Cauchy–Schwarz and (ORD2) bound the squared length before compression by \(e_j\).

Write \(Z_j=0\) for \(j>k\). Iterating (ORD4) gives, for **all** \(n\ge1\),
\[
    T^n1=\lambda\sum_{i=0}^{\min(k,n-1)}
                  s^i T^{n-1-i}G_i+s^n Z_n.                       \tag{ORD6}
\]
Consequently for \(1\le j\le k\),
\[
 \begin{split}
    s^{-j}\|T^j1\|&\le
                \lambda s^{-j}/(1-s)+\sqrt{d/j},\\
    \boxed{\quad\sum_{l=0}^k\|J G_l\|^2
          \le \left(\lambda s^{-j}/(1-s)+\sqrt{d/j}\right)^2
                                     +\frac{d}{k-j+1} .\quad}     \tag{ORD7}
 \end{split}
\]
For \(l\le k-j\), use \(F^{\otimes j}G_{l+j}=s^j G_l\) on the first \(j\) slots. Thus \(s^j JG_l\) is the compression of contraction of \(T^j1\) against \(\overline{G_{l+j}}\), leaving \(l+1\) slots. Summing the squared bounds uses \(\sum_l |G_{l+j}|^2\le1\) **pointwise**. The rest of the sum uses the integral tail in (ORD5). In particular there is no multiplicative loss in the number of words or levels.

## 3. Symmetry after applying the adjoints

The left side of (ORD6) is symmetric. Symmetrize the right side by orthogonal projection. For \(h=i+1\le n\), the term \(T^{n-h} G_i\) is the analytic compression of \(\bar F^{\otimes(n-h)}\otimes G_i\), identifying the transposed conjugate row with a column. Resolve the last \(h\) slots along \(e=F^*/|F|\) and perpendicular to it. The component of \(G_i\) with no perpendicular slots is \(s^i\lambda |F|^{-h} e^{\otimes h}\) by (ORD2). On components with \(l\ge1\) perpendicular slots the norm of symmetrizing after prepending \(n-h\) copies of \(e\) is at most
\(\sqrt{\binom hl/\binom nl}\le\sqrt{h/n}\).
Indeed test against unit symmetric tensors in that component. The fraction of their squared mass with all \(l\) perpendicular positions among the last \(h\) is the indicated ratio, by exchangeability of positions. The components remain orthogonal. See also [R410 (TCR5)](2026-12-27-r410-tensor-costs-and-the-range-of-the-pair-trace.md) for the adjoint pointwise calculation.

For \(s\le\min(1/2,\sqrt{\delta/2})\) this gives
\[
 \boxed{\quad
 \frac1{M_n}\ \le\ \|T^n1\|\ \le\
   \frac{\lambda}{\sqrt n}(\|G_0\|_2+C s)
         +\frac{2\lambda^2}{\delta}
         +s^n\|Z_n\|_2\qquad(n\ge1). \quad}                      \tag{ORD8}
\]
Here the longitudinal sum is bounded by
\(\lambda^2\sum_{i\ge0}s^{2i}\delta^{-i-1}\), using \(|F|^{n-h}\le1\). The other positive-index sum uses \(\sum_{i\ge1}\sqrt{i+1}s^i\le Cs\). For the lower bound test \(T^n1\) against an algebra inverse. Thus the same probability gives the factor \(1/\sqrt n\) in a simultaneous adjoint bound at every order above \(k\), with the displayed absolute second-order term.

## 4. Selection with an explicit rate

Under failure at fixed \(m,\delta_0\), take the bidisk sequence of [R409 §5](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md) with gap \(\delta=\delta_0/2\) on a tail. Put \(k=\lfloor\sqrt{\log M}\rfloor\). The bound (HST9) gives \(\log M_{k+1}\le(2m-3+o(1))\log M\). For \(2/k\le a\le 1/4\) take \(s=M^{-a}\) so \(s\to0\) uniformly. Integrating (ORD3) and using (ORD1) gives
\[
       \int_{2/k}^{1/4} a\, d(M^{-a})\,\frac{da}{a}
                          \le 2m-4+o(1).
\]
Choose a differentiability point with \(a d\le C_m/\log k\) and set \(j=\lfloor1/(2a)\rfloor\). Then \(j\le k/4,\ j\ge1/(4a)\), \(\lambda s^{-j}\le M^{-1/2}\). Thus at the selected scale, on every attaining law,
\[
   \boxed{\quad
      \sum_{l=0}^k\|J G_l\|^2+
       s^{-2j}\|T^j1\|^2=O_{m,\delta_0}(1/\log\log M).
           \quad}                                                 \tag{ORD9}
\]
In particular \(\|J(G^{\otimes h})\|^2\) has this upper bound simultaneously for all integers \(h\ge1\) by commutation of the entrywise adjoints and the contractive row \(G^t\). The first projection here includes all levels. They have total squared norm one. Also \(\sum_l\|F G_l\|^2\le \lambda^2+s^2\), with the row acting on the first slot at each level.

## 5. Simultaneous logarithmic optimality at growing orders

There is another selection, without an asserted rate in (ORD9). Take the subsequence and \(A_\infty\) of [R413 (PEX1)](2026-12-27-r413-two-exponents-and-a-fixed-tensor-replacement.md). Let \(H=2m-3\). By diagonal selection take integers \(k\to\infty,\ k\le\sqrt{\log M}\) with
\[
               \log M_{2k}/\log M\le A_\infty+o(1).
\]
Indeed at each fixed \(k\) wait for the bound with error \(1/k\) on the tail, as well as the stated size constraint. For
\(4H/k\le a\le 8H/k,\ s=M^{-a}\), (ORD1) gives **uniformly**
\[
                     \log L_k(s)/\log M=A_\infty+o(1).
\]
For the lower bound first fix \(n\), use \(s^{n-1} M_n\), take the lower limit and then increase \(n\). Integrate (ORD3) on this interval as above to find a differentiability point with \(d=o(k)\). At \(j=\lfloor k/(16H)\rfloor\), (ORD7) gives the vanishing in (ORD9) with right side \(o(1)\). Meanwhile \(\sqrt n\, s^n/\lambda=o(1)\) uniformly for \(k/2\le n\le 2k\), since \(s^n\le M^{-2H}\). Thus on a **single** bidisk law
\[
 \begin{gathered}
     M_n^{-1}\le\|T^n1\|\le
          (\|G_0\|_2+o(1))\lambda/\sqrt n,\qquad
     \frac{-\log\|T^n1\|}{\log M}
       =\frac{\log M_n}{\log M}+o(1)=A_\infty+o(1)
                  \quad(k/2\le n\le2k).                           \tag{ORD10}
 \end{gathered}
\]
Use (ORD8), \(M_n\le M_{2k}\), and \(A_\infty\ge1\). The upper bound involving \(\|G_0\|\) is additive inside the parentheses.

The selected laws need not attain the cost for \(F\) alone. In (ORD4), \(T1=\lambda G_0+s Z_1\), and \(d=o(k)\) gives no useful smallness for \(Z_1\) on the scale \(1/(sM)\). In particular (ORD10) does not say that an original minimum repeats with a factor \(M^{-1}\) at each step. The normalized array can carry most mass at nonzero levels. A next test is to change the ratios between the levels and analyze the simultaneous near-minimum conditions for the block operator and its translates. The first unproved comparison for the original law remains relative control at level zero.
