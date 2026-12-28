# Distance from analytic kernels and from earlier samples

26 December 2026. Conditional on \(S_z(m,\delta)\le1\).
Keep the original gap on \(F\). Use normalized Haar \(m_1\)
in the first variable and analytic polynomials on any
indicated number of variables. For \(n=1,2,4,\ldots\)
write \(h(x)=\min(x,1/x)\) for \(x>0\), \(h(0)=0\).

## 1. A general kernel estimate

Suppose \(\Lambda\) is a probability on \((z,w)\) with
the first marginal \(P_b\,dm_1\), for **any** \(b\in\mathbb D\).
Suppose \(0\le\lambda\le\Lambda\) and
\[
              \left|\int F G\,d\lambda\right|
                      \le e\|G\|_{L^2(\Lambda)},\qquad e\to0      \tag{AK1}
\]
for all algebra columns. The budget on the right is the
one for the larger law. Let \(d\kappa_z(\mathbf v)\) be a
probability kernel on any finite product of circles with
all nonnegative multi-index moments boundary functions of
bounded analytic functions of \(z\) relative to Haar.
The number of variables, law, kernel, parent and center
are all allowed to move. Write
\[
 d\Gamma=d\lambda(z,w)d\kappa_z(\mathbf v),\quad
 d\Pi=d\Lambda(z,w)d\kappa_z(\mathbf v),\quad
       d=|w-a(z,\mathbf v)|,
\]
with **any** algebra contraction \(a\) in the indicated
variables, independent of \(w\).

Take an array as in (AT5) of
[Analytic substitution](2026-12-26-analytic-substitution-on-singular-laws.md):
\[
   q_n\in w^{Kn} A,\quad
   w^{r_n}(1-q_n)=F J_n,\quad r_1=0,\ r_n=n\ (n>1),\quad
   \sup_n\operatorname{dist}(q_n,[0,1])+
                                  e\sup_n\|J_n\|_\infty\to0 ,  \tag{AK2}
\]
where the distance is uniform on the torus, \(K\ge8\)
is any fixed integer and \(A=A(\mathbb D^2)\).
Such a choice follows from (11) and (16) with fixed ratios
and slowly decreasing slack. Then
\[
 \boxed{\qquad
       \Gamma\{d=0\}+
       \int\sum_n h(nd)|1-q_n(z,w)|\,d\Gamma=o(1).
       \qquad}                                                 \tag{AK3}
\]
In particular the error is summed over **all** angular
scales without a complexity term from the kernel.

First (AK1) lifts to all the variables with the same \(e\)
and with \(\Gamma,\Pi\) in place of \(\lambda,\Lambda\).
Indeed integrate a polynomial in \(\mathbf v\) first.
Its coefficients now involve bounded analytic functions
of \(z\). These can be approximated in \(L^2(P_b\,dm_1)\)
by analytic polynomials for fixed \(b\), hence the integrated
column is in the analytic closure. Jensen gives the bound,
which extends by uniform approximation.

In particular we have (DL1) on the extended space, at most
\(e\), for the row \(F(z,w)\). Apply the calculation (AT5)–(AT7)
there to \(u=a(z,\mathbf v)/w\). To be explicit, the proof
uses the analytic masks \(\theta_n(u)=\Phi_n(u)-\Phi_{2n}(u)\)
of [Distance localization](2026-12-26-localization-at-the-distance-to-a-graph.md).
The negative powers of \(w\) are absorbed by the delay in
\(q_n\), and auxiliary arrays can always be taken in \(z,w\).
There is no factor from the other variables in (DL5) or (DL9).
Thus there is an indicator \(P\), zero at \(d=0\), such that
\[
   \int\sum_n h(nd)|q_n-P|d\Gamma=o(1),\qquad
        \left\|P-\sum_{n\le L}\theta_n(u)q_n\right\|_{L^2(\Gamma)}
                                                        =o(1). \tag{AK4}
\]
Here and below choose a sufficiently large individual finite
cutoff \(L\). The sum in (AK4) is in the extended algebra and
has absolute bounded norm. Its approximation in first norm
implies the stated second norm by boundedness.

It remains to show that \(\int(1-P)d\Gamma=o(1)\).
This step uses \(B_z=0\), a consequence of the assumed
non-strict endpoint. For every fixed \(\eta>0\) there is
an algebra column \(Y(z,\mathbf v)\) with
\[
      \|Y\|_{L^2(\Pi)}\le C_\eta,\qquad
                \|1-F(z,a)Y\|_{L^2(\Pi)}\le\eta.                \tag{AK5}
\]
In fact the law sampled at \(a\) over \(P_b\,dm_1\,d\kappa_z\)
is a slice moment law after mapping \(z\) by a disk automorphism
taking \(b\) to 0 and spreading each interior \(a\) by its
Poisson probability in the second variable. Analyticity of
the moments follows by polynomial approximation of \(a^j\)
and the boundary composition rule under the automorphism,
or by the Poisson formula. The parent after this coordinate
change has the original bounds. Apply \(B_z=0\) on that
torus law, then substitute \(a\) and undo the automorphism.
The norms decrease by Jensen. This gives (AK5) with no
uniform norm bound asserted for \(Y\).

