# R414. Descent in the parameter radius and the first adjoint

27 December 2026. Endpoint, conditional on failure. The row in the conclusion has the original length and uses \(m\) additional coordinates. Its first projection tends to zero even for length greater than two. This is a result for that enlarged algebra. The estimates use a common holomorphic choice at every given size of perturbation. No continuity of a choice as the size varies is required.

## 1. Choice of the row

Let \(F\) be the selected bidisk parents in [R413 §1](2026-12-27-r413-two-exponents-and-a-fixed-tensor-replacement.md), with the notation \(K(r), M, q\) there. Put \(R=c/q\) with the small fixed constant in that section and \(H=2m-3\). For all sufficiently large \(M\),
\[
             M\le K(r)\le C M^H q^{-(H-1)}
                      \qquad(0\le r\le R).
\]
The reciprocal inverse cost is Lipschitz in the row norm by a geometric series as in R199 §1, so \(K\) is continuous on this interval. Set \(D=\log(K(R)/M)\ge0\),
\[
       Q=4(1+D)/R,\qquad
       r\in\arg\max_{0\le y\le R}\{\log K(y)-Q y\}.
\]
Comparison with zero gives \(0\le r\le R/4\), and
\[
                K(r+u)\le e^{Qu}K(r)\qquad(0\le u\le R-r).
                                                                    \tag{RAD1}
\]
In particular \(Q=O_{m,\delta}(q\log M)\), and \(Q=O_\delta(q)\) for pairs.

Let \(B=F-r t^t\) on the joint polydisk, \(\lambda=1/K(r)\le1/M\), \(b=\lambda Q=o(1)\). It has gap \(\delta-o(1)\) and upper bound \(1+o(1)\). If desired divide by \(1+\sqrt m\,r\) to have upper bound one. This divides \(\lambda\) by the same factor and leaves the normalized column and the normalized adjoint unchanged. The unscaled convention is used below.

For any \(0<u\le1/Q\) we have a joint algebra column \(Y(\xi)\), including another independent polydisk \(|\xi|_\infty\le1\) of length \(m\), with
\[
          (B-u\xi^t)Y(\xi)=\lambda,\qquad
              \|Y\|_\infty\le e^{2Qu}.                            \tag{RAD2}
\]
In an inverse at radius \(r+u\) with slack factor \(e^{Qu}\), substitute \((rt+u\xi)/(r+u)\) and multiply by \(\lambda\). Write \(Y_0=Y(0)\), and \(Y_i=\partial_{\xi_i}Y(0)\), \(1\le i\le m\). Then
\[
                   BY_0=\lambda,\qquad BY_i=u(Y_0)_i .             \tag{RAD3}
\]
Thus every \(Y_i\) is associated with the **same** central value. Applying the coefficient argument of [R409 §4](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md) at \(u=1/Q\) gives symmetric tensor inverses at all orders with
\[
               M(B^{\otimes n})\le e^2 K(r)Q^{n-1}\qquad(n\ge1).
                                                                    \tag{RAD4}
\]
All costs in (RAD4) are in the \(2+m\) coordinate algebra. Substitution at \(\xi=0\) or taking a coefficient there does not require a further enlargement.

## 2. Two tests of the Taylor coefficients

Work on \(X=\overline{A(\mathbb D^{2+m})}^{L^2(\nu)}\) for any probability on the closed joint polydisk. Use \(M_f\) for multiplication by an analytic array, with adjoint given by compressed conjugate transpose. Write \(T=M_B^*/\lambda\). For unit \(x\in X\) put \(d=\|Tx\|^2-1\ge0\), by testing against inverses arbitrarily close to the optimal cost. Denote \(S(V)=V^t\) for a column \(V\).

For the central column in (RAD2),
\[
 \begin{aligned}
  \|M_{S(Y_0)}^*x\|^2
         &\le (\lambda/u)^2\big(e^{4Qu}(1+d)-1\big),\\
  \|M_{Y_0}x-Tx\|^2
         &\le e^{4Qu}-1+d .                                      \tag{RAD5}
 \end{aligned}
\]
For the first line, integrate the squared norm of \(M_{Y(\xi)}^*Tx\) on the parameter torus. Parseval bounds the sum of the squares of its constant and first coefficients by \(e^{4Qu}(1+d)\). The constant equals \(x\), and (RAD3) gives \(M_{Y_i}^*Tx=(u/\lambda) M_{(Y_0)_i}^*x\). For the second use \(\langle M_{Y_0}x,Tx\rangle=1\). The same two statements hold for any unital completely contractive Hilbert representation of the joint algebra since the argument uses just multiplication and column bounds. We have used no general dilation theorem in more than two coordinates.

