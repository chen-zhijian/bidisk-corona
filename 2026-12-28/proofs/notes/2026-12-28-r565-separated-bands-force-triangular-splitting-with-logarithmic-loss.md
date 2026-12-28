# R565. Separated bands force triangular splitting with logarithmic loss

28 December 2026. Endpoint. Conditional on **failure alone** at the fixed \(m,\delta\). A disk operator equation with two unknowns already detects failure on analytic targets of fixed finite rank as the rank increases. Both sides of this equation can be used. The proof uses R307 and R316, with no Brownian or endpoint assumption. We obtain the exact triangular parts on the limiting matrix, up to an undetermined diagonal. This also gives an equivalent sufficient target for uniform division.

## 1. An operator equation

Use regular bidisk laws of first marginal Haar, with strictly positive trigonometric polynomial density. In their \(z\)-Wold model write \(W\) for the wandering space and \(A=A_F:W^m\to W\) for the disk symbol of multiplication by a bidisk algebra row with \(\delta\le |F|\le 1\) on the closed bidisk. Analytic operators below are bounded analytic functions on the disk. Take \(C\ge1\) a common disk inverse bound with slack as in R316.

Fix \(k\ge2\). Under failure there are such varying rows and laws with analytic contractions
\(E:\mathbb C^k\to W,\ R:W^m\to\mathbb C^k\).
For every numerical \(k\times k\) matrix \(B\) with \(\|B\|\le1\) and diagonal zero, put \(Y=E B R\). Consider
\[
           Y=\Lambda A+A\Phi+o_{L^2(dm;S_2)}(1)                 \tag{TS1}
\]
with uniformly bounded analytic \(\Lambda:W\to W,\ \Phi:W^m\to W^m\). In the error condition only the **difference** need be Hilbert–Schmidt. For fixed \(B\) let \(d(B)\) be the infimum of the limsup of \(\max(\|\Lambda\|_\infty,\|\Phi\|_\infty)\) in such splittings. Then, with \(B_-\) strictly lower and \(B_+\) strictly upper,
\[
 \boxed{\quad
         \tfrac12\|B_-\|\ \le\ d(B)\
                      \le C\max(\|B_-\|,\|B_+\|) .\quad}         \tag{TS2}
\]
The lower estimate holds on every subsequence and even with \(o(1)\) in integrated operator norm. The upper construction can take both terms with fixed finite ranks at most \(k\) in the unknowns. All limiting errors in the constructions are uniform over \(B\) at fixed \(k\).

## 2. Boundary vectors and row tests

Start with R316 §2 at grid size \(k\), and use just the \(k\) laws \(\rho_i=\rho_{i1}\) in the equal mixture. Adjoin the mark \(i\) to the physical space, with mass \(1/k\) for each conditional on the first coordinate. Realize the analytic closure by functions constant across copies of the same \((z,w)\), with the mixture norm. Its shift is pure. Write
\[
       \chi_i=\sqrt{k}\mathbf1_{\{\text{mark }i\}},\qquad
       e_i(\zeta)=J_\zeta^*\chi_i,\qquad
       E_0=[e_1\ \cdots\ e_k],\qquad R_0=E_0^* A .
\]
Here \(J_\zeta:W\to L^2(\widehat\mu_\zeta)\) is the physical isometry on the marked fibers, extended to lists componentwise. The isometry and \(J_\zeta A_g=M_{g(\zeta,\cdot)}J_\zeta\) for each bidisk multiplier follow by testing against all \(z\)-shifts of wandering vectors. The columns \(\chi_i\) are orthonormal on every fiber. Thus \(E_0,R_0\) are contractions.

