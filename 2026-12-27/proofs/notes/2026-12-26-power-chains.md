# Uniform division along chains of powers

26 December 2026. Working proofs for the endpoint track. Not a proof of the corona theorem.

Let \(A=A(\mathbb D^2)\), \(F\in A^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk, with Euclidean row norm. Write \(s=S_z(\delta,m)\). Use the power transfer (11) on p. 12 of the live supplement, and the ordinary one-variable corona bound. No non-strict endpoint assumption is needed in Sections 1–3. For an identity \(a=FG\), its cost below is the supremum norm of the column \(G\). Constants can depend on \(\delta,m\). All sequences of rows have the same gap and length.

## 1. A finite chain for one row

For any \(\epsilon>0\), set \(N_i=2^i\), \(n_i=\lfloor N_i/2\rfloor\), \(0\le i\le L\). There exist
\[
 P_i=z^{N_i}H_i,\quad \|H_i\|_\infty\le s+\epsilon,\qquad
 z^{n_i}(1-P_i)=FG_i,\quad\|G_i\|_\infty\le C_\epsilon .
 \tag{D1}
\]
Indeed take \(D=n_i+N_i,n=n_i\) in (11). Adjoin \(P_{-1}=1\) and \(P_{L+1}=0\). Choose \(L\) large enough for this particular row, so \(z^{N_L}=FG_{L+1}\) with norm bounded by a constant independent of the row.

Here is justification of the last choice without a uniform bidisk division hypothesis. For each \(\zeta\in\mathbb T\) choose an inverse of \(F(\zeta,\cdot)\) in \(A(\mathbb D)^m\) with norm \(\le K_\delta\) by disk corona and dilation followed by scalar correction. Extend locally on the circle by dividing by the nearby scalar product. A finite continuous partition of unity gives an exact inverse \(V\in C(\mathbb T,A(\mathbb D)^m)\) with \(\|V\|\le 2K_\delta\). The individual row \(F\) has an inverse \(Y\) in \(A^m\) of possibly large norm by the maximal ideal space of \(A\). Take a positive Fejér mean \(V_M\) in the first variable so that \(\|1-FV_M\|_\infty\|Y\|_\infty\le 1\). For \(N\ge M\),
\[
 z^N V_M+Y(z^N-F z^N V_M)
\]
is analytic with cost at most \(2K_\delta+1\) and divides \(z^N\) by \(F\). The norm estimate on the torus suffices.

For all \(0\le i\le L+1,\ -1\le j\le L+1\) with \(j\ge i-1\),
\[
             P_j(1-P_i)=F B_{ij},\quad \|B_{ij}\|\le C'_\epsilon .
 \tag{D2}
\]
For interior indices take \(B_{ij}=z^{N_j-n_i}H_jG_i\). Use \(G_0\) at \((0,-1)\), \(H_L G_{L+1}\) at \((L+1,L)\) and zero at \(j=L+1\). In particular the changes \(P_{i-1}-P_i\) have uniformly bounded cost by subtraction. The obvious sum costs \(O(L+1)\). The choice of \(L\) has no uniform bound here.

## 2. Moving powers in a single quotient

For any sequence \(F=(F_a)\), set
\[
 \mathcal R=\ell^\infty(A)/\overline{F\ell^\infty(A^m)}.
\]
A nontrivial quotient is equivalent to absence of a uniform bound along the sequence. Indeed uniform approximation to 1 with error strictly below 1 already gives a uniform exact inverse. Write \(u_N=[(z^{N_a})]\) for *any* sequence \(N_a\ge1\). Then there is a unique idempotent \(e_N\) with \(u_N e_N=u_N\) and \(e_N\in u_N\mathcal R\). Use (11) with \(D=2N,n=N\) coordinatewise. Then \(e_N=u_N[H]\), \(u_N(1-e_N)=0\), so \(e_N^2=e_N\). Uniqueness follows by multiplying two such identities. In particular
\[
  \|e_N\|\le s,\quad e_N\mathcal R=u_N\mathcal R,\quad
  e_N e_M=e_{\max(N,M)},\quad e_N=e_M\ \text{if } C^{-1}N\le M\le CN .
  \tag{D3}
\]
For the maximum, use the two complementary characteristic functions of the index sets on which the powers are ordered. For the last claim use \(u_N^k\mathcal R=e_N\mathcal R\) for each fixed \(k\ge1\). The inverse of \(u_N\) in \(e_N\mathcal R\) has norm at most \(s\): (11) for \(D=3N,n=N\) gives \(u_N=u_N^3 H\), whence \(u_N^2 H=e_N\), and an inverse is \(u_N H\). These estimates use an infimum over fixed positive \(\epsilon\), with no need for exact norm attainment. We have \(e_1=1\) by the case \(n=0,D=1\) and \(e_N=0\) for some moving \(N\) by Section 1. This does not force a transition at any pair of adjacent dyadic exponents.

## 3. A universal holomorphic selection rule fails

One might try to combine (D2) by holomorphic coefficients of uniformly bounded total absolute value, using just the scalar values \(p_j=P_j(z,w)\). The following obstruction holds even for approximate division and arbitrarily small fixed neighborhoods of the interval.

Let \(\Omega\) be any open neighborhood of \([0,1]\) in \(\mathbb C\). For \(n\) free variables \(p_1,\ldots,p_n\in\Omega\) put \(p_0=1,p_{n+1}=0\). There is no constant \(C\) independent of \(n\) and no fixed \(c<1\) such that one can always find holomorphic \(\Lambda_{ij}\), \(1\le i\le n+1,\ i-1\le j\le n+1\), on \(\Omega^n\) with
\[
 \sup_{\Omega^n}\sum_{ij}|\Lambda_{ij}|\le C,\qquad
 \left|1-\sum_{ij}\Lambda_{ij}(p)p_j(1-p_i)\right|\le c
 \tag{D4}
\]
at least at the \(n+1\) vectors \(p^{(k)}=(1,\ldots,1,0,\ldots,0)\) with \(k\) initial ones. Indeed at such a vector the only nonzero generator is the one indexed by \((k+1,k)\). Thus the map \(f=(\Lambda_{k+1,k})_{k=0}^n\) has \(\ell^1\) norm at most \(C\) and \(|f_k(p^{(k)})|\ge 1-c\).

Choose a simply connected bounded neighborhood of the segment inside \(\Omega\) and a disk map onto it. Pull back in each variable. The preimages of 1 and 0 are two numbers of modulus at most \(r<1\), independent of \(n\). Denote the resulting step vectors by \(v^{(k)}\). On \(r\overline{\mathbb D}^n\), the pulled-back map is uniformly approximable in \(\ell^1\) within \((1-c)/2\) by a Taylor polynomial of total degree \(d=d(C,c,r)\). Indeed each homogeneous term has norm \(\le C r^h\) there by one-variable Cauchy estimates. For each fixed degree \(h\), write the term as \(T_h(v,\ldots,v)\), where \(T_h:(\ell^\infty_n)^h\to\ell^1_{n+1}\) has norm \(\le C h^h/h!\) by polarization.

As functions of \(k\) in the cyclic group of order \(n+1\), all coordinates of \(v^{(k)}\) are two-valued step functions with one jump on the linear interval. Consequently
\[
 v^{(k)}=\sum_{\ell=0}^n e^{2\pi i k\ell/(n+1)} b_\ell,\qquad
 \sum_\ell\|b_\ell\|_\infty\le C_0(1+\log(n+1)).
\]
For \(\ell\ne0\) use the geometric sum bound \(4/((n+1)|1-e^{2\pi i\ell/(n+1)}|)\). Expand the multilinear expression first and then sum the absolute values of its \(k\)-th coordinate at the \(k\)-th vector. This gives
\[
 \sum_{k=0}^n |T_h(v^{(k)},\ldots,v^{(k)})_k|
 \le\|T_h\|\big(C_0(1+\log(n+1))\big)^h .
\]
The identical estimate for \(h=0\) means the norm of the constant term. Summation up to \(d\) gives \(o(n)\), contradicting the lower bound \((n+1)(1-c)/2\). This proves the obstruction.

The actual chains have joint restrictions from analyticity, powers and the common row \(F\). The obstruction does not rule out exploiting those restrictions. It is not a corona counterexample.

## 4. The ideal of a radial dilation, without \(s\le1\)

For any radii \(0\le r_a<1\), put \(N_a=\lceil (1-r_a)^{-1}\rceil\). Work in the quotient of Section 2. The row \(F_r=(F_a(r_a z,w))\) satisfies
\[
         [F_r]=e_N [F_r],\qquad [F_r]\mathcal R^m=e_N\mathcal R .
 \tag{D5}
\]
There is a column in \(\mathcal R^m\) representing the division of \(e_N\) with bound depending only on the original constants.

First consider \((1-e_N)[F_r-F]\). For fixed \(0<\eta<1/4\) restrict initially to indices \(N\ge 2/\eta\), with the corresponding scalar idempotent. Suppress \(a\). Apply a uniformly bounded smooth angular Fourier cutoff to \(F\) retaining frequencies \(0,\ldots,k-1\), supported up to \(2k\), \(k=\lfloor\eta N\rfloor\). This could be a de la Vallée Poussin mean. The remaining part of the difference is divisible by \(z^k\) with uniform cost in \(A\), hence vanishes on \(1-e_N\) by comparability (D3). The cutoff part of the difference has norm \(\le C k(1-r)\le 2C\eta\) by Bernstein, also for rows by testing against each unit column. The complementary indices have \(1-e_N=0\) there since \(N\) stays bounded at fixed \(\eta\). Let \(\eta\downarrow0\) and use \([F]=0\).

For the division, \(t\mapsto F(r e^{it},\cdot)\) is Lipschitz of constant \(\le C N\) by Cauchy. Choose a continuous family \(V\) of inverses as in Section 1, now for this row. Smooth \(V\) in \(t\) with a positive Jackson kernel of degree \(M=K N\) and angular first absolute moment \(\le C/M\), for a fixed positive integer \(K\). For example normalize the square of a Fejér kernel of order \(\lfloor M/2\rfloor\), using its bound \(C M(1+M|t|)^{-4}\) after normalization. By commuting \(F_r\) past convolution and using the exact inverse at the shifted argument,
\[
 \|F_r z^M V_M-z^M\|\le C K_\delta/K,\qquad
 \|z^M V_M\|\le 2 K_\delta .
\]
Multiplication on \(e_N\mathcal R=e_M\mathcal R\) by the inverse of \(u_M\) from Section 2 gives an approximation to \(e_N\) with norm error \(\le s C K_\delta/K\). Here the inverse is supported on \(e_N\), since \(u_M[H]\in e_M\mathcal R\). Choose \(K\) so that this is below \(1/2\) and sum a geometric series in the corner, whose identity may have norm as large as \(s\). This proves (D5). If the quotient is zero all statements are automatic.

In particular each character \(\chi\) of this quotient has either \(\chi([F_r])=0\) or \(|\chi([F_r])|\ge c_{\delta,m}>0\). The radii may vary with the index. Passing from this dichotomy to a continuous path in a single normed algebra through all the radii would require another argument. The dilation path for an individual row need not have a modulus of continuity uniform over the sequence.

