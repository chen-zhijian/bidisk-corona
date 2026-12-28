# R270. A trace bound for relative spectral intervals

27 December 2026, endpoint. Working proof. This uses the near-real cut and spectral separation argument of R269. A trace calculation on a single increasing family of orthogonal projections improves the dimension loss. All constants below are independent of the number and rank of the cuts.

## 1. The rank statement

Fix the parent length and closed-bidisk gap and suppose \(S_z\le1\). In the setting of [R132](2026-12-26-reciprocal-semigroup-matrices.md), use the notation of [R266](2026-12-27-r266-amplifying-the-wandering-spectral-test.md). There is **no** moment, degree, or size restriction on the weight. More generally take **any two commuting contractions** \(S_1,S_2\) on a nonzero finite-dimensional Hilbert space \(X\). Write
\[
 R=F(S_1,S_2),\qquad A=RR^*,\qquad P_h=\mathbf1_{[0,h^2]}(A),\qquad d(h)={\rm rank}\,P_h .
\]
In the semigroup case use \(S_1=S^N|_{X_a},S_2=S^{N+1}|_{X_a}\) with \(S\) the shift below the conductor. An individual algebra inverse gives \(A>0\).

For every \(\tau>0\) we have
\[
       \boxed{\quad
       \inf_{d(h)>0}\frac{d((1+\tau)h)-d(h)}{d(h)}
                           \longrightarrow\infty
                      \qquad(h\downarrow0).\quad}              \tag{TR1}
\]
The infimum ranges over all the indicated data at each \(h\), with the empty infimum infinite. In particular for every \(p>0\)
\[
     \sup \frac{{\rm tr}\,A^{-p}}{\dim X}<\infty.              \tag{TR2}
\]
The constant can depend on \(p,m,\delta\) and the uniform budgets in the non-strict endpoint assumption. There is no asserted bound independent of \(p\).


## 2. Trace calculation for a nest

Let \(P,B,Q\) be orthogonal projections with sum \(I\) on a Hilbert space, with \(d={\rm rank}\,P>0,\ f={\rm rank}\,B\) finite. Let \(0=L_0\le L_1\le\cdots\) be orthogonal projections with \(P L_i P\to P\). A finite family ending at \(P L_i P=P\) may be extended constantly. Write \(D_i=L_{i+1}-L_i\). Suppose
\[
             \sup_i\|D_iP\|\le u,\qquad
             \sup_i\|Q L_iP\|\le v .
\]
Then
\[
              (1/6-3u^2-v^2)d\le\sqrt{2df}.                  \tag{TR3}
\]

Indeed on \(P\) write \(C_i=P L_i P,\ H_i=P D_iP\), so \(0\le H_i\le u^2 I\) and \(\sum H_i=I\). For \(g(t)=t^2/2-t^3/3\) one has
\[
 \big|{\rm tr}\big[g(C_i+H_i)-g(C_i)-(C_i-C_i^2)H_i\big]\big|
                         \le 3 u^2{\rm tr}\,H_i.
\]
Expand and use cyclicity, \(0\le C_i,H_i\le I\) and \({\rm tr}\,H_i^2\le u^2{\rm tr}\,H_i\). Since \(g(1)=1/6\), and
\(C_i-C_i^2=P L_i (B+Q)L_iP\), summation yields
\[
   (1/6-3u^2-v^2)d\le
            \sum_i\|D_iP L_i B\|_{\rm HS}^2 .
\]

For an initial segment \(i<n\), put \(T=\sum_{i<n}D_iP L_i\). The partial sum on the right is \(\|TB\|_{\rm HS}^2\le\sqrt f\|TT^*\|_{\rm HS}\) by trace Cauchy–Schwarz. For \(i\le j<n\) the \(i,j\) block of \(TT^*\) equals
\[
               D_iP L_iP D_j=D_i T P D_j.
\]
The other blocks follow by symmetry and it vanishes off these rows and columns. Hence
\(\|TT^*\|_{\rm HS}^2\le 2\|TP\|_{\rm HS}^2\le2\|T\|_{\rm HS}^2\le 2d\)
using \(\sum\|D_iP\|_{\rm HS}^2\le d\). Let \(n\to\infty\). This is the only triangular truncation needed.

## 3. Dilation and scalar cuts

Here are details for the commuting-contraction version. Put \(S=S_1,\ T=S_2\) temporarily, \(D_S=(I-S^*S)^{1/2}\) and similarly for \(T\). On \(E=X\oplus X\) choose a unitary
\[
           U(D_STx,D_Tx)=(D_Sx,D_TSx)
\]
by equality of squared norms \(\|x\|^2-\|STx\|^2\) and finite dimension. With \(J\) projection onto the first copy of \(X\), define on \(X\oplus H^2(E)\)
\[
 \begin{split}
 V_1(x,g)&=(Sx,(D_Sx,0)+(I-J+tJ)Ug),\\
 V_2(x,g)&=(Tx,U^*[(0,D_Tx)+(J+t(I-J))g]).
 \end{split}
\]

These are isometries by orthogonality to the indicated constant defect term. Either product is \((STx,(D_STx,D_Tx)+tg)\), and \(X\) is invariant under both adjoints with the prescribed restrictions. The pair extends to commuting unitaries on the increasing union completion of copies of this space with embedding \(V_1V_2\) from one copy to the next. The same pair acts compatibly on each copy, and its product on the union is surjective since it maps the next copy onto the embedded preceding one. The joint spectral theorem now gives contractive matrix bounds for all algebra functions and the bound \(\|M_b-M_b^*\|\le2\|\Im b\|_\infty\) by compression. Here \(M_b=b(V_1,V_2)\) on the isometric dilation, and the same bounds hold on \(X\).

