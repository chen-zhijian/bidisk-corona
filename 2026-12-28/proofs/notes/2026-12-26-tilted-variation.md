# A tilted variation estimate for bounded solutions with moments

26 December 2026. An extension of [062, Theorem 1](../../output/pdf/bidisk-corona-2026-12-24/notes/062-bounded-solutions-with-analytic-moments.tex). There is **no lower bound or upper bound on the sampling densities**, and the laws need not have densities. The replacement hypothesis is a bounded solution with moments for one step at a time. It is essential to the argument. This does not by itself give the corona theorem.

## 1. Setup and result

Use finitely many transitions. At each fixed past use a unital algebra of bounded scalar functions with a character denoted by \(a\mapsto a_0\), and sample by a probability with \(E a=a_0\) for this algebra. A process in the test algebra has its next value in this algebra and its preceding value as the character value. Assume measurability, bounded processes and a deterministic initial value. The scalar test processes form a unital algebra under pointwise operations. This includes the point processes of [062] with any representing probabilities.

Let the test process \(F\) be a row of length \(m\), with \(\delta\le|F_j|\le1\) for all times. At a fixed past write \(f=F_j,\ f_0=F_{j-1}\). Assume there is a column \(H\) measurable on this one step with
\[
       fH=1,\qquad |H|\le K,\qquad E[aH]=a_0 c
                       \quad\text{for every test }a .             \tag{TV1}
\]
Here \(c\) may depend on the past and the step. A common \(K\) is used. We only need existence at almost every past for the conditional inequalities. With \(p(v)=v^*/|v|^2\), there is a single terminal measurable column \(Z\) with
\[
 \boxed{\quad F_N Z=1,\quad \|Z\|_\infty\le C_\delta(1+K),
            \qquad \mathbb E[a_N Z]=a_0p(F_0)\quad}               \tag{TV2}
\]
for every test process. Here \(a_0\) in (TV2) denotes the initial value. The constant does not depend on the length of the process or the row. The conclusion concerns terminal moments and does not assert that \(Z\) is a test process.

## 2. The change of measure

Take a row test process \(\alpha\), and use \(R=\alpha\wedge f,\ R_0=\alpha_0\wedge f_0\) on one step. Use Euclidean exterior norms and bilinear evaluation of a two-form on a bivector. Put
\[
  t=|R_0|,\quad \Delta=f-f_0,\quad D=E|R|-t,\quad
               V=E|R||\Delta|^2 .
\]
For \(t>0\) set \(v=R_0/t,\ b=\langle R,v\rangle\) with the first argument linear. Use \(v=b=0\) for \(t=0\). We have \(Eb=t,\ E(b\Delta)=0,\ E(R\otimes\Delta)=0\). Moreover
\[
 \begin{split}
    \big||R|-b\big|^2 &\le 2|R|(|R|-\Re b),\\
    |R-v\bar b| &\le 2\sqrt{2|R|(|R|-\Re b)} .                  \tag{TV3}
 \end{split}
\]
For the second inequality compare both vectors to \(|R|v\), using the first. The zero case also holds. Consequently
\[
 E|R||f|^2-t|f_0|^2
 =V+D|f_0|^2+2\Re E[(|R|-b)\Delta f_0^*]
 \ \ge\ \tfrac12 V-4D .
\]
Thus over the entire process
\[
   \sum_j \mathbb E D_j\le\mathbb E|R_N|,\qquad
   \boxed{\ \sum_j\mathbb E V_j\le10\mathbb E|R_N|\ }.           \tag{TV4}
\]
The use of the **new** modulus in \(V\) matters. No maximal inequality or subunit power of the modulus occurs.

## 3. The local pairing

Put \(p=p(f),\ p_0=p(f_0)\) and \(Y=p_0-H\Delta p_0\). By (TV1),
\[
 fY=1,\quad E[aY]=a_0p_0,\quad |Y-p_0|\le (K/\delta)|\Delta|.
\]
Since \((\alpha\wedge f)(p\wedge Y)=\alpha p-\alpha Y\), we get
\[
             E[\alpha p]-\alpha_0p_0=E[R(p\wedge Y)].
\]
Expand \(p\wedge Y=p_0\wedge Y+(p-p_0)\wedge p_0+(p-p_0)\wedge(Y-p_0)\).
The first term pairs to zero by the moments of \(Y\). The third costs at most \(C_\delta K V\). For the second write
\[
       p-p_0=A\Delta^{\mathsf T}+B\overline{\Delta}^{\mathsf T}
              + O_\delta(|\Delta|^2),\qquad
                        \|A\|+\|B\|\le C_\delta .
\]
Use bounded derivatives near \(f_0\) and a crude bound if \(|\Delta|\ge\delta/2\). The complex linear part pairs to zero. In the conjugate linear part subtract \(v\bar b\) from \(R\), since \(E(\bar b\,\overline\Delta)=0\). By (TV3) and Cauchy–Schwarz the resulting pairing costs at most \(C_\delta\sqrt{DV}\). Hence
\[
  |E[\alpha p]-\alpha_0p_0|
            \le C_\delta((1+K)V+\sqrt{DV}).                     \tag{TV5}
\]
Summing by (TV4) and Cauchy–Schwarz proves
\[
 |\mathbb E[\alpha_Np(F_N)]-\alpha_0 p(F_0)|
                    \le C_\delta(1+K)\mathbb E|R_N| .
\]
Hahn–Banach and \(L^1\) duality on the terminal two-forms give a bounded bivector \(B_N\) representing the negative of the left pairing before absolute values, as in [062, §2]. Define \(u Z=u p(F_N)+(u\wedge F_N)B_N\) for every row \(u\). This proves (TV2), including the single-entry case.

