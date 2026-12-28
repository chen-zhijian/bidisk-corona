# R444. A large sharp block in the weighted wandering test

28 December 2026, approximation. Working proof, conditional on positive approximation error. Use P01 Theorem 1 and (3), P04 (1)–(3), (8), and R132, R266, R353, R359, R363 with their original gap. The cost of the column in P01 precedes the choice of all the data. The issue here is an upper bound on the exceptional directions of R266. We show that if such directions persist then the actual matrix weight of R363 admits a very large family of nearly isometric input combinations. On the positive backward shifts the norm ratio is instead asymptotic to the reciprocal slice coefficient. This ratio is optimal on the entire delayed input space for a slightly augmented weight.

## 1. Statements and normalization

Fix the length and closed-bidisk gap, and suppose
\[
       d=B_z>0,\qquad s=S_z>1,\qquad r=1/s,\quad d^2=1-r^2.
\]
Fix any integer sequence \(q=q(N)\to\infty,\ q=o(N^{1/4})\). Choose
\[
 \gamma>1-(2/\pi)\arcsin r,\qquad h\downarrow0,\qquad
 D=D(h)\ge1,\qquad h[1+\log(2+D)]^\gamma=o(1).
\]
For example one can take any \(D=\lceil\exp(h^{-\kappa})\rceil\) with \(0<\kappa<1/\gamma\). For each \(h\) and all sufficiently large \(N\) depending on it there are admissible data of P01 (3) with
\[
 \inf_{|v|=1}\|P_h Vv\|\ge d-o(1),\qquad
 V=(a,aw,\ldots,aw^{q-1}):\mathbb C^q\longrightarrow W,          \tag{SB1}
\]
where \(z=t^N,w=t^{N+1}\), \(p=|a|^2\), and \(X,W,R,P_h\) are as in R266. The error notation throughout means a bound tending to zero by taking \(N\) sufficiently large at each step of the sequence \(h\downarrow0\). In particular no growth rate of \(N\) uniform in the base data is assumed.

