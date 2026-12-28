# R526. Logarithmic splitting on two strictly mixed cones

28 December 2026. Endpoint. We test an additive Fourier splitting approach for pairs. A fixed positive angular margin inside a half-plane does not even improve the logarithmic order of the worst additive splitting cost. The example comes with a simultaneous estimate **after every corona multiplier**. That estimate prevents its use as a near kernel in R504.

## 1. Statement

Use normalized Haar \(dm_2\) and \(A=A(\mathbb D^2)\) on the torus. Write \(X_w=C(\mathbb T_z,A(\mathbb D_w))\), \(X_z\) for its transpose. Let \(P_-\) be projection onto strictly negative \(z\) indices on trigonometric polynomials. Fix \(0<\theta<1\). Use only frequencies \((u,v)\) with
\[
             uv<0,\qquad u+v\ge\theta(|u|+|v|).                 \tag{LC1}
\]
In particular these are analytic with positive order on every rotating line \(z=\zeta,\ w=\lambda\zeta\). They can be restricted further to arbitrarily small fixed conical neighborhoods of two rays, one on each side, strictly inside (LC1).

For each \(0<\delta<1\), every sufficiently large integer \(N\), there is a polynomial \(B\) supported there of absolute degrees \(\le N\), \(\|B\|_\infty\le1\), with \(P=P_-B\in X_w\) and \(B-P\in X_z\), for which
\[
 \boxed{\quad
  \operatorname{dist}_{C(\mathbb T^2)}(F P,A^{1\times m})
               \ \ge\ c_{\theta,\delta}\log N
     \quad\text{for every analytic algebra row }\|F\|_\infty\le1,\
                              |F(0,0)|\ge\delta .
           \quad}                                                 \tag{LC2}
\]
Allow dependence on the chosen neighborhoods when prescribed. The constants do not depend on \(m\). Taking \(F=1\) gives the lower bound for splitting \(B=H_w+H_z\), \(H_i\in X_i\), since \(H_w-P\in X_z\cap X_w=A\). The intersection follows by product Fejér approximation. The corresponding upper bound is \(C\log(2+N)\): the kernel of projection onto \([-N,-1]\) in \(z\) is bounded by \(C\min(N,d(z,1)^{-1})\), and the complementary part costs at most one more.

For motivation, in the pair setting take bounded disk inverses \(H_w,H_z\) in these spaces. Write their difference \(H_w-H_z=D_F B\), \(D_F=(-F_2,F_1)^{\mathsf T}\). The scalar \(B\) is bounded by the difference bound divided by \(\delta\) and has no strictly negative-negative Fourier coefficient. Indeed with any algebra inverse \(J\), \(B=\det(J,H_w)-\det(J,H_z)\). Bounded splitting of this particular \(B\) would give an algebra inverse with the corresponding bound by subtracting its two pieces with the appropriate signs. For a polynomial \(B\) as above representing this difference, \(H_w-D_F P=H_z+D_F(B-P)\in A^2\), so \(\operatorname{dist}(FP,A^{1\times2})\le\|H_w\|_\infty\). Thus (LC2) detects an incompatibility with this application. We prove the estimate without assuming any algebra division theorem.

## 2. Frequencies and the representing law

Choose two integer vectors \(b_1,b_2\) strictly inside (LC1), the first with negative \(z\) index and the second with positive \(z\) index. Repeat them periodically, and put
\[
     k_i=R^i b_i,\qquad v_i(z,w)=z^{k_{i,1}}w^{k_{i,2}},\qquad
              d\mu=\prod_{i=1}^{n}(1+\tfrac12\Re v_i)\,dm_2 ,
\]
with \(n\) even. The integer \(R\) is sufficiently large depending only on the vectors and desired margins. Write \(C_0=\max_i |b_i|_\infty\) where the norm on an index is the maximum absolute coordinate. A nonzero sum with coefficients in \(\{0,\pm1\}\) has opposite index signs, since the leading summand dominates \(C_0 R^i/(R-1)\) from earlier ones. Thus \(\mu\) is a strictly positive polynomial probability representing the origin for \(A\). The same domination with coefficients of modulus \(\le2\) gives
\[
             \int v_i\,d\mu=r=1/4,\qquad
              \int v_i\bar v_j\,d\mu=r^2\quad(i\ne j).
                                                                    \tag{LC3}
\]
We also have
\[
             \int v_i Q\,d\mu=r\int Q\,d\mu                     \tag{LC4}
\]
for every polynomial \(Q\) of absolute degrees \(\le 6 C_0 R^{i-1}\). Expand the factors. A nonzero coefficient at a later index cannot contribute to the constant. At index \(i\) the factor must cancel \(v_i\) in the first integral and be constant in the second. This proves (LC4) without independence assumptions on the monomials. One can take \(R>100 C_0+10\) and further increase it for the angular margins below.

