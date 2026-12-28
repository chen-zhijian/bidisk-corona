# R289. A single product can follow the coupled samples

27 December 2026, endpoint. Working proof. This gives a negative answer to the conditional run estimate proposed at the end of [R285](2026-12-27-r285-adaptive-coordinate-depth-on-lacunary-pairs.md), already for a product \(z\beta(w)\). We use the partitions and orders of [R281 §1](2026-12-27-r281-iterating-the-scalar-level-extension.md). All angular measures are normalized Haar.

## 1. Statement

Use the infinite sequence of coupled midpoint samples from R285 §2. In detail let \(\zeta=e^{2\pi i\xi},\ \omega=e^{2\pi i\eta}\), where the bits of \(\xi\) are independent and fair, \(\eta_{8j+l}=1-\xi_{4j+l}\) for \(j\ge1,\ 1\le l\le4\), and all the remaining bits of \(\eta\) are new independent fair bits. Both angles are uniform. Let \(I_j,J_j\) be their prefix intervals of lengths \(16^{-j},256^{-j}\), respectively, and set
\[
        Z(I)=(1-|I|)e^{2\pi i\,\mathrm{mid}(I)},\qquad
        X_j=(Z(I_j),Z(J_j)).
\]
For \(n=16^j\) the first four fractional bits of \(n\xi,n^2\eta\) are complementary, so
\[
                      |\zeta^n\omega^{n^2}-1|\le 2\sin(\pi/16)<0.4.
                                                                    \tag{PQ1}
\]

There exist a single disk inner function \(\beta\), an increasing deterministic sequence \(k_i\) and a smooth two-label partition \((\theta,1-\theta)\) satisfying (LE1) such that for \(p(z,w)=z\beta(w)\), almost surely
\[
         \theta(p(X_{k_i}))=\mathbf1_{\{i\ \mathrm{odd}\}}
                  \qquad\text{for all sufficiently large }i.     \tag{PQ2}
\]
In particular no rule for choosing a positive label, even with knowledge of the entire path, has a uniformly bounded expected number of runs. For any finite number of probes the construction also allows a finite Blaschke product \(\beta\) and a finite collection of smooth annular cutoffs, with a common (LE1) bound and an expected number of forced runs tending to infinity. Thus the obstruction persists on the finite sample sets in (CD1) of R285. Section 6 gives an analytic strengthening using just one Blaschke function of the product \(p\).

The query \(p\) has order one uniformly in \(\beta\). Indeed use [R284 §5](2026-12-27-r284-radial-variation-and-two-orders-of-disk-parameters.md) with the second Hilbert disk map evaluated at \(\beta(w)\) in place of \(w\). Explicitly, if \(\phi_t(s)=-t+\sum_{l\ge1}b_ls^l\), then \(\sum|b_l|\le2\). Use the disk partition lemma [006 §9 (20)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) on the two coordinate maps with entries \(\sqrt{|b_l|/2}\,z^l\) and \(\sqrt{|b_l|/2}\,\beta(w)^l\). If both have oscillation at most \(\epsilon\), telescoping and Cauchy–Schwarz give oscillation at most \(4\epsilon\) in \(\phi_t(p)\), as required in (LE2).

## 2. Adjusting one large frequency

Start with \(\beta_0=1\). Given a finite Blaschke product \(\beta_{h-1}\), choose \(n=n_h=16^{j_h}\) as large as needed, with \(j_h\) strictly increasing. We will impose finitely many lower bounds at this step. On the circle define
\[
                  T(\omega)=\omega^{n^2}\overline{\beta_{h-1}(\omega)}^{\,n}.
\]
There is a finite Blaschke product \(U_h\), divisible by \(w^{n^2/2}\), with
\[
                        \|U_h-T\|_{L^2(dm)}\le 2^{-h}.            \tag{PQ3}
\]
Indeed approximate \(\beta_{h-1}^n\) by its Taylor polynomial of degree \(n^2/2\). On a fixed circle of radius \(R>1\) inside its domain of holomorphy let \(|\beta_{h-1}|\le M\). The error on the unit circle is at most \(\tau=M^n R^{-n^2/2}/(R-1)\), tending to zero. Reflect the polynomial and multiply by \(\omega^{n^2}\) to get a polynomial \(P\) divisible by \(w^{n^2/2}\) and within \(\tau\) of \(T\). For \(\tau<1\) factor \(P=U_h O\) by removing all the interior zeros by Blaschke factors, choosing the phase so \(O(0)>0\). The remaining factor is analytic and zero-free on the closed disk. Thus \(1-\tau\le O(0)\le 1+\tau\). Consequently
\[
       \|O-1\|_2^2=\|O\|_2^2+1-2O(0)\le 4\tau+\tau^2.
\]
The triangle inequality proves (PQ3).

