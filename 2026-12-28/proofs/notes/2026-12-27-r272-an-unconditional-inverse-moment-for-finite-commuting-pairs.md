# R272. An unconditional inverse moment for finite commuting pairs

27 December 2026, endpoint. Working proof. The argument retains only a fixed, possibly large, dilation of the singular threshold, and gives one strictly positive exponent without assuming \(S_z\le1\). It uses the isometric dilation and triangular calculation of [R270](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md), with a logarithmic trace in place of the cubic one.

## 1. Statement

Fix \(m,\delta\) and let \(F\in A(\mathbb D^2)^{1\times m}\) with \(\delta\le |F|\le1\) throughout the closed bidisk. For **every** commuting pair of contractions \(S_1,S_2\) on a nonzero finite-dimensional space \(X\), put
\[
 R=F(S_1,S_2),\qquad A=RR^*,\qquad d(h)={\rm rank}\,\mathbf1_{[0,h^2]}(A).
\]
There exist \(\Lambda>1,\ c>0,\ h_0>0\), depending only on \(m,\delta\), such that
\[
                d(\Lambda h)\ge(1+c)d(h)
                      \qquad (0<h<h_0).                        \tag{OT1}
\]
Consequently there exist \(p>0,\ C<\infty\) depending only on these parameters such that
\[
                      {\rm tr}\, A^{-p}\le C\dim X.             \tag{OT2}
\]
In particular the weight in the semigroup tests need not satisfy a moment or size condition. This estimate permits growth of the inverse operator norm with dimension.

## 2. The only power estimate used

There is \(M=M(m,\delta)\ge2\) such that for every \(i\ge1\)
\[
              z^i=FG_i+z^{2i} b_i,\qquad
                 \|G_i\|_\infty,\|b_i\|_\infty\le M.           \tag{OT3}
\]
This is the fixed ratio case of [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). We include a direct proof to separate it from sharp residual and logarithmic estimates.

On the open \(z\)-disk choose a smooth column \(V(z)\) valued in the disk algebra in \(w\) with \(FV=1\) and
\[
                 |V|\le C,\qquad |\bar\partial V|\le C/(1-|z|)
\]
in that algebra norm. Indeed the ordinary disk corona bound on a slice gives disk algebra inverses of uniformly bounded norm by dilation and division by the resulting scalar product. On a disk about the slice center \(u\) of radius \(c(1-|u|)\) the frozen solution can be divided by its pairing with \(F\), with uniform bounds by Cauchy's estimate for \(F\) and small fixed \(c\). Blend these holomorphic solutions by a smooth partition. For example take a maximal disjoint family of disks of radii \(c(1-|u|)/10\). The fourfold enlargements cover by comparability of radii at contact. The eightfold enlargements have bounded overlap by area comparison. Normalize bumps supported on those enlargements and equal to one on the fourfold ones, with gradient bounded by a constant times the reciprocal radius. This proves the two bounds.

On \(|z|<r_i=1-1/(2i)\) solve
\[
         \bar\partial U_{jk}
           = z^i (V_j\bar\partial V_k-V_k\bar\partial V_j)
\]
by integrating the right side at \(\xi\) against
\[
              \frac{1-|\xi|^2}{(1-\bar\xi z)(z-\xi)}\,dA_0(\xi)
\]
on this disk, with area divided by \(\pi\). The holomorphic correction to the Cauchy kernel preserves its distributional derivative.

The solution is bounded uniformly in \(i\). On \(s\le 1-|\xi|<2s\) the integral of the absolute kernel is \(O(s)\). Within distance \(s\) of \(z\), use \(2/|z-\xi|\). Outside use \(4s/|z-\xi|^2\) and the area bound \(C s R\) in a disk of radius \(R\ge s\) intersected with the shell, by circular arc length and radial integration. Sum the dyadic distances. The right side is bounded by \(C e^{-i s}/s\). Summing over \(s=2^j/(2i)\le1\) proves the assertion. All integrations are valid in the disk algebra norm.

