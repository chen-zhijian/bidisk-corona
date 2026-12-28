# R419. The initial jet slope and two resolvents

27 December 2026. Endpoint. Working proof. We identify the initial slope of the cost in [R415](2026-12-27-r415-one-derivative-on-the-base-bidisk.md) at an original law. We then bound the cost itself for small relative parameter, without interchanging that derivative with a limit of parents. At length three the leading upper coefficient is \(1/4\). Section 6 gives a separate gain uniform over all relative parameters, a strict factor in the two-slot cost and a bound for all finite ordered systems. The estimates on selected parents are necessary conditions under failure alone.

## 1. Notation and statements

For \(F\in A^{1\times m}\) with \(A=A(\mathbb D^2)\), \(0<\delta'\le |F|\le1\) throughout the closed bidisk, use \(M\) for its infimum algebra inverse norm and \(\lambda=M^{-1}\). Define
\[
 \begin{split}
 L(s)&=\inf_{FY=1,\ FV=sY^t}
                \big\|(|Y|^2+|V|^2)^{1/2}\big\|_\infty,\\
 R(u)&=L(\lambda\sqrt u)^2/M^2,\qquad u\ge0.
 \end{split}
\]
Here \(Y,V\) are algebra arrays with Euclidean norms, hence the Hilbert–Schmidt matrix norm. The symbol \(\lambda\) always refers to \(M\), even at a law attaining the paired cost. For any torus probability \(\mu\), use second norms and first-argument linear inner products. Put
\[
 \begin{gathered}
 X=\overline A^{L^2(\mu)},\quad Jv=P_X\bar v,\quad B=J^2,\quad
 T=M_F^*/\lambda,\qquad C=(T^*T)^{-1},\\
 x=T1,\qquad d=\|x\|^2-1 .
 \end{gathered}
\]
The operators \(B,C\) are positive contractions on \(X\), extended entrywise. In fact \(B=P_X P_{\bar X}|_X\), and \(T^*T\ge I\) by testing algebra near-inverses. In particular \(d\ge0\). On an original exact norming law, i.e. one attaining the inverse cost \(M\) in second norm, \(x=g\) is the normalized minimal column with \(Fg=\lambda,\ |g|=1\). See [R099](2026-12-26-exact-norming-law-and-defects.md). For a positive contraction use
\[
             f_\tau(t)=\frac{t}{1+\tau-t},\qquad \tau>0 .
\]

For each fixed row we prove
\[
 \boxed{\quad R'(0+)=
       \max_{\text{original exact laws}}\langle Cg,g\rangle .\quad}       \tag{JPS1}
\]
In particular \(R'(0+)\ge\|Jg\|^2\) at every such law.

For the remaining results take the selected parents of [R199 §1](2026-12-26-stability-under-analytic-row-perturbations.md) for any failing class \(m\ge2,\delta>0\), before pullback. They retain a closed bidisk gap \(\delta-o(1)\). Put
\[
          q=(1+\log M)(1+\log(1+\log M))^2,\quad b=\lambda q\to0.
\]
Constants may depend on the starting class. Uniformly for sufficiently small \(u\ge0\) on a tail,
\[
 \boxed{\quad
       R(u)\le1+\frac{m-2}{m-1}\,u+
                     O\big(u b^{2/3}+u^2\big).
             \quad}                                                   \tag{JPS2}
\]
For \(m=2\) one already gets \(R(u)\le1+O(b^2 u)\) for every \(u\ge0\) by (SAP5). Indeed take algebra \(G\) with \(FG=\lambda\) of bound arbitrarily close to one and lift each entry through \(F\) at cost \(O(q)\) for the second equation. For \(m=3\) we improve (JPS2) to
\[
 \boxed{\quad R(u)\le\frac{1+\sqrt{1+u}}2+
             O\left(\frac{u}{\log(1/(b+u))}\right).
         \quad}                                                       \tag{JPS3}
\]
In particular the slope for three entries is at most \(1/4+O(1/\log(1/b))\). We give spectral bounds behind these results, including a power error in the alternating projection estimate of [R404 (LAP1)](2026-12-27-r404-a-logarithmic-penalty-and-the-series-of-alternating-projections.md).

## 2. Differentiation at an original law

Let \(p_\mu\) be the least norm solution in \(X^m\) of \(Fp_\mu=\lambda\). The fixed-law normalized squared jet cost is
\[
 R_\mu(u)=\min_{FY=\lambda,\ Y\in X^m}
             \{\|Y\|^2+u\langle CY,Y\rangle\}.
\]
Indeed \(\langle CY,Y\rangle\) is the least squared norm for \(FW=\lambda Y^t\) in \(X^{m\times m}\), by the least lifts \(TC Y_i\). The same formula holds for any number of entries of the target. Fixed algebra inverses correct errors on approximating algebra arrays in these equations, first \(Y\), then \(W\). R415 §1 by separation and (JET2) gives both
\[
 R(u)=\max_\mu R_\mu(u),\qquad
 R(u)^{-1}=\min_\mu\left\langle (I+uC)^{-1}x,x\right\rangle.         \tag{JPS4}
\]
Both extrema over laws in (JPS4) use torus probabilities. In particular \(1\le R(u)\le1+u\).

At any fixed law \(R_\mu'(0+)=\langle Cp_\mu,p_\mu\rangle\). Indeed testing at \(p_\mu\) gives an upper bound, and the minimizers for \(u\downarrow0\) converge to \(p_\mu\) by orthogonal minimization for the first term. Testing at an original exact law gives the lower derivative bound in (JPS1).

For the upper bound take \(u_i\downarrow0\) realizing the upper limit of difference quotients and laws \(\mu_i\) maximizing the first expression of (JPS4). Pass to a weakly converging subsequence with limit \(\mu\). Then \(\|p_{\mu_i}\|^2\to1\) by
\(1\le R(u_i)\le(1+u_i)\|p_{\mu_i}\|^2\le1+u_i\).
The map \(\nu\mapsto\|p_\nu\|^2\) is upper semicontinuous as the infimum over fixed feasible algebra columns. Hence \(\mu\) is original exact.

For any algebra \(Y\) with \(FY=\lambda\), the map
\(\nu\mapsto\langle C_\nu Y,Y\rangle_\nu\)
is upper semicontinuous by the algebra lift formula for this fixed target. Choose such a \(Y\) arbitrarily close to \(g=p_\mu\) in second norm at \(\mu\). Then
\[
   \|Y-p_{\mu_i}\|_{\mu_i}^2=
       \int |Y|^2\,d\mu_i-\|p_{\mu_i}\|_{\mu_i}^2
               \longrightarrow\|Y-g\|_\mu^2.
\]
Since \(C_{\mu_i}\) are contractions, approximating in this order gives
\[
 \limsup_i\frac{R(u_i)-1}{u_i}
 \le\limsup_i\langle C_{\mu_i}p_{\mu_i},p_{\mu_i}\rangle_{\mu_i}
 \le\langle C_\mu g,g\rangle_\mu .
\]
This proves (JPS1), including attainment.

On an original law \(B\le C\). Indeed \(TJv=P_X(g\bar v)\), first on algebra inputs by commuting adjoints, then by continuity. Thus \(\|C^{-1/2}Jv\|\le\|v\|\). Taking the adjoint, using symmetry of the antilinear \(J\), gives \(C^{-1/2} B C^{-1/2}\le I\). In particular (JPS4) gives the whole spectral comparison
\[
   1-R(u)^{-1}\ge
      \langle uC(I+uC)^{-1}g,g\rangle
      \ge\langle uB(I+uB)^{-1}g,g\rangle                           \tag{JPS5}
\]
by inverse order. This also proves the assertion after (JPS1).

## 3. Two angular modes and a uniform bound

Use the comparison underlying [R200 (PAA2)](2026-12-26-phase-averaging-the-perturbed-adjoint.md) on the selected parents. For an algebra row \(h\) of supremum norm at most \(D\ge1\), let \(H=M_h^*\) and integrate in the phase of \(t\), \(|t|=r/D\), \(0<r\le1/4\). Then
\(\|(T-tH)v\|\ge a_r\|v\|\), with \(a_r=1-C_* b r\), by the R199 descent bound for \(F-\lambda\bar t h\). The same bound holds if \(h\) is a second norm limit of such rows. Indeed a subsequence converges pointwise a.e., with a common bound, so compressed conjugate multiplication converges strongly.

Use \(v=1+t y+\bar t z\), \(y,z\in X\). The four modes of the output are
\[
 x-|t|^2 H z,\qquad t(Ty-H1),\qquad \bar t Tz,\qquad -t^2 Hy .
\]
Parseval, division by \(|t|^2\), and \(\|H\|\le D\) give, with \(\rho=a_r^2-r^2\in(0,1)\) on a tail,
\[
 \begin{split}
 2\Re\langle h x,z\rangle-\|Tz\|^2+\rho\|z\|^2
   &\le\|Ty-H1\|^2-\rho\|y\|^2\\
   &\qquad + O\big(D^2(d/r^2+b/r)\big).
 \end{split}                                                       \tag{JPS6}
\]
Here \(h x\) denotes the scalar row-column product in \(X\). Maximizing in \(z\) gives the quadratic form of \((C^{-1}-\rho I)^{-1}\) at \(h x\).

Take \(D=1\), \(h=e_j^t\), \(r=\max(b^{1/3},d^{1/4})\) for \(b+d\) sufficiently small, and put \(\epsilon=b^{2/3}+\sqrt d\). Write \(\mathcal K=\ker M_F\) in \(X^m\). The range of \(T\) is \(\mathcal K^\perp\) since it is bounded below. Choose \(Ty=P_{\mathcal K^\perp}e_j\), omit the nonpositive term, and sum over \(j\). For \(\tau=C_0\epsilon\) with \(C_0\) sufficiently large we get
\[
      \langle f_\tau(C)x,x\rangle
              \le\sum_j\|P_\mathcal K e_j\|^2+O(\epsilon)
              \le m-2+O(\epsilon).                                \tag{JPS7}
\]
Indeed \(1-\rho=O(\epsilon)\), so \(t/(1-\rho t)\ge f_\tau(t)\) on \([0,1]\).

To verify the last inequality, take algebra columns \(G\) with \(FG=\lambda\) and bounds tending to one at the individual parent. Use \(Q=F^*F/|F|^2\). The columns of \(Q\) and \(xG^*\) are orthogonal in the ambient space to \(\mathcal K\). For the latter assertion pair \(x\) against a kernel column multiplied by \(G_j\). Hence
\[
 \sum_j\|P_\mathcal K e_j\|^2
 \le\|I-Q-xG^*\|^2
 \le m-1+(1+d)\|G\|_\infty^2-2+
                       O_\delta(\lambda\sqrt{1+d}).
\]
Use \(\int G^*x=1\) and \(|QG|=\lambda/|F|\), then let the bound decrease to one.

Jensen's inequality on the spectral measure at \(x\), of mass \(1+d\), gives
\[
      \langle Cx,x\rangle
                    \le (m-2)/(m-1)+O(\epsilon).
\]
Indeed for \(v=\langle Cx,x\rangle,\ w=1+d\), the lower bound for the left side of (JPS7) is \(wv/((1+\tau)w-v)\). Take a minimizing law for the second formula of (JPS4). On this law \(d\le u\) by \((I+u C)^{-1}\ge(1+u)^{-1}I\) and \(R(u)\ge1\). For all sufficiently small \(u\), therefore,
\[
 R(u)^{-1}\ge1+d-u\langle Cx,x\rangle
       \ge 1-\frac{m-2}{m-1}u-O(u b^{2/3}+u^2),
\]
using \(d-O(u\sqrt d)\ge-O(u^2)\). Invert to obtain (JPS2). This proof is uniform in the attaining law.

## 4. A power error on original laws

Let \(h\) be a row of second norm at most one and global bound \(D\ge1\) in the sense of §3. On an original exact law write
\[
 a=hg,\quad Q_g=\frac{(F^*-\lambda g)(F^*-\lambda g)^*}{|F|^2-\lambda^2},
 \quad\Pi_g=I-gg^*-Q_g,\quad \epsilon=(bD^2)^{2/3}.
\]
For sufficiently small \(\epsilon\) we have, with \(\tau=C_0\epsilon\),
\[
 \boxed{\quad
   \langle [f_\tau(C)+f_\tau(B)]a,a\rangle
                        \le\|h\Pi_g\|^2+O(\epsilon).
       \quad}                                                      \tag{JPS8}
\]
Since \(B\le C\), inverse order gives \(f_\tau(B)\le f_\tau(C)\). Thus twice the \(B\) series of R404 (LAP1) is controlled here with a power error.

Use (JPS6) at \(r=(bD^2)^{1/3}\), so \(d=0\), \(1-\rho=O(\epsilon)\) and the additive error is \(O(\epsilon)\). Write \(P_X Q_g h^*=Ty_0+k\) with \(k\in\mathcal K\). For \(U\in\mathcal K\), \(\|Q_g U\|\le C_\delta\lambda\|U\|\), so \(\|k\|=O(\lambda)\). Also \(M_g^*T=I,\ M_g^*P_X Q_g h^*=0\), giving \(\|y_0\|\le\|k\|\). Here \(M_g\) multiplies scalar inputs by the bounded analytic column \(g\).

Use \(y=Jw+y_0\) with arbitrary \(w\in X\). By \(TJw=P_X(g\bar w)\),
\[
 \begin{split}
  \|Ty-H1\|^2-\rho\|y\|^2
     &\le\|h\Pi_g\|^2+\|w-a\|^2-\rho\|Jw\|^2
                          +O(\lambda(1+\|w\|))\\
     &\le\|h\Pi_g\|^2+\|w-a\|^2-\rho\langle Bw,w\rangle+
                          \epsilon\|w\|^2+O(\epsilon).
 \end{split}
\]
For the first line drop the projection before taking the norm of \(g(\bar w-\bar a)-\Pi_g h^*\) and use pointwise orthogonality. For the second use \(\lambda\le\epsilon\). Minimize the quadratic in \(w\) by \(w=((1+\epsilon)I-\rho B)^{-1}a\). Moving the minimum to the left adds the form at \(a\) with scalar function
\[
 \frac1{1+\epsilon-\rho t}-1
     =\frac{\rho}{(1+\epsilon)^2}
           \frac{t}{1-\rho t/(1+\epsilon)}-\frac{\epsilon}{1+\epsilon}
     \ \ge\ f_\tau(t)-\epsilon .
\]
It suffices to take \(1+\tau\ge(1+\epsilon)^2/\rho\). Maximizing in \(z\) as before now gives (JPS8). In particular by Jensen and \(\|a\|^2+\|h\Pi_g\|^2=\|h\|^2-\|h Q_g\|^2\),
\[
 \langle Ca,a\rangle
          \le\tfrac14(\|h\|^2-\|h Q_g\|^2)+O(\epsilon).
\]
Indeed if \(w=\|a\|^2>0,\ v=\|h\Pi_g\|^2+O(\epsilon)\) is a nonnegative upper bound for the right side, Jensen gives \((1+\tau)wv/(w+v)\) as an upper bound. This is a scalar contraction estimate. The following argument at length three obtains \(1/4\) for the entire column.

## 5. A bound on all laws close to the minimum in length three

Take \(m=3\), \(\ell=\log(1/(b+d))\) sufficiently large, \(\tau=C_0/\ell\) for a sufficiently large class constant and \(\eta=e^{-\ell/2}\). We prove
\[
 \boxed{\quad
 \Big\langle\big[f_\tau(C)+f_\tau(B)+C(C+\eta I)^{-1}\big]x,x\Big\rangle
                         \le1+O(1/\ell).
    \quad}                                                         \tag{JPS9}
\]
Two changes from [R408 §§2–3](2026-12-27-r408-exterior-defect-and-the-three-entry-first-projection.md) are important. We use least lifts through \(F\) in two places, and the law need only satisfy the displayed smallness condition on \(d\). We give the estimates allowing this change of law.

Take \(G\in A^3\) with \(FG=\lambda,\ \|G\|_\infty\le1+b\). Since \(\langle G,x\rangle=1\),
\[
       \|G-x\|\le C e^{-\ell/2},\qquad
       \|\,|G|-1\,\|\le C e^{-\ell/2}.
\]
For the latter bound use \(\|G\|^2\ge1/(1+d)\) by Cauchy–Schwarz and \((1+b-|G|)^2\le(1+b)^2-|G|^2\). With \(Q=F^*F/|F|^2\), choose a measurable unit vector \(v\) by normalizing \((I-Q)G\), using any measurable unit vector in the kernel on its zero set (normalize the first nonzero projected coordinate vector). Since \(|QG|\le C_\delta\lambda\),
\[
         \|G-v\|+\|x-v\|\le C e^{-\ell/2}.
\]
Use the pointwise rank-one projections \(P=v v^*,\ Q,\ \Pi=I-P-Q\). The analytic multiplier is \(G\). The vector \(v\) serves only for pointwise comparisons.

### 5.1. Perturbed columns and the variance estimate

For each coordinate row \(h=e_j^t\), use all dyadic radii \(r_i\) in
\([e^{-\ell/8},e^{-\ell/16}]\), in decreasing order starting with \(i=0\), with \(n\asymp\ell\) terms. By [R398 (TEP3)](2026-12-27-r398-two-perturbations-and-the-first-projection.md) choose algebra contractions \(G_i(\theta)\) for the four phases \(\theta^4=1\) with
\[
        (F-\lambda r_i\theta h)G_i(\theta)=(1-C_* b r_i)\lambda .
\]
Write \(\mathbb E_\theta,\mathbb E_i\) for the uniform averages and set
\[
 \begin{gathered}
  B_{i,j'}=\mathbb E_\theta\bar\theta^{j'}G_i(\theta),\quad
  U_i(\theta)=(G_i(\theta)-v)/r_i,\quad
  W_i=B_{i,1}/r_i,\quad V_i=B_{i,-1}/r_i,\quad
  Z_i=-V_i+G h B_{i,-2},\\
  E_i=\mathbb E_\theta\|U_i(\theta)\|^2,\qquad
  \sigma_i=r_i^{-2}\mathbb E_\theta\int(1-|G_i(\theta)|^2).
 \end{gathered}
\]
Then \(FZ_i=0,\ FW_i=\lambda h B_{i,0}\) by Fourier coefficients. Pairing \(G_i(\theta)\) against \(x\) gives \(1-C_* b r_i+r_i\theta\int h G_i(\theta)\). Replacing \(x\) by \(v\) costs \(O(e^{-\ell/2})\) in this pairing. Consequently
\[
 E_i+\sigma_i=2C_* b/r_i-2\Re\int h V_i+
                               O(e^{-\ell/2}/r_i^2).
\]
All \(E_i+\sigma_i\) are bounded, since \(\|V_i\|\le\sqrt{E_i}\). Parseval gives \(\|B_{i,0}-v\|+\|B_{i,-2}\|\le C r_i\), hence \(\|Z_i+V_i\|\le Cr_i\).

Average \(W_i,Z_i\) over the scales as columns for the three rows, denoting the resulting matrices by \(W',Z\). For each row write \(U=\mathbb E_i U_i\), and let \(\Delta\) be the sum over rows of
\(\mathbb E_i[\sigma_i+\mathbb E_\theta\|U_i(\theta)-U(\theta)\|^2]\).
Define
\[
       W=W'+G(G-\mathbb E_i B_{i,0}^{\rm diag})^t ,
\]
where the \(j\)-th entry of \(B_{i,0}^{\rm diag}\) is \(e_j^t B_{i,0}\) for the perturbation of row \(e_j^t\). This correction has second norm \(O(e^{-\ell/16})\). In what follows \(O(e^{-c\ell})\) permits a smaller fixed positive \(c\) at each occurrence. Parseval on \(U\) and the variance identity for the \(U_i\)'s give
\[
 \begin{gathered}
   FW=\lambda G^t,\qquad FZ=0,\qquad
              \|W\|_\infty+\|Z\|_\infty\le C e^{\ell/8},\\
   \|W\|^2+\|Z\|^2+\Delta
                    \le2\Re\int\operatorname{tr}Z+O(e^{-c\ell}).
 \end{gathered}                                                     \tag{JPS10}
\]
In particular both matrices have bounded second norms. These are algebra matrices even though the reference \(v\) used to measure the variance is only measurable.

Put \(A_1=Z^*v\) and \(D_1=(v^*W)^t\), both columns. We claim
\[
       \|D_1-A_1\|\le C(\ell^{-1}+\sqrt{\Delta/\ell}).              \tag{JPS11}
\]
This is the variance argument of R404 (LAP7) with the unit vector \(v\). For completeness, before averaging, in each coordinate put
\[
 L_i=\frac2{r_i}\mathbb E_\theta\bar\theta
                [1-\Re(v^*G_i(\theta))]=-(v^*W_i+V_i^*v).
\]
We have \(|L_i|\le4/r_i\). With \(k(i)=\lfloor i/2\rfloor\), split \(|L_i|\le M_i+R'_i\) where
\[
 \begin{split}
 M_i&=2r_i\mathbb E_\theta |U_{k(i)}|^2,\\
 R'_i&=\min\{4/r_i,\ 2r_i\mathbb E_\theta |U_i-U_{k(i)}|^2+
                      r_i^{-1}\mathbb E_\theta(1-|G_i|^2)\}.
 \end{split}
\]
Indeed \(2(1-\Re(v^*G_i))=|G_i-v|^2+1-|G_i|^2\). By the bounds \(|U_{k(i)}|\le 2/r_{k(i)}\) and \(E_{k(i)}\le C\), \(\|M_i\|\le C r_i/r_{k(i)}\). The sum of these norms is bounded. Also \(\|R'_i\|_1\le r_i d_i\) with
\(d_i=2\mathbb E_\theta\|U_i-U_{k(i)}\|^2+\sigma_i\), and \(\sum_i d_i\le C n\Delta\) by subtracting the common \(U\) and using multiplicity at most two. For \(i\ge j\),
\(\int R'_i R'_j\le4d_i\,2^{j-i}\).
Thus \(\|\mathbb E_i R'_i\|\le C\sqrt{\Delta/n}\). Replacing the mean of \(-V_i\) by the corresponding column of \(Z\), and \(W'\) by \(W\), costs \(O(e^{-c\ell})\). This proves (JPS11).

### 5.2. Retaining both resolvents

Since \(x=T1\), the algebra identities (JPS10) imply
\[
          P_X(Z^*x)=0,\qquad
          P_{\bar X}((x^*W)^t-G)=0 .
\]
Test by multiplying each column of \(Z,W\) by an arbitrary algebra scalar before pairing with \(x\). The bounds in (JPS10) and \(\|x-v\|\le Ce^{-\ell/2}\) now give
\[
    \|P_X A_1\|+\|P_{\bar X}(D_1-G)\|\le C e^{-c\ell}.
\]
In particular \(\int\operatorname{tr}(PZ)=\langle v,A_1\rangle=O(e^{-c\ell})\) by replacing \(v\) by \(G\). As \(QZ=0\), completing the square in (JPS10) yields
\[
  \|W\|^2+\|A_1\|^2+\Delta+\|\Pi(Z-I)\|^2\le1+O(e^{-c\ell}).       \tag{JPS12}
\]

For the \(B\) term set \(A_2=(I-P_X)A_1\). By (JPS11) and the last projection estimates, for \(\tau=C_0/\ell\) with \(C_0\) large,
\[
   \|A_1\|^2+\Delta/3+O(1/\ell)
       \ge\|A_2\|^2+\tau^{-1}\|P_{\bar X}(A_2-G)\|^2
       \ge\langle f_\tau(B)G,G\rangle.
\]
The last inequality is the Hilbert minimum of R404 §4. Indeed with \(U_0=P_{\bar X}|_{X^\perp}\), the minimum over \(A_2\in X^\perp\) is the form of \((U_0U_0^*+\tau I)^{-1}\) at \(P_{\bar X}G\). Conjugation takes \(U_0U_0^*\) to \(I-B\), and \(P_{\bar X}G\) to \(JG\), giving the stated form.

For the \(C\) term write \(r_0=M_G^*W\), applying the adjoint to each column and listing the outputs as a column. Replacing \(G\) by \(v\) in the compressed products costs \(O(e^{-c\ell})\), so
\(\|r_0\|\le C(\ell^{-1}+\sqrt{\Delta/\ell})\)
by (JPS11) and the estimate of \(P_X A_1\). For any column \(y\in X^3\),
\[
  \langle G,y\rangle=\langle W,Ty\rangle
     =\langle W,(T-M_G)y\rangle+\langle r_0,y\rangle .
\]
Here the new slot is the first slot, so columns are paired with columns. Since \(T^*M_G=I\) and \(\|G\|_\infty\le1+b\),
\[
    \|(T-M_G)y\|^2
           \le\langle(C^{-1}-I+3b I)y,y\rangle.
\]
Use Cauchy–Schwarz with the extra slot \(\sqrt{\tau/2}\,y\), and \(3b\le\tau/2\), to get
\[
 \begin{split}
  \|W\|^2+\Delta/3+O(1/\ell)
      &\ge\|W\|^2+2\tau^{-1}\|r_0\|^2\\
      &\ge\langle(C^{-1}-I+\tau I)^{-1}G,G\rangle
       \ge\langle f_\tau(C)G,G\rangle .
 \end{split}
\]
The first inequality uses \(C_0\) sufficiently large. For the last use \(1-t+\tau t\le1-t+\tau\). In both resolvents one can replace \(G\) by \(x\) for an exponentially small error, since their norms are at most \(1/\tau\).

### 5.3. Exterior term and cost

Set \(e=G\operatorname{tr}Z-ZG\in A^3\). Its entries are sums of two by two minors of \(G\) and the columns of \(Z\). By [R400 (ECD2)](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md) with a kernel column and a coordinate vector, each such minor lifts through \(F\) at algebra cost \(O(q e^{\ell/8})\). Here \(FG=\lambda,\ \|G\|_\infty\le2,\ FZ=0\) as algebra identities. Thus the least lift formula gives
\[
       \|C^{1/2}e\|\le C_* b e^{\ell/8}\le C_* e^{-7\ell/8}.
\]
This uses the division itself, before applying the adjoint to \(1\).

Write \(\mathcal D(Y)=v\operatorname{tr}(\Pi Y)-\Pi Yv\). Since \(QZ=0\), the \(P\) terms cancel in \(v\operatorname{tr}Z-Zv\), giving \(\mathcal D(Z)\). The difference from \(e\) is \(O(e^{-c\ell})\) in second norm by (JPS10). Pointwise
\[
         |\mathcal D(Y)|^2=|\Pi Y|_{\rm HS}^2-|\Pi YQ|_{\rm HS}^2 .
\]
Indeed \(\Pi\) has rank one and the two terms of \(\mathcal D(Y)\) are orthogonal. Also \(\mathcal D(I)=v\). Therefore
\[
 \begin{split}
   \|\Pi(Z-I)\|^2+O(e^{-c\ell})
      &\ge\|e-x\|^2+\eta^{-1}\|C^{1/2}e\|^2\\
      &\ge \langle C(C+\eta I)^{-1}x,x\rangle,
 \end{split}
\]
where the minimum in the last inequality is attained at \(\eta(C+\eta I)^{-1}x\). Together with §5.2 and (JPS12) this proves (JPS9).

For \(u\ge0\), set \(K=1+\tau+\eta\). For \(0<t\le1\),
\[
 \frac{t/(1+ut)}{f_\tau(t)+t/(t+\eta)}
     =\frac{(1+\tau-t)(t+\eta)}{K(1+ut)}
     \le \frac1{(1+\sqrt{1+u})^2}+O(\tau+\eta).
\]
Use \(\max_{0\le t\le1} t(1-t)/(1+ut)=(1+\sqrt{1+u})^{-2}\). The corresponding product inequality holds at zero too. For small \(u\) use the law minimizing the second formula in (JPS4), which satisfies \(d\le u\). Integrate the inequality against the spectral measure of \(C\) at \(x\), and omit the nonnegative \(B\) term in (JPS9). This yields
\[
    R(u)^{-1}\ge 1+d-\frac{u}{(1+\sqrt{1+u})^2}
                 -O\left(\frac{u}{\log(1/(b+u))}\right).
\]
Dropping \(d\) and inverting gives (JPS3).

## 6. A uniform gain at every relative parameter

There is another use of the two modes in §3. This time keep a fixed, nonzero radius and the full dependence on the defect \(d\). For \(m\ge3\) set
\[
    k=m-2,\qquad c_m=\frac{\sqrt{1+4km}-1}{2k}>1,
             \qquad k c_m^2+c_m=m .
\]
There is a constant \(c_*>c_m\) depending only on \(m\) such that on a tail
\[
 \boxed{\quad
   T^*(I+u C)^{-1}T\ \ge\ (1+u/c_*)^{-1} I
      \quad\text{on every law for all }u\ge0 .
     \quad}                                                        \tag{JPS13}
\]
In particular \(R(u)\le1+u/c_*\) for **every** \(u\), and for the two-slot infimum algebra inverse cost of [R413](2026-12-27-r413-two-exponents-and-a-fixed-tensor-replacement.md),
\[
                      M_2\le M^2/\sqrt{c_*}.                       \tag{JPS14}
\]
Use \(s M_2\le L(s)\) and send \(u\to\infty\) at each fixed parent. Equivalently (JPS13) at infinity gives \(\|T^2 a\|^2\ge c_*\|a\|^2\) for every test vector, with the second \(T\) acting entrywise. Indeed multiply by \(u\) and take the limit using bounded \(C^{-1}=T^*T\) at the fixed parent. At \(m=3\), \(c_3=(\sqrt{13}-1)/2\).

To prove the operator inequality take any unit \(a\in X\), and for this section put
\[
                x=Ta,\quad w=\|x\|^2=1+d,\quad y=d/w\in[0,1).
\]
Use (JPS6) starting at \(a\) in place of \(1\), so \(H1\) there becomes \(Ha\). The radius can be any fixed \(r<1\) by R200 (PAA2), since \(\rho=(1-C_* b r)^2-r^2>0\) eventually. Write \(t=r^2\). As in (JPS7), choose the positive-mode output \(Ty'\) to be the projection of \(e_j a\) onto \(\mathcal K^\perp\), omit the nonpositive term and maximize in the other mode. Summing over \(j\) now gives
\[
 \begin{split}
  \left\langle C(I-\rho C)^{-1} x,x\right\rangle
     &\le \sum_j\|P_\mathcal K(e_j a)\|^2+
                   m d/t+O_m(b/r)\\
     &\le k+y+m d/t+O_{m,\delta}(\lambda/\sqrt w+b/r).
 \end{split}                                                       \tag{JPS15}
\]
The coefficient \(m d/t\) comes from the exact constant loss \(m(w-a_r^2)/r^2\). For the last line use \(a(I-Q)-xG^*/w\) as the comparison matrix from §3. Indeed \(\langle G a,x\rangle=1\), and \(x=Ta\) is still orthogonal to analytic kernel columns. The term containing \(QG\) is bounded by \(C_\delta\lambda/\sqrt w\) by Cauchy–Schwarz. As \(\|G\|_\infty\) tends to one, the other terms have upper limit at most \(m-1+1/w-2/w=k+y\). There is no multiplier bound on \(a\) or \(x\).

Divide (JPS15) by \(w\), recalling \(k\ge1\). In the probability spectral measure of \(C\) at \(x/\sqrt w\), the mean of \(v(s)=s/(1-\rho s)\) is at most
\[
                  A=(k+y)(1-y)+m y/t+K_{m,\delta,t} b .
\]
Now \((1+us)^{-1}=1-u v(s)/(1+(\rho+u)v(s))\), a decreasing convex function of \(v(s)\). Consequently
\[
        \langle (I+uC)^{-1}x,x\rangle
                \ge\frac{w}{1+u/(\rho+1/A)} .                     \tag{JPS16}
\]
For \(w\le2\) we show \(w(\rho+1/A)\ge c_*\). Put
\[
       y_*=\frac{m}{(m+k c_m)^2},\qquad t=c_m y_* .
\]
This gives \(0<t<1\), since \(1<c_m<2\) and \(m\ge3\). As a function of \(y\),
\[
       1-t+\frac1{k+m y/t}
               \ \ge\ c_m(1-y),\qquad 0\le y<1.
\]
Indeed at \(y_*\) the derivative is \(-c_m\), and equality of the values follows from \(1+c_m/(m+k c_m)=c_m\). Use the tangent line of this strictly convex function. Now \((k+y)(1-y)=k-(k-1)y-y^2\le k\), strictly at \(y_*>0\). Hence
\[
      c'=\min_{0\le y\le1/2}
          \frac{1-t+1/((k+y)(1-y)+m y/t)}{1-y}
                         >c_m .
\]
Take \(c_*=(c_m+\min(2,c'))/2\). For \(w\le2\) the claim follows on a tail by uniform continuity and \(\rho=1-t+O_m(b)\). For \(w>2\) use instead the elementary \(\langle(I+uC)^{-1}x,x\rangle\ge w/(1+u)\), already enough for (JPS13). For \(w\le2\), (JPS16) gives an inverse scalar upper bound \(w^{-1}+u/c_*\le1+u/c_*\). This proves (JPS13) without a bound on \(u\) in terms of \(M\).

The same inequality controls the finite ordered systems \(L_j(s)\) of [R417](2026-12-27-r417-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law.md) with **all** levels using the ratio \(s=\lambda\sqrt u\). More precisely, for every \(j\ge0\),
\[
            L_j(s)^2/M^2\le
                    \sum_{i=0}^j u^i c_*^{-\lceil i/2\rceil}.     \tag{JPS17}
\]
Here \(L_0=M\) and one can use the same defining equations at \(s\ge1\). To see this, let \(Q_j\) give the minimal squared array norm as a form on scalar right sides \(a\in X\) at the normalized equations \(T^*Y_0=a,\ T^*Y_i=\sqrt u\,Y_{i-1}\). Eliminate the tail. The entrywise action on the remaining ordered slots gives
\[
          Q_0=C,\qquad Q_{j+1}=[T^*(I+u Q_j)^{-1}T]^{-1}.
\]
This follows by minimizing the form of \(I+u Q_j\) at \(Y_0\) under \(T^*Y_0=a\). If \(Q_j\le D_j I\) then \(Q_{j+1}\le(1+u D_j)C\), and hence by (JPS13)
\(Q_{j+2}\le(1+u(1+uD_j)/c_*)I\).
The initial bounds are \(D_0=1,\ D_1=1+u/c_*\), yielding the displayed sum by induction. At each finite \(j\) the law attaining the algebra cost exists by R417 §1, giving (JPS17) by testing at \(a=1\). In particular the right side is bounded uniformly in all finite \(j\) whenever \(u^2<c_*\), by \((1+u/c_*)/(1-u^2/c_*)\). This argument does not assert a common minimizing algebra array at infinite depth.

For the unequal ratios \(s_1,\ldots,s_j>0\) of [R420 §1](2026-12-27-r420-unequal-weights-and-an-operator-estimate-on-the-bidisk-law.md) the same proof gives
\[
     L^2/M^2\le\sum_{i=0}^j c_*^{-\lceil i/2\rceil}
                 (M^i S_i)^2,\qquad S_i=\prod_{p=1}^i s_p .         \tag{JPS18}
\]
Indeed an adjacent pair contributes the recursion \(1+u_1(1+u_2 D_{\rm tail})/c_*\), where \(u_p=M^2 s_p^2\) and the tail starts at the third ratio. This finite bound alone does not furnish both small relative excess and the small factor \(1/(L S_{2h})\) in (UWO4). For instance if the right side of (JPS18) is at most two, then \(L S_{2h}\le 2M^{1-2h}c_*^{h/2}\) for every \(1\le 2h\le j\).

## 7. Scope and next test

On original exact laws in length three, (JPS9) implies a constraint on the joint size of the two first projections. For \(p=\|Jg\|^2\) Jensen gives \(\langle f_\tau(B)g,g\rangle\ge p/(1+\tau-p)\). Using the last scalar comparison at \(u=0\) gives
\[
        4\langle Cg,g\rangle+\frac{p}{1+\tau-p}
                         \le1+O(1/\log(1/b)).
\]
Here \(p\le\langle Cg,g\rangle\) by §2. In particular a sequence attaining slope \(1/4\) must have \(p\to0\) on every original law attaining that slope. The converse is not obtained. The more precise bound for \(p\) alone in R408 follows also by \(C\ge B\) in (JPS9).

The sharper argument in §5 loses uniformity once \(d\) is no longer small. In particular the comparison \(d\le u\) cannot justify using (JPS9) for \(u\to\infty\). The spectral bounds on \(g\) at \(d=0\) still permit mass at a fixed small positive spectral value. The all-parameter estimate of §6 gives a fixed factor in \(M_2/M^2\) and leaves its vanishing unresolved at length three or higher. A next test is to retain the discarded negative term in (JPS15) and analyze the two simultaneous near-equalities for the angle operator and the kernel projection, or to detect a new obstruction from the discrepancy between \(B\) and \(C\) at positive slope. No strict slice estimate or resolution of the full problem is claimed.
