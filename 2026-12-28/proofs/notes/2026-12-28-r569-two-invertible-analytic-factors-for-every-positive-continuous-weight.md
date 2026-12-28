# R569. Two invertible analytic factors for every positive continuous weight

28 December 2026. Endpoint. Working proof. The test is whether restricting the law to a sum of two individually easy squares could weaken the unrestricted division problem in R568. There is an exact synthesis, including with a prescribed gap in both indices. No external factorization theorem is needed.

## 1. Statement

Let \(w>0\) be continuous on \(\mathbb T^2\), \(D\ge1\) an integer and \(0<\eta<1\). Put
\[
 \mathcal C=\{(j,k)\in\mathbb Z^2:j,k\ge D,\ |j-k|\le\eta(j+k)\}.
\]
For any \(0<a<\min w\) there are \(H_+,H_-\) in the bidisk algebra \(A\), each supported in \(\mathcal C\), with
\[
 w=\tfrac a2(|e^{H_+}|^2+|e^{H_-}|^2) \quad\text{everywhere}.     \tag{TF1}
\]
One can also take \(H_+=H,\ H_-=-H\) with \(H\) in analytic \(H^2\) supported in the same set, \(\Re H\) bounded, \(e^{\pm H}\in H^\infty\), and equality almost everywhere. The reciprocal assertion does not require boundary continuity. In both versions the factors and inverses have constant term 1, and their remaining Fourier support is in \(\mathcal C\) since this is an additive semigroup. In the second version this follows first by radial dilations.

## 2. A continuous correction

Begin with positive continuous \(b_+,b_-\) on the torus, \(S=b_++b_-<w\), \(p=b_+/S\). At a single step prescribe any continuous \(T\) with \(S<T<w\), and write \(L=\log(T/S)>0\). For \(x\in\mathbb T^2\), choose \(K=K(x)>0\) so that
\[
 \int_{\mathbb T}\log(pe^{K\cos\theta}+(1-p)e^{-K\cos\theta})\,dm(\theta)=L,
\]
using Haar probability in the third angle. For \(0<p<1\) the left side is zero with zero derivative at 0, strictly convex by the positive second derivative on \(\cos\theta\ne0\), and tends to infinity by the lower bound \(K\int|\cos\theta|\,dm+\log\min(p,1-p)\). Thus \(K\) is unique and continuous. Set
\[
 f_\pm=L\pm K\cos\theta-\log(pe^{K\cos\theta}+(1-p)e^{-K\cos\theta}).
\]
Both have zero angular mean and
\[
              b_+ e^{f_+}+b_-e^{f_-}=T.                         \tag{TF2}
\]
If \(p\in[c,1-c]\) for fixed \(c>0\) and \(0<L\le1\), then \(K\le C_c\sqrt L\). Indeed \(K\) stays in a bounded interval and the integrated second derivative is bounded below there. The second angular derivatives of the \(f_\pm\) have norms at most \(C_c\sqrt{\|L\|_\infty}\), by the chain rule since the first two derivatives of the log-sum as a function of \(K\cos\theta\) have moduli at most one.

For any \(\epsilon>0\) choose polynomials \(P_\pm\) supported in \(\mathcal C\) and a common integer \(N\) such that
\[
 \|2\Re P_\pm(x)- f_\pm(x,\arg((zw)^N))\|_\infty<\epsilon ,
 \qquad x=(z,w)\text{ in the angle substitution}.              \tag{TF3}
\]
Here and below the letter \(w\) in the monomial denotes the second coordinate, distinct from the target weight. To see (TF3), retain finitely many strictly positive angular coefficients of \(f_\pm\). Their sum of uniform norms is bounded by \(\sum_{j\ge1}j^{-2}\|\partial_\theta^2 f_\pm\|_\infty\). Approximate the retained coefficients uniformly by trigonometric polynomials in the two base coordinates, to arbitrarily small total error. Multiply the \(j\)-th coefficient by \((zw)^{Nj}\), choosing \(N\) last so all shifted frequencies belong to \(\mathcal C\). Adding the conjugate recovers the real function to the claimed accuracy. In particular in the small-step regime
\[
                   \|P_\pm\|_\infty\le C_c\sqrt{\|L\|_\infty}
                                                   +\epsilon .  \tag{TF4}
\]
The complex norm estimate matters for convergence in \(A\). The gap \(D\) can be increased afresh at any step.

