# R350. Analytic weights for many radial bands

27 December 2026, endpoint. Unconditional working proof. A finite discrete Hilbert transform improves the one-coordinate lower bound from order \(k^{-1}\) to \(k^{-1+\eta}\) for some \(\eta=\eta(m,\delta)>0\). The exponent here may be very small. The hypothesis \(S_z\le1\) in [R348](2026-12-27-r348-mixed-inverses-on-arbitrarily-placed-radial-bands.md) allows a stronger exponent. Section 5 gives a limitation on reaching the square root by analytic weights on a polydisk of independent scalar inputs.

## 1. Statement

Fix \(m\ge1,\ 0<\delta<1\). Write \(A=A(\mathbb D^2)\) and use Euclidean vector norms and induced matrix norms. Take \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) throughout the **closed bidisk**. Let
\[
  1\ge t_1\ge\cdots\ge t_k>0,\qquad
  E=\{z\in\overline{\mathbb D}:t_i/2\le1-|z|\le 2t_i
                                     \text{ for some }i\}.
\]
There is \(1/2<\gamma<1\), depending only on \(m,\delta\), with the following property. For any \(D>0\) there are positive integers \(n_j\) and algebra columns \(U,V_j\), \(1\le j\le k\), such that
\[
 \begin{split}
  G&=U+\sum_{j=1}^k \bar z^{n_j} V_j,\qquad
      \sup_{E\times\overline{\mathbb D}} |1-FG|\le(2k)^{-D},\\
  \|U\|_\infty&\le C_D k^\gamma\log(2k),\qquad
  \sup_{\overline{\mathbb D}^2}
           \left(\sum_j |V_j|^2\right)^{1/2}
                       \le C_D k^{\gamma-1/2}\log(2k).
 \end{split}                                                     \tag{HBI1}
\]
The constants \(C_D\) also depend on \(m,\delta\). Repetitions of powers are allowed. There is no restriction on the ratios of the widths.

Consequently for **any** probability \(\nu\) on \(E\times\overline{\mathbb D}\),
\[
 \boxed{\quad
 \sup_{H,b}\left|\int F(z,w)H(z,w)\overline{b(z)}\,d\nu\right|
       \ge \frac{c k^{-\gamma}}{\log(2k)}
       \ge c' k^{-1+\eta},\qquad \eta=(1-\gamma)/2 .
 \quad}                                                         \tag{HBI2}
\]
Here \(H\) is an algebra matrix with \(m\) output rows, and \(b\) a disk algebra column of any finite compatible size, both contractions in supremum norm. Indeed take \(D=1\). Before normalization use
\[
     H=[\,U,\sqrt k V_1,\ldots,\sqrt k V_k\,],\qquad
     b=(1,z^{n_1}/\sqrt k,\ldots,z^{n_k}/\sqrt k)^t .
\]
Then \(\|b\|_\infty\le\sqrt2\), and the Hilbert–Schmidt bound from (HBI1) suffices for \(H\). The mean real part before normalization is at least \(1/2\). This proves (HBI2), including the case of \(k\) interior radii by taking \(t_j=1-r_j\). The same lower bound holds for [R347 (ICT1)](2026-12-27-r347-a-mixed-test-on-interior-circles.md) by taking the second column constant.

## 2. Ordered cuts and a bounded analytic correction

The only input on the parent we need is [R272 (OT3)](2026-12-27-r272-an-unconditional-inverse-moment-for-finite-commuting-pairs.md), with its proof from bounded disk corona lifts, and the elementary doubling argument of [R276 §2](2026-12-27-r276-quantitative-cuts-and-stretched-exponential-traces.md). In detail there is \(M\ge2\) fixed by \(m,\delta\) such that for each integer \(B\ge1\) and \(n\ge1\) one can choose
\[
  q\in z^{Bn}A,\quad z^n(1-q)=FJ,\quad
      \|q\|_\infty\le M,\qquad \|J\|_\infty\le C\log(2+B).
                                                                    \tag{HBI3}
\]
At \(n=0\) require \(q\in z^BA,\ 1-q=FJ\), with the same estimates. To verify the constants, use \(P_a=z^a b_a\), \(z^a(1-P_a)=F X_a\) with \(\|b_a\|_\infty,\|X_a\|_\infty\le M\) from (OT3) for \(a\ge1\), and take \(P_0=b_0=1,\ X_0=0\). For \(a<b\le2a\), write \(z^a=FY+z^b Z\) using \(Y=X_a,\ Z=z^{2a-b}b_a\). For \(a=0,\ b=1\) use the disk solution at zero and divide its residual by \(z\), increasing \(M\) once. Then
\[
 P_a(1-P_b)= F b_a [Y(1-P_b)+Z X_b],\qquad
 P_b(1-P_a)=F z^{b-a} b_b X_a .
\]
Subtract and sum from \(n\) to \(v=(B+1)n\) by doubling, truncating the last step. At zero start with the step \(0,1\) and end at \(v=B\). This gives \(P_n-P_v=F W\) at cost \(C\log(2+B)\). Take \(q=P_v,\ J=X_n+z^n W\). In particular the bound \(M\) does not increase with \(B\).

