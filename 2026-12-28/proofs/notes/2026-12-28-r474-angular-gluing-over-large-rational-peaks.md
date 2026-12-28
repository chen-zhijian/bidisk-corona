# R474. Angular gluing over large rational peaks

28 December 2026. Endpoint. Working proof. The background can have a large projection norm. Use different analytic factors at the two ends of each interval of Fourier modes. The loss of modes in assembling the corrections is measured against the local arc length.

## 1. Statement

Use \(\partial,F,\mathcal X,m\) of [R472 §1](2026-12-28-r472-gluing-exact-division-on-disjoint-angular-arcs.md), in particular nonconstant inner \(I\) and uniform roots of \(w^D=xI(z)\) with independent Haar \(z\). All bounds below are for a fixed exterior degree, including the scalar target case. Let \(p\) be a polynomial of degree \(k\ge0\) without zeros on the closed disk, \(W=|p|^{-2}\). Take disjoint arcs \(J_i\) of lengths \(r_i>0\) in turns and positive measures \(\nu_i\) supported on \(\tfrac14 J_i\). Suppose for fixed \(A,B\ge1\) and some \(c_i>0\)
\[
 \begin{gathered}
     k r_i\le A,\quad c_i/A\le W\le A c_i\quad\text{on }J_i,
   \qquad r_i\sup_{J_i}|p'|\le A c_i^{-1/2},\\
                    \|\nu_i\|\le B c_i r_i.                     \tag{RPG1}
 \end{gathered}
\]
Assume the costs of exact cycle division on \(\mathcal X(Wm)\) and on each \(\mathcal X(m+\nu_i/c_i)\) are at most \(K_0\) and \(K_1\), respectively, with \(K_0,K_1\ge1\). Then
\[
  \boxed{\quad\text{cost on }\mathcal X(Wm+\sum_i\nu_i)
               \ \le C_{m_0,\delta,A,B} K_0 K_1.\quad}           \tag{RPG2}
\]
Here \(m_0\) is the row length. The bound is independent of \(k\), upper and lower extrema of \(W\), the number of arcs, \(D\) and \(I\). Countably many disjoint arcs are allowed. In particular \(c_i\) can be arbitrarily large or small. There is no hypothesis on the projection \(P_+\) on \(L^2(Wm)\).

## 2. Taking out the local parts

Work in the angular polynomial slots of [R471 (DRA3)](2026-12-28-r471-exact-division-with-different-resolution-thresholds-at-the-angles.md). Use \(\chi_i=1_{(3/4)J_i}\), \(P_n=P_{[0,n]}\) in Haar, \(\Pi=\oplus_{n\ge0}P_n\). For \(g\in\mathcal X(Wm)\) put \(b_i=\Pi(\chi_i g)\). We claim
\[
    \sum_i\left(c_i\|b_i\|_m^2+\|b_i-g\|_{\nu_i}^2\right)
                           \le C_{A,B}\|g\|_{Wm}^2.              \tag{RPG3}
\]
As in R472 all evaluations, including differences, are taken slot by slot even when separate unweighted slot sums at a point might diverge. The first terms follow by disjointness.

Fix one slot, writing \(g=g_n\), of degree at most \(n\). Write \(u\) for the angular integration variable. The two ends of \(P_n\) act by \(P_+\) and by \(x^{n+1}P_+(\bar u^{n+1}\,\cdot\,)\), with a minus sign on the second. At the lower end set \(v=g,\ a=p\). At the upper end set \(v=\bar u^{n+1}g,\ a=\overline p\) on the circle. The function \(v/a\) has only nonnegative modes at the lower end and only strictly negative modes at the upper end. Consequently for both choices,
\[
  P_+(\chi_i v)-P_+v
      =a\, P_+((\chi_i-1)v/a)
                       +[P_+,a](\chi_i v/a).                    \tag{RPG4}
\]
Indeed \(aP_+(v/a)=P_+v\) in each case. The first term is an off-support integral on \(\tfrac14 J_i\). For \(x\) there and \(t\in J_i\), R472 (DAG6) for the single Cauchy kernel bounds its norm by
\[
 C_A c_i^{-1/2}\big(\mathcal M(v/a)(t)+\mathcal M(\chi_i v/a)(t)\big),
 \qquad \mathcal M f=M_{\rm HL}(\|f\|)+M_{\rm HL}(\|P_+ f\|).
\]
In particular the estimate uses the ordinary unweighted maximal inequality. Since \(\|v/a\|_m=\|g\|_{Wm}\), square, integrate against \(\nu_i\), average \(t\) on \(J_i\) and sum using disjointness. This gives \(C_{A,B}\|g\|_{Wm}^2\).

For the commutator, use kernel \((a(u)-a(x))/(1-x\bar u)\) against \(\chi_i v/a\). This follows by radial regularization, with absolute domination by the Lipschitz bound. On \(x\in\tfrac14 J_i,\ u\in\tfrac34 J_i\) the kernel has modulus at most \(C_A c_i^{-1/2}/r_i\), since the coordinate difference within the arc is at most half a turn. Thus the commutator norm is at most \(C_A(c_i r_i)^{-1/2}\|\chi_i v/a\|_m\). The mass hypothesis sums its squared norms. These identities hold pointwise on the cores by continuity of the off-support integrals and the commutator there (or by taking radial limits there). Subtract the two ends and sum over slots to prove (RPG3).

## 3. Assembling the local lifts