Use \(a=1-1/n,\ b_a(u)=(a-u)/(1-au)\) and set
\[
 \beta_h=\beta_{h-1} b_a(U_h),\qquad
 G_n(u)=\bar u\,b_a(u)^n\quad (|u|=1),\qquad
 \lambda_n=n(1-a^2)a^{n-1}.
\]
Require \(n\) so large that \(\lambda_n\ge0.73\), possible since the limit is \(2/e\). The coefficient at degree one of \(b_a^n\) is \(-\lambda_n\). Thus
\[
                    Y_h=G_{n_h}(U_h)+\lambda_{n_h}
\]
has mean zero, \(\|Y_h\|_2\le1\), and all Fourier coefficients of indices \(|k|<n_h^2/2\) vanish. Indeed the constant term of \(b_a^n\) contributes \(a^n\overline{U_h}\), the linear term is canceled, and the higher terms give positive powers of \(U_h\). The series converges absolutely for each fixed \(n\). By the vanishing and the square-summable Fourier tails of the previously fixed \(Y_d\), choose \(n_h\) so large that
\[
               |\langle Y_h,Y_d\rangle|\le 2^{-h}
                              \qquad(1\le d<h).                 \tag{PQ4}
\]
These estimates are for Haar in \(\omega\), also the marginal in (PQ1).

Since \(U_h(0)=0\), the boundary mean of \(b_a(U_h)\) is \(a\), and
\[
     \|\beta_h-\beta_{h-1}\|_2=\sqrt{2/n_h}.
\]
Impose \(n_{h-1}\sqrt{2/n_h}\le 2^{-h}\), using \(n_0=1\). Thus \(\beta_h\) converges in \(H^2\) and locally uniformly to a Schur function \(\beta\). Its boundary function is unimodular almost everywhere by \(L^2\) convergence, so it is inner. For any truncation \(H\ge h\),
\[
 \big\|(\zeta\beta_H(\omega))^{n_h}
       -\zeta^{n_h}\omega^{n_h^2}G_{n_h}(U_h(\omega))\big\|_2
                     \le 2^{1-h} .                              \tag{PQ5}
\]
The norm now refers to the coupled angles. In fact at \(H=h\) the expression is bounded in \(L^2\) by (PQ3), since the exact first term is \(\zeta^n\omega^{n^2}\bar T b_a(U_h)^n\). Later changes cost at most \(n_h\sum_{d>h}\sqrt{2/n_d}\le2^{-h}\). This argument avoids multiplying the approximation error in (PQ3) by a large power.

## 3. Blocks with a bias

Take consecutive blocks of the indices \(h\), with lengths \(L_i=2^{i+12}\), endpoints \(H_i=\sum_{d=1}^i L_d\) and \(H_0=0\). In the following write \(h\in i\) for \(H_{i-1}<h\le H_i\). For a circle variable \(u\) define
\[
             A_i(u)=-\frac1{L_i}\sum_{h\in i}\Re u^{n_h}.
\]
Then with \(C=1600\),
\[
       \mathbb P\{A_i(\zeta\beta_{H_i}(\omega))<0.23\}
                          \le C/L_i.                             \tag{PQ6}
\]
Indeed (PQ4) gives \(\|\sum_{h\in i}Y_h\|_2^2\le L_i+2\), since the total cross-term bound is \(2\sum_{h\ge1}(h-1)2^{-h}=2\). In (PQ5) the average error has \(L^2\) norm at most \(2/L_i\). Replacing \(\zeta^{n_h}\omega^{n_h^2}\) by one in the second term costs at most \(0.4\) pointwise by (PQ1) and unimodularity. Thus the block average with the minus sign is bounded below by \(0.73-0.4\) minus an error of \(L^2\) norm at most \(\sqrt{L_i+2}/L_i+2/L_i\le4/\sqrt{L_i}\). Chebyshev's inequality proves (PQ6).

In contrast, for ordinary angular Haar the mean of \(A_i^2\) is \(1/(2L_i)\), and \(A_i\) is periodic in turns with period
\[
                e_i=1/n_{H_{i-1}+1}.
\]
The divisibility of the successive frequencies gives this periodicity. For every arc \(J\) with \(|J|\ge e_i\), covering by at most \(2|J|/e_i\) full periods gives
\[
       m\{u\in J:A_i(u)\ge0.1\}\le 100 |J|/L_i.                   \tag{PQ7}
\]

## 4. Choosing the probes