There are analytic vector approximants to \(e_i\) with frequencies at least \(L_i\), fixed-grid bounded in supremum norm, with \(o(1)\) error in second mean. Indeed use
\[
          a_i=\sqrt{k}\, B_i(X)B'_1(Y_{\rm tag})
                             (\bar\xi_i X)^{l_i} ,
\]
where \(X,Y_{\rm tag}\) are the two physical inner maps of (MG3). These scalar functions belong to \(z^{L_i}A(\mathbb D^2)\) and approximate \(\chi_i\) in second norm on the marked law, by concentration and the peak sum bound in (MG3). Their Wold representatives have the required properties. In particular \(J_\zeta e_i=\chi_i+o_{L^2}(1)\) and \(E_0^*E_0=I+o_{L^2}(1)\). On the other hand \(e_i\) has **no frequencies above \(D_i\)**, by testing against \(z^l W\) for \(l>D_i\), using the first degree of \(\rho_i\) and approximation of wandering vectors by analytic polynomials.

Row \(i\) of \(R_0\), denoted \(r_i\), is within \(o(1)\) in uniform boundary row norm of an analytic row with frequencies strictly above \(L_i\). In fact replace \(F\) by \(V_{i1}/\rho_i\) in the physical pairing with \(\chi_i\). The error follows by conditional Cauchy–Schwarz from (JL2) and the isometry, and the frequency assertion by testing against every wandering vector times \(z^{-l},\ l\le L_i\), using (JL1). For each individual law the density is bounded above and away from zero, so polynomial approximation in the mixture suffices in these pairings. These descriptions imply approximants \(E,R\) as in §1 within \(o(1)\) in second norm of \(E_0,R_0\), still with the high frequency conditions. The normalization is explained in §3.

## 3. Local inverses and norm control

For \(j<k\) take \(n_j=\lfloor L_{j+1}/2\rfloor\). We have \(D_j+n_j<L_{j+1}\) eventually. Use (MG5) with \(n_j\) in place of \(L_{j+1}\) to obtain \(H_j\in z^{-n_j} A(\mathbb D^2)^m\) of norm at most \(C\) with \(\|F H_j-1\|_{L^2(\rho_j)}=o(1)\). The proof is unchanged since \(n_j\kappa_j/(TM)\to\infty\) by (MG4). Write \(A_{H_j}=\zeta^{-n_j} A_{z^{n_j}H_j}\) on the boundary. Write \(A^{\rm col}=A_{F^{\mathsf T}}:W\to W^m\), also an analytic contraction, and \(A_{H_j^{\mathsf T}}\) for the row made of the components of \(A_{H_j}\). Form columns and rows
\[
      d_j=J_\zeta^{*\,\oplus m}(\chi_j H_j),\qquad
      \ell_j=e_j^* A_{H_j^{\mathsf T}}.
\]
For the last index one may use a still higher finite \(n_k\) with the same error by continuity and Fejér averaging of the frozen inverses, as in (MG5). Write \(D=[d_j]\) and \(L\) for the stack of \(\ell_j\). Then
\[
 \|D\|,\|L\|\le C,\qquad A D=E_0+o_{L^2}(1),\qquad
                 L A^{\rm col}=E_0^*+o_{L^2}(1).                          \tag{TS3}
\]
For \(D\) use orthogonality of mark supports. For \(L\) use the exact physical pairings with \(\chi_j\), and Cauchy–Schwarz on each separate mark. The columns \(d_j\) are within \(o(1)\) in second mean of \(A_{H_j}e_j\) by the physical approximation to \(\chi_j\). This proves the first approximation in (TS3) by applying \(F\), and also gives approximants to \(d_j\) with frequencies at least \(-n_j\) by using the high approximants of §2. The second approximation in (TS3) uses the physical row pairing with \(\chi_j(FH_j-1)\). The rows \(\ell_j\) have frequencies at least \(-D_j-n_j\), by the exact upper cutoff for \(e_j\).