Let \(0=n_0\le n_1\le\cdots\le n_k\) with \(n_j>0\) for \(j\ge1\). Fix the choices \(q_j,J_j\) from (HBI3) and append \(q_{k+1}=0\). They obey
\[
   q_b(1-q_a)=F W_{ab},\qquad
   \|W_{ab}\|_\infty\le C\log(2+B)\qquad(0\le a\le b\le k+1).
                                                                    \tag{HBI4}
\]
For \(b\le k\) the column is \((q_b/z^{n_a})J_a\) by divisibility and the torus norm. For \(b=k+1\) use zero. Equal indices are included. The formula permits selecting any nondecreasing sublist with repetitions, including a list padded by copies of an endpoint.

## 3. A simultaneous split into many children

Fix \(N\ge4\) and any such ordered list \(p_0,\dots,p_N\) of cuts. Put \(d_j=p_{j-1}-p_j\). Extend the list by its two constant endpoint values outside these indices. With \(H_N=\sum_{l=1}^N 1/l\), use the analytic weights
\[
      h_j=\frac1{H_N}\sum_{l=1}^N
                 \frac{p_{j-l}-p_{j+l-1}}{l},\qquad 1\le j\le N .
                                                                    \tag{HBI5}
\]
The required identity and estimate are
\[
 \begin{split}
  p_0-p_N&=F W+\sum_{j=1}^N h_j d_j,\qquad
                       \|W\|_\infty\le C N\log(2+B),\\
  \sup_{\overline{\mathbb D}^2}
          \left(\sum_{j=1}^N|h_j|^2\right)^{1/2}
                 &\le C_0 M\sqrt N/H_N
 \end{split}                                                     \tag{HBI6}
\]
with an absolute \(C_0\). For the first line, \(d_j(1-h_j)\) is the harmonic average of
\[
      (p_{j-1}-p_j)(1-p_{j-l})+
                         (p_{j-1}-p_j)p_{j+l-1}.
\]
The first summand is a difference of two products in (HBI4). The second equals \(p_{j+l-1}(1-p_j)-p_{j+l-1}(1-p_{j-1})\), also of that form. Summing the lifts proves the first assertion. The weights need not sum to one.

For the second line fix a bidisk point. Truncate the extended scalar list to \(1-N\le i\le2N-1\), setting the other entries to zero. Its \(\ell^2\) norm is at most \(M\sqrt{3N}\). The numerator in (HBI5) is a restriction of a convolution with Fourier multiplier
\[
       \sum_{l=1}^N \frac{e^{-il\theta}-e^{i(l-1)\theta}}{l}.
\]
This multiplier has uniformly bounded modulus. For \(0<|\theta|\le\pi\), the terms through \(l\le|\theta|^{-1}\) cost at most \(2\) in total by the difference bound. For the remaining terms, sum each exponential separately by parts, using the partial sum bound \(2/|1-e^{i\theta}|\) and the initial reciprocal at most \(|\theta|\). At zero the multiplier vanishes. Parseval gives the second line. Cauchy–Schwarz also gives \(\sum|h_j|\le C_0 M N/H_N\) pointwise.

Choose \(N>4\) once with \(H_N\ge2C_0 M\), and define
\[
       K=\sqrt N/2,\qquad P=N/2,\qquad
       \gamma=\log_N P=1-\log_N 2 .
\]
Thus the weights in any split have pointwise second norm at most \(K\) and first norm at most \(P\). This choice precedes \(k,D,B\) and all the scales.

