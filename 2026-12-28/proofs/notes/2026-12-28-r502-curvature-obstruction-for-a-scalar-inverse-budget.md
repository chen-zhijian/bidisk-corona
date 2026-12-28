# R502. Curvature obstruction for a scalar inverse budget

28 December 2026. Endpoint. An explicit test of R501. Already on a family with a common constant inverse, the full support of the norm-bounded inverse set need not give a plurisubharmonic function. Varying the scalar budget smoothly does not fix this family with strict slack.

## 1. A pair and two required coefficients

Use \(N\ge3\), a fixed real \(r>0\), and \(f_s=(r,s w)\) with \(s\) in a neighborhood of zero. Take \(a<r<b\) and the neighborhood small enough for R501. Let \(K=K(s)\) be any real \(C^2\) function there, \(K>1/r\). Write
\[
 H_K(s,\xi)=\inf_{\mu\in E_N}
               \{\Re\mu(1)+K(s)\|\xi-f_s\mu\|\}.
\]
Then \(H_K\) is **not** jointly plurisubharmonic on that neighborhood times \(E_N^2\). The same conclusion holds with any number of zero entries appended. In contrast \(u(s,\xi)=\Re\xi((1/r,0)^T)\) is a pluriharmonic minorant satisfying (PE1) on the family.

For the calculation write \(J_2=r q\), and take functionals \(\xi=\xi_{x,y}\) pairing with a column \(J\) by \(x q_0+y q_1\), where \(q_j\) are Taylor coefficients. The expression \(H_K\) is the maximum of \(\Re\xi(J)\) on column jets at norm at most \(K\) with \(f_sJ=1\bmod w^N\). In fact on the real subspace \(f_s E_N\) the prescribed functional \(f_s\mu\mapsto\Re\mu(1)\) has norm at most \(1/r\), by the constant inverse. The displayed infimum is its maximal extension at \(\xi\) with norm at most \(K\) by the real Hahn–Banach theorem. Real functionals are real parts of complex functionals and the dual of \(E_N^2\) is the column quotient by \(w^N B^2\), since \(E_N^2\) is its full dual and it is finite dimensional. In this statement columns at the infimal quotient norm can be represented with arbitrarily small slack.

Put
\[
 D=r^2+|s|^2,\quad c=\frac{\bar s}{rD},\quad
 R=\frac{\sqrt{D K^2-1}}{D},\quad b_0=c/R,\qquad
 L=R(1-|b_0|^2)=\frac{K^2-1/r^2}{\sqrt{D K^2-1}},\quad
 \beta=\bar b_0=\frac{s}{r\sqrt{D K^2-1}} .
\]
In particular \(|b_0|<1\). The possible two coefficients are exactly
\[
     q_0=L v,\qquad q_1=L(\beta v^2+u),\qquad
                |v|\le1,\quad |u|\le1-|v|^2 .                  \tag{CB1}
\]
First check sufficiency by taking a disk algebra contraction \(h\) with \(h(0)=v,\ h'(0)=u\) via the disk automorphism formula (constant if \(|v|=1\)). Put
\[
    q=\frac{L h}{1-\beta w h},\qquad
        J=(1/r-s w q,r q)^T,\qquad
        (wq-c)/R=\frac{-b_0+w h}{1-\bar b_0 w h}.
\]
On the circle \(|J|^2=1/D+D|wq-c|^2\le K^2\), and \(f_sJ=1\) exactly.

For necessity let \(S\) be the shift truncated to degrees below \(N\), and \(T=q(S)\). On this space multiplication by the column jet contracts up to \(K\), by lifting with slack, compressing in Hardy second norm and letting the slack vanish. For every vector \(p\),
\[
 \begin{split}
 K^2\|p\|^2
    &\ge\|p/r-s S T p\|^2+r^2\|T p\|^2\\
    &\ge \|p\|^2/D+D\|(S T-c I)p\|^2 .
 \end{split}
\]
Thus \(A=(S T-c I)/R\) is contractive, with constant coefficient \(-b_0\). The matrix \((A+b_0 I)(I+\bar b_0 A)^{-1}\) is a contraction by subtracting the two squared norms before dividing. It is a polynomial in \(S\) with zero constant coefficient. Its first two coefficients \(v,u\) form the lower triangular matrix with diagonal \(v,v\) and entry \(u\) below it by restricting inputs to degrees \(0,1\) and outputs to \(1,2\). Hence \(|u|\le1-|v|^2\) by the determinant test. Undoing the fraction proves (CB1). The need for degree two explains the condition \(N\ge3\). Extra column entries may be ignored for the upper bound and set to zero for attainment.

## 2. A flat direction and the mixed derivative

For \(x\) near 1 and \(y\) small, (CB1) gives
\[
    H_K(s,\xi_{x,y})=
             L(s)\max_{|v|=1}\Re(xv+y\beta(s)v^2).             \tag{CB2}
\]
Indeed after maximizing over \(u\) the expression inside the maximum on \(|v|\le1\) has the additional term \(|y|(1-|v|^2)\). An interior maximum is impossible since its derivative in the real direction is at least \(\Re x-4|y|>0\).

Fix \(s_0\) and any complex \(t\). Use the affine disk
\[
          s=s_0+z,\quad y=t z,\quad x=1-2\beta(s_0)t z .
\]
The tangent derivative of the expression in (CB2) at \(v=1\) is \(O_t(|z|^2)\), since \(x+2y\beta(s)=1+O_t(|z|^2)\). At zero the unique maximum is at 1 with second angular derivative \(-1\). Uniform strict concavity on a small arc and a strict gap off it give a change of only \(O_t(|z|^4)\) upon maximizing instead of using \(v=1\). Consequently submean at zero, subtracting the center and dividing by squared radius, would imply
\[
    L_{s\bar s}(s_0)+
       \Re\big[t\,\big(L\beta_{\bar s}-\beta L_{\bar s}\big)(s_0)\big]\ge0 .
                                                                  \tag{CB3}
\]
The disk may be made as small as needed after fixing \(t\). Thus joint plurisubharmonicity forces \(\partial_{\bar s}(\beta/L)=0\). But
\[
              \beta/L=\frac{s}{r(K(s)^2-1/r^2)} .
\]
Off zero the real denominator must be constant in a punctured disk, hence \(K\) is constant on the disk. Now \(L\) has a strict maximum at zero there, with \(L_{s\bar s}(0)<0\). This contradicts (CB3) with \(t=0\).

The obstruction uses only the two lowest coefficients of the second component. It concerns the particular support function of **all** lifts inside a scalar norm budget, and says nothing against smaller families such as the exhibited constant section. The next test is a minorant with curvature in the directions where (CB2) is flat, while retaining a slope independent of the dimension in (PE1).
