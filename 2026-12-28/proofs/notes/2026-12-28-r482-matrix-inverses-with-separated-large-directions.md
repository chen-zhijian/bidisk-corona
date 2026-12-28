# R482. Matrix inverses with separated large directions

28 December 2026. Endpoint. Conditional working proof. We extend [R480](2026-12-28-r480-normality-of-coercive-sums-with-growing-length.md) to a class of matrix forms of unbounded size. No common partition of the independent input parameters, or bound on the number of scales, is used. The key restriction concerns transfer between bounded and arbitrarily large directions of the real part. Pointwise normality on the torus suffices for this restriction.

## 1. The criterion

Use the same sequences, tests, scalar \(\pi\), spaces \(K(D)\) with moving auxiliary Hilbert spaces and hypothesis on the Cayley parameters as in R480 §1. For an analytic rectangular matrix \(L\) of uniformly bounded operator norm write \(C_L\) for the adjoint of multiplication by \(L^{\mathsf T}\) on the singular spaces. Thus \(C_{LM}=C_L C_M\), conjugate-linear in the symbols, using the matrices **before** forming the singular spaces. We call the following the intertwining condition on \(L:D\to E\):
\[
     C_L\pi(h)^{[D]*}=\pi(h)^{[E]*} C_L
     \quad\text{for every moving scalar algebra contraction }h
                      \text{ in every singular test}.             \tag{MD1}
\]
The same equation without the stars is automatic. Independent finite amplifications are included. This is the matrix hypothesis of (CNS1), and [R481](2026-12-28-r481-matrix-adjoint-lifts-from-controlled-disk-partitions.md) supplies examples.

Take any list of analytic accretive scalars \(u_j\) as in (CNS1), with all moving Schur substitutions in their Cayley coordinates normal in all tests. Let \(B:D\to\mathbb C^J\) be numerical, even with no uniform norm bound, and put
\[
 b=\operatorname{diag}(\sqrt{u_j}),\quad
 G=bB,\quad \widetilde G=b\bar B,\quad
 V=\widetilde G^{\mathsf T} M G,\quad H=\Re V .
\]
Here \(\Re V=(V+V^*)/2\), the bar on \(B\) is entrywise, and \(M\) is an analytic square matrix of uniformly bounded norm satisfying (MD1). All analytic symbols are continuous on the closed bidisk. Assume, with fixed \(c>0\),
\[
       G^*G\ge I,\qquad H\ge c G^*G .                            \tag{MD2}
\]
We require these on the closed bidisk. It is enough that \(G^*G\ge I\) there and the second inequality holds on the torus, by testing numerical vectors and separate subharmonicity. An identity block can be included by adjoining constant inputs.

Write \(S=H^{-1/2} V H^{-1/2}\), so \(\Re S=I\) and \(\|S\|\le C\), since \(\overline{\widetilde G}= \bar b B\) has the same Gram matrix as \(G\). Require on the torus for every fixed \(R<\infty\)
\[
  \lim_{L\to\infty}\limsup_n
       \sup_{\mathbb T^2}
     \|\mathbf1_{(L,\infty)}(H)\, S\,\mathbf1_{[0,R]}(H)\|=0 .   \tag{MD3}
\]
The same follows for \(S^*\), since \(S+S^*=2I\). If \(V\) is pointwise normal on the torus the product vanishes already for \(L\ge R\). Another sufficient condition is a uniform bound on \(\|V H^{-1}\|\), giving \(O(\sqrt{R/L})\). Both permit arbitrarily many large directions. Then
\[
     \boxed{\quad V^{-1},\qquad G V^{-1},\qquad
                   V^{-1}\widetilde G^{\mathsf T}
                                      \quad\text{satisfy (MD1).}\quad} \tag{MD4}
\]
All three are uniformly bounded by (MD2). The conclusion holds with just the lower bound \(G^*G\ge c'I\) for fixed \(c'>0\), by constant rescaling. No assertion of normality of a noncommuting matrix family is intended.

## 2. Positive comparison and a dense domain