## 3. A bounded recursion with a persistent mean

Use a fixed \(0<a\le 1/100\), to be made small depending only on \(\delta\). Put \(S_0=0,\ \tau_i=(-1)^{i-1}/2\) and
\[
    s_i=|S_i|^2,\qquad
      S_i=S_{i-1}+ a(1-s_{i-1})(\tau_i-S_{i-1})v_i .             \tag{LC5}
\]
Since the increment has modulus at most \(3a(1-|S_{i-1}|)\), all values stay strictly inside the unit disk. If the absolute degree of \(S_{i-1}\) is at most \(2 C_0 R^{i-1}\), its new increment lies within \(6 C_0 R^{i-1}\) of \(k_i\) in maximum norm. This both proves the degree bound at \(i\) by induction and ensures the increment stays in the chosen cone with the indicated signs. Thus \(B=S_n\) is admissible and
\[
                   P=\sum_{i\ {\rm odd}}(S_i-S_{i-1}).
\]

We need a quantitative control keeping the recursion near the origin on average. Write \(s=|S|^2,\ S=S_{i-1}\) at one step. The ratio of successive deficits is
\[
    \frac{1-s_i}{1-s}
      =1+2a\Re[(s-\bar S\tau_i)v_i]
                            -a^2(1-s)|\tau_i-S|^2 .
\]
Its logarithm is at least \(2a\Re[(s-\bar S\tau_i)v_i]-20a^2\). Indeed the deviation from 1 has modulus at most \(3a+(9/4)a^2\), so \(\log(1+x)\ge x-x^2\) applies. Sum, integrate, and use (LC4) on \(s,\bar S\), which have the required degrees. Since \(\log(1-s_n)\le0\), we get
\[
       \sum_i\int s_{i-1}\,d\mu
          \le\Re\sum_i\tau_i\int\bar S_{i-1}\,d\mu+40a n
          \le 41a n .                                           \tag{LC6}
\]
For the last step pair successive terms and use \(|S_i-S_{i-1}|\le3a/2\). The logarithm itself has not been replaced by a polynomial nor averaged as an independent-variable function.

Consequently
\[
 \left\|P-\frac a2\sum_{i\ {\rm odd}}v_i\right\|_{2,\mu}
       \le\frac{3a}2\sum_i\|S_{i-1}\|_{2,\mu}
       \le 10a\sqrt a\, n .
\]
Here \(|(1-s)(1/2-S)-1/2|\le(3/2)|S|\). By (LC3),
\[
             \boxed{\quad \|P-a n/16\|_{2,\mu}
                              \le 10a\sqrt a\,n+a\sqrt n .\quad} \tag{LC7}
\]
The mean on the right scale comes only from the odd powers. In particular the logarithmic growth can use the same ratio \(R\) at every step.

## 4. Multiplication test

Choose \(10\sqrt a\le\delta/64\) and \(n^{-1/2}\le\delta/64\). For every row in (LC2), the origin property and (LC7) imply
\[
             \left|\int F P\,d\mu\right|\ge \delta a n/32 .
\]
Since all frequencies of \(P\) have strictly positive \(w\) index, \(\int FP\,dm_2=0\). The signed measure \(\mu-m_2\) annihilates \(A\) and has variation at most two. Pairing with a constant unit column norming the vector integral proves the distance bound \(\delta a n/64\). Take \(n\) the largest even integer with \(2C_0 R^n\le N\). This proves (LC2).

The example rules out a universal improvement based only on a strict angular margin and the norm of the unsplit transition. It also gives a test for future constructions. To evade the multiplication estimate, a large average for the scalar piece on origin laws must be accompanied by variation of that piece comparable to the average or by a nonzero analytic mean of the product. One next question is whether a large splitting distance with small product distances can always be detected on some law where both of those alternatives are controlled.