The argument even allows
\[
 \sum_j\mathbb E[\,|R_j|\,|F_j-F_{j-1}|^2\, |H_j|\,]
                     \le K'\mathbb E |R_N|                       \tag{TV6}
\]
in place of a common pointwise bound, provided the step choices are measurable and the moments used above hold. The choices in (TV6) may depend on the row test \(\alpha\), since the dual argument needs only the bound. Replace \(K\) by \(K'\) in the terminal estimate.

## 4. Bidisk laws of unbounded concentration

Let \(\mathcal A=A(\mathbb D^2)\). For every \(d\ge1\) and every disk algebra map \(q\) of the closed disk into itself, consider a representing probability for the origin on the set \(w^d=q(z)\). Necessarily \(q(0)=0\). The set can be taken in the closed bidisk. The row \(f\) at this step is in \(\mathcal A^{1\times m}\) with the parent gap \(\delta\le|f|\le1\) on the whole closed bidisk. It can be a composition with any bidisk algebra map into the closed bidisk.

There is a bidisk algebra column \(H\), of norm bounded only in terms of \(d,m,\delta\), with \(fH=1\) on the set. Indeed evaluate \(w\) at the cyclic shift \(S(z)e_i=e_{i+1}\) for \(0\le i<d-1,\ S(z)e_{d-1}=q(z)e_0\). This contraction gives a disk algebra matrix row \(A(z)=f(z,S(z))\) by polynomial approximation. At each \(z\) a scalar disk corona solution in \(w\), evaluated at this contraction, gives a right inverse of norm \(\le C_{m,\delta}\) by disk contractivity. The one-variable disk algebra version follows from the bounded analytic theorem by dilation and scalar correction. Hence \(AA^*\ge C_{m,\delta}^{-2}I\). The maximal minors have squared sum \(\det AA^*\), and the disk corona theorem for that finite row followed by the adjugate formula supplies a disk algebra column \(h=(h_i)_{i=1}^m\) with \(A h=e_0\), of controlled norm. Put \(H_i(z,w)=\sum_{k<d} w^k(h_i)_k(z)\). Evaluation at any root gives the claimed equation because \((1,w,\ldots,w^{d-1})S=w(1,w,\ldots,w^{d-1})\). The norm loss here is at most \(\sqrt d\) on top of the matrix cost.

This proves (TV1). It holds also on any union of a bounded number of these sets in either coordinate order, with bounded \(d\), by combining solutions via \(H_1+(1-fH_1)H_2\). The law need only represent the origin on the union. In particular an arbitrary law on a coprime monomial curve \((t^a,t^b)\) representing the origin is allowed whenever \(\min(a,b)\) is bounded. This includes both weighted cusps of [Fractional means](2026-12-26-fractional-means.md), which violate every fractional mean inequality of exponent in \((0,1)\). It also allows their rotations and their convolutions with probability laws on the torus. For mixtures, first normalize to \(p_0\) as above on each component, and apply the dual inequality to their mixture. Equivalently sample the component as an auxiliary variable and condition the output on the resulting point.

One may alternate any number of these steps with the bounded-density steps of [062] with fixed bounds, using its one-step conclusion. The terminal constant in (TV2) is independent of the number of alternations. For a process of points ending on the distinguished boundary, conditioning \(a_N Z\) on the terminal point gives a vector measure \(Y\) satisfying \(FY=\sigma,\ Y\perp\mathcal A,\ \|Y\|_{\rm TV}\le C_\delta(1+K)\) for \(a_0=0,\ \mathbb E|a_N|\le1,\ \sigma=(X_N)_*(a_N\,d\mathbb P)\). These conclusions persist on the weak-star closed absolute convex hull by compactness and continuity of \(F\).

No estimate independent of the higher branch count for an arbitrary graph law, nor a decomposition of all annihilators by the enlarged hull, has been proved here.

