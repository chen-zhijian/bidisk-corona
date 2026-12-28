# R404. A logarithmic penalty and the full series of alternating projections

27 December 2026. Endpoint. Conditional on failure alone. We retain two nonnegative terms in [R403 (FKM3)](2026-12-27-r403-growing-direction-bounds-and-a-finite-kernel-minimization.md). The variation of the Fourier coefficients between scales pays for the tangency error. The projection estimate then controls every power of the angle operator in a single sum. In particular the first projection of **any scalar contraction of the column by an analytic row** has a bound independent of the row length in the leading constant. The estimates are necessary conditions, with no proof of vanishing at degree one.

## 1. Results

Use the selected \(F,\lambda,\nu,g,X,J\) and the global bounds of [R398 §1](2026-12-27-r398-two-perturbations-and-the-first-projection.md) on the original exact laws. Thus the fixed row length is \(m\ge2\), the closed bidisk gap is \(\delta-o(1)\), the supremum norm is at most one, \(M_F^*1=\lambda g,\ Fg=\lambda,\ |g|=1\) on the law, \(\lambda\to0\). Put
\[
 b=\lambda l(1+\log l)^2,\quad l=1+\log(1/\lambda),\quad
 d_0=(F^*-\lambda g)/\sqrt{|F|^2-\lambda^2},\quad
 Q=d_0d_0^*,\quad P=gg^*,\quad \Pi=I-Q-P .
\]
Use \(P_X,P_{\bar X}\) for the Hilbert projections, \(J f=P_X\bar f\), and unmarked norms for integrated second norms with Hilbert–Schmidt norms for matrix values.

Let \(h\) be a row of length \(m\), \(\|h\|\le1\), of global bound \(D\ge1\) as in R403, so it may be a second norm limit of algebra rows of this bound at the individual parent. Assume
\[
                       L=\log(1/(bD^2))
\]
is sufficiently large. Write \(a=hg\). For constants depending only on the starting class one has
\[
 \boxed{\qquad
        2\sum_{j\ge1}(1+C_0/L)^{-j}\|J^j a\|^2
                     \le \|h\Pi\|^2+C_1/L .\qquad}                \tag{LAP1}
\]
In particular
\[
       \|J(hg)\|^2\le
       (3-2\sqrt2)(\|h\|^2-\|hQ\|^2)+O(1/L).                    \tag{LAP2}
\]
The bound applies also to an analytic matrix \(H\) with \(m\) columns and a fixed number of rows by entrywise application to the output, provided \(\|H\|\le1\) and the same global bound holds. Only the additive error constant needs multiplication by the number of rows. Formula (LAP1) for \(H=I\), applying the row estimates directly, gives
\[
  2\sum_{j\ge1}(1+C_0/L)^{-j}\|J^j g\|^2
       \le m-2+O_m(1/L),\qquad L=\log(1/b).                      \tag{LAP3}
\]
For \(g\) itself (FKM1) retains a better estimate at the first power.

Here is the finite estimate behind (LAP1). For some column \(Z\) of global bound at most \(C D\exp(L/2)\), writing \(A=Z^*g\),
\[
 \begin{split}
 FZ=0,\qquad A\perp X,\qquad \|Z\|\le C,\qquad
  \|Z\|^2+\|A\|^2+cL\|P_{\bar X}(A-a)\|^2
                \le 2\Re\int h Z+C/L .                         \tag{LAP4}
 \end{split}
\]
The sign of \(Z\) here is reversed from (FKM3). The same proof permits replacing the exponent \(1/2\) by any fixed \(\beta\in(0,1)\), with constants allowed to depend on \(\beta\).

## 2. Keeping the slack and the variance

