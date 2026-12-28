# R458. Simultaneous scalarization of separated powers

28 December 2026, endpoint. Unconditional scalarization and sharpness, followed by a conditional application to [R439](2026-12-28-r439-bounded-total-mixed-columns-on-overlapping-bands.md). We use the exact constant \(\alpha\) of [R457](2026-12-28-r457-the-large-k-constant-for-scalar-mixed-tests.md). A fixed gap ratio works at all sufficiently large list lengths, with the same coefficient on **every** term including the last one.

## 1. Two tests

Keep the parent class and the scalar test \(T_1\) of [R456](2026-12-28-r456-scalar-mixed-tests-and-a-lexicographic-extremum.md). On any probability \(\nu\) on the closed bidisk define \(T_{\Sigma,k,G}\) as the supremum of
\[
       \left|\int F\sum_{j=1}^k\bar z^{n_j}V_j\,d\nu\right|,
 \qquad 1\le n_1,\quad n_{j+1}\ge G n_j,\quad
      \sup_{\xi\in\mathbb T^k}\left\|\sum_j\xi_j V_j\right\|_\infty\le1.
                                                                    \tag{SSP1}
\]
Here \(G\ge2\) is an integer, the exponents are integers, and \(V_j\in A^m\). Lists with fewer entries are padded by zeros at the end. The sum of pointwise column norms at most one suffices for the last constraint. Throughout all norms are Euclidean on columns.

For every \(0<\epsilon<\alpha\) there are integers \(G_0,k_0\) depending only on \(\epsilon\) such that for **every** \(G\ge G_0,\ k\ge k_0\)
\[
     \boxed{\qquad T_1(F,\nu)\ \ge\
              \frac{\alpha-\epsilon}{\sqrt k}\,T_{\Sigma,k,G}(F,\nu).\qquad}
                                                                    \tag{SSP2}
\]
There is no dependence on the parent or law. More precisely, for every list in (SSP1) there are scalar disk algebra contractions \(b_\xi(z)\), continuous in \(\xi\in\mathbb T^k\), with
\[
       \int_{\mathbb T^k} \bar\xi_j b_\xi(z)\,dm_k(\xi)
                  =a_j z^{n_j},\qquad a_j\ge(\alpha-\epsilon)/\sqrt k
                              \quad(1\le j\le k).                 \tag{SSP3}
\]
The \(a_j\)'s are real. In fact they can be taken equal by averaging independent rotations of \(\xi_j\) with the desired mean. To see (SSP2), use \(H_\xi=\sum_j \xi_j(\alpha-\epsilon)V_j/(a_j\sqrt k)\), a contraction by the maximum principle in the phase polydisk. Average the pairings with \(\overline{b_\xi}\). A single common pair achieves at least the modulus of this average.

## 2. A polynomial disk step

For the function \(U\) of R457 and any small \(\eta>0\) choose a real polynomial \(p\) such that
\[
 \psi(x)=(1-|x|^2)p(|x|^2),\quad
    0\le\psi\le U,\quad U-\psi\le\eta,\quad
                    \psi(x)\le C_\eta(1-|x|).                     \tag{SSP4}
\]
Indeed \(U/(1-|x|^2)\ge1/(2\alpha)\). Truncate this ratio above at a large fixed value. The truncated function of \(|x|^2\) is continuous up to one, since \(v\) in (SCM3) is concave and its secant slope to \(T\) has a limit, possibly infinite. Multiplying back, the error is small by continuity at the boundary and exact agreement on an increasing sequence of compact subdisks. Approximate the truncated ratio from below uniformly by real polynomials, keeping positivity. This proves (SSP4).

