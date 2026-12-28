# R402. Representing a first projection by an analytic kernel matrix

27 December 2026. Endpoint. Conditional on failure. We dualize the signed perturbation estimate on one Hilbert space of sequences. This gives an analytic representative of all trace tests against a prescribed second norm input, even when the input has no uniform algebra bound. In particular we can test the representative against itself. Compared with [R398 (TEP2)](2026-12-27-r398-two-perturbations-and-the-first-projection.md), the resulting bound replaces \(24/79\) by \(88/343\) on the odds scale. Vanishing at degree one for \(m>2\) remains open.

## 1. Claim and limit convention

Use the selected failing rows \(F\), reciprocal cost \(\lambda\), exact probabilities \(\nu\), minimizing columns \(g\), second norm spaces \(X\), \(J\) and \(b\to0\) of R398 §1, without additional slice assumptions. The row length \(m\) and gap parameter \(\delta>0\) are fixed. On these same laws
\[
             \limsup\|Jg\|^2\le \frac{88(m-2)}{343+88(m-2)}.       \tag{KTR1}
\]
The bound is \(88/431\) for \(m=3\). We prove a stronger representation first.

Take any subsequence and a free ultrafilter on it. In the Hilbert ultraproduct \(\mathcal L\) of the scalar \(L^2(\nu)\)'s write \(\mathcal X\) for the ultraproduct of their \(X\)'s. Elements have bounded second norms along the sequence, with sequences of vanishing limiting second norm identified with zero. Inner products are ultralimits, linear in the first entry. We use the integral symbol for limiting pairings, also for bilinear integrals without conjugation. Completeness follows by choosing a rapidly Cauchy subsequence and representatives satisfying the successive norm bounds on decreasing ultrafilter sets with empty intersection. At each index use the last representative reached on these sets. Orthogonal projections act coordinatewise for the ultraproduct subspaces.

Write \(\mathcal H\subset\mathcal X\) for the **closed linear span** of sequences of global limits with one common supremum bound in the sense of R398 §1. Write \(\mathcal S\subset\mathcal H^{m\times m}\) for the closed span of such matrices with \(FZ=0\) at each index. Use second norms of Hilbert–Schmidt norms for matrices. Here \(g,F\) are uniformly bounded multipliers, \(|g|=1\), and pointwise formulas are interpreted using representatives before taking limits. Products of two second norm arrays are used under pairings only. Multiplication by an entry of \(g\) preserves \(\mathcal H,\mathcal X\). For all \(Z\in\mathcal S\),
\[
               Z^*g\perp \mathcal X^m,\qquad Q Z=0,\quad
 Q=d d^*,\quad d=(F^*-\lambda g)/\sqrt{|F|^2-\lambda^2}.         \tag{KTR2}
\]
Discard finitely many terms if necessary. Use \(M_F^*1=\lambda g\) on each bounded kernel column times any analytic input in \(X\), then close in second norm. The second equality follows from the gap and \(\lambda\to0\). Write \(P=gg^*\), \(\Pi=I-Q-P\). These are pointwise orthogonal projections of ranks \(1,m-2\) respectively for \(P,\Pi\).

## 2. Representation

For every \(u\in\mathcal X^m\) there is \(T\in\mathcal S\), depending linearly on \(u\), satisfying
\[
 \boxed{\begin{aligned}
    \int\operatorname{tr}(H T)&=\int u^t H g
                          &&(H\in\mathcal H^{m\times m}),\\
      \|T\|^2+\|g^*T\|^2&\le 2\Re\langle T,g u^t\rangle .
 \end{aligned}}                                                   \tag{KTR3}
\]
In particular \(H=T\) is allowed. The letter \(t\) denotes ordinary transpose. There is no assertion of bounded multiplication by \(u\) or \(T\).

