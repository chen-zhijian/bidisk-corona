# R485. Averaging logarithms by differentiating the squared norm

28 December 2026. Endpoint. Conditional working proof. The growing-product difficulty in the **operator** version of [R484](2026-12-28-r484-imaginary-powers-and-bounded-quotients.md) admits an exact solution. One can also test only the imaginary parts of logarithms, with no simultaneous estimate for their real parts. This proof does not transfer the conclusion to character rigidity.

## 1. Statement

Use all regular-law singular tests of [R339 §§1–3](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md) for one sequence of parents. Write \(K\) for the kernel of the parent multiplier adjoint in the ultraproduct of the analytic second-norm closures, \(\pi\) for the restriction of scalar multiplier adjoints, and use the same convention for independent finite auxiliary factors. For a uniformly bounded, possibly nonanalytic physical scalar \(f\) on the torus, define
\[
        \mathcal P(f)=P_K M_f|_K
\]
using multiplication on the **full** physical second-norm spaces before passage to the ultraproduct. The convention is linear, so \(\mathcal P(\bar h)=\pi(h)\) for a uniformly bounded analytic scalar \(h\). Real \(f\) gives a selfadjoint operator.

Use arbitrary moving finite lists \(d_j\in A(\mathbb D^2)\) with \(|\Im d_j|\le L\) on the torus for one finite \(L\), hence on the closed bidisk. There is no uniform bound on their real parts. Assume for every moving selection \(j\) and every fixed real \(t\) in some open interval about zero that \(\pi(e^{itd_j})\) is normal in every singular test. Then
\[
 \boxed{\begin{gathered}
       a_j\in\mathbb R,\quad \sum_j |a_j|\le C,\quad
       d=c+\sum_j a_j d_j,\quad |\Im c|\le C
       \\[2pt]
       \Longrightarrow\quad
       \pi(e^{itd})\ \text{is normal in every test for
                                       every bounded moving real }t .
 \end{gathered}}                                                \tag{AL1}
\]
The coefficients and \(c\) are numerical at each index. Subsequence choices are included throughout. Thus (IQ2) holds for arbitrary lists in (IQ3) in this setting, and \(\pi(e^d)\) is normal if \(\Re d\) is uniformly bounded above. One can freely take real weighted geometric means with bounded total absolute weight in the logarithms. This allows many small factors with neither a uniform tail nor any bound on the magnitudes of their logarithms.

In fact for any \(d\in A\) with a uniform bound on \(|\Im d|\), the key condition is
\[
          [\mathcal P(\Im d),\pi(h)]=0
         \quad\text{for every moving scalar algebra contraction }h
                     \text{ and every singular test}.             \tag{AL2}
\]
It is equivalent to the imaginary-power normality on the right of (AL1), and also to the fixed-\(t\) hypothesis near zero with \(d\) in place of \(d_j\). The same conclusions hold if \(\Im d\) is uniformly approximated on the torus by imaginary parts as on the left of (AL1), with separate uniform constants for each fixed accuracy. One only needs vanishing compressed errors in all tests as the accuracy increases.

## 2. The projection error is quadratic

For a fixed test write \(u_t=e^{itd},\ U(t)=\pi(u_t)\), \(t\in\mathbb R\), and \(Y=\mathcal P(\Im d)\). In this section let \(|\Im d|\le B\). These operators form a group of invertible bounded operators with \(\|U(t)\|,\|U(t)^{-1}\|\le e^{B|t|}\). We need no continuity of this group. We have the **norm** estimate
\[
       U(t)^*U(t)= I-2t Y+O_B(t^2),\qquad |t|\le1,               \tag{AL3}
\]
where the star is the Hilbert adjoint **on \(K\)**. The constant depends only on \(B\).

Indeed on the physical spaces let \(P\) be the orthogonal projection onto the analytic closure. For \(x\in K\), \(P(\bar u_t x)=U(t)x\) in the ultraproduct, by adjoint commutation with the parent. The identity in norm is
\[
 \langle x,(\mathcal P(|u_t|^2)-U(t)^*U(t))x\rangle
                           =\|(I-P)(\bar u_t x)\|^2 .
\]
We used \(P\), not a projection onto a prelimit kernel. The analytic multiplier \(u_t^{-1}\) preserves the analytic closure, and pointwise
\[
       |\bar u_t-u_t^{-1}|=
            |u_t^{-1}|\,|e^{-2t\Im d}-1|\le 2B e^{3B}|t|.
\]
Consequently the defect on the right is at most \(4B^2 e^{6B}t^2\|x\|^2\). Finally expand \(e^{-2t\Im d}\) with uniform scalar remainder bounded by \(2B^2 e^{2B} t^2\). This proves (AL3) by real quadratic forms. The linear approximation of the analytic multiplier \(u_t\) itself would have no uniform error estimate with unbounded \(\Re d\).

## 3. Exact criterion

If \(U(t)\) is normal at every fixed sufficiently small \(t\), it commutes with every common scalar action and so does its adjoint by normal intertwining. Divide (AL3) by \(t\) after subtracting the identity, and take \(t\to0\) to prove (AL2).