## 4. Recursion and the two ends of each band

Set \(s=\lceil\log_N(k+1)\rceil\) and pad the \(k+1\) differences \(q_{j-1}-q_j\) by zero differences up to \(N^s\), repeating the final zero cut. Use the full ordered tree of height \(s\) with \(N\) equal children per interval. At each node apply (HBI6) to the \(N+1\) endpoint cuts of its children. For each leaf let \(g_j\) be the product of the weights on its path. At depth \(a\), the sum of the moduli of the path products is at most \(P^a\), and their summed squared moduli at most \(K^{2a}\), pointwise by induction. Hence
\[
 \begin{split}
   1&=F U_0+\sum_{j=1}^{k+1}g_j(q_{j-1}-q_j),\\
   \|U_0\|_\infty&\le C k^\gamma\log(2+B),\\
   \sum_j|g_j|&\le C k^\gamma,\qquad
               \left(\sum_j|g_j|^2\right)^{1/2}\le C k^{\gamma-1/2}.
 \end{split}                                                     \tag{HBI7}
\]
In the first line include \(J_0\) since \(1=FJ_0+q_0\). The analytic corrections cost at most \(C N\log(2+B)\sum_{0\le a<s}P^a\), and \(P^s\le P(k+1)^\gamma,\ K^s\le K(k+1)^{\gamma-1/2}\). The constants may depend on the fixed \(N\).

For \(1\le j\le k\) split the leaf difference exactly as
\[
     q_{j-1}-q_j=q_{j-1}(1-q_j)-F W_{j-1,j}.
\]
Put \(U=U_0-\sum_{j=1}^k g_j W_{j-1,j}\), \(V_j=g_j q_{j-1}J_j\). The coefficient estimates in (HBI1) follow from (HBI7) with \(\log(2+B)\) in place of \(\log(2k)\). The uncanceled terms are precisely
\[
       1-FG=\sum_{j=1}^k g_j q_{j-1}(1-q_j)
                                  (1-|z|^{2n_j})+g_{k+1}q_k .
                                                                    \tag{HBI8}
\]
In particular the powers paired with the columns remain conjugated monomials.

Choose \(0<c<1/4\) and \(n_j=\lceil c/t_j\rceil\) for \(1\le j\le k\). Use an integer \(B\) to be set below for all the cuts. Write \(y=1-|z|\) and take \(i\) witnessing membership in \(E\). If \(y>c\), every \(q_a\) for \(0\le a\le k\) is bounded by \(M e^{-B c}\) by the delay. Otherwise for \(j\le i\),
\[
    1-|z|^{2n_j}\le 2n_j y\le2(c/t_j+1)y\le6c .
\]
For \(i<j\le k+1\), \(n_{j-1} y\ge c/2\), so \(|q_{j-1}|\le M e^{-B c/2}\). Thus (HBI8) has modulus at most \(C_* k^\gamma(c+e^{-B c/2})\) for a fixed \(C_*\ge1\) independent of these choices. Take \(c=(2k)^{-D}/(8 C_* k^\gamma)\), \(B=\lceil 2 c^{-1}\log(1/c)\rceil\). The claimed error follows and \(\log(2+B)\le C_D\log(2k)\). This completes the proof of (HBI1).

The same split has a purely analytic consequence. For the fixed list \(P_a\) of §2, the neighboring differences along a doubling chain from \(u\) to \(v>u\) have bounded analytic lifts and (HBI4) holds at constant cost. Applying (HBI7) to the difference of the endpoints, omitting \(J_0\) and padding by the last endpoint, gives an analytic lift \(W\) of \(P_u-P_v\) at cost \(C(1+\log(1+v/(u+1)))^\gamma\). Then
\[
    z^u=F(X_u+z^u W)+z^v(z^u b_v).
\]
This gives an elementary proof of an unconditional exponent below one in R276 (QT4) using only (OT3). The existence of such an exponent was already in that record. No comparison of its numerical value with the fractional kernel proof is asserted. Using this analytic consequence once more in §2, the cost of \(W\) lifting \(P_n-P_v\) there is \(C(\log(2+B))^\gamma\), with the same choices of \(P_a\) and \(M\). All subsequent coefficient costs in (HBI3)–(HBI8) are linear in that budget, so one can replace \(\log(2k)\) in (HBI1) and the first bound of (HBI2) by \((\log(2k))^\gamma\) after adjusting constants.