Here is the normalization used throughout. If a finite-rank boundary expression \(Q_0\) has operator norm at most \(K>0\) and has bounded analytic approximants \(Q\) in \(L^2(S_2)\) error \(o(1)\), with uniformly bounded Hilbert–Schmidt norm for this fixed grid, multiply \(Q\) by a scalar outer function with boundary modulus \(\min(1,K/\|Q\|)\), positive at zero. Indeed the integrated negative logarithm of this modulus is at most \(K^{-1}\int\|Q-Q_0\|\), so the outer function tends to one in second mean by its value at zero. This preserves lower frequency cuts and the second norm approximation. It gives the asserted contractions in §2. The outer function can be constructed by exponentiating the analytic Poisson integral of the log modulus.

## 4. Forced splitting

For every solution of (TS1), multiply on the left by \(E_0^*\) and right by \(D\), then average on the circle. By (TS3) and the fixed \(k\) approximations,
\[
       B=\int E_0^*\Lambda E_0\,dm+
                        \int R_0\Phi D\,dm+o(1).                \tag{TS4}
\]
The first integral has vanishing entries for \(i<j\) up to \(o(1)\) by \(D_i<L_j\) and the high approximants to \(e_j\). The second integral has vanishing entries for \(i>j\) up to \(o(1)\) by the lower bounds \(L_i+1\) and \(-n_j\) for the approximants to \(r_i,d_j\). Only uniform operator bounds on the unknowns are used. Thus the first integral is \(B_-\) plus a diagonal up to \(o(1)\). Removing a diagonal costs at most two in operator norm, giving the lower bound.

For the converse take the two boundary expressions
\[
               E_0 B_- L,\qquad D B_+ R_0 .
\]
They have operator norms at most \(C\|B_-\|,C\|B_+\|\), respectively. In the first replace \(e_i\) by its high analytic approximant, which covers the negative frequencies of \(\ell_j\) when \(i>j\). In the second replace \(d_i,r_j\) by their lower-cut approximants, again giving analytic products for \(i<j\). Use the normalization of §3 on each expression, omitting zero terms. This constructs analytic \(P,\Phi\) of ranks at most \(k\) with
\[
        P A^{\rm col}= E_0 B_- E_0^*+o_{L^2(S_2)}(1),\qquad
        A\Phi=E_0 B_+ R_0+o_{L^2(S_2)}(1).
\]
Here \(P:W^m\to W\). In (TS1) take \(\Lambda\) equal to the analytic approximation of \(E_0 B_- E_0^*\), namely \(P A^{\rm col}\). Its bound is at most \(C\|B_-\|\). One can alternatively apply §3 directly to \(E_0 B_- E_0^*\), using \(L_i>D_j\), to improve this bound to \(\|B_-\|\). This proves the upper estimate and exhibits an additional left factorization of the lower triangle through \(A^{\rm col}\).

## 5. A sufficient target without endpoint hypotheses

The matrices \(B_{ij}=1/(\pi(i-j))\) off the diagonal and zero on the diagonal are contractions. Indeed they compress multiplication on the circle by \(i(\pi-t)/\pi\) for \(0<t<2\pi\) (here \(i\) multiplying the function denotes the imaginary unit), by direct Fourier integration. Their lower triangle evaluated on the normalized constant vector gives the pairing \((\sum_{j=1}^{k-1}1/j-(k-1)/k)/\pi\). Consequently a uniform exact splitting (TS1) for all the indicated Wold symbols and all analytic contractive targets factored through \(\mathbb C^k\), with maximum norm \(o(\log k)\), would imply uniform bidisk division at the fixed length and gap. Conversely uniform division supplies an exact bound independent of \(k\) by multiplying the target on the left by the Wold symbol of a bounded column inverse to obtain \(\Phi\).

The difficulty is to prove a sublogarithmic bound on the two unknowns. The known pointwise right inverses of \(A(b)\) do not give analytic \(\Phi\). The option to use \(\Lambda\) simultaneously is essential to test, since the constructed targets split into two individually liftable terms even in a hypothetical failing family.