Denote the bounded sum in (AK4) by \(S\). In the pairing
against \(1-P\) one can replace it by \(1-S\) as the
weight, at cost \(o(1)\) on any term of bounded second
norm in \(\Gamma\). In particular
\(\int (1-P) F(z,w)Y\,d\Gamma=o_\eta(1)\)
by (AK1). Use (AS1) from
[Angular sum](2026-12-26-angular-sum-on-any-analytic-graph.md)
componentwise in the last argument of \(F\), to write
\[
             F(z,w)-F(z,a)=\sum_n D_n + \text{uniform error},
   \quad D_n\in w^{r_n} A_{\rm ext}^{1\times m},\qquad
                    |D_n|\le C_m h(nd).
\]
The initial index is renamed 1, the sum is finite and
the uniform error can be arbitrarily small. Here
\(A_{\rm ext}\) is the algebra on all variables. Inserting
\(q_n\) into this sum, after multiplying by \(Y\), changes
the pairing against \(1-S\) by at most
\[
                    C_m e\sup_n\|J_n\|_\infty C_\eta.
\]
Indeed the difference is \(F(z,w)\) times the sum of the
columns \(J_n(D_n/w^{r_n})Y\), with a common bound on their
pointwise sum of norms by \(C_m\sup\|J_n\|_\infty |Y|\).
Both the original and the inserted sums times \(Y\) have
bounded second norm at fixed \(\eta\), so one may return
to \(1-P\). The inserted sum then pairs to \(o_\eta(1)\)
by Cauchy–Schwarz and (AK4), since
\(\sum h(nd)|q_n-P|\) is uniformly bounded.
Using (AK5) gives \(\limsup\int(1-P)d\Gamma\le\eta\).
Send \(\eta\downarrow0\). This proves (AK3).
The proof uses the large-law budget in (AK1) precisely
where an unbounded comparison column occurs.

## 2. The sample of largest label

Return to (19) and the labels of
[Conditional orders](2026-12-26-order-on-conditional-fiber-samples.md).
Use its \(\Gamma_k\), fixed \(k\ge2\) and
\(E_i=\{U_i>\max_{j\ne i}U_j\}\).
For any algebra contraction \(a\) of \(z\) and all
the **other** samples, put \(d=|w_i-a|\). In (AK2) take
\(e=2\tau+\rho\), with the errors of (OSF3) and (19).
Then
\[
    \boxed{\quad
       \Gamma_k(E_i\cap\{d=0\})+
       \int_{E_i}\sum_n h(nd)|1-q_n(z,w_i)|d\Gamma_k=o(1).
            \quad}                                             \tag{AK6}
\]
The same conclusion holds for \(k=1\) with the vacuous
ordering, by the first section. The event in (AK6) uses
only the original uniform label, common to all \(a\).

First impose \(U_i>t,\ U_j\le t\) for all \(j\ne i\),
at a fixed interior rational \(t\). Use the Brownian hit
\(b\) at \(t\). Given \(b\), one can replace these
indicators in the integral, in **expected** first norm,
by \(1-q_b\) on sample \(i\) and \(|V_b|^2\) on each
of the other samples. This follows from (OSF6), (OSF3),
Cauchy–Schwarz and a telescoping product. Conditional on
\(b,\zeta\), all unchanged nonnegative factors have first
norm at most one in their own sample. The integrand in
(AK6), including the equality term, is bounded by a common
constant, so this replacement suffices.

Given \(b\) take \(\Lambda=\mu_b,\ \lambda=(1-q_b)\mu_b\).
Equation (OSF7) and the first bound of (OSF3) give (AK1)
with the chosen \(e\), independently of \(b\).
The remaining variables are integrated against a product
of \(k-1\) copies of the probability kernel
\[
                        |V_b|^2d\mu_\zeta/t.
\]
Its moments are bounded analytic by the wandering
property, since on the circle
\(\int w^l |V_b|^2d\mu_\zeta=X(b)^*A_{w^l}(\zeta)X(b)\).
Thus (AK3) applies, with overall mass factor \(t^{k-1}\).
There is no claim of small error for the replacement of
indicators separately at **each** \(b\). Uniformity is
required only for (AK3) after the replacement.

Finally the union of the displayed label boxes over an
increasing finite list of rational cuts exhausts \(E_i\)
up to a null set, with masses independent of the test.
Apply the bound to each box in a fixed list, then use
boundedness of the integrand and send the mesh to zero.
This proves (AK6).

## 3. A joint quadratic budget

One consequence of (AK6) together with (OSF1) is
\[
           \boxed{\quad
            \sup_{(H_n)}\sum_n
              \left|\int_{E_i} F_i H_n\,d\Gamma_k\right|=o(1)
                    \quad}                                     \tag{AK7}
\]
over arbitrary finite lists, with
\[
           w_i^{Mn} H_n\in A_{\rm ext}^m,\qquad
           \int\sum_n |H_n|^2/h(nd)\,d\Gamma_k\le1 .
\]
Here \(M\ge0\) is any fixed integer and \(0/0=0\), with
infinite cost for a nonzero numerator at zero denominator.
Choose (AK2) with \(K\ge\max(M,8)\).
Insert \(q_n\); the error tends to zero by Cauchy–Schwarz
and (AK6) using the uniform boundedness of \(q_n\).
The inserted sum with arbitrary phases is analytic with
bounded second norm on \(\Gamma_k\) by \(\sum h(nd)\le C\).
Apply (OSF1) with the latest-label event. This proves
(AK7). The argument also permits the costs in the denominator
to be \(h(nd)^\alpha\) for any fixed \(\alpha>0\).
Indeed its dyadic sum is uniformly bounded, and on
\(\epsilon\le nd\le1/\epsilon\) one uses (AK6), while
the sum of the remaining weights is \(O_\alpha(\epsilon^\alpha)\).

These estimates use the continuation of the parent to
the bidisk and the non-strict endpoint. They constrain
a hypothetical failure sequence under (19). They do
not give a strict bound on the total increase in (20).