## 3. Iteration in the uniform algebra

Start at \(b_\pm=a/2\). Use (TF2)–(TF3) with \(T=w e^{-3d/4}\) for small \(d>0\), \(\epsilon<d/4\), and replace \(b_\pm\) by \(b_\pm e^{2\Re P_\pm}\). Then
\[
               d/2<\log(w/S)<d .
\]
The two new summands have a common positive lower bound independent of all sufficiently small \(d\). Indeed in the first step \(K\) is bounded in terms of \(a,\|w\|_\infty\) and the two real increments are uniformly bounded. Call this lower bound \(b_0>0\).

With \(d_n=4^{-n}d\), given a residual logarithm between \(d_n/2\) and \(d_n\), use \(T=w e^{-3d_{n+1}/4}\), \(\epsilon<d_{n+1}/4\) for the next correction. This keeps \(S<T<w\) before correction and places the new residual between \(d_{n+1}/2\) and \(d_{n+1}\). As long as both summands stay above \(b_0/e\), take \(c=b_0/(e\|w\|_\infty)\) in (TF4). Choose \(d\) at the start so small that the series of upper bounds for twice the norms of these later increments is less than 1. This proves the bootstrap by induction. The two sums of complex increments converge uniformly to \(H_\pm\in A\) with the required supports and (TF1) follows in the limit.

## 4. An independent reciprocal construction

Write \(Q=\tfrac12\operatorname{arcosh}(w/a)\), which has positive minimum. We construct a real \(u\) supported in \(\mathcal C\cup(-\mathcal C)\) with \(|u|=Q\) almost everywhere. Start at the zero polynomial \(u_0\). Given a real trigonometric polynomial \(u_n\) with \(|u_n|< Q\) everywhere choose another real trigonometric polynomial \(v_n\) with
\[
         (Q-|u_n|)/3< v_n < 2(Q-|u_n|)/3 .
\]
This is possible by uniform approximation and strict positivity on a compact set. Add \(v_n\Re((zw)^{N_n})\) to \(u_n\) with the two shifted supports disjoint from each other and from all previous ones, in \(\pm\mathcal C\), by choosing \(N_n\) sufficiently large. The strict bound persists. Orthogonality gives squared increments \(\|v_n\|_2^2/2\) with sum at most \(\|Q\|_2^2\), so \(u_n\) converges in \(L^2\) to \(u\) and \(\|Q-|u_n|\|_2\to0\).

Take \(H\) twice the positive-cone part of \(u\). Then \(\Re H=u\) at the boundary and its real part inside is the product Poisson extension, bounded by \(\|Q\|_\infty\). This gives the claimed analytic invertibles and the identity
\[
              \tfrac a2(|e^H|^2+|e^{-H}|^2)=a\cosh(2Q)=w.        \tag{TF5}
\]
For a positive trigonometric polynomial \(Q\) one can check the mechanism directly using \(u=Q\operatorname{sgn}\Re((zw)^N)\) for large \(N\), by the nonzero frequencies of the sign function. In contrast continuity of both reciprocal factors with constant term 1 is impossible here. The continuous \(\log|e^H|\) would have modulus \(Q>0\) everywhere and consequently constant sign, whereas its Haar mean must be zero for an algebra invertible with value 1 at the origin.

## 5. Checks and the next test

Neither construction makes a general weight a single analytic square of a zero-free factor. For that, a bounded logarithm of the modulus would have no strictly mixed frequencies by Poisson extension and real parts. For example \(e^{\Re(z\bar w)}\) fails this test. The second construction uses exactly two reciprocals, but the boundary signs may change on arbitrarily fine sets. Passing to continuous approximations in (TF5) only gives integral convergence without extra arguments. The first construction avoids that loss.

The next question is how the two individual weighted division problems can interact. Testing simultaneous division on a sum as in (TF1) or (TF5) allows all strictly positive continuous densities, even with a prescribed frequency gap in each logarithm. Any proposed reduction to one factor must pay attention to the infimum over a **common** column.