Fix \(\beta\) as above. Use all dyadic \(r_i\) in
\([e^{-\beta L},e^{-\beta L/2}]\), in decreasing order starting at index zero. Their number \(n\) is comparable to \(L\). Write \(t_i=r_i/D\). Use the four phases of R398 (TEP3) at \(h/D\) with radius \(r_i\). Thus the four global contractions \(G_i(\theta)\) solve
\[
 (F-\lambda t_i\theta h)G_i(\theta)=(1-C_* b r_i)\lambda ,
            \qquad\theta^4=1.
\]
Write
\[
 B_{i,j}=\mathbb E_\theta\bar\theta^j G_i(\theta),\quad
 U_i(\theta)=\frac{G_i(\theta)-g}{t_i},\quad
 W_i=B_{i,1}/t_i,\quad V_i=B_{i,-1}/t_i,\quad
 Z_i=-V_i+g h B_{i,-2}.
\]
The last three arrays are columns. From the Fourier equations and the norming identity,
\[
  FZ_i=0,\quad Z_i^*g\perp X,\quad
             P_{\bar X}(g^*W_i)=P_{\bar X}(h B_{i,0}).          \tag{LAP5}
\]
In fact \(FW_i=\lambda h B_{i,0}\), so the last identity follows by testing against all analytic factors. Define
\[
 E_i=\mathbb E_\theta\|U_i(\theta)\|^2,\qquad
 \sigma_i=t_i^{-2}\mathbb E_\theta\int (1-|G_i(\theta)|^2).
\]
As in (TEP4), retaining the slack gives the equality
\[
     E_i+\sigma_i=2C_* bD^2/r_i-2\Re\int h V_i .
\]
Indeed \(\int g^*G_i(\theta)=1-C_* b r_i+t_i\theta\int hG_i(\theta)\). Thus \(E_i+\sigma_i\le C\), using \(\|V_i\|\le\sqrt{E_i}\) and \(bD^2/r_i\le e^{-(1-\beta)L}\). Also
\[
      \|Z_i+V_i\|+\|h(B_{i,0}-g)\|\le Cr_i
\]
by Parseval and the global bound on \(h\).

Use \(\mathbb E_i\) for the uniform average over scale indices. Write \(Z,W,U\) for the averages of \(Z_i,W_i,U_i\), respectively, with \(U\) still a function of the phase. Put
\[
      \Delta=\mathbb E_i\big(\sigma_i+
                      \mathbb E_\theta\|U_i(\theta)-U(\theta)\|^2\big).
\]
Then \(\mathbb E_i(E_i+\sigma_i)=\Delta+\mathbb E_\theta\|U(\theta)\|^2\). Parseval for \(U\), (LAP5), and the exponentially small replacements give, for some \(\epsilon_\beta>0\),
\[
 \|W\|^2+\|Z\|^2+\Delta\le
        2\Re\int hZ+O(e^{-\epsilon_\beta L}),\quad
 \|P_{\bar X}(g^*W-a)\|\le C e^{-\epsilon_\beta L}.              \tag{LAP6}
\]
The global bound asserted for \(Z\) follows from \(1/t_i\le D e^{\beta L}\).

## 3. A variance bound for the tangency error