Let \(g=V^{-1}\), \(A=C_g\), \(a_t=(I+tV)^{-1}\), and define
\[
        C_t=C_{G a_t},\qquad E_t=(C_{a_t\widetilde G^{\mathsf T}})^*,
                                   \qquad t>0.
\]
For fixed \(t\) these are bounded uniformly. Their physical pairings use \(\bar b\bar B\bar a_t\) and \(b\bar B a_t^{\mathsf T}\), respectively. In particular the two regularizing matrices on the input are adjoints of each other. We have
\[
        E_t^* C_M C_t=C_{V a_t^2}= A(A+tI)^{-2}.                 \tag{MD5}
\]
In contrast with the scalar sector proof we will use a real-part comparison for \(V a_t\), and integrate (MD5).

The matrix \(A\) acting on \(K(D)\) is accretive by physical pairing, and \(K_1=(\ker A)^\perp=\overline{\operatorname{ran} A}\) reduces all \(\pi(h)^{[D]}\). Indeed \(\ker A=\ker A^*\) by accretivity, and the contractions \(C_{a_t}=A(A+tI)^{-1}\) tend strongly to \(P_{K_1}\) as in R480 §4. Use the same identities for matrix symbols.

For \(x\in K(D)\) use physical representatives of bounded second norm. Let \(\nu_x\) be the positive finite measure on \([c,\infty]\) given by the spectral distributions of \(\bar H\) on those representatives, integrated against the laws and weakly limited along the ultrafilter. For continuous functions on that compact set this description is independent of the representatives. Put
\[
        J_t(x)=\Re\langle x,C_{V a_t} x\rangle .
\]
We have the following bounds with constants independent of \(t>0\):
\[
 \begin{split}
 J_t(x)&\asymp \int\frac{d\nu_x(\lambda)}{\lambda^{-1}+t},\\
 \max(\|C_t x\|^2,\|E_t x\|^2)&\le C J_t(x).                   \tag{MD6}
 \end{split}
\]
In fact \(\Re V^{-1}=H^{-1/2} S^{-*} S^{-1} H^{-1/2}\asymp H^{-1}\), where \(S^{-*}=(S^{-1})^*\). The matrix \(V^{-1}+tI\) has real part comparable to \(H^{-1}+tI\) and is bounded as a form relative to that positive matrix. Normalize by its inverse square root on the two sides. The normalized matrix has norm bounded above and real part bounded below by a positive constant. Its inverse has these properties too, by the real-part identity just used. Undoing the normalization gives \(\Re(V a_t)\asymp(H^{-1}+tI)^{-1}\). Moreover
\[
 \Re(Va_t)=a_t^* H a_t+t(Va_t)^*(Va_t)
          =a_t H a_t^*+t(Va_t)(Va_t)^* .
\]
These formulas prove (MD6) by conjugating, taking physical pairings and using compression for both orientations.

On \(K_1\) define
\[
      \mathcal D=\{x:\sup_{t>0} J_t(x)<\infty\}.
\]
The measure description is integrability of \(\lambda\), including the infinite endpoint. On \(K_1\) either of the two conditions \(\sup_t\|C_t x\|<\infty\) and \(\sup_t\|E_t x\|<\infty\) separately characterizes the same domain. To see the missing direction, let either supremum be at most \(d\). Then
\[
 tJ_t(x)
  =\int_0^t \Re\langle E_s x,C_M C_s x\rangle\,ds
  \le C d\int_0^t\sqrt{J_s(x)}\,ds
  \le C' d\,t \sqrt{J_t(x)} .
\]
The equality follows by integrating \(-d C_{a_s}/ds\) from \(s>0\) and taking the lower endpoint to zero on \(K_1\). For the last inequality use (MD6) to bound \(J_s\le C(t/s) J_t\) for \(s\le t\). Cancellation proves the characterization. By the two intertwinings without unknown adjoints, \(\mathcal D\) is invariant under every common scalar action and its adjoint. It contains \(A K(D)\) by the \(C_t\) characterization and \(\|G a_t V^{-1}\|\le C\), using commutation of \(V^{-1}\) and \(a_t\).

## 3. Strong limits and the phase comparison

