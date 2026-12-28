# Local polynomial labels on the moving direction tree

26 December 2026. This technical note proves a scale-sensitive
version of (M5) from 2026-12-26-martingale-inverses.md. It applies
to the explicit tree of 2026-12-26-cantor-directions.md. Supremum
bounds on the gaps between the directions matter here. The constants
may depend on stated tolerances but are independent of depth.

## 1. Geometry and the statement

Use \(P(x)=8x^2-7,\ f_\pm(y)=\pm\sqrt{(7+y)/8}\),
\(U(x)=\exp(i\arcsin(x/8))\). A word \(I\) gives a composition
\(f_I\), from outermost branch to innermost. Set
\[
       x_I=f_I(0),\quad u_I=U(x_I),\quad h_I=|f_I'(0)|,\quad
                         s_I=1.2\, h_I/8 .
\]
The empty word has the identity map. A cell of \(\nu=\nu_d\) is
the set of depth-\(d\) directions with that prefix; write \(m_I=2^{-|I|}\).
Use the same notation \(I\) for the cell and its word and \(I^-\) for
the parent. Group the nonempty cells by
\[
   \mathscr C_p=\{I:2^{-p-1}< s_{I^-}\le2^{-p}\},\qquad \sigma=2^{-p}.
\]
Members in the same group are disjoint. Throughout, \(v\) denotes
a hidden direction with law \(\nu\), and conditional on \(v\) the
unit number \(u\) has Poisson density \(P_{rv}\), \(0\le r<1\).
Write \(\eta=1-r\). The case \(u=v\) is allowed with \(\eta=0\).

