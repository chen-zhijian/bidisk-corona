# R468. Exact division on intervals of the angular recurrence

28 December 2026. Endpoint. Working proof. We give uniform adjoint bounds in [R467 (FAD1)(ii)](2026-12-28-r467-finite-angular-duality-and-a-scalar-recurrence.md) for a restricted family. They hold for every right hand side and all fixed row lengths. The size of a large change in a single scalar parameter costs nothing in the estimates below.

## 1. Statement

Write \(X=X_\beta=\bigoplus_{n\ge0}\zeta^n\mathcal P_n\), with \((z,w)=(\zeta,\zeta t)\) as in R467, and keep its parent row \(F\), \(m,\delta\), orthonormal polynomials and coefficients \(\alpha_j\). Let \(L\) be any nonnegative integer with at least \(L+1\) support points. Partition \([0,L]\) in increasing order into \(J\) consecutive nonempty integer intervals \(I_i=[a_i,b_i]\). Put
\[
 d_i=\log\frac{\sup_{|t|=1}|p_{b_i}^*(t)/p_{a_i}^*(t)|}
                  {\inf_{|t|=1}|p_{b_i}^*(t)/p_{a_i}^*(t)|}
       \le 2\sum_{j=a_i+1}^{b_i}\operatorname{arctanh}|\alpha_j|.
                                                                  \tag{EAI1}
\]
There exists \(C_0\ge2\) depending only on \(m,\delta\) such that on all degrees through \(L\),
\[
  \boxed{\quad\|x\|\le C_0^J \exp\!\left(\sum_i d_i\right)
                \|(M_F|X^m)^*x\|,\qquad x\in\mathcal T_\beta(L).\quad}
                                                                  \tag{EAI2}
\]
One can take an arbitrary uniform bound on the right hand constant along \(L\to\infty\) for an infinite-support law. For a law with \(q\) nodes one takes \(L=q-1\) and adds at most one more factor \(C_0\) to cover all degrees, also when \(q=1\).

In particular, separate the list by starting a new interval at each \(j\) with \(|\alpha_j|>1/2\). The total cost is at most
\[
                    C \exp\!\left(C\sum_j|\alpha_j|\right),       \tag{EAI3}
\]
with the sum stopping at \(q-1\) for \(q\) nodes. This bound permits arbitrarily long gaps and arbitrarily large individual coefficients in the open disk. In particular any fixed number of nonzero coefficients suffices, with a constant depending on that number. By R467 (FAD2)–(FAD3) the analogous quotient test on a finite law can use the coefficients of its **dual** law up to degree \(q-2\). No equivalence of the two lists is needed.

## 2. Haar division and an auxiliary contraction

On product Haar \(H^2(\mathbb D^2)\), the row multiplication operator has a right inverse of norm \(K=K(m,\delta)\ge1\). For the precise input, [A036, Lemma 3, (5)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex) gives bounded fields \(H_z,H_w,B\) with \(FH_z=FH_w=1,\ H_w-H_z=D B,\ D=\iota_F\), where the first two are analytic in their indicated variables and \(B\) has no negative-negative coefficient. As in [R460 §1](2026-12-28-r460-linear-division-cost-in-the-sector-test-and-a-mixed-example.md), for a polynomial \(f\) use
\[
    f H_z +D P_{<0}^w(fB)= f H_w-D P_{\ge0}^w(fB).
\]
This is analytic in both variables by the two expressions. The pairing is \(f\) by \(D^2=0\), and orthogonal projection gives the norm estimate. Extend by density. This input also applies to the row \(F(\zeta,\zeta u)\) since it has the same bounds on the closed bidisk. Tensoring with a Hilbert space does not change this right inverse bound.

Consequently on \(H^2_\zeta(V)\) the row \(F(\zeta I,\zeta T)\) has a right inverse of norm \(\le K\) for any finite-dimensional contraction \(T\) with no unimodular eigenvalues. Indeed \(T^{*k}\to0\), and
\[
       Jv=\sum_{k\ge0}u^k (I-TT^*)^{1/2} T^{*k}v
\]
embeds \(V\) isometrically in \(H^2_u(V)\) by telescoping, with \(J T^*=M_u^* J\). Apply the adjoint lower bound to the embedded vectors for \(F(\zeta,\zeta u)\) and use the intertwining, first for polynomials and then by uniform approximation. This gives the row lower bound and hence the claimed inverse. Truncation to an initial interval of the \(\zeta\) degrees preserves the lower bound for the adjoint by invariance. A unitary \(T\) can also be used by diagonalization and disk division, increasing \(K\) once.

## 3. A tail with zero later parameters

