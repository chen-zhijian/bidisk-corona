# R465. Large angular degrees in the quotient on rotating lines

28 December 2026. Endpoint. Working proof. Use the rotation in the direction left open by [R463 §4](2026-12-28-r463-two-independent-inner-coordinates-and-common-slice-bounds.md). This note gives a uniform estimate on part of a quotient in which a large exact Hilbert inverse cost for a **pair** would have to appear. An estimate on all of this quotient would be stronger. We do not establish it.

## 1. Coordinates and the test

Let \(z=\zeta,\ w=\zeta t\), with \(\zeta\) normalized Haar and \(t\) distributed according to an arbitrary circle probability \(\beta\), independently. Write \(\mu_\beta\) for this law on the two-torus. It represents the origin and belongs to \(\mathcal P_z\). Define
\[
 \mathcal K=H^2_\zeta(L^2(\beta)),\qquad
 X=\overline A^{L^2(\mu_\beta)}=
         \bigoplus_{n\ge0}\zeta^n\mathcal P_n,\qquad
 \mathcal P_n=\operatorname{span}\{1,t,\ldots,t^n\}\subset L^2(\beta).
\]
Here \(A=A(\mathbb D^2)\). The description follows directly from monomials. Also put \(V_j=\operatorname{span}\{t^k:-j\le k\le j\}\), and let \(P_j\) be the orthogonal projection onto \(V_j\) in \(L^2(\beta)\). No independence or orthogonality of powers of \(t\) is assumed. All projections act componentwise when needed.

Let \(N\) be an analytic algebra column of length \(m\) with \(\delta\le|N|\le1\) on the closed bidisk, \(0<\delta<1\). Write \(N\) also for \(N(\zeta,\zeta t)\). For \(y=\sum_{n\ge0}\zeta^n y_n\in\mathcal K\), let \(H=(I-P_X)Ny\) using projection in \(\mathcal K\). There exist \(C,c,L_0>0\), depending only on \(m,\delta\), such that for every real \(L\ge L_0\)
\[
 \boxed{\quad
  \sum_{n\ge0}\|(I-P_{\lceil 2L(n+1)\rceil})y_n\|_{L^2(\beta)}^2
       \le C\|H\|^2+C e^{-cL}\|y\|^2 .\quad}                   \tag{RAQ1}
\]
One can replace \(y\) by \((I-P_X)y\) on the right since \(NX\subset X^m\), and this replacement does not change the left side. This estimate concerns simultaneous approximability by Laurent polynomials of degree comparable to total degree. It leaves a region on **both** sides of the analytic interval \(0,\ldots,n\).

## 2. Proof using a delayed inverse

Take a dyadic integer \(D\ge L\), set \(r=e^{-L/D}\), and use \(Y_r(\zeta,t)=Y(r\zeta,t)\) for functions expressed in the \((\zeta,t)\) variables. In particular \(N_r=N(r\zeta,r\zeta t)\). It is bounded by one with the same gap on \(|\zeta|\le1,\ |t|\le r^{-1/2}\). Its \(\zeta\)-derivative there has norm \(\le C D/L\) by Cauchy since it extends boundedly to \(|\zeta|\le r^{-1/2}\) on that \(t\)-disk. By [R016 (V1)](2026-12-26-frequency-variation.md), scaling the \(t\)-disk, there exists a bounded row \(J\), analytic there in both variables, with
\[
                 J N_r=\zeta^d,\quad d=\lceil D/L\rceil,\quad
                 \|J\|_\infty\le C.
\]
Indeed the constant multiplying \(d\) in the derivative hypothesis can be enlarged by an absolute factor. We can take disk algebra boundary values as in (V1).

For \(k=\lfloor D/32\rfloor\) use the low frequency operator \(S_k\) with multiplier \(2(1-|j|/(2k))_+-(1-|j|/k)_+\). It has norm at most three by Fejér averaging, is one up to \(k\) and zero from \(2k\). Define
\[
              U=\zeta^{-d} S_k^t J,\qquad W=S_k^\zeta N_r,
                       \qquad E=1-UW.
\]
Here \(S_k^t\) acts in the angular variable \(t\), **before** restricting to \(\beta\), and \(S_k^\zeta\) acts in \(\zeta\). The two discarded tails on the unit torus are bounded by \(C r^{k/2}\). In fact each difference is bounded on the enlarged circle of radius \(r^{-1/2}\) and divisible by the \(k\)-th power in its variable. Hence
\[
                \|U\|_\infty\le C,\qquad \|E\|_\infty\le C e^{-cL}.
                                                                    \tag{RAQ2}
\]
Both \(U,E\) are polynomials in \(t\) of degree at most \(4k\) and have no \(\zeta\) powers below \(-d\), because the \(j\)-th \(\zeta\) coefficient of \(N_r\) has \(t\)-degree at most \(j\). The estimates in (RAQ2) are uniform in \(D,\beta\).