Fix small \(\epsilon>0\). By [P01 (11), (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) and the assumption \(S_z\le1\), take \(q_0=1\) and, for every \(i\ge1\),
\[
 q_i=z^i b_i,\qquad z^i(1-q_i)=FJ_i,\qquad
 \|\Im q_i\|_\infty\le\epsilon,\quad
 \|q_i\|_\infty\le1+\epsilon,\quad \|J_i\|_\infty\le C_\epsilon .
\]
Indeed solve \(z^i=FG_i+z^{2i}H_i\) with \(\|H_i\|_\infty\le1+\xi\), \(\|G_i\|_\infty\le C_\xi\). Compose \(z^i H_i\) with a polynomial fixing 0 and 1 and mapping the disk of radius \(1+\xi\) within \(\epsilon\) of the unit interval. This exists by uniform approximation of \(1-(1-t)^\theta\) on the unit disk with endpoint correction, choosing \(\theta\) small first and \(\xi>0\) last. Polynomial division at 1 gives the column bound.

## 4. Uniform control on the cuts

First suppose \(\|S_1\|<1\). Work on the dilation with \(P=P_h,\ B=P_{(1+\tau)h}-P_h,\ Q=I-P-B\), extending \(P,B\) by zero off \(X\). Take the increasing projections
\[
       L_i=I-V_1^i V_1^{*i}.
\]
They satisfy \(P L_iP\to P\) since \(V_1^{*i}|_X=S_1^{*i}\). For a unit \(x\in P X\), \(\|M_F^*x\|\le h\). Apply (11) at \(n=i,\ D=i+1\), giving
\[
    \|V_1^{*i}x\|\le C_\epsilon h+
                         (1+\epsilon)\|V_1^{*(i+1)}x\|.
\]
Thus one may take \(u^2=2(\epsilon+C_\epsilon h)\) in (TR3), by subtracting the squared norms. In these bounds the constants may increase from line to line.

Write \(T_i=M_{q_i}^*|_X\). On \(P\),
\[
          \|(T_i-(I-L_i))P\|\le 2\epsilon+C_\epsilon h.       \tag{TR4}
\]
Indeed \(L_iM_{q_i}=0\), giving the bound \(2\epsilon\) for the low component by near reality. The remaining difference on \(x\) has norm \(\|M_{z^i(1-q_i)}^*x\|\le C_\epsilon h\).

On \(X\), adjoint commutation gives \(R^*T_i=T_i^{\oplus m}R^*\). Thus
\[
   \|A^{-1/2}(AT_i-T_i^*A)A^{-1/2}\|\le2\epsilon
\]
by the isometry \(R^*A^{-1/2}\) and near reality. Write \(Q_0=Q|_X,\ Y=Q_0 T_i P,\ Y'=Q_0 T_i^* P\).

For nonempty blocks multiply the last inequality on the left by the inverse square root on \(Q_0\) and on the right by the square root on \(P\). Since the two singular scales are separated by \(1+\tau\),
\[
      \|Y\|\le 2\epsilon/(1+\tau)+
                      (\|Y\|+2\epsilon)/(1+\tau)^2 ,
              \qquad \|Y\|\le 2\epsilon/\tau .
\]
Here we used \(\|Y-Y'\|\le2\epsilon\). It follows from (TR4) that \(v=2\epsilon/\tau+2\epsilon+C_\epsilon h\) works in (TR3), including the part of \(Q\) outside \(X\).

## 5. Growth and moments

At fixed \(\tau\) first choose \(\epsilon\), then \(h_0>0\) so that \(3u^2+v^2\le1/12\) for \(0<h<h_0\). From (TR3),
\[
                  d((1+\tau)h)\ge(1+1/288)d(h).
\]
The bound also holds for \(\|S_1\|=1\). Replace it by \(t S_1\) for \(0<t<1\), apply the bound at a slightly larger threshold \(h'<h_0\), then use finite-dimensional norm convergence as \(t\uparrow1\) and let \(h'\downarrow h\). More explicitly the approximating lower count at \(h'\) is at least the limiting count at \(h\) eventually, and its upper count at \((1+\tau)h'\) cannot have limsup larger than the limiting count at that closed threshold. The convergence of the matrices follows by uniform polynomial approximation and the dilation bound.

For any positive integer \(k\) apply this argument with \(1+\tau\) replaced by \((1+\tau)^{1/k}\). For all sufficiently small \(h\) depending on \(k,\tau\), the rank grows by a factor at least \((1+1/288)^k\) across the interval. This proves (TR1).

For \(p>0\) take \(\tau=1\) and fix \(a\in(0,1)\) so that the doubling factor below \(a\) is at least \(2^{2p+1}\). Then \(d(2^{-j}a)\le2^{-j(2p+1)}\dim X\) for \(j\ge0\). The spectrum of \(A^{1/2}\) above \(a\) contributes at most \(a^{-2p}\) to the normalized trace in (TR2). The interval \((2^{-j-1}a,2^{-j}a]\) contributes at most \(2^{2p-j}a^{-2p}\). Summing proves (TR2).

For the semigroup, the orthogonal low spectral projection has rank at most \(C_p h^{2p}\dim X_a\), and every eigenvalue of \(A^{1/2}\) is at least \((C_p\dim X_a)^{-1/(2p)}\). Neither bound controls the spectral mass at a single vector nor supplies a dimension-independent lower bound. In particular the multiplicity supplied by [R267](2026-12-27-r267-resolving-the-bottom-singular-scale-of-a-mixture.md) can still occupy an arbitrarily small fraction of the space. The uniform order of limits in the endpoint problem remains open.
