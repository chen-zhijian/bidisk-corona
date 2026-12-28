# R415. One derivative on the base bidisk

27 December 2026. Endpoint. Working proof. We keep the constant and linear equations for a joint shift inverse from [R414](2026-12-27-r414-descent-in-the-parameter-radius-and-the-first-adjoint.md), with a uniform square budget on the base. This gives a spectral test, including a comparison with the first projection at an original norming law, and an exact expression for the extra term in the new norming equation.

## 1. Cost and duality

Let \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), with \(0<\delta\le |F|\le1\) throughout the closed bidisk. Use Euclidean norms on all tensors, so the norm on matrices is Hilbert–Schmidt. Write \(M,M_2,K(s)\) as in [R413](2026-12-27-r413-two-exponents-and-a-fixed-tensor-replacement.md) for this row (only use \(K(s)\) for \(\sqrt m\,s<\delta\)). For \(s>0\) define
\[
 L(s)=\inf\left\{\|(|Y|^2+|V|^2)^{1/2}\|_\infty:
          FY=1,\ FV=sY^t,\ Y\in A^m,\ V\in A^{m\times m}\right\}.
\]
The free index of \(V\) is its column index. Then
\[
 \max(M,s M_2)\le L(s)\le
  \min\{M\sqrt{1+s^2M^2},\,\sqrt{1+s^2}M_2,\, K(s)\}.              \tag{JET1}
\]
Omit the last upper bound when \(K\) is not in use. For the lower bound \(V/s\) is a two-slot inverse. For the upper bounds use \(V=s YY^t\), or \(V=sD,\ Y=D^t F^t\) with \(D\) a two-slot inverse, or take the constant and linear coefficients of a joint inverse by Parseval. The infima allow arbitrarily small slack.

For each torus probability \(\mu\) put \(X=\overline A^{L^2(\mu)}\), \(Jv=P_X\bar v\), \(T=M_F^*:X\to X^m,\ A_0=T^*T\). Use the same symbol \(A_0\) entrywise on columns. Thus \(M^{-2} I\le A_0\le I\) by testing near-optimal algebra inverses. There is the exact identity
\[
 \boxed{\qquad L(s)^{-2}=
       \min_{\mu}\left\langle
            A_0(A_0+s^2 I)^{-1}T1,T1
                        \right\rangle .\qquad}                    \tag{JET2}
\]
Use first-argument linear pairings. For a fixed law the least norm of the pair in the two equations is unchanged upon passing to \(X\). In fact, correct an approximating \(Y\) using a fixed algebra inverse of \(F\), then correct \(V\) columnwise by the same inverse times the remaining errors. The least squared norm of \(V\) for fixed \(Y\) is \(s^2\langle A_0^{-1}Y,Y\rangle\), by the least solutions \(sT A_0^{-1}Y_i\). Thus the reciprocal squared cost for this law is
\[
 \inf_{x\in X:\ \langle x,1\rangle=1}
    \left\langle A_0(A_0+s^2 I)^{-1}Tx,Tx\right\rangle .          \tag{JET3}
\]
Indeed, this is the constrained minimum for the positive invertible operator \(M_F(I+s^2 A_0^{-1})^{-1}T\), whose inverse quadratic form at \(1\) is the squared solution cost. In particular the expression in (JET2) is always at least \(L(s)^{-2}\).

Separate the continuous upper majorants of \(|Y|^2+|V|^2\) for feasible algebra pairs from the open set of functions with maximum strictly below \(L(s)^2\) on the torus. As in [R099 §1](2026-12-26-exact-norming-law-and-defects.md), convexity and upward closure give a positive separating probability \(\mu\), which attains the full paired cost. Set \(\lambda=1/L(s)\). The unique minimizing pair normalized by \(\lambda\), denoted \(g,V_0\), satisfies
\[
 Fg=\lambda,\quad FV_0=s g^t,\quad |g|^2+|V_0|^2=1
                                   \quad\mu\text{-a.e.}           \tag{JET4}
\]
The last identity follows from convergence in second norm of normalized uniform near-minimizers by orthogonal minimization. To verify that \(x=1\) suffices here, the quadratic form in (JET3) is at least \(\lambda^2 I\) as an operator bound: multiply any near-minimizing uniform pair by a scalar analytic input to solve with that right hand side, and apply the same least-norm formula. Thus the inverse form is at most \(\lambda^{-2} I\), with equality on \(1\), proving (JET2). The same proof works for any law attaining the paired cost.

## 2. The additional term

Use any law attaining the paired cost. Let \(d=\|V_0\|_2^2\) and \(x=s A_0^{-1}g\), a column with \(m\) entries. Then, with \(z=\lambda x\),
\[
  \begin{split}
   T1&=\lambda g+s z,\quad
     T x_i=(V_0)_{\cdot i},\qquad
     z_i=P_X\big(g^*(V_0)_{\cdot i}\big),\\
   \|z\|^2&\le\min\{(M/L(s))^2 d,\ d(1-d)\},
                   \qquad \langle z,g\rangle=(\lambda/s)d .       \tag{JET5}
  \end{split}
\]
Indeed \(\lambda T1=(I+s^2 A_0^{-1})\lambda^2 g\) follows from the least solution formula and equality at \(1\) in (JET3), or equivalently
\(g=\lambda^{-1} (I+s^2 A_0^{-1})^{-1}T1\).
The \(T x_i\) identity follows by minimum norm for the second equation, and \(M_g^*T=\lambda I\) gives the projection. For the estimates use \(T^*T\ge M^{-2}I\) and
\(\int |g|^2 |V_0|^2\le d(1-d)\) by (JET4). Finally \(d=s^2\langle A_0^{-1}g,g\rangle\).

