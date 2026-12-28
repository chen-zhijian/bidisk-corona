# R273. Commuting cuts with hereditary trace bounds

27 December 2026, endpoint. Working proof of an abstract obstruction. The construction uses finite matrices. It has no uniformly gapped scalar bidisk realization.

## 1. Scope and statement

The question is whether the trace estimates of [R270](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md) and [R272](2026-12-27-r272-an-unconditional-inverse-moment-for-finite-commuting-pairs.md) can control one cyclic vector by passing to invariant subspaces and quotients. We test the matrix properties of the cuts, including the commutation and lifted differences used in [R269 §2](2026-12-27-r269-ranks-in-narrow-singular-value-intervals.md).

Write \(Y=R^*\), so \(A=Y^*Y\). Here \(Y\) is square. We construct invertible contractions \(Y\) and decreasing commuting idempotents \(T_i\) commuting with \(Y\), with \(T_0=I,\ T_n=0\). The algebra \(\mathcal C\) they generate is unital and commutative. The eigenvalue moduli of \(Y\) tend uniformly to one. The least singular value tends to zero.

Use **every unital contractive algebra representation** of \(\mathcal C\) on a nonzero finite-dimensional Hilbert space \(X\). This includes all finite amplifications \(\mathcal C\otimes I_s\) and their nonzero subquotients \(X=\mathcal M/\mathcal N\) with \(\mathcal N\subseteq\mathcal M\) common invariant subspaces for this algebra. Indeed the quotient identifies isometrically with \(\mathcal M\ominus\mathcal N\), and compression is contractive and multiplicative by invariance of both subspaces. Reuse \(Y,T_i\) for the image operators and **recompute** \(A=Y^*Y\) there. Write \(P_h=\mathbf1_{[0,h^2]}(A)\), \(d(h)=\operatorname{rank}P_h\).

For each fixed \(\tau>0\), uniformly over this entire family, there is \(h_\tau>0\) such that
\[
 d((1+\tau)h)\ \ge\ \exp\!\big(c\exp(1/(6h))\big)\,d(h)
                       \qquad(0<h<h_\tau) .                       \tag{HC1}
\]
Here \(c>0\) is absolute. In particular
\[
 \sup_X\frac{\operatorname{tr}\exp(\exp(A^{-1/2}/16))}{\dim X}
 <\infty,\qquad
 \sup_X\frac{\operatorname{tr}A^{-p}}{\dim X}<\infty
 \quad\text{for every fixed }p>0.                               \tag{HC2}
\]
Yet on the original spaces there are unit vectors \(x\) cyclic for \(\mathcal C\) with \(\langle A^{-p}x,x\rangle\to\infty\) for every \(p>0\). Even the low-space approximation in R270 (TR4) will hold here with \(O(h)\) in place of \(2\epsilon+C_\epsilon h\). Section 5 gives exact adjacent lifts in \(\mathcal C\) and explains the difference from powers of a contraction. The constants and rates in (HC1)–(HC2) concern this example only.

## 2. A tensor product of weighted cyclic shifts

For integers \(J\) sufficiently large let
\[
 \alpha=\frac{\log\log J}{J},\quad n=J^J,\quad
 Ue_k=e_{k+1\bmod J},\quad B e_k=e^{\alpha k/J}e_k
                  \quad(0\le k<J)
\]
on the standard basis of \(\mathbb C^J\). All logarithms are natural unless marked. Put
\[
 W=e^{-\alpha/J}BUB^{-1},\qquad
 Y=W^{\otimes J},\qquad C=B^{\otimes J}.
\]
Every weight of \(W\) is one except the wrap weight \(e^{-\alpha}\). Thus \(\|Y\|=1\). Since \(Y=e^{-\alpha}C U^{\otimes J} C^{-1}\), every eigenvalue has modulus \(e^{-\alpha}\). By direct diagonalization of \(A=(W^*W)^{\otimes J}\),
\[
 \sigma_{\min}(Y)=e^{-J\alpha}=\frac1{\log J},\qquad
 \frac{\operatorname{tr}A^{-p}}{n}
 =\left(1+\frac{e^{2p\alpha}-1}{J}\right)^J\longrightarrow1.       \tag{HC3}
\]
The minimum occurs at \(x=e_{J-1}^{\otimes J}\).