Use the isometric polar factor \(Y=(y_0,\ldots,y_{q-1})\) of \(P_h V\), rows \(Q_i=F_i(S_1,S_2)^*Y\), and
\[
 M=I+Y^*Y+h^{-2}\sum_i Q_i^*Q_i,\qquad H b=P_X(Yb).
\]
Here \(M\) is a pointwise weight, \(Y\) both a row of scalar functions and a map to \(X\), and the domain is the \(M\)-weighted closure of vector polynomials in \(\bar z,\bar w\). Write \(\mathcal Y_z\) for the closure of those divisible by \(\bar z\). There are subspaces of dimensions at least
\[
 \begin{array}{c|c|c}
     &\text{dimension}& \|Hb\|/\|b\|_M\\ \hline
      \text{full domain}&(1-o(1))q&1+o(1)\\
      \mathcal Y_z &(1-o(1))q^2D&r+o(1)
 \end{array}                                                     \tag{SB2}
\]
with uniform ratios on nonzero inputs. In both cases
\[
        \|R^*H b\|=o(h)\|b\|_M .
\]
Moreover on the second subspace the same ratio holds with \(M\) replaced by
\[
       M'=M+\eta^{-1}E^* E,\qquad
       \eta\downarrow0,\qquad
       \left\|\int (M'-M)\,dm\right\|_{\rm op}=o(1) .             \tag{SB3}
\]
For this weight, on **every** delayed input,
\[
       \|H b\|^2+(r^2+\eta)h^{-2}\|R^*H b\|^2
                   \le (r^2+\eta)\|b\|_{M'}^2.                 \tag{SB4}
\]
In (SB4) one uses the \(M'\)-closure. We do not claim that the small integrated difference in (SB3) is small on arbitrary inputs. The estimates concern a selected family of admissible tests, not every family with (SB1).

## 2. Selection and the common multiplier

Choose a fixed base \(F_*,\rho_*\) at each \(h\) as in R266 §3 within \(o(1)\) of the worst error at budget \(h^{-2}\), then substitute \(z^q,w^q\) in both. This leaves the original length and gap, preserves the moments and meets the envelope for all sufficiently large \(N\). R266 (SC4), at this fixed budget before increasing \(N\), gives
\[
  (d-o(1))|v|\le\|P_{h^2}Vv\|\le\|P_h Vv\|\le(d+o(1))|v|.
\]
The first comparison uses inversion above \(h^2\), the last (SC3) with budget \(h^{-1/2}\). For clarity, \(V\) is isometric by averaging and the absence of frequency aliases. It takes values in \(W\) since the pre-truncation degree is below the conductor and the tests against \(z^{1+i}w^{j-\ell}\rho,\ i,j\ge0,\ 0\le\ell<q\), have lower frequencies above \(-N\). Of the resonance lattice only zero can contribute, and the surviving torus integral is zero by the base moment constraint. In particular the unshifted \(a\) is wandering. From
\[
     Y=P_hV(V^*P_hV)^{-1/2},\qquad V^*Y=dI+o(1),
     \qquad \|(P_h-P_{h^2})V\|_{\rm op}=o(1)
\]
we get the preimages of norm at most \((d-o(1))^{-1}\) and \(\|R^*Y\|_{\rm op}=o(h)\).

Apply R353 (EOC1) at the **base** with initial exponent zero and final exponent \(D+1\). Choose slack slowly decreasing to zero so that the cost times \(h\) tends to zero. After the same power substitution this gives
\[
    P=r_h(1-FG)\in z^{q(D+1)}A,\quad \|P\|_\infty\le1,\quad
    r_h\to r,\qquad h\|G\|_\infty=o(1).
\]
There is no logarithmic charge for \(q\). Regard \(P\) also as a multiplier on the curve. By the truncated calculus \(P(S_1,S_2)^*Y=rY+o(1)\) in operator norm. In physical \(L^2(dm)\), \(PY\) is orthogonal to \(V\) by wandering and truncation. For every unit vector \(v\),
\[
 \|(Y-dV)v\|^2=r^2+o(1),\qquad
 \langle PYv,(Y-dV)v\rangle=r+o(1),\qquad \|PYv\|\le1.
\]
Hence
\[
    E=(1-rP)Y-dV,\quad \|E:\mathbb C^q\to L^2\|=o(1),
    \qquad
    \left\|\int (1-|P|^2)Y^*Y\,dm\right\|=o(1).                 \tag{SB5}
\]
Choose \(\eta\downarrow0\) with \(\eta^{-1}\|E\|_{\rm op}^2=o(1)\). This proves (SB3). On delayed inputs \(P_X(Vb)=0\) by wandering. Consequently
\[
 \|H b\|\le r\|Yb\|_2+\|Eb\|_2,\qquad
 \|R^*H b\|^2\le\sum_i\|Q_i b\|_2^2 .
\]
The latter is R363 §5, using that \(Yb\) has no frequencies at or above the conductor before projection. Cauchy–Schwarz proves (SB4).

## 3. Many correlated inputs

Set \(Z_\ell=d a w^\ell/(1-rP)\). For \(0\le\ell<q\) and \(0\le k\le qD\) use the actual vector polynomials
\[
        b_{k\ell}={\bar z^k\over q-\ell}
                     \sum_{j=\ell}^{q-1}\bar w^{\,j-\ell} e_j .
\]
Their unweighted squared norms are \(1/(q-\ell)\). Jensen on this sum and (SB5) give, uniformly,
\[
 \|Y b_{k\ell}-\bar z^k Z_\ell\|_2^2+
 h^{-2}\sum_i\|Q_i b_{k\ell}\|_2^2+
 \eta^{-1}\|E b_{k\ell}\|_2^2=o(1).                            \tag{SB6}
\]
For the first summand use \(y_j-Z_j=E_j/(1-rP)\). The mean of \(1/(q-\ell)\) over \(\ell\) tends to zero. This is why the identity in the original weight need not cause a fixed loss. The parent terms are small here because the narrower spectral projection retained the entire witness space.

The family \((\bar z^k Z_\ell)_{k,\ell}\) is the image of an orthonormal basis under a contraction, and all its squared norms are \(1-o(1)\). The same is true with \(Z_\ell\) replaced by \(P Z_\ell\). Indeed each of
\[
 {d^2\over|1-rP|^2},\qquad {d^2|P|^2\over|1-rP|^2}
 \quad\text{is dominated by}\quad
        {1-r^2|P|^2\over|1-rP|^2}
        =1+2\Re\sum_{n\ge1}r^n P^n .
\]
With the last weight the functions \(\bar z^k a w^\ell\) have exactly identity Gram matrix. At weight one this follows by the isometry of \(V\) and wandering for nonzero shift differences. In the series every positive \(P^n\) still has a strictly positive first power after any difference of shifts, and the conjugate terms vanish by reversal. The diagonal losses are \(o(1)\) since \(\int (1-|P|^2)|a|^2\,dm=o(1)\) by (SB5) at \(j=0\).

For \(k=0\) the outputs are \(Z_\ell+o_{L^2}(1)\), because \(Z_\ell=y_\ell+o_{L^2}(1)\). For \(k\ge1\) they are
\[
                   H b_{k\ell}=r\bar z^k P Z_\ell+o_{L^2}(1).
\]
Indeed the backward shifts of \(a w^\ell\) project to zero. Also \(\bar z^k P Z_\ell\in a H^2_{\Gamma_N}\) by divisibility, and its tail at or above the conductor has norm \(o(1)\) by
\(r\bar z^k P Z_\ell=\bar z^k(Z_\ell-d a w^\ell)\)
and the approximation by \(y_\ell\). R132 (RM1) identifies the remaining part with its projection to \(X\). No cancellation of an undivided delay has been used.

Finally handle the two lists \(k=0\) and \(k\ge1\) separately. For a list of length \(L\), the positive Gram deficits of the model contractions have trace \(o(L)\). The synthesis operators of all the errors in (SB6), the unweighted input term, and the output errors have squared Hilbert–Schmidt norms \(o(L)\). Remove the spectral space of the sum of these positive input squares and deficits above a threshold tending sufficiently slowly to zero. This removes \(o(L)\) dimensions and makes every error uniformly small in operator norm on the remainder. There the actual inputs have both weighted norms \(1+o(1)\) on unit coefficients and so give an injective parametrization. This proves (SB2) including the row estimate.

## 4. Checks and gap

Using only the \(q\) constant inputs would pay at least the identity term in \(M\). Retaining only the first term of each sum for \(b_{k\ell}\) would pay it again on the shifts. Conversely deleting \(M'-M\) in (SB4) would require control of \(Eb\) on all delayed inputs that (SB5) does not furnish. A rank estimate at a threshold strictly above \(r\) on the augmented delayed part would be compatible with all these calculations.

R359 (LRC2) and R363 (WSC6) require large counts at lower thresholds. Even the stronger rectangle here can fit below the conductor because \(N\) follows the chosen base pair and \(D\). R365 at \(s\le1\) is not used. What is missing is a uniform incompatibility of these nearly norm-preserving directions with a gapped analytic parent. One test is to use the full pointwise square identity of P04 on extremal laws in place of the added error weight, and estimate the dimension of the part where the upper bound is nearly attained.