## 5. A limitation for analytic weights on independent inputs

The stronger quantitative obstruction [R349 (OM1)](2026-12-27-r349-a-power-loss-for-analytic-filters-of-fixed-delayed-masks.md) also applies to the model below by affine rescaling. We include an independent proof by Fourier expansion that identifies the loss for bounded-degree weights.

Consider the following stronger demand on a family of scalar weights. Allow \(p_1,\ldots,p_{k-1}\) to vary independently in disks of radius \(M>1\), keeping \(p_0=1,p_k=0\). Seek an analytic vector \(h=(h_1,\ldots,h_k)\) on that polydisk with
\[
    h_j(s^j)=1,\quad s^j_i=\mathbf1_{i<j}\ (1\le i<k),
        \qquad \sup|h|\le C
                                                                    \tag{HBI9}
\]
for one constant independent of \(k\). The values in (HBI9) are forced for any identity \(1=\sum h_j(p)(p_{j-1}-p_j)\) modulo sums of \(p_b(1-p_a)\), \(a\le b\), with analytic coefficients. Evaluate at the indicated steps. The \(\ell^2\) bound in (HBI9) would remove the growth of the leaf second norm for this model. We show that (HBI9) is impossible.

Suppose a uniform \(C\) exists. Expand \(h(Mx)=\sum_{d\ge0}Q_d(x)\) into homogeneous terms. Each \(Q_d\) has Euclidean norm at most \(C\) on the unit polydisk by scalar radial Cauchy integration and a limit. With \(r=1/M<1\), choose a fixed \(d_0\) with \(C r^{d_0+1}/(1-r)<1/2\). Thus the diagonal vector with components \(\sum_{d=0}^{d_0}r^d Q_d(s^j)_j\) has Euclidean norm at least \(\sqrt k/2\).

For the reverse estimate, write the length \(2k\) cyclic function \(f(a)=\mathbf1_{\{1,\ldots,k\}}(a)\) as a Fourier series with coefficients \(c_l\) in the probability normalization. The geometric sum gives \(\sum_l|c_l|\le C_1\log(2k)\) since for nonzero frequencies \(|c_l|\le C_2/\min(l,2k-l)\). Consequently
\[
       s^j=\sum_{l=0}^{2k-1} c_l e^{2\pi i lj/(2k)}v_l,\qquad
         (v_l)_i=e^{-2\pi i li/(2k)} .
\]
Indeed \(f(j-i)\) equals the step entry on all the specified indices. For \(d\ge1\), the symmetric multilinear form of \(Q_d\) on unit inputs in supremum norm has Euclidean output norm at most \(C d^d/d!\). To see this, extract the coefficient of \(t_1\cdots t_d\) in \(Q_d(d^{-1}\sum t_a x_a)\) by integration over the unit circles. This coefficient is \(d!/d^d\) times the form. Expanding the displayed Fourier sum in all \(d\) positions now gives
\[
       \left(\sum_{j=1}^k |Q_d(s^j)_j|^2\right)^{1/2}
               \le C\,\frac{d^d}{d!}\big(C_1\log(2k)\big)^d .
\]
For each Fourier tuple the vector being summed is a single multilinear output times coordinatewise unimodular phases. The constant term costs at most \(C\). Summing the finitely many degrees gives \(O_{C,M}((1+\log(2k))^{d_0})\), contradicting the lower bound as \(k\) tends to infinity. In particular for polynomial weights of fixed total degree at most \(d\), the same computation without a tail gives \(C\ge c_{d,M}\sqrt k/(1+\log(2k))^d\).

The obstruction concerns holomorphic weights required to work on the full polydisk of independent cuts. Actual cuts are functions on one common bidisk tied to \(F\) by (HBI3). This argument neither excludes bounded weights on that restricted family nor gives an upper bound on the correlation for any parent. A further test is to use those simultaneous identities to bound the *products* of path weights with \(q_{j-1}J_j\) in (HBI8) before taking a supremum. The square-root lower bound without the hypothesis of R348, the strict endpoint and uniform division remain open.