Now take any \(G\in (X\cap L^\infty)^m\) with \(|G|\le1\) a.e. and \(BG=c_0\lambda\), \(0<c_0\le1\). These entries act by multiplication on \(X\) by density of the algebra. Then
\[
  \boxed{\quad
   \|M_{S(G)}^*x\|\le
      \frac{\lambda}{u}\sqrt{e^{4Qu}(1+d)-1}
       +\sqrt{e^{4Qu}-1+d}+\sqrt{d+2(1-c_0)} .
          \quad}                                                  \tag{RAD6}
\]
Indeed \(\|M_Gx-Tx\|^2\le d+2(1-c_0)\) and
\(\|M_{S(G-Y_0)}^*x\|\le\|(G-Y_0)x\|_2\) by ambient multiplication. This latter comparison is used for the probability representation. In particular, at \(u=\lambda\), the squared bound is at most \(C(b+d+1-c_0)\). All constants in this last estimate can be absolute for \(b\le1\).

On every exact norming law for \(B\) the normalized minimizing column \(g\) satisfies \(T1=g,\ |g|=1,\ Bg=\lambda\). For clarity these facts in the larger algebra follow by the separation proof of [R099 §1](2026-12-26-exact-norming-law-and-defects.md). Separate the convex upper family of continuous majorants of \(|V|^2\) for \(BV=\lambda\) from the open set with maximum less than one on the joint torus. The separating functional is positive by upward closure and can be normalized to a probability. In the resulting \(X\) correct approximants by a fixed algebra inverse. Hence the least second norm remains one. Near-optimal algebra columns converge by orthogonal minimization to \(g\) with \(|g|=1\) almost everywhere. The map \(\lambda M_B^*(M_BM_B^*)^{-1}\) is a contraction by the algebra bound and sends \(1\) to \(g\). Equality of the norm at \(1\) gives \(M_BM_B^*1=\lambda^2 1\), hence \(T1=g\). This reasoning applies on any law with the same infimum. Thus, with \(Jv=P_X\bar v\),
\[
                \boxed{\quad \|Jg\|_2^2\le C b .\quad}             \tag{RAD7}
\]
By commuting adjoints and the contraction of the row \(S(g)\), the summed squares for all ordered words at any length \(n\ge1\) obey the same bound, uniformly in \(n\).

## 3. What a bidisk restriction would require

For the original row \(F\) take its own exact norming law and write \(g_F,J_F,\lambda_F=1/M\) in its probability representation. A direct calculation at the center with a joint inverse at radius \(v>0\) yields
\[
       \boxed{\quad
       \|J_F g_F\|_2\le(1+\lambda_F/v)
                       \sqrt{(K(v)/M)^2-1}.
                 \quad}                                         \tag{RAD8}
\]
Indeed multiply the inverse by \(\lambda_F\), use (RAD3) with \(B=F,u=v\), and apply (RAD5) at \(x=1,d=0\) with \(e^{2Qu}\) replaced by the actual normalized norm. Now \(Tx=g_F\), so the second term of (RAD5) measures the distance to the exact column. Let the slack tend to zero. In particular a positive lower bound on the first projection requires a definite relative increase already at radius \(v=\lambda_F\). It does not require a power increase there.

Restricting an inverse to \(t=0\) only shows its central cost is at most \(K(r)\). The enlarged norming law can be correlated in the shift coordinates and the base, and the identity at its constant vector reads
\[
                  M_F^*1=\lambda g+r P_X\bar t.
\]
There is no estimate here making the last term \(o(\lambda)\) or identifying that law with a bidisk norming law for \(F\). Thus (RAD7) does not improve the original three-entry bound in R408 by restriction. A next test is to choose an interval with small **relative** growth of \(K\), use holomorphicity to estimate all nonconstant parameter coefficients on the projected law, and quantify the remaining cost of removing \(rP_X\bar t\).