Here is the role of (MD3). The matrices \(H^{1/2}a_t H^{-1/2}\) are uniformly bounded since
\[
 H^{1/2}(I-a_t)H^{-1/2}=t H^{1/2} a_t H^{1/2} S,\qquad
 \|t H^{1/2} a_t H^{1/2}\|\le1.
\]
The last matrix is the inverse of \(t^{-1} H^{-1}+S\). The same conclusions hold for \(a_t^*\). For any fixed \(R\) we have
\[
 \lim_{t\downarrow0}\limsup_n \sup_{\mathbb T^2}
        \|H^{1/2}(I-a_t)\mathbf1_{[0,R]}(H)\|=0,              \tag{MD7}
\]
also for \(a_t^*\). In the preceding identity insert the two cuts at \(L\) between \(H^{1/2}a_t H^{1/2}\) and \(S\). Above \(L\) use (MD3) and the bound one, with the extra factor \(\sqrt R\). Below \(L\) use \(\|H^{1/2}a_t\|\le C/\sqrt t\) from (MD6)'s physical identity, paying \(C\sqrt{t L R}\). Choose \(L\) first.

Consequently on \(\mathcal D\) the operators \(C_t,E_t\) have strong limits \(\mathcal C,\mathcal E\), and
\[
 \lim_{t\downarrow0}\lim_{\mathcal U}
  \int\|\bar H^{1/2}(\bar a_t-a_t^{\mathsf T})x\|^2\,d\mu=0 .   \tag{MD8}
\]
For clarity the needed tail estimate, after cutting the **input** at \(R\) in the spectral resolution of \(\bar H\), is bounded in squared norm by \(C\int_{\lambda\ge R}\lambda\,d\nu_x\). To justify it apply the physical bounds of (MD6) at each fixed \(t\) on the upper part, with weight \((\lambda^{-1}+t)^{-1}\), continuous and bounded even at infinity. Use the closed cutoff for the upper bound after taking the weak limit. Now dominate on the limiting measure by \(\lambda\). This works also for differences at two fixed \(s,t\). The lower part is handled by (MD7). In particular we never assume uniform integrability of the untruncated physical \(H\)-energies before the limit.

We can apply [R479 §§2–4](2026-12-28-r479-lifting-a-column-of-square-roots-at-the-sector-boundary.md) exactly in the form of R480 §3, with the following details. Make the \(u_j\) strictly accretive first if necessary. This can be done with arbitrarily small errors for each finite index in \(G,\widetilde G,V\), keeping uniform coercivity with a smaller constant. In (MD7) one can just use the original estimate via continuous dependence for each fixed \(t\) and a continuous low cutoff equal to one on \([0,R]\), supported in \([0,2R]\). Equivalently choose the perturbations to give uniform error \(o(1)\) on \(1/n\le t\le n\) in all weighted matrices there and for the first \(n\) integer continuous cutoffs. The conclusion (MD4) is unchanged. This avoids any continuity claim about spectral projections across a fixed endpoint.

