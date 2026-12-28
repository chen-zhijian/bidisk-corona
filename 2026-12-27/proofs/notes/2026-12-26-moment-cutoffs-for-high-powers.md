# A high power approximated at its local mass scale by analytic polynomials

26 December 2026. Working proof. Write \(\mathcal P_z\) for
the probabilities on the distinguished boundary annihilating
\(z\mathcal A\), with \(\mathcal A=A(\mathbb D^2)\).
They have first marginal \(m\), normalized Haar, and analytic
conditional moments \(a_j(z)=\int w^j\,d\nu_z(w)\), \(j\ge0\).
Let \(p_n(z,w)\) be the conditional mass of the half-open
cell containing \(w\) in a grid of \(n\) equal arcs.
The origin of the grid can vary measurably with \(z\).

## 1. The cutoff

For every \(n\ge1,\ M>0\), there is a polynomial \(h\) in
\(w\), degree \(\le n\), with bounded analytic coefficients
of \(z\), such that
\[
 \begin{split}
 \|h\|_\infty&\le1,\qquad
    \int |h(z,w)|^2dm(w)\le(1+M)^{-1}\quad\text{a.e. }z,\\
 |w^n-h(z,w)|^2&\le
             \frac{CM}{M+n p_n(z,w)}\quad\text{for all }w
                   \text{ on each good fiber}.                 \tag{HC1}
 \end{split}
\]
This conclusion needs neither an upper tail bound nor any
choice of roots. In the last inequality one can use instead
the mass of the whole arc of radius \(2\pi/n\) around \(w\).

In an independent disk variable \(v\), use
\[
 H(z,v)=1+2\sum_{k\ge1}a_k(z)v^k,\qquad
        B=H/(H+M),\qquad C_0=M/(H+M).
\]
On boundary \(z\) the real part of \(H\) is the Poisson
integral of the reflected fiber measure. Inside use Poisson
integration in \(z\). In particular \(B,C_0\) are bounded
analytic, \(|B|^2\le\Re B\), \(|C_0|^2\le\Re C_0\).
At \(v=0\), \(B=1/(1+M)\). Take \(A\) to be the Fejér
mean of order \(n\) (degree \(n-1\)) of \(B(z,\bar w)\)
in \(w\) and put \(h=w^n A\). This proves the degree,
analyticity and the first two bounds of (HC1).
The Fejér kernel is at most an absolute constant times
\(P_{1-1/n}\), by its two elementary bounds \(n\) and
\(C/(n t^2)\) at angle \(t\in[-\pi,\pi]\). Hence
\[
    |1-A(z,w)|^2\le C\,\Re C_0(z,(1-1/n)\bar w)
      \le \frac{CM}{M+\Re H(z,(1-1/n)\bar w)}.
\]
The Poisson kernel on the displayed arc is at least \(cn\).
The proof uses ordinary Haar boundary values of \(B,C_0\)
only inside the convolution. It does not substitute those
boundary values on a possibly singular fiber.

## 2. An implication for a weight family

Use the estimate (TR1) of
[Transfer between root scales](2026-12-26-transfer-between-root-scales.md).
Let \((\nu,\alpha)\) have it, with \(\nu\in\mathcal P_z\),
and let \(n\) be a positive integer attached to each pair.
Suppose
\[
       \lim_{c\downarrow0}\sup
          \Pr_\nu\{\alpha n p_n<c\}=0 .                        \tag{HC2}
\]
Then for every \(\varepsilon>0\) and the rows of (TR1),
there is a common budget for
\[
           \|w^n-FY\|_{L^2(\nu)}\le\varepsilon .                \tag{HC3}
\]
Indeed use (HC1) with \(M=\beta/\alpha\). Its error squared
in the given law is at most \(C(\Pr\{\alpha n p_n<c\}+
\beta/c)\), while the total second plus fourth product
moment is at most \(2\alpha/\beta\). Choose \(c\), then
\(\beta\), then invoke (TR1). The same proof works on a
sequence with a limit superior in (HC2), ignoring finitely
many terms at each tolerance. For the discarded pairs (TR1)
applies directly to the powers, by increasing the energy
coefficient using the minimum of their finitely many
positive parameters.

In particular under (TR7) or (TR8) with parameter
\(\alpha\), (HC2) suffices for (HC3) with no prescribed
root sets. The latter holds e.g. when all but a uniformly
small part of each law (in integrated mass) fits in
\(C_\eta\alpha n\) cells per fiber. Indeed within those
cells the mass with \(\alpha n p_n<c\) is at most
\(C_\eta c\) after integration, and one lets \(\eta\)
decrease. An integrated bound on the number of cells
suffices as well. The same applies to centers with uniformly
tight angular errors at scale \(n\).

For a semigroup test (3), this uses the analytic moments
of the curve measure itself. On that curve one obtains
a column in the semigroup algebra by approximation with
slack. The high-power statement concerns \(w^n\), not
the constant one. Removing that power for free would
incorrectly drop the low degrees of the problem.

## 3. Pointwise obstruction from a singular test

Here is a useful quantitative version when the tail at
the last scale is given. For \(\nu\) and \(F\) obeying
(TR7) or (TR8) uniformly with parameter \(\alpha\), let
\(x\) be a unit vector of its analytic \(L^2\) space,
and \(\|M_F^*x\|\to0\) over a sequence. For arbitrary
analytic multipliers \(b\) of norm at most one,
\[
 \limsup\left|\langle w^n b,x\rangle_\nu\right|
  \le C\lim_{c\downarrow0}\limsup
       \Pr_\nu\{\alpha n p_n<c\}^{1/2}.                         \tag{HC4}
\]
To see this, approximate the cutoff with fixed
\(\beta,c>0\) as above, multiply the approximating column
by \(b\), and take the limit along the sequence before
removing the error, \(\beta\), and finally \(c\).
One may take the supremum over \(b\) before the upper
limit. In particular, a fixed positive pairing with
this power and a bounded multiplier forces a positive
fraction of the law to have arbitrarily low scaled
cell mass along subsequences. The conditional law
hypothesis is on the actual measuring probability,
not on a different law with the same support.