For a law whose polynomials satisfy
\[
                       p_{a+k}=t^k p_a\qquad(k\ge0),             \tag{EAI4}
\]
the tail \(X_{\ge a}\) is invariant for both coordinates. It contains the joint invariant subspace
\[
                    \bigoplus_{n\ge a}\zeta^n p_a\mathcal P_{n-a}
\]
isometrically equivalent to product Haar \(H^2\) via multiplication by \(\zeta^a p_a(t)\), by (EAI4). The orthogonal complement within the tail is the fixed fiber \(\mathcal P_{a-1}\) at each degree, zero if \(a=0\). On this quotient the two coordinates act as \(\zeta I,\zeta T\) after subtracting the degree \(a\), with \(T=P_{\mathcal P_{a-1}}M_t|\mathcal P_{a-1}\). This contraction has no unimodular eigenvalues. Otherwise a nonzero polynomial of degree at most \(a-1\) would be supported at one point of the infinite support of this law, by equality in orthogonal projection. The quotient action for \(F\) follows by invariance and polynomial approximation.

To solve on the whole tail, first solve the quotient component at cost \(K\) times the target norm, lift by the orthogonal inclusion and subtract its pairing. This leaves a target in the invariant subspace of norm at most \(1+K\) times the original, since row norm is at most one. Solve there at cost \(K\). Total cost at most \(K_1=2K+K^2\). This proof also works on \([a,b]\) by projecting the solution to that interval, because higher degrees have no effect on lower degrees.

## 4. Passing to actual intervals

We give details of the moment extension used here. For \(s=a\) or \(s=b\), the measure
\[
                 d\lambda_s(t)=|p_s^*(t)|^{-2}\,dm(t)
\]
is a probability with the same moments through order \(s\) as \(\beta\), and satisfies (EAI4) with \(a=s\). Indeed (FAD4) gives
\[
 \frac{p_j^*}{p_{j-1}^*}
      =\frac{1-\overline{\alpha_j}\,t p_{j-1}/p_{j-1}^*}{\rho_j}.
\]
Starting at \(p_0^*=1\), the denominator polynomials are zero-free on the closed disk and each \(t p_{j-1}/p_{j-1}^*\) is analytic of boundary modulus one, by induction. This proves (EAI1). For \(\lambda_s\), \(p_s\) has norm one and is orthogonal to \(1,\ldots,t^{s-1}\) by integrating \(t^{s-j}/p_s^*\) for \(j<s\). Descend using
\(t p_{j-1}=(p_j+\alpha_j p_j^*)/\rho_j\).
If \(p_j\) has norm one and the indicated orthogonality for degree \(j\), this gives orthogonality of \(p_{j-1}\) to degrees through \(j-2\). For the norm use \(\langle p_j,p_j^*\rangle=-\alpha_j\) from (FAD4) and the degree of \(p_{j-1}^*\). Thus all original polynomials through \(s\) are orthonormal, including \(p_0=1\), giving the claimed moments. The same integral shows \(t^k p_s\) orthogonal to all lower degrees and of norm one for \(k\ge0\).

On \([a,b]\), \(\lambda_b\) therefore gives the exact same Hilbert norms and truncated multiplications as \(\beta\). Use §3 for \(\lambda_a\). On changing the norms from \(\lambda_a\) to \(\lambda_b\) the inverse bound is multiplied by at most \(\exp(d_i)\), by applying the supremum and inverse infimum of \(|p_b^*/p_a^*|\) once each. Hence \(K_i=K_1 e^{d_i}\) suffices for each diagonal block.

Now solve in increasing block order by correcting the remaining target on that block. The previously solved degrees stay solved. Each step increases the norm of the remaining target by at most a factor \(1+K_i\) and adds to the column norm at most \(K_i\) times the previous residual norm. The total cost is at most
\(\prod_i(1+K_i)-1\le(1+K_1)^J e^{\sum_i d_i}\)
by telescoping. Duality gives (EAI2) with \(C_0=1+K_1\). For a finite law the tail starting with degree \(q\) has fixed fiber \(L^2(\beta)\) since \(\mathcal P_{q-1}\) is already the whole space. Use the unitary case of §2. For infinite support pass to the adjoint inequality on the dense union of initial degrees. Since \(\#\{j:|\alpha_j|>1/2\}\le2\sum|\alpha_j|\) and \(\operatorname{arctanh}(x)\le 2x\) for \(0\le x\le1/2\), this proves (EAI3).

## 5. Scope and check

For the density \(P_r(t^k)=(1-r^2)/|1-r t^k|^2\), \(k\ge1,\ 0\le r<1\), the first \(k-1\) parameters vanish, \(p_k=(t^k-r)/\sqrt{1-r^2}\), and (EAI4) holds at \(k\) by the integral above. Thus the constant is uniform in both \(k,r\). For uniform measure on the \(k\)-th roots of unity, the head through \(k-1\) agrees with Haar and the fixed-fiber tail works directly. These checks include \(k=1\).

In contrast, for Haar plus a fixed point mass the nonzero parameters can have divergent absolute sum. Even the ratio \(p_L^*/p_0^*\) can have unbounded oscillation in modulus. Thus the first missing estimate is how to use many changing degrees together when their effects are concentrated on a small set of angles. A useful test is division preserving a vanishing condition on the diagonal, followed by extension from one or more diagonals.