Consequently
\[
                  Y_k=z^i V_k-\sum_j F_j U_{jk}
\]
is holomorphic in \(z\), uniformly bounded there in the disk algebra norm, and \(FY=z^i\), by skew symmetry and \(F\bar\partial V=0\). To recover a bounded algebra column on the full disk, take the Taylor coefficients of \(Y(s_i z)\) with \(s_i=1-3/(4i)<r_i\), using the multiplier \(\chi(k/i)s_i^{-k}\), where \(\chi\) is smooth, compactly supported and one on \([0,2]\). Its convolution kernels have uniformly bounded first norm because the real symbols \(\chi(t)\exp(-it\log s_i)\) (here \(i\) denotes the positive integer) have common support and bounded first two derivatives. Explicitly bound the Fourier sum by \(C i\) and, by two summations by parts, by \(C/(i|1-e^{\mathrm i\theta}|^2)\), then integrate. This gives a polynomial column \(G_i\) in \(z\) agreeing with \(Y\) below degree \(2i\). The residual divided by \(z^{2i}\) is analytic and uniformly bounded by its boundary values. This proves (OT3).

## 3. An oblique cut

Use the isometries \(V_1,V_2\) from R270 §3 on their dilation space, and first suppose \(\|S_1\|<1\). Set \(E_i=V_1^i V_1^{*i}\), \(D_i=E_i-E_{i+1}\). Use the mutually orthogonal projections
\[
     P=\mathbf1_{[0,h^2]}(A),\qquad
     B=\mathbf1_{(h^2,\Lambda^2 h^2]}(A),\qquad Q=I-P-B
\]
on the dilation, extending \(P,B\) by zero. Assume \(d={\rm rank}\,P>0\). Write
\[
       C_i=P E_iP|_{PX},\qquad H_i=P D_iP|_{PX}=C_i-C_{i+1}.
\]
Thus \(C_0=I,\ C_i\downarrow0\), using the strict contraction on \(X\).

For \(i\ge1\), take \(T_i=M_{z^i b_i}^*|_X\), and \(T_0=I\) on \(X\). For \(x\in PX\), the following hold simultaneously:
\[
 \|T_i x\|\le M\|E_i x\|,\qquad
 \|E_i(T_i-I)x\|\le Mh\|x\|,\qquad
 \|Q T_i x\|\le (M/\Lambda)\|x\|.                              \tag{OT4}
\]
The first estimate uses the right factor \(V_1^{*i}\) in the adjoint. The second applies (OT3) in adjoint form. The third uses \(T_i x\in X\) and \(\|R^*T_i x\|\le M\|R^*x\|\) by commutation. For \(i=0\) the estimates are immediate.

Pair \(T_i x\) with \(E_i x\) and insert \(P+B+Q\) between them. By (OT4), after division by \(\|E_i x\|\) when nonzero,
\[
 \|E_i x\|\le M(\|C_i x\|+\|B E_i x\|+(h+1/\Lambda)\|x\|).
\]
Thus on \(PX\) one has
\[
       P E_i B E_iP \ \ge\ \frac{C_i}{3M^2}-C_i^2-
                                    (h+1/\Lambda)^2 I.         \tag{OT5}
\]
We also have
\[
                  C_i\le 2M^2(C_{i+1}+h^2 I).                 \tag{OT6}
\]
For \(i\ge1\), apply (OT3) to estimate \(\|V_1^{*i}x\|\) by \(Mh\|x\|+M\|V_1^{*2i}x\|\), and use \(2i\ge i+1\). At zero, solve \(1=FG+zb\) using a frozen inverse at zero and division of the residual by \(z\), enlarging \(M\) at the outset.

## 4. Logarithmic trace

Fix \(0<a<1\) and assume \(h^2\le a\). Write \(W_i=(C_i+a I)^{-1}\) and \(\gamma=1/(2M^2+1)\). Then
\[
 \sum_i {\rm tr}\,H_i W_i\ge \gamma d\log((1+a)/a),\qquad
 \sum_i {\rm tr}\,H_i W_i^2\le d/a.                             \tag{OT7}
\]
Indeed \(C_{i+1}+aI\ge\gamma(C_i+a I)\) by (OT6). On the line \(C_i-t H_i+a I\) the inverse is bounded by \(\gamma^{-1}W_i\), so the drop in log determinant is at most \(\gamma^{-1}{\rm tr}\,H_i W_i\) by differentiation and integration over \(0\le t\le1\).

For the second estimate use \(W_{i+1}-W_i\ge W_i H_i W_i\), by conjugating the inequality \((I-Y)^{-1}\ge I+Y\) for \(0\le Y<I\). Telescope both inequalities, retaining \(W_\infty=a^{-1}I\).