**Label estimate.** Given \(0<c,\tau<1\) there exist \(p_0,C,A\)
depending only on them such that for \(p\ge p_0,\ l=0,1,\ldots\)
there are polynomials \(b_{I,l}(u)\), \(I\in\mathscr C_p\), of
degree at most \(c\,2^{p+l}\), satisfying
\[
 \left\|\sum_{I\in\mathscr C_p}
       (b_{I,l}(u)-\mathbf1_I(v))\,x_I'\right\|_{L^2(v,u)}
 \le\left(\frac{\tau}{(1+l)^2}
          +C(1+l)^A\sqrt{\eta 2^p}\right)
                    \left(\sum_I m_I |x_I'|^2\right)^{1/2}.      \tag{E1}
\]
The labels \(x_I'\) can be scalars or vectors in a Hilbert space.
The conjugate bases satisfy the same estimate. In particular there
is no lower bound required on \(\eta\).

Here are elementary geometric bounds used in the proof. On \([-1,1]\)
each branch has derivative of modulus between \(1/16\) and
\(1/(8\sqrt3)<1/12\). The derivative of the logarithm of its absolute
derivative has modulus at most \(1/12\). By summing along compositions,
\[
       e^{-1/11}\le |f_I'(x)|/h_I \le e^{1/11}\quad (|x|\le1).
\]
For a suffix of length \(k\) after a prefix \(J\), this implies
\[
       e^{-1/11}16^{-k}\le s_I/s_J\le e^{1/11}12^{-k}.           \tag{E2}
\]
The angular chord between \(U(x)\) and \(U(y)\) is at least
\(|x-y|/8\) by the imaginary parts, and at most \(|x-y|/\sqrt{63}\).
All directions in cell \(J\) are within \(s_J\) of \(u_J\).
All directions outside that cell are at distance at least
\(16s_J\) from \(u_J\). In fact at their first differing sign
the gap is at least \(\sqrt3\), while the prefix before that
sign has derivative bounded below by \(e^{-1/11}\) times its
value at zero. For a single step
\(h_J/h_{J^-}\le e^{1/11}/(16\sqrt{7/8})\); hence the gap divided
by \(s_J\) is at least
\(\sqrt3\cdot16\sqrt{7/8}\,e^{-2/11}/1.2>16\).
The same reasoning holds for descendant centers rather than leaves.
In particular the centers in one group have separation
\(\ge c_0\sigma\), and for any \(R\ge1\)
\[
           \nu\{|v-u_I|\le R\sigma\}\le C_0 R^\lambda m_I,
              \qquad \lambda=\log2/\log12<1 .                  \tag{E3}
\]
Indeed the ancestor \(k\) steps up has radius at least
\(c_1 12^k\sigma\), by (E2) and \(s_I\asymp\sigma\).
Choose \(k\) just large enough that any point outside the ancestor
is farther than \(R\sigma\) from \(u_I\). Its mass is \(2^k m_I\).
If there are too few ancestors, the total mass bound suffices.

## 2. A fixed-accuracy polynomial with a local bound

We first show that for any \(c>0\) and sufficiently small \(e>0\)
one can obtain degree \(\le c 2^p\) polynomials \(b_I\) with
\[
 \begin{split}
   |b_I(v)-\mathbf1_I(v)|&\le e(1+|v-u_I|/\sigma)^{-4},\\
   |b_I(u)|+\sigma |b_I'(u)|&\le C_{c,e}(1+|u-u_I|/\sigma)^{-4}.
                                                               \tag{E4}
 \end{split}
\]
The first line is on the entire tree support, the second on the
**whole** circle. Enlarge \(p_0\) as needed.

Fix an integer \(k\ge1\) to be chosen later. For \(p\) large
enough every word in the group has at least \(k\) signs. Write
\(I=J\alpha\), \(|\alpha|=k\), and put \(s=s_J,\ \xi=u_J\).
Then \(c_2 12^k\le s/\sigma\le C_2 16^k\) by (E2).
First construct a polynomial \(L_I\) in \((u-\xi)/s\) on the
parent disk of radius \(s\), separating the desired \(k\) further
signs. For \(0<\rho<1/4\) it has degree at most
\[
     D=C\,2^k(k+\log(1/\rho))
\]
with rounding upward, error \(\le\rho\) on the directions in
\(J\), and on the full plane
\[
        |L_I(u)|+s |L_I'(u)|
           \le e^{C D}(1+|u-\xi|/s)^D .                         \tag{E5}
\]

To justify a bound independent of \(|J|\), write \(x(u)=4(u-u^{-1})/i\).
The holomorphic function \(P^{\circ |J|}(x(u))\) is bounded by
an absolute constant on \(|u-\xi|\le2s\). Indeed \(|u|\ge0.7\)
there, and the identity for \(x(u)-x(\xi)\) gives
\(|x(u)-x_J|\le4h_J\). While iterating \(P\), the central orbit
passes through the suffix centers, ending at zero. If \(J'\)
is the current nonempty suffix, let \(a\) be the distance from
its center divided by \(h_{J'}\). After one iteration
\[
 a_{\rm new}\le a(1+a h_{J'}/(2|x_{J'}|)).
\]
This follows from the quadratic formula and
\(h_{\text{next}}=16|x_{J'}|h_{J'}\).
Consequently \(1/a\) decreases by at most
\(h_{J'}/(2|x_{J'}|)\) at a step, with a zero distance treated
separately. The sum of these bounds over nonempty suffixes is
at most \(\sum_{i\ge1}12^{-i}/\sqrt3<1/10\). Starting from \(a\le4\)
proves the required bound.

Now use the sign products of Section 1 of the Cantor note with
\(n=O(k+\log(1/\rho))\), applied to this last holomorphic function.
They approximate the indicator of the suffix \(\alpha\) on the
directions in \(J\) within \(\rho/2\), and have norm at most
\(\exp(C 2^k(k+\log(1/\rho)))\) on the disk of radius \(2s\).
This follows from the same coefficient sum estimate for the
quadratic iterates. Taylor truncation about \(\xi\) to degree \(D\)
gives error \(\le\rho/2\) on radius \(s\) for a sufficiently large
absolute \(C\). Cauchy's bounds on the coefficients give (E5).

Next construct a cutoff polynomial. Put
\[
       m=\lfloor0.55/s\rfloor+1,\qquad
       K(u)=m^{-1}\sum_{a=0}^{m-1}(\bar\xi u)^a .
\]
For \(|u|=1\) within distance \(s\) of \(\xi\) we have
\(|1-K|\le0.275\) by telescoping. At distance \(t\ge16s\),
\(|K|\le2/(m t)\le(2/0.55)s/t\le0.23\).
There exists a **fixed** polynomial \(Q\) with \(Q(0)=0\),
\(|Q|\le1/100\) on \(|v|\le0.32\), and
\(|Q-1|\le1/100\) on \(|v-1|\le0.32\).
For example use Runge polynomial approximation on the two disjoint
closed disks, whose complement is connected, to smaller tolerance
and subtract the value at zero. Thus \(q=Q(K)\) is within \(1/100\)
of one on the near arc. At \(t\ge16s\) Schwarz's lemma gives
\(|q|\le (1/100)\,(2/(0.55\cdot0.32))s/t\).
We also have \(|q|+s|q'|\le C\) on the circle, by finite degree
of \(Q\) and direct differentiation.

For \(b\) near 0 or 1 use the polynomial
\[
   D_n(b)=\sum_{a=n}^{2n-1}{2n-1\choose a}
                       b^a(1-b)^{2n-1-a}.
\]
It satisfies \(1-D_n(b)=D_n(1-b)\),
\(|D_n(b)|\le(5|b|)^n\) for \(|b|\le1/100\),
and \(|D_n'(b)|\le C n\,5^n |b|^{n-1}\) there
(by differentiation, or cancellation of adjacent terms).
In particular on the far arc
\(|D_n(q)|\le(0.6s/t)^n\), and
\(s|(D_n(q))'|\le C n (0.6s/t)^{n-1}\).
On the near arc the departure from one is at most \(0.05^n\).

Take \(b_I=L_I D_n(q)\), with \(n\) an integer sufficiently large
multiple of \(D+\log(1/\rho)+1\). On the near arc at tree points
the error is \(\le3\rho\). On the far arc the product and its
\(s\)-scaled derivative are bounded by \(\rho(1+t/s)^{-5}\)
using (E5) and \(t/s\ge16\). On the intervening arc there are
no directions of the support, and the product and scaled derivative
have a finite bound depending only on \(D,n\). Since
\(|u_I-\xi|\le s\), one can take
\(\rho=c_3 e\,16^{-5k}\) with sufficiently small fixed \(c_3\)
to obtain both bounds of (E4). On the circle the second bound
may have a constant depending on \(k,e\), as \(s/\sigma\)
is bounded by \(C_2 16^k\).
The degree used is at most
\[
     C' 2^k(k+\log(1/e)+1)/s
          \ \le\ C'' (2/12)^k(k+\log(1/e)+1) 2^p.
\]
Choose \(k\) large enough for the desired \(c\), then \(p_0\).
This proves (E4).

## 3. Increasing accuracy and smoothing

For each \(l\ge0\) apply \(D_n\) to \(b_I\) from (E4), where
\(n=1+\lfloor\log(1+l)\rfloor\). Its degree factor \(2n-1\)
is \(\le C_*2^l\); start (E4) with \(c/C_*\).
By choosing \(e\) sufficiently small in terms of \(\tau\), the
result has bounds
\[
 \begin{split}
 |b_{I,l}(v)-\mathbf1_I(v)|&\le
          c_4\tau(1+l)^{-2}(1+|v-u_I|/\sigma)^{-4},\\
 |b_{I,l}(u)|+\sigma|b_{I,l}'(u)|&\le
             C(1+l)^A(1+|u-u_I|/\sigma)^{-4}.                  \tag{E6}
 \end{split}
\]
For the first use \((5e)^n\) and take \(5e\) much smaller than
\(\exp(-2)\). The second follows since the polynomial and derivative
on a fixed bounded set grow at most exponentially in \(n\), with
a factor \(|b_I|\) in the polynomial bound since \(D_n(0)=0\).
The constant \(c_4\) can be chosen arbitrarily small and fixed.

For clarity set \(k_I(u)=(1+|u-u_I|/\sigma)^{-4}\).
By separation, \(\sum_I k_I(u)\le C\) everywhere on the circle.
By (E3), both \(\int k_I(v)d\nu(v)\) and
\(\int(1+|v-u_I|/\sigma)^{-2}d\nu(v)\) are at most \(C m_I\).
Hence the first line in (E6) gives the first error of (E1)
by weighted Cauchy–Schwarz in the sum and then integration,
taking \(c_4\) small enough.

For the change from \(v\) to \(u\), put \(D=C(1+l)^A\).
On \(|u-v|\le\sigma\), the derivative bound in (E6) gives
\[
 |b_{I,l}(u)-b_{I,l}(v)|\le
                   C D\, k_I(v)|u-v|/\sigma .
\]
Use an arc between the points; distances there change by \(O(\sigma)\).
For the conditional Poisson law,
\(\int_{|u-v|\le\sigma}|u-v|^2/\sigma^2\,P_{rv}dm\le C\eta/\sigma\)
and the probability of the complementary event is \(\le C\eta/\sigma\).
These follow from \(P_{rv}(u)\le C\eta/(\eta^2+|u-v|^2)\).
Thus the near error and the far term evaluated at \(v\) cost at most
\(C D^2(\eta/\sigma)\sum m_I |x_I'|^2\) in squared norm.
On the far event for the term at \(u\) use
\[
  \int_{|u-v|>\sigma} k_I(u) P_{rv}(u)dm(u)
             \le C(\eta/\sigma)(1+|v-u_I|/\sigma)^{-2}.
\]
Indeed at distances \(|v-u_I|\ge 2\sigma\) split at half that
distance from \(v\). On the closer part \(k_I(u)\le C k_I(v)\);
on the farther part use the kernel bound and \(\int k_I dm\le C\sigma\).
At smaller distances use the tail probability. Weighted
Cauchy–Schwarz and (E3) give the same cost. Taking square roots
proves (E1). No norm estimate for the interpolating polynomials
outside the circle has been used.