First fix a sequence of globally bounded analytic matrices \(H\) in the generating family for \(\mathcal H\), and put \(L=H^*\). There is a \(D\in\mathcal S\) satisfying
\[
 \begin{split}
        P_{\mathcal X}(g^*(D-L))&=0,\\
      \|D\|^2+\|g^*D\|^2&\le 2\Re\langle D,L\rangle .
 \end{split}                                                      \tag{KTR4}
\]
In R398 §3 take first a fixed sufficiently small \(\rho>0\) and use the row construction with common bound \(M\) for \(H\). The condition \(b\le\rho\) holds eventually. For this fixed \(\rho\), \(D_\rho=-Z\) belongs to the generating family for \(\mathcal S\), with bound \(C_m M\rho^{-1/2}\), setting it to zero at discarded indices. By (TEP6)–(TEP7) the second norms of \(W,D_\rho\) are bounded independently of \(\rho\) and
\[
   \|W\|^2+\|D_\rho\|^2\le 2\Re\langle D_\rho,L\rangle+
                  O_m(M^2\rho^{1/4}),\qquad
    \|(g^*W)^t-D_\rho^*g\|\le C_m M/\sqrt{\log(1/\rho)}.
\]
Also \(P_{\mathcal X}((g^*W)^*)\) differs from \(P_{\mathcal X}(g^*L)^t\) by at most \(C_m M\rho^{1/4}\). Thus one can replace the first squared norm by \(\|g^*D_\rho\|^2\) as a lower bound up to vanishing error. Let \(\rho\downarrow0\) by a sequence and take a weak limit in the closed subspace \(\mathcal S\). Weak lower semicontinuity and the projection estimates give (KTR4). This order of closure keeps one fixed space of admissible tests. The original matrices need no common bound as \(\rho\) decreases.

Here is the linear choice and its adjoint. Put \(C D=g^*D\) on \(\mathcal S\), \(G=I+C^*C\) there and \(x=G^{-1/2}P_{\mathcal S}L\). For \(z=G^{1/2}D-x\) the conditions (KTR4) become
\[
 B z=P_{\mathcal X}(g^* L)-B x,\qquad
 B=P_{\mathcal X} C G^{-1/2},\qquad \|z\|\le\|x\|.
\]
If \(x=0\) the right side of the linear equation vanishes. Thus it depends linearly on \(x\) alone, since the original \(L\)'s form a linear space. The solution orthogonal to \(\ker B\) is unique, linear on these \(x\)'s and contractive by the existence just proved. Extend by continuity, then by zero on the orthogonal complement, to a contraction \(E\) on \(\mathcal S\). Consequently
\[
         \mathcal D=G^{-1/2}(I+E)G^{-1/2}P_{\mathcal S}
\]
is a bounded operator on the ambient matrix space, with range in \(\mathcal S\). Here we use the canonical inclusion at the output. The choice \(D=\mathcal D L\) satisfies (KTR4) for every \(L=H^*\), \(H\in\mathcal H^{m\times m}\), by continuity. Its adjoint has the identical formula with \(E^*\), and hence
\[
   \|\mathcal D^* V\|^2+\|g^*\mathcal D^* V\|^2
                   \le 2\Re\langle\mathcal D^* V,V\rangle
\]
for every matrix \(V\), by expanding \(\|(I+E^*)x-x\|\le\|x\|\) with \(x=G^{-1/2}P_{\mathcal S}V\). Take \(V=g u^t\) and \(T=\mathcal D^* V\). The first condition of (KTR4) says precisely \(\langle D-L,V\rangle=0\). Conjugating gives \(\langle T,L\rangle=\langle V,L\rangle\), proving (KTR3).

## 3. The self-test

Take \(u=Jg\), \(y=\bar u=P_{\bar{\mathcal X}}g\), \(p=\|y\|^2\). Put
\[
 v=y-pg,\quad s^2=\|v\|^2=p(1-p),\quad
 A=T^*g,\quad N=\Pi T,\quad a=A-v/2 .
\]
By (KTR2), \(A\perp\mathcal X^m\). Since \(T=gA^*+N\), the second inequality in (KTR3) gives
\[
         \|N\|^2+2\|a\|^2\le s^2/2 .                              \tag{KTR5}
\]
Indeed \(\Re\langle T,g u^t\rangle=\Re\langle A,y\rangle=\Re\langle A,v\rangle\). Taking \(H=I,T\) in the first equality of (KTR3) yields
\[
        \int\operatorname{tr}N=p,\qquad
        \int\operatorname{tr}(N^2)=\langle Ng,v\rangle+\int (A^*g)^2 .         \tag{KTR6}
\]
For the first equality, \(\int A^*g=0\). For the second, expand \((T-gA^*)^2\). Each cross trace integrates to zero since \(Tg\in\mathcal X^m\) and \(A\perp\mathcal X^m\). The last square must be retained. Also
\(\int u^t g(A^*g)=0\) by testing \(A\) against \(g(u^t g)\in\mathcal X^m\). Finally \(g^*N=0\).

