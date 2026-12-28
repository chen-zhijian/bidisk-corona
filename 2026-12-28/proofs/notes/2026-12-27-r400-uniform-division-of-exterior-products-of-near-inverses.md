# R400. Uniform division of exterior products of near-inverses

27 December 2026. Endpoint. Conditional on failure only. We extend the pairing argument of [R199 (SAP5)](2026-12-26-stability-under-analytic-row-perturbations.md) to arbitrary fixed row length by contracting with cycles of the Koszul complex. This gives an algebra estimate on every test vector, including away from the minimum. The shifts can be different on the two sides of a division, and the near-inverses need not minimize the norm.

## 1. Statement

Use \(A=A(\mathbb D^2)\), Euclidean exterior norms, \(\iota_R\) for contraction with a row \(R\) (linear, no conjugation), and \([\,\cdot\,]\) for the standard coefficient of a top exterior power. For \(m\ge2\), let \(F\) be the selected algebra parents of R199, of closed bidisk gap \(\delta-o(1)\), upper bound one, reciprocal algebra inverse cost \(\lambda\to0\). With \(l=1+\log(1/\lambda)\), \(q=l(1+\log l)^2\), we use
\[
       \lambda(F+W)\ge\lambda/2
                     \quad(\|W\|_\infty\le c_0/q)                \tag{ECD1}
\]
for all algebra rows \(W\). Constants may depend on \(m,\delta,c_0\). We work on a tail where these shifts preserve a gap at least \(\delta/2\).

Take any \(g\in A^m\) with \(Fg=\lambda,\ \|g\|_\infty\le L\) for fixed \(L\ge1\). For any algebra \((m-2)\)-vector \(Z\) and any algebra column \(v\) of norm at most one, there is an algebra column \(D\) such that
\[
 \boxed{\qquad
    [Z\wedge v\wedge g]=F D,\qquad
    \|D\|_\infty\le C_L q\big(\|Z\|_\infty+
                    \lambda^{-1}\|\iota_F Z\|_\infty\big).
    \qquad}                                                       \tag{ECD2}
\]
In particular for \(m-1\) uniformly bounded algebra columns \(g_j\) satisfying \(Fg_j=\lambda a_j\) with uniformly bounded \(a_j\), one has
\[
       [g_1\wedge\cdots\wedge g_{m-1}\wedge v]=F D,\qquad
                           \|D\|_\infty\le C q                   \tag{ECD3}
\]
with constants allowed to depend on these bounds. This includes any \(m-1\) normalized inverses at once.

Here is the simultaneous version used in the proof. Let \(\|Z\|_\infty\le1,\ \iota_F Z=0\), and put
\[
        hY=[Z\wedge v\wedge Y],\quad F_s=F+s h,\quad R=c_0/q.
\]
For any \(|s|,|t|\le R/4\) and **every** column \(Y\) with \(F_sY=\lambda,\ \|Y\|_\infty\le L\),
\[
                     hY=F_t D,\qquad \|D\|_\infty\le C_L q .       \tag{ECD4}
\]
In this formula an analytic representative of \(hY\) modulo \((Fv)A\) has a bounded joint lift depending holomorphically on both parameters on the indicated smaller disks. The assertion does not require a holomorphic choice of \(Y\).

## 2. A scalar class independent of the solution

Work first under the hypotheses of (ECD4). Pointwise \(Z\in\bigwedge^{m-2}\ker F\), by splitting the space as the kernel plus any right inverse. In a space of dimension \(m-1\) such an exterior vector is simple, including the zero case. For a nonzero vector this follows by taking the kernel of the corresponding alternating linear functional with values in the top power and choosing a basis adapted to that kernel. Thus \(\iota_h Z=0\) as well. For \(m=2\) contraction of a scalar is understood to be zero. Hadamard's inequality gives \(\|h\|_\infty\le1\). Consequently
\[
          \iota_{F_s} Z=0,\qquad F_s v=Fv
                                  \quad(|s|\le R).
\]
Let \(p=F^*/|F|^2,\ p_s=p/(1+s h p)\) on the closed bidisk. This is a bounded continuous column holomorphic in the parameter on a neighborhood of \(|s|\le R\) for late rows. It satisfies \(F_s p_s=1\).

For any solution \(Y\) of \(F_sY=\lambda\), put
\[
                   d_s(Y)=[Z\wedge p_s\wedge Y].
\]
Writing \(v=(Fv)p_s+v_0,\ Y=\lambda p_s+Y_0\) and using the zero top product of vectors in \(\ker F_s\) gives
\[
                hY=\lambda h p_s+(Fv)d_s(Y).                    \tag{ECD5}
\]
If \(F_s U=0\) with \(U\) an algebra column, then \(d_s(U)\in A\). Indeed one may replace \(p_s\) by any algebra right inverse of \(F_s\) without changing that determinant since the difference belongs to the same kernel. The latter inverse exists by (ECD1). In particular
\[
                      [d_s(Y)]_{C/A},\qquad
                     C=C(\overline{\mathbb D}^2)
\]
is independent of the solution, and is uniformly bounded for \(|s|\le R\) by taking a solution of norm at most 3. It is holomorphic in \(s\). Locally about \(u\), a holomorphic choice is \(Y_u/(1+(s-u)hY_u/\lambda)\), using any solution at \(u\) and restricting the parameter disk as needed.