As a real function on the closed disk, \(U\) is concave. This follows from concavity and monotone decrease of \(v\) and convexity of \(|x|^2\). Thus \(U(x+h)\ge(1-\rho)U(x)\) for \(|h|\le\rho(1-|x|),\ 0\le\rho<1\), by writing \(x+h\) as a convex combination. For integer \(s\) sufficiently large in terms of \(\eta\), put \(d=\psi(x)/\sqrt s\). The disk \(x+d w\) stays inside the unit disk if \(|x|<1\), with \(\rho=C_\eta/\sqrt s\le1/2\). Applying the Green identity of R457 §2 to this affine disk gives
\[
 \mathbb E_w U(x+d w)
    \ge U(x)-\frac{d^2}{2(1-\rho)U(x)}
    \ge U(x)\left(1-\frac1{2s}-\frac{C'_\eta}{s^{3/2}}\right).     \tag{SSP5}
\]
The boundary case holds with zero step. Here \(w\) is Haar on the circle. This bound only uses a polynomial of fixed degree for the increment.

## 3. All steps with the same leading coefficient

Choose a fixed \(\tau>0\) small, set \(N=\lceil\tau k\rceil\), and use \(k\) independent Haar variables \(w_i\). Starting at \(X_0=0\), take
\[
 s_i=k+N-i+1,\qquad
 X_i=X_{i-1}+\frac{\psi(X_{i-1})}{\sqrt{s_i}} w_i .
\]
For large enough \(k\) these are disk-valued Laurent polynomials on the torus. As in R457 §3, \(\widehat X_k(e_i)=a_i=\mathbb E\psi(X_{i-1})/\sqrt{s_i}\) since all future increments have zero conditional mean. Uniformly through the last step, (SSP5) gives
\[
 \mathbb E U(X_{i-1})\ \ge\
    \alpha \sqrt{\frac{s_i}{k+N}}(1-O_\eta(N^{-1/2})).
\]
Indeed each factor in (SSP5) is at least
\(\sqrt{1-1/s}(1-C''_\eta s^{-3/2})\) for large \(s\). The square roots telescope, and the remaining sum of errors is \(O_\eta(N^{-1/2})\). Consequently
\[
 a_i\sqrt k\ge \alpha\sqrt{\frac{k}{k+N}}
                   (1-O_\eta(N^{-1/2}))-\frac{\eta}{\sqrt\tau}.
\]
Choose \(\tau\) first, then \(\eta\) sufficiently small, then \(k\) sufficiently large to obtain (SSP3)'s lower bound. The extra \(N\) in the time variable keeps the final steps in the same estimate.

To substitute \(w_i=\xi_i z^{n_i}\) first work on \(|z|=1\). Write \(D\ge1\) for the degree of the polynomial \((1-t)p(t)\) in \(t\). If \(X_{i-1}\) after substitution has analytic spectrum in \([0,2n_{i-1}]\), the spectrum of \(\psi(X_{i-1})\) lies in \([-2Dn_{i-1},2Dn_{i-1}]\). Thus \(G_0=2D+1\) suffices at every step for the new analytic spectrum to lie in \([0,2n_i]\), starting with the first step directly. The resulting \(X_k\) extends as a contractive analytic polynomial \(b_\xi\). Its first phase coefficients on the circle are \(a_i z^{n_i}\) by rotation in the independent phases, and this remains true in the disk by analyticity. This proves (SSP3) with the gap fixed before \(k\).

## 4. Sharpness for the actual parent tests under failure

Suppose inversion fails for the given class. Even if \(G=G(k)\ge2\) is prescribed arbitrarily, the leading constant in (SSP2) cannot be increased uniformly over the template laws of R456. To see this choose an initial parent with reciprocal cost \(\lambda_0=o(1/\sqrt k)\) on its exact norming law. In (LEX3) use error \(o(1/\sqrt k)\) and \(R\ge G\) as large as needed. For the resulting parent and law
\[
       T_{\Sigma,k,G}=L+o(1/\sqrt k),\qquad
                 T_1=L c_k+o(1/\sqrt k).                          \tag{SSP6}
\]
The upper bound for the first test is immediate from (OCT4). On each circle separately, with the first angle frozen, \(\sum(r_i\bar\zeta)^{n_j} V_j(r_i\zeta,w)\) is a contraction analytic in \(w\) by (SSP1), so the score is at most \(L_i\). For the lower bound take the same columns used before summation in R456 §4,
\[
       V_i=e_i(z,w)\,z^{nJ_i}D(X_i,Y_i),\qquad n_i=nJ_i .
\]
They have sum of pointwise norms at most one by the gates. On the \(i\)-th circle all other columns together cost at most the mean of \(1-|e_i|\), arbitrarily small. The own column paired with the conjugate gives its near-optimal score times the radial factor \(r^{2n}\), which can be taken arbitrarily close to one. This proves (SSP6) after including these finite tests in the design. Since \(L\) is bounded below uniformly by R435 §5, R457 gives \(\sqrt k T_1/T_{\Sigma,k,G}\to\alpha\). It is permitted that the parents and templates vary with \(k\). This conditional sharpness gives no example of failure.

## 5. Application to arbitrary radial bands

Assume \(S_z\le1\) and fix \(G\ge2,\ 0<\sigma<1\). Use R439's \(E,A_F(\nu),K_k\) with \(k\) bands \(t_1\ge\cdots\ge t_k>0\). The parameters in \(K_k\) can be chosen depending on \(G,\sigma,m,\delta\). The construction there gives
\[
      1-\sigma\ \le\ C K_k A_F(\nu)+C T_{\Sigma,k,G}(F,\nu)        \tag{SSP7}
\]
for any probability on \(E\times\overline{\mathbb D}\). In fact in R439 §2 round each \(\lceil u/t_j\rceil\) upwards to the next power of \(G\), including \(G^0\). The list is nondecreasing with repetitions. All analytic identities and path estimates there allow ties. In §4 with \(y=1-|z|\le u\), the bound for \(j\le i\) becomes \(1-|z|^{2n_j}\le 6G u\), and the delay estimate for \(j\ge i\) only improves. Take \(u\) small for this \(G\), then \(B\) large for this \(u\) as there. Group terms with the same power and pad. The sum of pointwise norms stays bounded by the original construction's constant for these choices. The cost of the analytic term is unchanged in form. This proves (SSP7), with \(C\) allowed to depend on the same fixed parameters.

Choose \(G=G_0(\alpha/2)\). Together with (SSP2) and \(A_F(\nu)\le T_1(F,\nu)\) this gives
\[
           T_1(F,\nu)\ge c/(K_k+\sqrt k).
\]
For the finitely many smaller \(k\) one may use (SSP7) with separate monomial tests at a cost at most \(k\). Thus when \(K_k A_F(\nu)\) is sufficiently small we obtain a scalar lower bound of order \(k^{-1/2}\) without assigning a growth rate to the slice budget. The coefficient remains uncontrolled. By (SSP6), scalarization of columns obeying just (SSP1) reaches the threshold itself in a hypothetical failure sequence. An improvement needs an input beyond the phase constraint, such as an additional relation between the parent and the selected columns.