The last identity implies, on putting \(\ell=\|T1\|\),
\[
 \begin{aligned}
  \ell^2&=\lambda^2(1+d)+s^2\|z\|^2,\qquad \ell\ge1/M,\\
  \|Jg\|^2&\le \ell^2/s^2
    \le (1+d)(\lambda/s)^2+
           \min\{(M/L(s))^2d,\ d(1-d)\}.                          \tag{JET6}
 \end{aligned}
\]
For the middle bound use \(sJg=P_X(V_0^*T1)\) and (JET4). More generally for \(u\in X\)
\[
 s J(ug)=P_X\!\left(V_0^*
             \big[\lambda g+s(V_0^t\bar g)\big]\bar u\right).
                                                                    \tag{JET7}
\]
First take algebra \(u\) and commute adjoints in \(s g^t=FV_0\), then drop the intermediate projections against analytic multipliers and use (JET5). The formula passes by continuity, since all factors in the bracket on the right are bounded. Also, at every point of differentiability of \(\log L(s)\) with respect to \(\log s\),
\[
                  \frac{d\log L(s)}{d\log s}=d .                  \tag{JET8}
\]
Indeed for this fixed law the minimal cost as a function of \(s^2\), squared, is the infimum of affine functions \(\|Y\|^2+s^2\langle A_0^{-1}Y,Y\rangle\) over \(FY=1\), and its derivative there is the slope at the minimizer. This follows by testing each minimizer at the other parameter and using continuity of the minimizer from the invertible operator formula. The law touches the global cost from below. Thus at differentiability the derivatives agree, giving (JET8). The global log cost is nondecreasing and 1-Lipschitz in \(\log s\) by rescaling \(V\), hence absolutely continuous on bounded intervals.

In particular for every \(u\in X\), including unbounded inputs, (JET7) yields
\[
          \|J(ug)\|_2
                \le\left(\frac{\lambda}{2s}
                             +\frac{2}{3\sqrt3}\right)\|u\|_2 .   \tag{JET9}
\]
Maximize \(|V_0|\,|g|\) and \(|V_0|^2 |g|\) under (JET4). This holds without selecting any special parents. The \(d(1-d)\) in (JET6) is still useful when \(d\) is small, as is the ratio \(M/L(s)\) when the second equation is expensive.

## 3. Consequences for testing the original law

Write \(g_F,J_F,T_F,A_F\) for the normalized minimizing column and the corresponding \(J,T,A_0\) on an **original** exact law for \(F\). Thus \(T_F1=g_F/M\), \(|g_F|=1\). Let \(p=\|J_F g_F\|^2\). For \(s>0\),
\[
 \boxed{\quad
     \frac{M^2}{L(s)^2}
       \le 1-s^2\langle(A_F+s^2 I)^{-1}g_F,g_F\rangle
       \le 1-\frac{s^2 p}{M^{-2}+s^2}.
       \quad}                                                     \tag{JET10}
\]
Use that law in (JET2). To see the last inequality, take any unit column \(v\in X^m\) of the original law. We have \(\|J_F v\|\le1\) and
\(\|T_F J_F v\|\le1/M\) with entrywise use of \(T_F\), by \(T_F J_F v_i=P_X(\bar v_i g_F)/M\), first for algebra inputs and then by continuity. Also the supremum of \(|\langle g_F,J_F v\rangle|\) is \(\sqrt p\) by the symmetric bilinear integral. Use Cauchy–Schwarz with the two powers \(1/2,-1/2\) of \(A_F+s^2 I\). In particular (JET10) improves the right side of the bound on \(p\) obtained by simply squaring (RAD8), since \(L(s)\le K(s)\) where the latter is used.

There is also a useful consequence on a moving range of parameters. Along any sequence with \(M\to\infty\) and
\[
                \log(M_2/M)=o(\log M),
\]
choose \(0<a<b<1\). By (JET1), (JET8) and integration in log scale there is a differentiability point \(s\in[M^{-b},M^{-a}]\) with
\[
          d\le\frac{\log(M_2/M)+\tfrac12\log(1+M^{-2a})}
                        {(b-a)\log M}=o(1).
\]
This holds for pairs selected by R199, by (HST9) in R409. In every dimension (PEX3) gives a version with arbitrary fixed positive tolerance by first replacing the row by a suitable fixed tensor power. For that replacement one uses its own \(M,M_2\) and chooses the tolerance in (PEX3) small compared with \(b-a\). The paired law thus has \(\|g\|_2^2=1-d\), \(\|Jg\|^2\le d+2M^{-2+2b}\) and \(\|T1\|\le \sqrt{2}/M+s\sqrt d\). The projection and the unnormalized adjoint are both small when the tolerance vanishes.

This does not show \(\|T1\|=(1+o(1))/M\): the term \(s\sqrt d\) can be much larger than \(1/M\). Nor is \(\lambda\) necessarily \((1-o(1))/M\). In (JET5), \(P_X\) cannot be dropped before taking the norm of \(z\), and the equality (JET7) uses only multiplication of analytic tests. In particular one cannot iterate (JET7) with a nonanalytic test containing a factor \(\bar V_0\). A next test is to use both the quadratic identity for \(\ell\) and the constraint \(Tz_i=\lambda(V_0)_{\cdot i}\) to force a better relative bound or construct a second near-minimal vector.