Choose the orthonormal Fourier eigenbasis of \(U\), with every coefficient of modulus \(J^{-1/2}\), and let \(L_i^0\) project onto the first \(i\) words of its tensor basis ordered lexicographically, with the last digit fastest. Set
\[
                 T_i=C(I-L_i^0)C^{-1}\qquad(0\le i\le n).
\]
These idempotents commute with \(Y\) and satisfy \(T_i T_j=T_{\max(i,j)}\). The differences \(T_i-T_{i+1}\) are the coordinate idempotents in this conjugated basis. Since \(C^{-1}x\) is a nonzero multiple of \(x\), all its tensor Fourier coefficients are nonzero. Consequently the images of \(x\) under those differences span the full space, proving cyclicity. At \(h=1/\log J\) we have \(P_hx=x\) and \((P_{(1+\tau)h}-P_h)x=0\) for every \(\tau>0\). Every diagonal entry of \(A^{-p}\) in the original orthonormal tensor Fourier basis equals the average in (HC3), by flatness of its coefficients.

## 3. Uniform estimates for the whole nest

We claim
\[
       \max_i\|T_i-(I-L_i^0)\|
           \le C_0\sqrt J\,\alpha\le C_1 J^{-1/3}.                \tag{HC4}
\]
All constants denoted by \(C_j\) below are absolute. Keep \(J,\alpha\) fixed and define \(b_l\) to be the maximum on the left with \(l\) tensor digits, \(0\le l\le J\). We have \(b_0=0\). In the first Fourier digit, before conjugation by \(B\otimes I\), the cut is a block diagonal \(D\) with all blocks zero or identity except possibly one conjugated cut on the remaining \(l-1\) digits. If \(b_{l-1}\le1\), then \(\|D\|\le2\). With \(B=e^{\alpha H}\), \(0\le H\le I\), we have
\[
 (B\otimes I)D(B^{-1}\otimes I)
       =D+\alpha[H\otimes I,D]+O(\alpha^2).
\]
The remainder bound is uniform by the exponential series and \(\|[H\otimes I,Z]\|\le2\|Z\|\). Every diagonal block of the commutator vanishes since the first-digit matrix entries of \(H\) act by scalars on the other digits.

Group the exceptional block against the remaining blocks, choosing any one block when none is exceptional. Subtract the original orthogonal cut. The four block norms are bounded entrywise by
\[
       \begin{pmatrix}
        b_{l-1}+C_2\alpha^2&C_2\alpha\\
        C_2\alpha&C_2\alpha
       \end{pmatrix}.
\]
Indeed the unperturbed difference is supported in the exceptional block, and there the first-order term vanishes. The operator norm is bounded by the Frobenius norm of this scalar majorant, by applying the block triangle inequality to the two input component norms. Thus \(b_l^2\le b_{l-1}^2+C_3\alpha^2\). Since \(J\alpha^2\to0\), induction closes for all sufficiently large \(J\). This proves (HC4).

Let \(\eta=2C_1 J^{-1/3}\), enlarging \(C_1\) if needed, and start the sequence late enough that \(\eta\le1\). In any of the representations in Section 1 we claim
\[
 \|T_i\|,\|I-T_i\|\le1+\eta,\quad
 \|T_i-T_i^*\|\le\eta,\qquad
 \|Y^{-1}\|\le\log J.
\]
The inverse is induced from the original inverse, a polynomial in \(Y\) by finite dimensionality. The skew-adjoint estimate needs care because the algebra need not be closed under adjoints. For any nonzero idempotent \(D\), the matrix relative to \((\ker D)^\perp\oplus\ker D\) has first column \((I,K)^{\mathsf T}\) and second column zero. Consequently \(\|D-D^*\|^2=\|K\|^2=\|D\|^2-1\). A contractive representation therefore preserves the upper bound on the skew-adjoint part, also when it sends the idempotent to zero. The other bounds follow by contractivity. Moreover \(\Delta_i=T_i-T_{i+1}\) satisfies \(Y\Delta_i=\lambda_i\Delta_i\) with \(|\lambda_i|=e^{-\alpha}\), also when the image of \(\Delta_i\) in a quotient vanishes. Hence
\[
 \Delta_i=Y(\lambda_i^{-1}\Delta_i),\qquad
 \|\Delta_i y\|\le C_4\|Y y\|.                                 \tag{HC5}
\]
This uses commutation and \(\|\Delta_i\|\le 4\).

In each representation form \(E_i\) afresh as the orthogonal projection onto \((\ker T_i)^\perp\). They decrease from \(I\) to zero by nesting. We have \(T_i E_i=T_i,\ E_i T_i=E_i\) since \(T_i\) kills its kernel and \(T_i y-y\in\ker T_i\). The two-block matrix relative to \((\ker T_i)^\perp\oplus\ker T_i\) therefore gives
\[
 \|T_i-E_i\|=\|T_i-T_i^*\|\le\eta.
\]
If \(P_h\ne0\), then \(h\ge1/\log J\), so \(\eta\le 2C_1\exp(-1/(3h))\). Thus for \(0<h\le1\), including \(P_h=0\),
\[
 \|(T_i-E_i)P_h\|\le 2C_1 e^{-1/(3h)},\qquad
 \|(E_i-E_{i+1})P_h\|\le C_5 h.                                \tag{HC6}
\]
The second estimate uses (HC5) and the first at each endpoint. The choice of \(\alpha\) makes the global perturbation much smaller than the minimum singular value. Repeating cuts alone would preserve the size of each nonzero jump.

