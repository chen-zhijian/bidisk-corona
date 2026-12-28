# R597. Symmetric finite-shift coordinates for pair potentials

28 December 2026. Endpoint. Working identities and a sufficient test for R501 with two entries. These formulas operate entirely inside the finite disk jets. The aim is to allow an operator metric in place of the scalar radius obstructed in R502. Existence of a metric passing the test is open here.

## 1. Coordinates, uniform bounds and a dual test

On the \(N\)-dimensional Hardy jet space \(H\) take the shift \(S\) modulo \(w^N\) and let \(\mathcal C\) reverse coefficients and conjugate. Use the inner product linear in the first argument, the symmetric complex bilinear form \([a,b]=\langle a,\mathcal C b\rangle\) and \(T^\#=\mathcal C T^*\mathcal C\), with the corresponding entrywise operation and transposition on blocks. Both a multiplier \(p(S)\) and its adjoint are symmetric under \(\#\). Set
\[
  F=(A,B)=(f_1(S),f_2(S)),\qquad D=(-B,A)^{\mathsf T},\qquad
  R=FF^*,\quad P=D^*D=R^\#,\qquad
                 Y=F^* R^{-1},\quad Z=P^{-1}D^* .
\]
Work on the domains of R501 with fixed gap \(a_0>0\) and upper bound \(b_0\) for the disk row. The disk corona bound gives a commuting column of norm \(\le K\) solving \(FG=I\), by compression of a disk inverse. Thus \(R,P\ge K^{-2}I\); both are bounded above by \(b_0^2 I\). The orthogonal decomposition is
\[
            FY=I,\quad ZD=I,\quad YF+DZ=I.
\]
Indeed \(FD=0\) and the rank of the injective \(D\) equals the nullity of \(F\).

For any multiplier column \(G\) solving \(FG=I\) put
\[
                  T=ZG,\quad G=Y+DT,\qquad T^\#=T.              \tag{SF1}
\]
To verify the symmetry write \(J=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)\). Then \(Y^\# J=Z\), \(D^\# J=-F\). Both \(Y^\# JY=0\) and \(D^\# JD=0\). Also \(G^\# JG=0\) since the components commute and are \(\#\)-symmetric. Expanding gives \(T-T^\#=0\). The possible \(T\)'s form an affine translate of the scalar multipliers \(q(S)\), since all differences of commuting solutions are \(Dq(S)\). This last fact follows by applying the exterior identity with any commuting inverse, or by comparing differences in the commutative ring modulo \(w^N\).

Consider a Hermitian matrix \(M=M(f)>0\) and the compact set of commuting solutions given by
\[
                  \mathcal L_{M,T}(v):=
                 \langle Mv,v\rangle-\Re[v,Tv]\ge0
                                     \qquad(v\in H).             \tag{SF2}
\]
Taking phases makes (SF2) equivalent to \(|[v,Tv]|\le\langle Mv,v\rangle\). By polarization it implies \(\|T\|\le\|M\|\). In detail use the difference of the diagonal forms on \(v+u,v-u\) and the parallelogram identity for unit \(v,u\). Consequently if \(\|M\|\le C\) uniformly in \(N\), the jets of all these solutions have column multiplier norm \(\le K+b_0 C\). This is their quotient norm for the disk, by the finite disk interpolation theorem, or one may use the following direct estimate with factor two for pairs. Each scalar multiplier of norm \(\le L\) on the truncated shift has a disk lift with supremum \(\le L\): scale to a strict contraction, remove its constant \(c\) by the disk automorphism, and divide by \(w\). The new truncated matrix of size \(N-1\) is a contraction, since the old one with zero constant is its shift. Iterate and undo the automorphisms with an arbitrary final constant of modulus at most one. Dilation or the rational formulas with strict constants give algebra lifts with slack. Lift the two entries separately and allow the factor \(\sqrt2\).

Suppose (SF2) gives nonempty sets and their support
\[
                 U(f,\xi)=\max_{G}\Re\xi(G),
                         \qquad \xi\in E_N^2                    \tag{SF3}
\]
is jointly plurisubharmonic. For uniformly bounded \(M\) this suffices for the full pair problem at all gaps by (PE1) of R501. Indeed the translation rule is immediate, \(U(f,0)=0\), and the slope bound uses the preceding quotient estimate. Work at every \(N\) and every polynomial degree of \(f\); the constants may depend on the gap and upper bound. Individual jet solutions need not be lifts of exact disk solutions. As functionals only see coefficients below \(N\), the jet equation suffices.

## 2. Factorization of the dual in these coordinates

The use of Hilbert vectors in (SF2) is compatible with the order-one norm in (PE1). For a scalar jet functional \(\eta\in E_N\), one has
\[
        \|\eta\|=\inf\{\|u\|\|v\|:\ \eta(q)=[u,q(S)v]\},
                                                                  \tag{SF4}
\]
and also the same infimum of \(\sum_j\|u_j\|^2\) over representations \(\eta(q)=\sum_j[u_j,q(S)u_j]\). The lower bounds follow by testing contractions. For the first upper bound take a representing measure of variation \(\|\eta\|\), smooth by a Fejér kernel and correct the finitely many coefficients to obtain an integrable trigonometric representative of norm \(\le\|\eta\|+\epsilon\) with no powers less than \(1-N\). Indeed the measure annihilates \(w^n,\ n\ge N\), and errors on the finitely many remaining nonpositive frequencies tend to zero. Multiply the density by \(w^{N-1}\). It becomes an analytic polynomial whose coefficient \(N-1\) after multiplication by \(q\) equals \(\eta(q)\). Factor the polynomial into two Hardy second-norm functions by splitting its outer factor into two square roots and assigning its finite inner factor to one. The product of the two norms equals the first norm. Truncation below \(N\) preserves the indicated coefficient. This proves (SF4). Rescale the two factors to equal norm and use \((u+v)/2\) and \(i(u-v)/2\) to get the sum of two squares with the same cost. In particular discarding large Hilbert norms of raw coefficient vectors is legitimate only after a suitable factorization or another dual estimate.

## 3. The exact first variation

On a holomorphic disk of rows and commuting solutions write a dot for the derivative in the parameter \(s\), and
\[
              L=\dot F Y,\qquad \Delta=\dot F D .
\]
Then for some scalar jet multiplier \(Q\)
\[
 \begin{split}
       \dot G&=-G\dot F G + D Q,\\
       \partial_s T &= Q-TL-L^\# T-T\Delta T,\\
       \partial_{\bar s} T &=-P^{-1}\Delta^*R^{-1}.               \tag{SF5}
 \end{split}
\]
The first identity is exactly the differentiated product equation together with the commuting kernel description. Conversely any such first derivative can be realized locally by a holomorphic jet solution: take the candidate affine column and divide by its pairing, which is \(I+O(s^2)\) at the base point. To differentiate \(G=Y+DT\) use \(Z\partial_s Y=0\) since \(\partial_s Y=-Y\dot F Y\), and \(Z\dot D=(\dot F Y)^\#\). Also \(\partial_{\bar s}Y=(I-YF)\dot F^*R^{-1}\) and \(Z\dot F^*=P^{-1}\Delta^*\). This proves (SF5). The last term has the inverse metric on both sides, including its reversal.

A real null vector \(v\) of the positive quadratic form (SF2) satisfies
\[
                 Tv=\mathcal C M v .
\]
Indeed differentiate the form in every real direction and use symmetry, then test the imaginary directions as well. At any such vector, vanishing of the first variation of (SF2) along the disk is exactly
\[
 \boxed{\quad
 [v,Qv]=2\langle(M_s+M L)v,v\rangle+
       [\mathcal C Mv,\Delta\,\mathcal C Mv]+
       [\mathcal C R^{-1}v,\Delta\,\mathcal C R^{-1}v].
 \quad}                                                         \tag{SF6}
\]
Here \(M_s=\partial_s M\). This follows by substituting (SF5) in \(2\partial_s\mathcal L_{M,T}\), using \(P^{-1}=(R^{-1})^\#\) and the null relation. All null directions must use the **same** \(Q\). In particular this is a constraint on a quadratic form that has to factor through the coefficient products \(v^2\bmod w^N\). It is necessary for a pointwise holomorphic lift through the boundary staying in the feasible sets, and is not asserted necessary for plurisubharmonicity of (SF3) in isolation.

## 4. A sufficient second-order test

Here is one way of finishing (SF3) if suitable matrices can be found. Assume \(M\) is \(C^2\), uniformly bounded above, and there is at each point a commuting solution with strict inequality in (SF2) on the real unit sphere. For example a sufficiently large constant lower bound on \(M\) gives the strict feasibility by a disk inverse and the estimate on \(Z\). No dimension-free lower bound on the strict slack is needed in this test.

At each base solution, for every affine disk \(f(s)\) through the row, suppose there is a first derivative as in (SF5) satisfying (SF6). Choose a local holomorphic solution \(G(s)\) with that derivative. Write \(\mathcal L(s)\) for the real symmetric matrix of (SF2) on the underlying real Hilbert space. On \(s=r e^{i\theta}\) write
\[
        \mathcal L(s)=L_0+r L_1(\theta)+r^2 L_2(\theta)+o(r^2).
\]
Let \(K_0=\ker L_0\), \(E\) its orthogonal projection, and \(L_0^\dagger\) the inverse on the real orthogonal complement extended by zero on \(K_0\). For a jet multiplier \(Q_2\) write \(H(Q_2)\) for the real matrix of \(\Re[v,Q_2 v]\). It suffices to find bounded measurable scalar jet multipliers \(Q_2(\theta)\) of mean zero with
\[
  E\big(L_2(\theta)-L_1(\theta)L_0^\dagger L_1(\theta)
                   -H(Q_2(\theta))\big)E\ \ge0
                                      \quad\text{a.e.}          \tag{SF7}
\]
for some such choice of \(G(s)\). Bounds on these coefficients may depend on the base point, disk, and \(N\).

To check sufficiency replace \(G(s)\) on the circle by \(G(s)+r^2 D(s)Q_2(\theta)\). It still solves the equation and changes \(T\) by exactly \(r^2 Q_2(\theta)\). The restriction \(E L_1 E\) is zero by (SF6) and real polarization. Taking the Schur complement over \(K_0^\perp\) in the real form, (SF7) implies that the negative part has norm \(o(r^2)\) uniformly outside a null set. Indeed the complement block is uniformly positive for small \(r\) and its inverse differs by \(O(r)\) from the central inverse. If the complement is empty just use the kernel block. Correct the error by a convex mixture of weight \(o(r^2)\) with a strict solution continued locally by division by its pairing. The continuation has uniform strict slack on this small disk. For the resulting feasible boundary columns, pairing with any affine dual disk \(\xi(s)\) gives average real part \(\Re\xi(0)(G(0))+o(r^2)\). The holomorphic part has exact mean value, and the first contribution of \(Q_2\) vanishes by the mean-zero condition.

Take a maximizing \(G(0)\) in (SF3). The support is upper semicontinuous by compactness and the local bounds. The just-proved local submean inequality with error \(o(r^2)\) gives subharmonicity on the affine disk. For example, subtract a harmonic majorant of the boundary on a smaller closed disk and add \(\epsilon |s|^2\). A strict interior excess would force an interior maximum for small \(\epsilon>0\), contradicting the averaged inequality there. This proves the required plurisubharmonicity, by testing all affine disks.

These conditions keep the scalar multiplier constraint in both variations. Replacing \(Q\) by an arbitrary matrix ignores (SF6) on products of two vectors with the same coefficient data. An immediate test is the two-dimensional shift with \(f=(r,s w)\) and diagonal \(M\). There the completed square in (SF2) has one fixed off-multiplier entry; its dependence on the two diagonal weights can be computed exactly. This tests whether a family of operator metrics improves on the scalar radius of R502 even before passing to high degrees.
