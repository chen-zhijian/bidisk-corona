# Derivative energy near the unimodular levels of an inner function

26 December 2026. Working lemma for the Blaschke-product extension
of [Paraproduct weights](2026-12-26-paraproduct-weights.md). We give
the details separately because the constants must be independent
of the degree and the distribution of all critical values.

Let \(\Theta\) be inner in the disk and
\(K_\Theta=H^2\ominus\Theta H^2\), using normalized Haar measure.
Use \(d\lambda(z)=\log(1/|z|^2)\,dx\,dy/\pi\).
There are absolute \(C,\alpha>0\) such that
\[
 \boxed{\quad \int_{1-|\Theta|^2\le\eta}|f'|^2d\lambda
             \le C\eta^\alpha\|f\|_2^2,\qquad
                 f\in K_\Theta,\quad 0<\eta<1 .\quad}             \tag{M1}
\]
No rate near the low levels of \(\Theta\) is asserted for a general
\(f\in K_\Theta\).

## 1. Local density of the derivative measure

Use dyadic arcs on the circle, of normalized length \(s=|I|\).
Let \(Q_I\) be the box over \(I\) with \(s/2<1-|z|\le s\),
and \(T_I\) its tent, the union over all descendants including \(I\).
The single root box includes the origin. Choices on boundaries do
not matter. Write \(\mu=|\Theta'|^2 d\lambda\). It has bounded
Carleson norm, either by the product rule and the \(H^2\) derivative
identity, or by the Green estimate below. Call \(I\) selected if
\(Q_I\) meets \(\Omega=\{1-|\Theta|^2\le\eta\}\), and \(J\) active
if for some selected \(I\) of length \(s\), writing \(t=|J|\),
\[
       R^{-1}\le t/s\le R,\qquad
       {\rm dist}(I,J)\le R\max(s,t),\qquad R\ge2.
\]
For every active \(J\),
\[
                  \mu(T_J)\le C\eta R^3 |J|.                      \tag{M2}
\]
Indeed take \(b\in Q_I\cap\Omega\). The integral against
\(|\Theta'|^2 dA\) of \(\log| (1-\bar b z)/(z-b)|^2\)
is \(1-|\Theta(b)|^2\) by the disk automorphism and the derivative
identity. The kernel is at least
\((1-|b|^2)(1-|z|^2)/|1-\bar b z|^2\). On \(T_J\), for \(J\) not
the root, \(1-|z|^2\) dominates a constant times \(\log(1/|z|^2)\),
and the denominator is at most \(C R^2\max(s,t)^2\). This proves
(M2). At the root use \(\mu(\mathbb D)=1-|\Theta(0)|^2\) and the
Schwarz–Pick bound \(1-|\Theta(0)|^2\le C\eta/s\).
The same reasoning with \(b\) a box center gives a global absolute
Carleson bound. On the union of active boxes the restricted measure
has Carleson norm \(\le C\eta R^3\): take the maximal active dyadic
subarcs of any testing arc of the dyadic grid. Arbitrary arcs are
covered by at most three dyadic arcs of comparable size.

We use the elementary embedding of \(H^2\) into \(L^2\) of a
Carleson measure, with squared constant at most a fixed multiple of
its Carleson norm. It follows by level sets of the nontangential
maximal function and the \(L^2\) maximal theorem.

## 2. Derivative tests localized to the selected boxes

Take \(\psi\in L^2(d\lambda)\) supported in \(\Omega\), of norm at
most one. Define the analytic \(u\), \(u(0)=0\), by
\[
 \langle v,u\rangle_{H^2}=\int v'(z)\overline{\psi(z)}\,d\lambda(z),
 \qquad
 u(w)=\int\frac{w}{(1-\bar z w)^2}\psi(z)\,d\lambda(z).
\]
Thus \(\|u\|_2\le1\). Write \(u=\sum_I u_I\) by integration over
\(Q_I\), and \(a_I=\|\psi\|_{L^2(Q_I,d\lambda)}\), so
\(\sum a_I^2\le1\) with only selected arcs contributing. The sum
converges in \(H^2\) by boundedness of the adjoint derivative map.

Here are three estimates for \(u\), with \(\mathcal G\) the active
arcs, \(H_J\) the \(L^2\)-normalized Haar difference on \(J\), and
\(u_J^{\rm av}\) the mean of its boundary values on \(J\).
For some absolute \(\sigma>0\),
\[
 \begin{split}
 &\sum_{J\notin\mathcal G}
       \left( |\langle u,H_J\rangle|^2
         +\int_{Q_J}|u'|^2\,d\lambda
         + |J|\sup_{Q_J}|u-u_J^{\rm av}|^2 \right)
                 \le C R^{-2\sigma},\\
 &\sum_J |J|\sup_{Q_J}|u-u_J^{\rm av}|^2\le C.                 \tag{M3}
 \end{split}
\]

We detail the almost-orthogonality estimates proving (M3). For
\(w\in Q_J\) and \(D={\rm dist}(I,J)\), Cauchy–Schwarz and the
kernel give
\[
  |u_I(w)|\le C a_I s^{3/2}(s+t+D)^{-2},\qquad
  |u_I'(w)|\le C a_I s^{3/2}(s+t+D)^{-3}.
\]
The analogous boundary estimates omit \(t\). Here
\(\lambda(Q_I)\le C s^3\), including the root. For \(t\le s\),
all three unsquared entries (Haar coefficient, local derivative norm,
and \(\sqrt t\) times local deviation from the mean) are bounded by
\[
                C a_I (t/s)^{3/2}(1+D/s)^{-3}.                   \tag{M4}
\]
Use boundary cancellation of the Haar function and the derivative
bound on the whole radial and angular interval for the deviation.
For \(t\ge s\) the derivative entry and \(\sqrt t\sup_{Q_J}|u_I|\)
are each at most \(C a_I(s/t)^{3/2}(1+D/t)^{-2}\).
The two remaining boundary integrals are over \(J\) and its halves
with coefficient at most \(t^{-1/2}\). For each such arc \(J'\)
use both the absolute bound and zero full-circle mean of \(u_I\).
They give
\[
 C a_I (s/t)^{1/2}
 \min\left\{(1+{\rm dist}(I,\partial J')/s)^{-1},
              \frac{t}{s}(1+D/s)^{-2}\right\}.                  \tag{M5}
\]
For the first bound use the integral on the side of the endpoints
not meeting \(I\), or the entire \(L^1\) bound when they touch \(I\).
For the root mean the integral is zero.

For completeness, at two fixed lengths the row and column sums of
the coefficients in (M4), omitting \(a_I\), are at most
\(C(t/s)^{3/2}\) and \(C(t/s)^{1/2}\), respectively. With \(t\ge s\)
the term with exponent \(3/2\) has sums at most \(C(s/t)^{1/2}\)
and \(C(s/t)^{3/2}\). In (M5), the row sum is at most
\(C(s/t)^{1/2}(1+\log(t/s))\) by summing the first bound within
distance \(O(t)\) of \(J\) and the second farther out. The column
sum is at most \(C(s/t)^{1/2}\), since only boundedly many \(J\)
are near a fixed \(I\). The Schur test gives summable bounds over
all dyadic length ratios, with tail \(O(R^{-1/4})\) beyond \(R\)
in either direction. If \(D>R\max(s,t)\), the sums using (M4)
or the far bounds for \(t\ge s\) all gain at least \(C/R\) as
a factor relative to their stated bounds, by the convergent tails
of the inverse powers. At each fixed ratio sum the squared norms
over output lengths, then sum the resulting norms over ratios by
the triangle inequality. This proves (M3), for example with
\(\sigma=1/4\). Finite sums suffice initially, followed by convergence
of evaluations, Haar coefficients and the derivative map.

## 3. A small embedding norm on the synthesized test

By the global and restricted estimates on \(\mu\), (M3) gives
\[
       \sum_J\int_{Q_J}|u-u_J^{\rm av}|^2d\mu
                     \le C(R^{-2\sigma}+\eta R^3).
\]
For the averages, split the boundary Haar expansion into inactive
and active differences. There is no constant term. For the inactive
part its squared \(L^2\) norm is \(\le C R^{-2\sigma}\). The usual
dyadic embedding for averages with weights \(\mu(Q_J)\) gives the
same upper bound up to a constant. This embedding follows directly
by taking maximal dyadic level arcs of the means and using the dyadic
\(L^2\) maximal inequality.

For the active part \(u_a\), a first crossing of
\(|(u_a)_J^{\rm av}|>\lambda_0>0\), going from the root to smaller
arcs, has an **active parent**. Otherwise the two averages would
agree. Its entire tent has mass at most \(2 C\eta R^3 |J|\) by
(M2) on the parent. The crossing arcs are disjoint at each level.
Integrating this bound over the levels and applying the dyadic
maximal inequality again gives
\[
                         \int |u|^2 d\mu
                   \le C(R^{-2\sigma}+\eta R^3).                  \tag{M6}
\]

## 4. Conclusion

Set \(g=\Theta\bar f\) on the circle. Orthogonality defining
\(K_\Theta\) means that \(g\in H^2,\ g(0)=0\). Moreover
\(\langle f,u\rangle=\langle\Theta,g u\rangle\). By the derivative
pairing and the product rule,
\[
 |\langle f,u\rangle|
 \le \int |\Theta'| (|g'||u|+|g||u'|)\,d\lambda
 \le C\big(R^{-\sigma}+\sqrt{\eta R^3}\big)\|g\|_2 .
\]
The first term uses (M6). Split the second integral over active
and inactive boxes, using (M2) with the embedding on the former
and (M3) with the global embedding on the latter. The derivative
pairing for the \(H^1\) product follows by approximating the two
factors separately by polynomials in \(H^2\), using the global
embedding to pass to the limit in the two integrals.

Taking the supremum over \(\psi\), using \(\|g\|_2=\|f\|_2\) and
choosing \(R=\max(2,\eta^{-1/4})\) proves (M1), for instance with
\(\alpha=1/8\) after enlarging the absolute constant.