Multiply (OT5) on both sides by \(W_i\), pair with \(H_i\) by trace, and sum. Since \(C_i W_i^2=W_i-a W_i^2,\ C_i^2 W_i^2\le I\), we get
\[
  \sum_i\|D_i P W_i P E_i B\|_{\rm HS}^2
     \ge d\left(\frac{\gamma\log((1+a)/a)-1}{3M^2}
                     -1-\frac{(h+1/\Lambda)^2}{a}\right).      \tag{OT8}
\]
Choose \(a\) so small that the fraction with denominator \(3M^2\) is at least 4. Next take \(\Lambda\ge2/\sqrt a\) and \(h_0=\sqrt a/2\). For \(h<h_0\) the bracket is at least 2.

## 5. A rank upper bound for the same sum

Let \(W(t)\) be a real polynomial approximating \((t+a)^{-1}\) on \([0,1]\) to uniform error at most \(1/4\). The error after substitution for \(W_i\) in (OT8) has squared Hilbert–Schmidt norms summing to at most \(d/16\), by \(\sum_i\|D_iP\|_{\rm HS}^2=d\). Hence the new sum is at least \(d\) by the triangle inequality.

Write \(\|Y\|_4^4={\rm tr}(YY^*)^2\) for the Schatten fourth norm to the fourth power. For any finite-rank \(Y\), let
\[
      U_n(Y)=\sum_{i<n}D_i Y E_i,\qquad
                 \|U_n(Y)\|_4\le\sqrt2\|Y\|_4.                 \tag{OT9}
\]
In fact for \(T=U_n(Y)\) the \(i,j\) block of \(TT^*\) for \(i\ge j\) is \(D_i Y E_i Y^* D_j\), also the block of \(T Y^*\). Thus \(\|TT^*\|_{\rm HS}^2\le2\|TY^*\|_{\rm HS}^2\le2\|T\|_4^2\|Y\|_4^2\) by trace Cauchy–Schwarz.

Set \(T_0'=U_n(P)\) and \(T_{k+1}'=U_n(T_k'P)\). Their \(i\)-th rows for \(i<n\) are exactly \(D_i P C_i^k P E_i\), by induction interpreting \(C_i^0\) as the identity on \(PX\). Their fourth norms are at most \(2^{(k+1)/2}d^{1/4}\). For \(W(t)=\sum_k w_k t^k\), set \(T'=\sum_k w_k T'_k\), \(L=\sum_k |w_k|2^{(k+1)/2}\). Then
\[
   \sum_{i<n}\|D_i P W(C_i)P E_i B\|_{\rm HS}^2
        =\|T'B\|_{\rm HS}^2
        \le L^2\sqrt{d\,{\rm rank}\,B}.
\]
The last step uses Cauchy–Schwarz for the trace of \(B(T')^*T'\). Let \(n\to\infty\). This proves \({\rm rank}\,B\ge L^{-4}d\).

## 6. Consequences and limitation

We have proved (OT1) with \(c=L^{-4}\) for strict first contraction. The passage from \(t S_1\) to \(S_1\) at a closed threshold is exactly R270 §5. For any \(0<p<\log(1+c)/(2\log\Lambda)\), iterate at thresholds \(\Lambda^{-j}h_0\) to get
\[
  d(\Lambda^{-j}h_0)\le(1+c)^{-j}\dim X.
\]
Summing geometric intervals gives (OT2) with, for example,
\[
        C=h_0^{-2p}\left(1+
               \frac{\Lambda^{2p}}{1-\Lambda^{2p}/(1+c)}\right).
\]
In particular, in every finite commuting-contraction test there is a right inverse \(R^*A^{-1}\) with the average of the \(2p\)-th powers of its singular values bounded by \(C\). No averaging over the parent or the representation occurs here.

The proof does not bound a prescribed diagonal entry of \(A^{-p}\), including the entry at the vector of the polynomial law in the semigroup. It gives no uniform operator bound. Increasing the dimension may put one bad direction in a negligible part of the normalized trace, as in the unresolved issue after (TR2). A possible next question is whether a localized version can weight the trace by the spectral mass of one cyclic vector while retaining the upper bound in (OT9).