Conversely suppose (AL2). In particular \(Y\) commutes with the entire group and its adjoints, by rescaling at each fixed time. For \(H(s)=U(s)^*U(s)\) the group identity gives
\[
        H(s+t)-H(s)=U(s)^*(H(t)-I)U(s) .
\]
Thus \(H\) is differentiable in operator norm by (AL3) and satisfies \(H'(s)=-2H(s)Y,\ H(0)=I\). Multiplying by \(\exp(2sY)\) gives
\[
          U(s)^* U(s)=e^{-2sY} .                                 \tag{AL4}
\]
This commutes with the invertible \(U(s)\), proving normality. The same proof for \(d'=t_n d\) works for every bounded moving real sequence \(t_n\). Its compressed imaginary part is \((\lim_{\mathcal U} t_n)Y\). Taking time one gives the moving version without exchanging moving times with a possibly discontinuous group. This proves the equivalences.

An additional identity follows from (AL4). The positive part of the polar decomposition is \(\exp(-sY)\), so \(U(s)\exp(sY)\) is a unitary group. Abrupt changes in the real parts of logarithms may remain in this group. For instance \(d_n=n\) numerical gives \(Y=0\) and the unitary character \(\lim_{\mathcal U} e^{-isn}\). The computation of \(H\) did not require differentiating these phases.

## 4. Passing to a growing list

Although (AL2) is linear in the imaginary part, one cannot infer the growing-list assertion by treating the indexed kernel as a direct sum of scalar limiting kernels. Here is the explicit argument.

For fixed sufficiently small \(t\), on the space amplified by the whole \(j\)-list, let \(U_J(t)\) be the action of the diagonal of \(e^{itd_j}\), and \(Y_J\) the compression of the corresponding diagonal of \(\Im d_j\). The operator \(U_J(t)\) is normal. Indeed apply (UAL6) after a common scalar rescaling by \(e^{-|t|L}\) to approximate its adjoint by analytic diagonal actions to arbitrary fixed error uniformly over all tests. All such approximants commute with \(U_J(t)\). Hence \(U_J(t)^*U_J(t)\) commutes with every commonly amplified \(\pi(h)\), since \(U_J(t)\) does. The proof of (AL3) holds for the entire diagonal with the same constant, using the analytic diagonal inverse and the amplified physical projection. Thus \(Y_J\) also commutes with every commonly amplified \(\pi(h)\).

Sandwich \(Y_J\) by the numerical column with entries \(\sqrt{|a_j|}\) and the row with entries \(\operatorname{sgn}(a_j)\sqrt{|a_j|}\). Both have norm at most \(\sqrt C\), and they respect singularity with their adjoints. In physical pairings the result is exactly \(\mathcal P(\sum_j a_j\Im d_j)\). It commutes with every \(\pi(h)\). Add the numerical constant, then apply §3. This proves (AL1). For the approximation assertion use \(\|\mathcal P(f)\|\le\lim_{\mathcal U}\|f\|_\infty\), closedness of the commutant, and finally §3 for the actual \(d\).

For (IQ3) with arbitrarily many strictly accretive \(V_j\) satisfying the operator substitution hypothesis, (AL1) applies because \(d_j=\log V_j\) has imaginary part bounded by \(\pi/2\) and \(e^{itd_j}\) is handled by radial approximation in the Cayley parameter as in R484. In particular if \(a_j\ge0,\ \sum a_j=1\), then every fixed power strictly between zero and one of the geometric mean has the right-half-plane substitution hypothesis. The strict power is needed for this application of (IQ2) if the angle can reach the half-plane limit. No claim about all moving normalizations at the exact limiting angle is made.

## 5. What survives without a normality hypothesis

For any single such \(d\), (AL3) always gives the derivative at zero of \(U(t)^*U(t)\) as a compression of the physical imaginary part. The hypothesis was used to make that derivative commute with the group. A basic test showing the importance of the analytic inverse in the proof is the two-by-two oblique idempotent
\[
   P_N=\begin{pmatrix}1&1/N\\0&0\end{pmatrix},\qquad D_N=N P_N.
\]
Here \(\|\Im D_N\|=1/2\), while \(e^{itD_N}=I+(e^{itN}-1)P_N\) differs from a unitary by at most \(2/N\) for every real \(t\). Thus taking a norm limit of the squares gives constant identity despite the nonvanishing generator imaginary parts. In fact (AL3) with \(Y=\Im D_N\) and a common error bound is impossible even by setting \(t=2\pi/N\). This arbitrary matrix model lacks the scalar physical multiplication identity used in §2.

There is also a growing-product check in that abstract model. Use \(N\) independent tensor positions for the \(D_N\)'s. All individual bounded-time exponentials remain within \(2/N\) of numerical unitaries. The exponential at time \(\pi\) of their average is \((I-2P_N)^{\otimes N}\), an involution with norm
\[
                  \left(\sqrt{1+N^{-2}}+N^{-1}\right)^N
                                          \longrightarrow e .
\]
The norm follows from the two singular values of the triangular involution. Its ultraproduct is a nonunitary involution, hence nonnormal. Thus neither commutation of the generators nor their uniform imaginary-part bound alone substitutes for the physical estimate.

A next issue is how large the real span in (AL2) can be on actual bidisk tests, and whether its uniform approximation can be replaced by approximation relative to the test laws. The conclusion concerns only the operator version of R484. It does not establish character rigidity for growing products, a parent gap on singular inputs, or uniform inversion.