Immediately after completing block \(i\), choose \(k_i>j_{H_i}\) so large that for \(t_i=16^{-k_i}\) and \(D_i=\max_{\overline{\mathbb D}}|\beta_{H_i}'|\),
\[
                 5D_i t_i\le 1/16,\qquad 8 n_{H_i}t_i\le 1/100,
                  \qquad t_i\sum_{r<i}r/t_r\le2^{-i}.
\]
At **each** future frequency choice \(h>H_i\) impose
\[
        j_h>k_i,\qquad \sqrt{2/n_h}\le 2^{-h-5} t_i^2 .          \tag{PQ8}
\]
There are just finitely many previous blocks at any step, and the earlier estimates allow all sufficiently large \(n_h\). In particular \(e_{i+1}\le t_i/16\).

Write \(X_{k_i}=(z_i,w_i)\). Then
\[
 |z_i-\zeta|\le5 t_i,\qquad |w_i-\omega|\le5t_i^2,\qquad
 |z_i|=1-t_i,\quad |w_i|=1-t_i^2 .
\]
For any \(H\ge H_i\), including the infinite limit, (PQ8) and the \(H^2\) point evaluation bound give
\[
 |\beta_H(w_i)-\beta_{H_i}(w_i)|
          \le \frac{\sum_{h>H_i}\sqrt{2/n_h}}{\sqrt{1-|w_i|^2}}
          \le t_i/32 .
\]
The evaluation bound follows by Cauchy–Schwarz on Taylor coefficients. Replacing \(\beta_{H_i}(w_i)\) by \(\beta_{H_i}(\omega)\) costs at most \(5D_i t_i^2\le t_i/16\). For \(s_i=z_i\beta_H(w_i)\) this gives
\[
 t_i\le1-|s_i|\le(9/8)t_i,\qquad
       |s_i/|s_i|-\zeta\beta_{H_i}(\omega)|\le8t_i .
\]
Consequently
\[
              \mathbb P\{A_i(s_i/|s_i|)<0.22\}\le C/L_i,         \tag{PQ9}
\]
since changing the angular input in the average costs at most \(8 n_{H_i}t_i\le0.01\). Outside the exceptional event of (PQ6) this conclusion holds simultaneously for all future truncations and the limit.

## 5. One disk partition

Take smooth functions \(\psi,\chi:\mathbb R\to[0,1]\) with \(\psi=1\) on \([1,9/8]\) and supported in \([1/2,2]\), and \(\chi=0\) on \((-\infty,0.1]\), \(\chi=1\) on \([0.2,\infty)\). Use
\[
 \theta(s)=\sum_{i\ \mathrm{odd}}
       \psi((1-|s|)/t_i)\,\chi(A_i(s/|s|)),
\]
set to zero near the origin. The annuli are disjoint and locally finite. The two labels \(\theta,1-\theta\) have derivative sum bounded by
\[
       \sigma(s)=C\sum_i t_i^{-1}
       \mathbf1_{\{t_i/2\le1-|s|\le2t_i\}}
       \mathbf1_{\{A_i(s/|s|)\ge0.1\}} .
\]
This follows from the angular derivative bound \(C n_{H_i}\le C/t_i\). The density has \((1-|s|)\sigma(s)\le C\). For a box over an arc \(J\) of length \(d\), only terms with \(t_i\le 2d\) can contribute. Each term with \(e_i\le d\) costs at most \(C d/L_i\) by (PQ7) after integrating radially. There is at most one remaining term, since \(t_i\le2d\) implies \(e_{i+1}\le d/8\). It costs at most \(C d\) directly. This proves (LE1) with a numerical bound.

By (PQ9) and \(\sum_i 1/L_i<\infty\), almost surely only finitely many probes fail their angular test. The disjoint annuli give (PQ2), with the even labels forced regardless of that test. For the first \(m\) probes use \(\beta_{H_m}\) and keep only the first \(m\) annuli. All estimates remain uniform. Any choices of positive labels have at least \(m-1\) changes between the probes minus at most twice the number of failed tests. Their expected number of changes is at least \(m-1-2C\sum_i L_i^{-1}\). Taking even \(N\ge2k_m\) puts every probe on the finite R285 trajectories. Thus a uniform conditional bound as in R285 §3 is impossible for these product queries, since it would imply a uniform unconditional bound by averaging at the first index.

In fact the angular law of \(\zeta\beta(\omega)\) is singular with respect to Haar. Passing \(H\to\infty\) in (PQ5) by \(L^2\) convergence shows that (PQ6) holds with \(\beta\) in place of \(\beta_{H_i}\). Almost surely \(A_i(\zeta\beta(\omega))\ge0.23\) eventually, whereas by (PQ7) Haar almost every \(u\) satisfies \(A_i(u)<0.1\) eventually.

## 6. A Blaschke function with alternating moduli

There is a single Blaschke product \(B\) such that for \(P(z,w)=B(z\beta(w))\) almost surely
\[
            |P(X_{k_i})|\longrightarrow
            \begin{cases}
                  0 & \text{along odd }i,\\
                  1 & \text{along even }i .
            \end{cases}                                           \tag{PQ10}
\]
For odd \(i\), take the angular grid of spacing \(t_i/100\) in turns, retaining every grid point \(u\) for which \(A_i(u)\ge0.2\). Use zeros \(\lambda=(1-t_i)u\) of multiplicity \(i\). Let \(\Lambda_i\) be this set before counting multiplicities. On the cell of length \(t_i/100\) centered at each retained point one has \(A_i\ge0.1\), since the derivative in turns is at most \(2\pi n_{H_i}\) and \(n_{H_i}t_i\le1/800\). These cells are disjoint up to endpoints. Thus for every arc \(J\) of length at least \(e_i\),
\[
      \sum_{\lambda\in\Lambda_i:\ \lambda/|\lambda|\in J} t_i
                            \le C |J|/L_i .                       \tag{PQ11}
\]
Indeed apply (PQ7) on the enlargement by one cell on each side, using the full circle if necessary. In particular \(\sum_{i\ \mathrm{odd}}i\,t_i\#\Lambda_i<\infty\), so the zeros define a Blaschke product \(B\). The elementary convergence follows by normalizing factors positive at zero, since on \(|s|\le r<1\) a factor at \(\lambda\) differs from one by at most \((1-|\lambda|)(1+r)/(1-r)\).

At an odd probe passing (PQ9) the nearest angular grid point is retained, by the angular derivative estimate. Such probes have positive probability for every odd \(i\) since \(1600/L_i<1\), so each \(\Lambda_i\) is nonempty. For the nearest zero \(\lambda\), the bounds of Section 4 imply
\[
       |s_i-\lambda|\le t_i/8+2\pi t_i/100<t_i/5,\qquad
                         |1-\bar\lambda s_i|\ge t_i.
\]
Hence \(|B(s_i)|\le 5^{-i}\). Almost surely this holds for all sufficiently large odd \(i\).

For an even probe write \(s=s_i,\ d=1-|s|\in[t_i,9t_i/8]\) and use angular distance \(x\) in turns from the argument of \(s\) to that of a zero \(\lambda\in\Lambda_r\). Then
\[
       1-|\phi_\lambda(s)|^2
       =\frac{(1-|\lambda|^2)(1-|s|^2)}{|1-\bar\lambda s|^2}
                  \le C\frac{d\,t_r}{(d+t_r+x)^2}.
\]
This follows by expanding the denominator into its radial square and \(4|\lambda s|\sin^2(\pi x)\), with both moduli at least \(1/2\). For each \(r<i\) the sum over \(\Lambda_r\) is at most \(C d/t_r\), by the grid spacing and summation over intervals of angular length \(t_r\). For \(r>i\) we have \(d\ge e_r\). On the arc \(x\le d\) use (PQ11) to get a sum at most \(C/L_r\). On \(2^{l-1}d<x\le2^l d\) the same bound gives \(C2^{-l}/L_r\) by using the arc \(x\le2^l d\), or the circle. Therefore
\[
       1-|B(s)|^2\le C d\sum_{r<i} r/t_r+C\sum_{r>i}r/L_r
                     \ \longrightarrow\ 0
\]
by the choice of \(t_i\) and \(L_r\). This proves (PQ10). Both estimates remain valid on the first \(m\) probes for \(P_m(z,w)=B_m(z\beta_{H_m}(w))\), with \(B_m\) using just the zeros through block \(m\). The exceptional events in (PQ6) still suffice simultaneously.

As in R284, the disk partition lemma applied to \(\phi_t\circ B\) gives order two for \(P\), and uniformly for the \(P_m\). They fail order one, meaning failure for the single \(P\) and failure of a common bound for the sequence \(P_m\). Indeed take \(t=0\) and tolerance \(1/2\) in (LE2). For any proposed positive lower constant the odd probes eventually fall below that constant and the even probes have modulus above \(1/2\), almost surely, with these bounds valid also for every truncation containing the probes. Consecutive such probes cannot share a leaf of a witnessing coordinate tree. The expected number of required leaf runs through \(m\) probes tends to infinity, for example by applying Fatou's lemma to the fraction of consecutive forced changes. This contradicts the uniform bound in R285 §3 applied up to index \(k_m\). In contrast with the anti-diagonal of R284, here the two angles have different digit scales and the product query itself generates a singular angular law.

## 7. Scope

The indices \(k_i\) can be very sparse. This disproves a uniform run bound for one product query, but does not supply enough runs to describe all \(\gtrsim\sqrt N\) oscillations in (CD1). A next test is a subpolynomial upper bound in the horizon \(N\), conditional on any starting prefix, for a single product observation. Such a bound uniform in the two Schur functions would suffice for the argument in R285 at every fixed depth by multiplying the bounds along the generations. No assertion about arbitrary higher orders, unrestricted approximation or uniform division follows from the counterexample.