Write \(n=Ng,\ d_1=g(A^*g)\). Then \(n+d_1=Tg\perp A\), \(d_1\perp v\) by the preceding tests, and \(\int (A^*g)^2=\langle d_1,A\rangle\). Hence
\[
 \begin{split}
 \Re\int\operatorname{tr}(N^2)
   &=\Re\langle n,v/2-a\rangle\\
   &=\Re\langle n,(1-c)v/2-(1+c)a\rangle
                                  -c\Re\langle d_1,A\rangle
                    \qquad (c\in\mathbb R).                     \tag{KTR7}
 \end{split}
\]
The second line adds a multiple of the zero real pairing of \(n+d_1\) with \(A\).

If \(k=m-2=0\) then \(N=0\) and \(p=0\). Otherwise \(N=\Pi N\). In block form relative to \(\Pi\), the only block contributing to either trace is \(\Pi N\Pi\). Its mean trace is \(p\). Subtracting \((p/k)\Pi\) and using \(|\operatorname{tr} U^2|\le\|U\|_{\rm HS}^2\) on the difference gives
\[
  \frac{2p^2}{k}\le
      \Re\int\operatorname{tr}(N^2)+\|\Pi N\Pi\|^2
       \le s^2/2+\Re\int\operatorname{tr}(N^2)-\|n\|^2-2\|a\|^2 .
                                                                    \tag{KTR8}
\]
Here \(\|NP\|=\|n\|\), and we dropped the nonnegative \(\|NQ\|^2\).

## 4. The two squares

Take \(c=5/8\). In (KTR7) the first pairing sees only \(\Pi v,\Pi a\). Completing squares first in \(\Pi a\) and then in \(n\) gives
\[
 \begin{split}
  &\Re\langle n,(1-c)v/2-(1+c)a\rangle-\|n\|^2-2\|\Pi a\|^2\\
  &\qquad\le
       \frac{(1-c)^2}{16(1-(1+c)^2/8)}\|\Pi v\|^2
                       =\frac9{686}\|\Pi v\|^2 .                \tag{KTR9}
 \end{split}
\]
For the remaining pairing put \(x=P A,\ y_0=P v\). Then \(d_1=P d_1\), \(\|d_1\|=\|x\|\), and \(d_1\perp y_0\). If \(x\ne0\) put \(t=-\Re\langle d_1,x\rangle/\|x\|^2\). Orthogonal subtraction in the real Hilbert space gives \(\Re\langle x,y_0\rangle\le\|x\|\sqrt{1-t^2}\|y_0\|\). Hence
\[
 \begin{split}
  -c\Re\langle d_1,A\rangle-2\|P a\|^2
  &\le \left(\frac{1-t^2}{2-ct}-\frac12\right)\|y_0\|^2\\
  &\le \left(\frac2{2+\sqrt{4-c^2}}-\frac12\right)\|y_0\|^2
                         \le \frac9{686}\|P v\|^2 .             \tag{KTR10}
 \end{split}
\]
The first line maximizes the quadratic in \(\|x\|\) with leading coefficient \(-(2-ct)\). The second maximizes over \(-1\le t\le1\), at \(t=c/(2+\sqrt{4-c^2})\). The final inequality follows by squaring with \(c=5/8\), and the same final bound is immediate at \(x=0\).

Adding (KTR9)–(KTR10) in (KTR8) yields
\[
       2p^2/k\le (1/2+9/686)p(1-p).
\]
This implies (KTR1), by taking a subsequence realizing the limsup. All tests were on a common sequence of laws. No global approximation of \(Jg\) was used.

## 5. Remaining gap

The trace representative records all first projection pairings against \(\mathcal H\). For example, testing (KTR3) with \(H=T\) uses two second norm factors in each integral. Testing with \(H=T^2\) would require an extra bound, as would replacing \(u\) by a product with a general entry of \(T\). One possible next test is to use the entire linear map \(u\mapsto T\) and inputs obtained by applying bounded multiplier adjoints to \(Jg\). Another is to sharpen (KTR8) using the left and right projections of analytic representatives at once. The positive upper bound in (KTR1) gives no contradiction for \(m>2\) and no sufficient criterion for the full theorem.