This is precisely the use of the \(m-2\) kernel factors. Without them the class of \(p_s\wedge Y\) modulo algebra bivectors can depend on \(Y\). For example in length three take the individual row \(F=(1,z,0)/\sqrt2\), \(s=0\), and change a solution by \(U=(0,0,1)^t\). A coefficient of \(p\wedge U\) is \(\sqrt2\,\bar z/(1+|z|^2)\), nonanalytic even on an interior slice. The example tests the proposed class construction alone.

## 3. Divided differences in the parameter

Lift the Taylor coefficients of that quotient class to continuous functions of norms at most twice their quotient norms (zero for a zero coefficient). Cauchy's bounds give a continuous-function-valued holomorphic series \(b_s\) of uniformly bounded norm on \(|s|\le3R/4\) representing the class. Then
\[
     H(s)=\lambda h p_s+(Fv)b_s
                = hY+(Fv)(b_s-d_s(Y))
\]
is algebra-valued and holomorphic there, with a uniform norm bound. At each \(s\), the difference in parentheses is in \(A\) with norm at most \(C(1+\|Y\|_\infty)\), by the determinant formula itself. We never divide by \(Fv\).

On \(|u|=R/2\) choose algebra solutions \(Y_u\) of norms at most 4, piecewise continuously, by finitely many local choices as above. Let \(B_u=b_u-d_u(Y_u)\). Since \(F_tY_u=\lambda+(t-u)hY_u\), one has for \(|s|,|t|\le R/4\)
\[
\begin{split}
 H(s)&=F_t J(s,t),\\
 J(s,t)&=\frac{1}{2\pi i}\int_{|u|=R/2}
         \left(\frac{-Y_u}{(u-t)(u-s)}
                     +\frac{v B_u}{u-s}\right)\,du .
\end{split}                                                       \tag{ECD6}
\]
Indeed the integral of the constant \(\lambda\) over \((u-t)(u-s)\) vanishes even for \(s=t\), since the poles are inside and the integrand is of order two at infinity. The rest is the Cauchy integral of \(H\). The integral defining \(J\) is bounded by \(C/R\) and holomorphic jointly. Subtract \(v(b_s-d_s(Y))\) from \(J(s,t)\) to get (ECD4). The coefficient estimates in \(s,t\) for this joint representative are also immediate by Cauchy, costing \(C R^{-1}(4/R)^{j+k}\) at bidegree \((j,k)\).

## 4. Correcting arbitrary exterior vectors

To get (ECD2) from (ECD4), use
\[
             Z'=Z-\lambda^{-1}g\wedge\iota_F Z.
\]
This satisfies \(\iota_F Z'=0\) by the antiderivation rule and \(\iota_F^2=0\), and \(Z'\wedge v\wedge g=Z\wedge v\wedge g\). Normalize \(Z'\) by its supremum norm if nonzero and use (ECD4) at \(s=t=0\). Its norm is at most \(\|Z\|_\infty+(L/\lambda)\|\iota_F Z\|_\infty\). This proves (ECD2).

For (ECD3) choose a single \(g\) with \(Fg=\lambda,\ \|g\|_\infty\le2\), and write \(g_i=a_i g+U_i\). Each \(U_i\) is bounded and satisfies \(FU_i=0\). Terms with at least two copies of \(g\) vanish. Terms with one use (ECD2) with the wedge of the \(m-2\) other \(U_i\)'s and multiplication by a bounded \(a_i\). Finally
\[
          [U_1\wedge\cdots\wedge U_{m-1}\wedge v]
                  =(Fv)[U_1\wedge\cdots\wedge U_{m-1}\wedge p].
\]
The last scalar is algebra-valued by replacement of \(p\) by an algebra inverse as in §2. Its norm is bounded using the original continuous \(p\). This proves (ECD3), also when there are no nonzero top minors.

## 5. Action on near-minimum vectors

For (ECD3) use the \(m\) choices \(v=e_i\). Write \(L\) for the resulting row of signed minors. In any of the calculus representations of [R397 §1](2026-12-27-r397-bounded-kernel-columns-detecting-first-powers.md) and for **every** vector \(x\),
\[
                    \|M_L^*x\|\le C q\|M_F^*x\|.                \tag{ECD7}
\]
Use (ECD3) entrywise, the fixed number \(m\), and the completely contractive calculus. In particular at \(\|M_F^* x\|\le C'\lambda\) the upper bound is \(O(\lambda q)\). Any bounded number of additional bounded analytic factors may be inserted by multiplication. The constants do not depend on the degrees of the chosen approximate solutions.

For instance if \(m=3\), \(K\) any algebra kernel column of norm at most one and \(g\) a normalized inverse as above, then
\[
 \|M_{K_i}^* M_{g_j}^*x-M_{K_j}^* M_{g_i}^*x\|
                           \le C q\|M_F^*x\|,\qquad 1\le i,j\le3.
\]
This applies also to the kernel columns detected by (BKT1), with the fixed normalization there. It concerns products of two adjoints. It does not control \(M_g^*M_K x\) of (BKT7), where \(M_K\) acts in the other direction. Nor does an estimate on minors alone give estimates on each entry. A next test is to combine this commutative identity with the signed bound (BKT1) on a subspace invariant under the adjoints, keeping its errors relative to the minimum. The estimates here do not use a slice hypothesis and do not prove the full theorem.