In (SBL5) use the argument for the two maps \(C_t,E_t\). Their inputs in component \(j\) are now \((\bar B\bar a_t x)_j\) and \((\bar B a_t^{\mathsf T} x)_j\). Use the first of these for the imaginary-part term of (SBL6). Its squared mass with weights \(|u_j|\) is at most \(C J_t(x)\) in the physical limit. The proof of (SBL7) is on the test vector alone and does not change. Thus the resulting error is at most \(C_\eta\sqrt{J_t(x)/L'}\|y\|\) for tent width \(L'\) and fixed spectral annulus \(\eta\). The second term, accounting for the difference of the inputs, costs at most \(C_{L'}\|y\|\) times the square root in (MD8) before its \(t\)-limit, by (MD2) and the square bound for \(e^n f_{L'}\) of R480 §3. Take \(t\downarrow0\), then \(L'\to\infty\), then \(\eta\downarrow0\). Equations (SBL8)–(SBL9) give
\[
       \mathcal E x=Q\mathcal C x,\qquad
       \mathcal C x=Q^*\mathcal E x\qquad (x\in\mathcal D),
\]
where both \(Q,Q^*\) commute with the common scalar actions and their adjoints. Thus both limiting maps intertwine both orientations of those scalar actions on \(\mathcal D\).

## 4. Inverse, side factors and a first variation

For \(x,z\in\mathcal D\) put \(\mathfrak b(x,z)=\langle\mathcal E x,C_M\mathcal C z\rangle\). On the diagonal its real part is the limit of \(J_t(x)\), by the integral identity in §2 and convergence of the integrand at zero. Thus (MD6) gives \(\Re\mathfrak b(x,x)\ge c_1\|x\|^2\) with \(c_1>0\). For \(y\in K_1\), \(z=A y\) is the unique solution on \(\mathcal D\) of
\[
             \mathfrak b(x,z)=\langle x,y\rangle
                                  \quad (x\in\mathcal D).
\]
Use (MD5) times \(A\) and \(C_{a_t}^2\to P_{K_1}\) strongly, then test differences on themselves. As in (CNS7), the two intertwinings on \(\mathcal D\) and (MD1) for \(M\) give (MD1) for \(g\), using reduction on the kernel as well. In particular \(\operatorname{ran} A^*\subset\mathcal D\) also follows directly from the \(E_t\) characterization since \(a_t\) commutes with \(V^{-1}\).

Finally,
\[
       \mathcal C A=C_{G g},\qquad
       \mathcal E A^*=(C_{g\widetilde G^{\mathsf T}})^* .
\]
Indeed \(G(I-a_t)g=tG a_t\) has uniform norm \(O(\sqrt t)\), and likewise on the other side. These identities prove the other two assertions of (MD4). In particular the first variation of the inverse on replacing \(M\) by \(M+zN\), at \(z=0\), satisfies (MD1) for every bounded \(N\) satisfying (MD1), since it is
\[
                 -g\widetilde G^{\mathsf T} N G g.
\]
The inverses exist uniformly for sufficiently small complex \(z\) by (MD2). The second coefficient introduces \(Gg\widetilde G^{\mathsf T}\) between the two \(N\)'s. Although bounded, this last matrix has not been shown to satisfy (MD1) here.

## 5. Tests and gap

For example with \(M=I\) one can take any fixed mutually orthogonal decomposition of the input into directions, changing with the index, and put arbitrarily many rows proportional to each direction in \(B\). If all \(u_j\) lie in a common strict sector and the constant rows include the identity, (MD2) holds and \(V\) is normal. The proof also works for sectorial \(V\) with no simultaneous diagonalization. For instance use the two scalar constant inputs \(1,R^2\) with \(B=I\), \(R\ge1\), and take \(M\) to have diagonal one and entries \(ia/R\) in both off-diagonal positions for an analytic scalar \(\|a\|_\infty\le1/4\). Then \(\Re V\) is comparable to \(\operatorname{diag}(1,R^2)\), differs from it by at most \(1/4\), and \(\|V H^{-1}\|\) is uniformly bounded by writing \(V=H+(V-H)\). The hypothesis on \(M\) holds when \(a\) has (MD1), and the matrices \(V\) need not be normal.

To see what is at stake in (MD7), take constant
\[
     V_R=\begin{pmatrix}1&iR\\ iR&R^2\end{pmatrix},
       \qquad H_R=\operatorname{diag}(1,R^2),\qquad R\to\infty .
\]
Use the same \(B\) and inputs but take both off-diagonal entries of \(M\) equal to \(i\). This satisfies (MD2) and fails (MD3). On \(e_1\), of \(H_R\)-energy one, the second coordinate of \(H_R^{1/2} a_t e_1\) equals
\[
             \frac{-itR^2}{(1+t)(1+tR^2)+t^2 R^2}
                      \longrightarrow\frac{-i}{1+2t}
                         \quad(R\to\infty,\ t>0).
\]
The corresponding coordinate with \(a_t^*\) is its conjugate. After \(t\downarrow0\) their difference still has modulus two. So the physical comparison (MD8) cannot be deduced from energy control alone, even on a single input. All the matrices here are numerical, hence do satisfy (MD1). This is a failure of the proof step, not of the desired intertwining.

A next test is to obtain (MD1) for the missing middle matrix in §4 by separate output normalization. If this is obtained, the convergent inverse series first treats small changes of \(M\), with a possible continuation along a coercive segment. No conclusion about arbitrary matrix inverses, all moving bidisk parameters, transfer of the parent gap or full corona inversion is proved here.