For \(Y_i\in\mathcal X(m)\) with \(\sum_i c_i\|Y_i\|_m^2<\infty\), define
\[
      H=\sum_i\chi_i Y_i/p,\qquad
      Y_n=p P_{n-k}H_n \quad (P_l=0\text{ for }l<0).
\]
In particular \(Y_n\) is physical, of degree at most \(n\). We claim
\[
   \|Y\|_{Wm}^2+\sum_i\|Y-Y_i\|_{\nu_i}^2
                       \le C_{A,B}\sum_i c_i\|Y_i\|_m^2 .        \tag{RPG5}
\]
The first term follows by cancellation of \(|p|\) and disjointness. Suppress the slot index again. If \(n<k\), evaluation of \(Y_i\) has norm at most \(\sqrt{k}\|Y_i\|_m\), so (RPG1) gives the difference bound. At \(n\ge k\) set \(l=n-k\). Write the difference at \(x\in\tfrac14 J_i\) as
\[
 \begin{split}
  Y-Y_i={}&p P_l(H-\chi_iY_i/p)
      +\big(p P_l(\chi_iY_i/p)-P_l(\chi_iY_i)\big)\\
      &+P_l((\chi_i-1)Y_i)+(P_l-P_n)Y_i.                       \tag{RPG6}
 \end{split}
\]
For the first term apply the off-support estimate of R472 §2 to \(H-\chi_i Y_i/p\), using the common and separate terms and \(|p|\le C_A c_i^{-1/2}\). Its squared contribution sums to at most \(C_{A,B}\|H\|_m^2\). For the second term the kernel difference now has numerator \(p(x)/p(u)-1\), times \(1-(x\bar u)^{l+1}\) and divided by \(1-x\bar u\). It is bounded by \(C_A/r_i\) on the local support, giving pointwise bound \(C_A r_i^{-1/2}\|\chi_i Y_i\|_m\). The third term is handled by the same off-support estimate on \((\chi_i-1)Y_i\) individually, contributing at most \(C B c_i\|Y_i\|_m^2\). The final term has only \(k\) modes, giving \(B c_i r_i k\|Y_i\|_m^2\) for its squared integral. This is the use of the degree restriction. Sum over arcs and slots to prove (RPG5).

## 4. Exactness and constants

Let \(\lambda=Wm+\sum_i\nu_i\). Solve \(\partial g=h\) on \(Wm\), so \(\|g\|_{Wm}\le K_0\|h\|_\lambda\). Put \(h_i=\partial b_i\). As in R472 §3 the evaluations satisfy \(h_i=h+\partial_x(b_i-g)\) on the cores. Equations on \(Wm\) are Haar equations for the individual data, since \(\min W>0,\ \max W<\infty\). The bounded formal evaluation rule (DRA4) and (RPG3) imply
\[
          \sum_i(c_i\|h_i\|_m^2+\|h_i\|_{\nu_i}^2)
                            \le C K_0^2\|h\|_\lambda^2 .
\]
Solve \(\partial G_i=h_i\) in the local laws at cost \(K_1\). Use ordinary **Haar** division on the cycle \(b_i-G_i\) for \(\partial Y_i=b_i-G_i\), at cost depending only on \(m_0,\delta\) by R001 §2. Then
\[
      \sum_i\big(c_i\|Y_i\|_m^2+c_i\|G_i\|_m^2+\|G_i\|_{\nu_i}^2\big)
                              \le C K_0^2 K_1^2\|h\|_\lambda^2.
\]
Form \(Y\) by §3 and \(G=g-\partial Y\). This solves in Haar with controlled \(Wm\)-norm. On each core the identity
\(G=(g-b_i)+G_i-\partial_x(Y-Y_i)\)
bounds the remaining norms by (RPG3) and (RPG5). Slot truncation proves membership and the equation on the full law as in R472. This proves (RPG2).

## 5. Repeated peaks without symmetry of the small clusters

Take \(0<t\le1,\ q\ge1\) integral and
\[
          W(x)=\frac{1-(1-t)^2}{|1-(1-t)x^q|^2}.
\]
This has \(K_0\le C_{m_0,\delta}\) by [R011 (G1)](2026-12-26-nested-grids.md) applied to the Haar law at degree \(qD\), center \((1-t) I^q\) and a scalar normalization. Take any disjoint \(J_i\) of length at most \(t/q\), with \(c_i\) the midpoint value of \(W\). Then (RPG1) holds with an absolute \(A\) for the polynomial \(p=(1-(1-t)x^q)/\sqrt{1-(1-t)^2}\) by the triangle inequality and the denominator lower bound \(t\). Near every one of the \(q\) peaks the allowed mass has order \(B r_i/t\). For example, one can put disjoint subarcs in the neighborhoods of length \(t/(2q)\) centered at the \(q\)-th roots, with any distribution of their lengths. In each inner quarter take at most \(b\) atoms of total mass \(\le B c_i r_i\). R473 §2 gives \(K_1\le C_{m_0,\delta,b}\). The new law need have no symmetry at all in those atoms. Similarly one can use restrictions of narrow mixtures as in R473 §4 in the cores.

In particular this covers arbitrarily many equal atoms inside a shrinking arc with a Poisson background at that scale and suitable spacing relative to their masses. It does not give the same all-target estimate after deleting the background. For the constant target it is enough that the additional background have bounded mass. Neither unrestricted angular laws nor the full corona estimate follow yet. A next test is to localize at several levels with different peak scales, tracking whether the cost of global division can be paid only once.