The improvement over the direct cross-scale estimate is
\[
                \|g^*W-A\|\le
                      C\left(n^{-1}+\sqrt{\Delta/n}\right).      \tag{LAP7}
\]
To prove it let
\[
 L_i=\frac{2}{t_i}\mathbb E_\theta\bar\theta
                     [1-\Re(g^*G_i(\theta))]
                 =-(g^*W_i+V_i^*g).
\]
Then \(|L_i|\le4/t_i\). The exact identity
\(2(1-\Re(g^*G_i))=|G_i-g|^2+1-|G_i|^2\)
holds pointwise. For \(j=j(i)=\lfloor i/2\rfloor\) it gives
\[
 \begin{split}
 |L_i|&\le M_i+R_i,\\
 M_i&=2 t_i\mathbb E_\theta|U_j(\theta)|^2,\\
 R_i&=2 t_i\mathbb E_\theta|U_i(\theta)-U_j(\theta)|^2
                +t_i^{-1}\mathbb E_\theta(1-|G_i(\theta)|^2).
 \end{split}
\]
The earlier index gives a better supremum bound. Indeed \(|U_j|\le 2/t_j\) and \(E_j\le C\), so
\[
                 \|M_i\|\le C t_i/t_j
                              =C 2^{-\lceil i/2\rceil}.
\]
Its average costs \(O(1/n)\). For the remainder use \(R_i'=\min(R_i,4/t_i)\), so \(|L_i|\le M_i+R_i'\). Then
\[
       \|R_i'\|_1\le t_i d_i,\qquad
       d_i=2\mathbb E_\theta\|U_i(\theta)-U_{j(i)}(\theta)\|^2+\sigma_i,
                    \qquad\sum_i d_i\le C n\Delta .
\]
The last estimate follows by subtracting the same \(U\) in both terms and using that \(i\mapsto\lfloor i/2\rfloor\) has multiplicity at most two. For \(i\ge k\) use the first norm at \(i\) and the supremum at \(k\), giving
\[
                   \int R_i'R_k'\le4 d_i 2^{k-i}.
\]
Summing over the triangle bounds the squared norm of \(\mathbb E_i R_i'\) by \(C\Delta/n\). Replacing the mean of \(-V_i\) by \(Z\) costs exponentially little. This proves (LAP7).

Since \(\|W\|\ge\|g^*W\|\) and the second norms are bounded,
\[
   \|W\|^2\ge\|A\|^2-\Delta/4-C/n,\qquad
       cL\|P_{\bar X}(A-a)\|^2\le\Delta/2+C/n
\]
by Young's inequality, (LAP6)–(LAP7), and a sufficiently small fixed \(c>0\). Substitution proves (LAP4).

## 4. Summing all alternating projections

We have \(\|QZ\|\le C_\delta\lambda\|Z\|\) by \(FZ=0\). Moreover
\(\int hP Z=\int a\bar A=0\). Thus the right side of (LAP4) only needs the transverse coefficient \(h\Pi\), up to \(O(\lambda)\). Completing its square gives
\[
  2\|A\|^2+cL\|P_{\bar X}(A-a)\|^2+\|\Pi(Z-h^*)\|^2
                   \le \|h\Pi\|^2+C/L .                        \tag{LAP8}
\]
The two units on \(\|A\|^2\) use \(\|PZ\|=\|A\|\).

Put \(\mathcal U=P_{\bar X}|_{X^\perp}\), \(y=P_{\bar X}a\), \(S=P_{\bar X}P_X|_{\bar X}\), \(\tau=2/(cL)\). The first two terms on the left are at least
\[
  2\langle(\mathcal U\mathcal U^*+\tau I)^{-1}y,y\rangle
       =2\sum_{j=1}^\infty (1+\tau)^{-j}
                              \langle S^{j-1}y,y\rangle .
\]
Indeed the minimum over \(A\in X^\perp\) is attained at
\(\mathcal U^*(\mathcal U\mathcal U^*+\tau I)^{-1}y\) by completing the Hilbert square. Also \(\mathcal U\mathcal U^*=I-S\) on \(\bar X\). On that space \(S\) is the conjugate of the positive contraction \(J^2=P_XP_{\bar X}|_X\). As \(\bar y=Ja\), this gives \(\langle S^{j-1}y,y\rangle=\|J^j a\|^2\). Here \(J\) is antilinear and symmetric in the sense \(\langle J f,k\rangle=\langle J k,f\rangle\), so equivalently \(\|J^j a\|^2=\langle (J^2)^j a,a\rangle\). This proves (LAP1) with \(C_0=2/c\), even retaining the third term of (LAP8).

For clarity, put \(w=\|a\|^2,\ v=\|h\Pi\|^2,\ p=\|J a\|^2\). If \(w>0\), Jensen's inequality for the spectral measure of \(J^2\) at \(a\), normalized by \(w\), gives
\[
       \frac{2 w p}{(1+\tau)w-p}\le v+C_1/L .
\]
Thus
\[
     p\le (1+\tau)\frac{w(v+C_1/L)}{2w+v+C_1/L}
       \le (1+\tau)(3-2\sqrt2)(w+v+C_1/L).
\]
The last inequality uses the maximum of \(x(1-x)/(1+x)\) for \(0\le x\le1\). The case \(w=0\) is immediate. Since \(w+v=\|h\|^2-\|hQ\|^2\), this proves (LAP2).

## 5. Spectral tail and scope

Let \(E\) be the spectral resolution of \(J^2\) on \(X\). For \(0\le t<1\), (LAP1) gives
\[
      \|E([1-t,1])a\|^2\le
          \frac{t+C_0/L}{2(1-t)}\big(\|h\Pi\|^2+C_1/L\big).      \tag{LAP9}
\]
Indeed the spectral integrand is \(2s/(1+C_0/L-s)\). Thus for instance
\(\|J^j a\|^2\le C(1/j+1/L)\) at every \(j\ge1\), also directly by monotonicity and summing the first \(\min(j,\lfloor L\rfloor)\) terms of (LAP1). In the limiting spaces of R403 §6 we get
\[
       2\sum_{j\ge1}\|J^j(hg)\|^2\le\|h\Pi\|^2
                      \qquad(h\in\mathcal H^{1\times m}).       \tag{LAP10}
\]
Use first a fixed finite partial sum on generators, with a fixed rescaling to meet the second norm hypothesis. Extend the finite inequality by continuity to the closed span and finally increase the number of terms. Here \(J\) acts coordinatewise in the ultraproduct. No uniform exchange of a limit with an uncontrolled infinite sum is needed.

The projection on the left of (LAP2) is of a scalar analytic contraction \(hg\). Summing (LAP2) on the \(m\) coordinate rows costs a dimension factor. In (LAP3) a spectral measure supported at a small positive number already satisfies the limiting sum bound for \(m>2\), so the displayed sum constraint alone cannot force the first projection to vanish. A next test is to combine (LAP8), keeping its third term, with the self-test of R402 on the same law, or to use a family of directions selected by the spectral projections in (LAP9). In the latter approach one must check their global bounds. The Hilbert spectral projections have no automatic algebra bound. Nothing here proves strictness or rules out failure.