Let \(T_D=P_{2D}-P_D,\ B_D=P_{4D}-P_{\lfloor D/2\rfloor}\), and let \(Z_D\) select the \(\zeta\) indices from zero through \(\lfloor D/L\rfloor\). For \(L_0\) sufficiently large we have \(\lfloor D/L\rfloor+d\le k\). The identity \(y_r=U W y_r+E y_r\) gives
\[
      T_D Z_D y_r=T_D Z_D U B_D H_r+T_D Z_D E B_D y_r .           \tag{RAQ3}
\]
To check it, \(W y_r\) can be replaced by \(N_r y_r=(Ny)_r\) since their difference starts above \(k\) in \(\zeta\). The coefficients of \((P_X Ny)_r\) which can reach \(Z_D\) have indices at most \(k\), hence \(t\)-degree at most \(k\), so after multiplication by \(U\) they are killed by \(T_D\). Finally a multiplier of \(t\)-degree at most \(4k\) maps \(V_{\lfloor D/2\rfloor}\) into \(V_D\), and maps \(V_{4D}^\perp\) into \(V_{2D}^\perp\), the latter fact by testing the adjoint on \(V_{2D}\). This last check is the reason to use symmetric Laurent intervals.

Since \(r^n\ge e^{-1}\) on \(Z_D\), (RAQ2)–(RAQ3) imply
\[
             \|T_D Z_D y\|^2\le C\|B_D H\|^2+C e^{-cL}\|B_D y\|^2.
\]
Sum over all dyadic \(D\ge L\). The projections \(B_D\) have bounded overlap in the increasing filtration \(V_j\), whose union is dense by trigonometric approximation. At each \(n\), starting with the first dyadic \(D\ge L(n+1)\), all the annuli \(T_D\) occur, and that first \(D\) is at most \(2L(n+1)\). This proves (RAQ1). In particular no loss depending on the extreme frequencies, density, or size of the support of \(\beta\) enters the summation.

## 3. Where a pair of large inverse cost would be seen

Take \(F=(F_1,F_2)\), \(N=(-F_2,F_1)^{\mathsf T}\), with the same gap and upper bound. Let \(K_X\) denote the infimum of \(\|G\|_{X^2}\) under \(FG=1,\ G\in X^2\). Fix an individual algebra inverse \(G_0\), with no uniform bound assumed. In \(\mathcal K^2\) choose \(U\) with \(FU=1,\ \|U\|_\infty\le C_\delta\): for each \(t\) solve in the disk \(\zeta\); finitely many such disk algebra inverses, corrected by division on neighborhoods in \(t\), give a measurable choice by a finite partition. Write \(G_0-U=N a\), where \(a\in\mathcal K\) by taking the determinant against an algebra inverse. Put \(y=(I-P_X)a\). This definition does not depend on the choice of \(G_0\), since a difference of inverses in \(X^2\) is in \(NX\) by the same determinant. Then
\[
          (I-P_X)Ny=-(I-P_X)U,\qquad
          \delta\|y\|-C_\delta\le K_X\le \|y\|+C_\delta .        \tag{RAQ4}
\]
For the upper bound use \(G_0-N P_X a\), and for the lower bound use \(G=U+N(y+x)\) with \(x\in X\). These estimates follow without any uniform condition on the initial algebra inverse. In fact
\(\inf_{x\in X}\|U+N(y+x)\|\) is exactly \(K_X\).

Thus if this cost is unbounded along such tests, the unit vectors \(y/\|y\|\) have a vanishing quotient image and at most \(Ce^{-cL}\) limiting squared mass beyond the Laurent degrees in (RAQ1). This is a necessary condition even for unbounded exact cost, which by itself would not imply failure of bounded-budget approximation. The interval of degrees up to \(2L(n+1)\) still has growing dimension. Controlling the two remaining angular sides, or showing why proximity to the actual row excludes concentration there, is the next question.