The oblique estimates of R272 (OT4), (OT6) hold as well. For \(y\in P_h X\) we have \(\|T_i y\|\le 2\|E_i y\|\), \(E_i(T_i-I)y=0\), and
\(\|(I-P_{\Lambda h})T_i y\|\le 2\|y\|/\Lambda\) for \(\Lambda>1\), by the spectral lower bound there and \(\|YT_i y\|\le 2h\|y\|\). By (HC5),
\(\|E_i y\|\le\|T_i y\|\le2\|E_{i+1} y\|+C_4 h\|y\|\), which gives (OT6) after squaring and increasing the constant.

## 4. Relative ranks and trace bounds in all contractive representations

Let \(t>0,\ P=P_s,\ B'=P_{(1+t)s}-P_s,\ Q=I-P-B'\) for \(s>0\). In this section \(s\) denotes a spectral cutoff. From \(Y T_i=T_iY\) we have
\[
 A^{-1/2}(A T_i-T_i^* A) A^{-1/2}
         =(Y A^{-1/2})^*(T_i-T_i^*)(Y A^{-1/2})
\]
of norm at most \(\eta\). For completeness, put \(Z=Q T_i P,\ Z'=Q T_i^* P\), and let \(A_Q,A_P\) denote the restrictions to the indicated spectral blocks. Then
\(A_Q Z-Z'A_P=A_Q^{1/2}K A_P^{1/2}\) with \(\|K\|\le\eta\). Multiplying on the left by \(A_Q^{-1}\) gives
\[
 \|Z\|\le\frac{\|Z\|+\eta}{(1+t)^2}+\frac{\eta}{1+t},
 \qquad \|Z\|\le\eta/t.
\]
This is automatic for an empty block. Thus with \(L_i=I-E_i\) and \(s\le1\) we may take
\[
 u=C_5s,\qquad v=\eta(1+1/t)
\]
in R270 (TR3), which only uses an increasing orthogonal nest with
\(\|(L_{i+1}-L_i)P\|\le u,\ \|QL_iP\|\le v\). Its estimate is
\[
 (1/6-3u^2-v^2)d(s)
        \le\sqrt{2d(s)\big(d((1+t)s)-d(s)\big)}.
\]
In particular \(3u^2+v^2\le1/12\) gives a rank factor at least \(1+1/288\).

Fix \(\tau>0\), suppose \(d(h)>0\), and split \([h,(1+\tau)h]\) into \(k=\lfloor e^{1/(6h)}\rfloor\) equal logarithmic steps. Use \(t=(1+\tau)^{1/k}-1\ge\log(1+\tau)/k\). For this same matrix throughout the subdivision,
\[
 u\le C_5(1+\tau)h,\qquad
 v\le2C_1 e^{-1/(3h)}
             \left(1+\frac{k}{\log(1+\tau)}\right).
\]
Both tend uniformly to zero. Multiplying the rank factors proves (HC1) with \(c=\tfrac12\log(1+1/288)\). The only proof step from an earlier draft in this calculation is the abstract trace lemma R270 (TR3), independent of any slice bound.

Take \(\tau=1\) and any \(0<a<\min(h_1,1)\), writing \(h_1\) for the cutoff in (HC1) at this ratio. At \(s_j=2^{-j}a\), \(j\ge0\), (HC1) gives \(d(s_j)/\dim X\le \exp(-c\exp(1/(6s_j)))\). The part of the normalized trace in (HC2) with singular values in \((s_j/2,s_j]\) is bounded by
\[
           \exp\!\left(\exp(1/(8s_j))-c\exp(1/(6s_j))\right).
\]
This is summable. The part above \(a\) is bounded by \(\exp(\exp(1/(16a)))\), proving (HC2) including the power bounds by scalar comparison. In particular, even this rapid rank growth can coexist with a vanishing singular minimum. Here \(\log\log n=\log J+\log\log J\) and the minimum in (HC3) has order \(1/\log\log n\).

## 5. Exact lifts of intervals and dyadic repetition

The adjacent lift (HC5) costs a bounded amount in the same algebra, independently of \(J\). More generally for \(0\le a<b\le n\), \(k=b-a\),
\[
       \|(T_a-T_b)Y^{-1}\|\le C_6\log(e+k).                     \tag{HC7}
\]
For \(k>J\), this follows from \(\|Y^{-1}\|\le\log J\). For \(k\le J\), on the original space the interval meets at most two blocks of words with fixed first \(J-1\) digits. The idempotent \(D\) of each full such block is a difference of two cuts, so \(\|D\|\le4\). Write \(D=D'\otimes I\) where \(D'\) is the conjugated single-word idempotent of the first \(J-1\) digits. Since \(D'\) lies in one eigenspace for right multiplication by \(W^{\otimes (J-1)}\), with eigenvalue of modulus \(e^{-\alpha(J-1)/J}\),
\[
       \|D Y^{-1}\|
          = e^{\alpha(J-1)/J}\|D'\|\,\|W^{-1}\|
          \le 4e^{2\alpha}.
\]
Multiply this operator on the left by \(T_a-T_b\) and sum over the at most two blocks. This proves (HC7) on the original space and thus also in every representation in Section 1 by multiplicativity and contractivity.

Repeat cuts using the integer clock
\[
 \phi(i)=\min\big(n,\#\{l\ge0:2^l\le i\}\big),\qquad
             \widehat T_i=T_{\phi(i)}\qquad(i\ge0).
\]
Here \(l\) runs through integers. For integers \(0\le i<j\),
\(\phi(j)-\phi(i)\le1+\log_2(j/(i+1))\), by counting powers in \([i+1,j]\). Consequently
\[
 \begin{aligned}
  \widehat T_i&=Y G_{ij}+\widehat T_j,\qquad
        G_{ij}=(\widehat T_i-\widehat T_j)Y^{-1}\in\mathcal C,\\
 \|G_{ij}\|&\le C_7\log\!\big(e+\log(j/(i+1))\big)
       \le C_\beta(1+\log(1+j/(i+1)))^\beta
                         \quad(\beta>0).
 \end{aligned}                                                    \tag{HC8}
\]
The constants are independent of \(J,i,j\), and the representation. The lift is uniformly bounded for \(j=i+1\) and \(j=2i,\ i\ge1\). Also \(\widehat T_i\widehat T_j=\widehat T_{\max(i,j)}\), and
\[
  \|(\widehat T_i\widehat T_j-\widehat T_{i+j})Y^{-1}\|\le C_8
\]
because \(\phi(i+j)-\phi(\max(i,j))\le1\). Thus there is a bounded lift of the failure of the power law. The estimates in (HC6) remain valid upon this repetition, which omits no cuts.

For any prescribed \(\epsilon>0\) the sequence satisfies \(\|T_i-T_i^*\|\le2\epsilon,\ \|T_i\|,\|I-T_i\|\le1+\epsilon\) for all sufficiently large \(J\). If these inequalities are required simultaneously for the whole family at that \(\epsilon\), on the finitely many exceptional \(J\) one can use \(I\) at index zero and zero thereafter, with the same choice for the orthogonal cuts. For the one new jump \(\Delta_0=I\), replace the eigenvalue formula in (HC5) by \(I=Y Y^{-1}\). Its norm estimate and (HC6)–(HC8) hold with constants depending also on \(\epsilon\), using the finite maximum of \(\|Y^{-1}\|\) on the exceptional indices. Keep the original algebra and representations throughout. The ranks and trace bounds are unchanged.

## 6. Limits of the example

The lifts in (HC8) compare cuts. [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) compares actual powers of a common coordinate and uses a column of analytic functions on the closed bidisk. The repeated cuts here fail even the exact power law. For instance \(\widehat T_1^2=\widehat T_1\ne\widehat T_2\) on the original spaces. The orthogonal \(E_i\) arise from kernels. There is no claimed common isometric dilation producing these projections from coordinate powers, no parent row, and no law or moment condition on \(x\).

In fact there is no realization of the whole example as \(R=F(S_1,S_2)\) for scalar bidisk algebra functions uniformly bounded below by a fixed \(\delta>0\) on the closed bidisk and commuting contractions \(S_1,S_2\). The reciprocal belongs to the algebra with norm at most \(1/\delta\), so the contraction calculus of R270 §3 would bound \(\|Y^{-1}\|\) by \(1/\delta\), contradicting (HC3). The example makes no assertion against the full corona problem or the possibility of a bound using the analytic realization. It rules out deducing such a bound solely from the stated cut identities, approximate power laws with bounded lifts, and even the hereditary trace estimates (HC1)–(HC2).

A next test is whether the exact common coordinate in R270 controls the spectral weight of one cyclic vector through a sum over all cuts with coefficients chosen from that vector, with a bound independent of the number of cuts. Any such proof using only the abstract estimates above would also apply to \(x\) in Section 2 and so must fail.
