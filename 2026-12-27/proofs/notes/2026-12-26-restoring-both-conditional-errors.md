# Restoring both conditional errors

26 December 2026. An unconditional result at the **same
parent**, extending
[One-coordinate correction](2026-12-26-converting-average-errors-to-conditional-bounds.md).
Write \(A=A(\mathbb D^2)\), \(\|F\|_\infty\le1\), with
Euclidean norms. No positive gap is required. Let \(\mu\)
be probabilities on the torus with both marginals Haar.
Use variation norm without a half. Assume along a sequence
\[
            D_F(\mu)=\sup_{\|G\|_\infty\le1}
                        \left|\int FG\,d\mu\right|=o(1)
                         \quad(G\in A^m).                        \tag{RCE1}
\]
For any fixed \(1\le r<\infty\) there are probabilities
\(\nu\) with both marginals **exactly** Haar and rows \(E\)
such that
\[
 \boxed{\begin{split}
   &\|\mu-\nu\|_{\rm TV}=o(1),\qquad
                      \int(F-E)G\,d\nu=0\quad(G\in A^m),\\
   &\|E\|_{L^\infty(\nu)}\le C,\qquad
       \max\left\{\operatorname*{ess\,sup}_z
                    \|E\|_{L^r(\nu_z)},
           \operatorname*{ess\,sup}_w\|E\|_{L^r(\nu^w)}\right\}
                                                        =o(1).
 \end{split}}                                                    \tag{RCE2}
\]
Here \(\nu_z,\nu^w\) are conditional probabilities. One
sequence works for all fixed finite \(r\). If the input
laws have densities, the new ones can be taken with
strictly positive trigonometric polynomial densities.
For singular inputs no such variation approximation by
densities is asserted.

## 1. Scalar cutoffs with two prescribed small sets

By Hahn–Banach extension and measure representation,
\[
           F\,d\mu=d\xi+d\lambda,\qquad
     \xi\perp A^m,\quad \|\lambda\|_{\rm TV}=D_F(\mu).
\]
The annihilation is bilinear. Put \(\tau=|\lambda|\),
with marginals \(\tau_z,\tau_w\), both of vanishing total
mass. We use cutoffs in the following form, where
\(0<t<1/10\) is fixed and limits in the construction
are taken before decreasing \(t\).

For any sets \(Z\) of first-coordinate Haar measure
\(o(1)\), there is an analytic function \(A_1\) bounded
by two, with boundary values and a measurable
\(0\le a_1\le1\) such that
\[
 \begin{gathered}
  |A_1-a_1|\le C t\quad(m\text{-a.e.}),\qquad
  a_1\le C t\ \text{on }Z,\qquad |A_1|\tau_z\le C t\,m,\\
                 A_1(0)\to1,\qquad \int(1-a_1)dm\to0.           \tag{RCE3}
 \end{gathered}
\]
Values used against \(\tau_z\) are limits along a sequence
of radii, also valid for Haar. There is an identical
construction \(B_1,b_1\) for the second circle and its
chosen set.

For details let \(\alpha=t^{-1}(\tau_z+\mathbf1_Z m)\),
and in the open disk let
\[
       H(u)=\int\frac{\zeta+u}{\zeta-u}d\alpha(\zeta),
       \qquad O=(1+H)^{-1},\qquad
       A_1=\frac{-\log(1-(1-e^{-1/t})O)}{1/t}.
\]
Use the branch real on positive arguments. We have
\(|O|\le1,\ O(0)\to1\). As a function of \(O\) the last
expression has norm at most two, vanishes at zero,
has real part between \(-t\log2\) and 1 and imaginary
part bounded by \(\pi t/2\). In particular
\(|A_1|\le2|O|\). Clip \(\Re A_1\) to obtain \(a_1\).
Since \(A_1(0)\to1\) for fixed \(t\), the bounded analytic
functions tend to one in boundary second norm here.
For example \(O\) has that property by contraction and
its value at zero, then use continuity of the fixed
function of \(O\). This gives the integral conclusion.

We justify the radial convention also for singular
\(\lambda\). On the circle \(|O(r\zeta)|\le(1+P_r\alpha(\zeta))^{-1}\)
with the usual Poisson convolution. Along a subsequence
of radii tending to one, \(O(r\cdot)\) has its ordinary
Hardy boundary values Haar-a.e., and the Poisson integral
of the absolutely continuous part converges there to its
density, by second and first norm convergence respectively.
On the singular part the displayed upper bound tends to
zero in first mean for that singular measure. Indeed
take a compact Haar-null set carrying all but an arbitrarily
small part of the singular mass. Partition into arcs of
length comparable to \(1-r\). On each arc \(I\) meeting
the compact set, \(P_r\alpha\ge c\alpha(I)/(1-r)\), so the
integral there against the singular part is at most
\(C(1-r)\). The total length of all such arcs tends to
zero. On the omitted part use the bound one. A further
subsequence therefore gives zero singular-a.e. This
proves (RCE3) including the stated measure domination.
Any fixed finite list of cutoffs can share the radii.
In particular their products with analytic tests can
be integrated by bounded convergence against \(\xi\),
since \(|\xi|\le\mu+\tau\).

## 2. Averaging successive enlargements

Choose \(J\) with \(1/J\le t\), fixed for now. Begin with
\(Z_0=W_0=\varnothing\). At step \(j\) choose
\(A_j,a_j\) and \(B_j,b_j\) as in (RCE3), using \(Z_{j-1}\)
and \(W_{j-1}\). Form the increasing sets
\[
 \begin{split}
  Z_j&=Z_{j-1}\cup
      \{z:\ \mathbb E_\mu[1-b_j(w)\mid z]>t\},\\
  W_j&=W_{j-1}\cup
      \{w:\ \mathbb E_\mu[1-a_j(z)\mid w]>t\}.
 \end{split}                                                      \tag{RCE4}
\]
They have Haar measure \(o(1)\) for each fixed \(j\) by
(RCE3), the marginal assumptions and Markov's inequality.
Write
\[
  D=J^{-1}\sum_j A_j B_j,\qquad d=J^{-1}\sum_j a_j b_j,\qquad
  f(z)=J^{-1}\sum_j(1-a_j(z)),\quad g(w)=J^{-1}\sum_j(1-b_j(w)).
\]
We have \(|D-d|\le Ct\) Haar-a.e. in each coordinate
off the fixed exceptional null sets, hence also
\(\mu\)-a.e. Moreover \(|D|\tau\) has both marginal
measures bounded by \(Ct\,m\) by (RCE3).
Most importantly,
\[
   1-Ct\le \mathbb E_\mu[d\mid z]+f(z)\le1,\qquad
   1-Ct\le \mathbb E_\mu[d\mid w]+g(w)\le1.                      \tag{RCE5}
\]
For the first, the deficit is the average of
\(a_j(z)\mathbb E_\mu[1-b_j\mid z]\). If \(z\in Z_{j-1}\)
the first factor is at most \(Ct\). Outside \(Z_j\) the
second is at most \(t\). Only one index can have
\(z\in Z_j\setminus Z_{j-1}\). The other direction is
identical. This estimate does not require a mixing
assumption on \(\mu\), even on the exceptional sets.

## 3. Completing both marginals

Define algebra-annihilating scalar densities on the
respective circles by
\[
       L_z(z)=J^{-1}\sum_j(A_j(0)-A_j(z)),\qquad
       L_w(w)=J^{-1}\sum_j(B_j(0)-B_j(w)).
\]
They are boundary values of bounded analytic functions
vanishing at zero, and differ from \(f,g\) respectively
by at most \(Ct\) for all sufficiently late tests.
Also \(\int(f+g)dm_2=o(1)\) at fixed \(t\). Take
\[
 \begin{split}
     \nu_0&=(d+t)\mu+(f+g+t)m_2+|D|\tau,\\
     \chi&=D\xi+(L_z+L_w)F\,m_2.
 \end{split}
\]
The row \(\chi\) annihilates the algebra by the radial
convention in Section 1 and the zero constants. Both
marginals of \(\nu_0\) lie between \((1-Ct)m\) and
\((1+Ct)m\) by (RCE5). Choose \(B=1+C_1t\) above both
upper bounds. Complete them to \(B m\) by adding the
product of the two positive deficiencies divided by
their common mass, or zero for zero mass. Call this
measure \(\omega\) and put \(\tilde\nu=\nu_0+\omega\).
Each marginal of \(\omega\) is bounded by \(Ct\,m\).

As measures,
\[
            |F\tilde\nu-\chi|
               \le Ct(\mu+m_2)+|D|\tau+\omega
               \le C\tilde\nu .                                 \tag{RCE6}
\]
The first bound has both marginals at most \(Ct\,m\).
Thus for \(\nu=\tilde\nu/B,\ E=d(F\tilde\nu-\chi)/d\tilde\nu\)
the two conditional first norms are \(O(t)\) and the
conditional \(r\) norms are at most \(C t^{1/r}\)
by the uniform bound in (RCE6). Finally
\(\|\nu-\mu\|_{\rm TV}=O(t)+o(1)\) since
\(\int(1-d)d\mu\le\int(f+g)dm_2=o(1)\).
Send \(t\) down on a slow diagonal. This proves (RCE2).

If \(\mu\) has a density, first smooth \(\mu,\xi,\lambda\)
with a common positive trigonometric approximate identity.
The extra difference between \(F\) at the two rotation
points tends to zero in first norm for the individual
test by uniform continuity, and the change of \(\mu\)
is arbitrarily small in variation with marginals fixed.
Thus we can start with densities for all measures,
including \(\lambda\). Then the completed law has a
density too. Smooth \(\nu,(F-E)\nu\) once more in the
same way. The resulting density may be made strictly
positive polynomial with both marginals exactly one.
Conditional Jensen preserves the conditional first norm
bound up to a vanishing addition, since each input
marginal is Haar and the change of the parent under the
random rotation is bounded by its uniform modulus in
both coordinates. The pointwise error remains bounded
by \(C+2\). This proves the regular version.

In particular the independently restarted measures
of (ITR6) satisfy (RCE1). They have densities, since
conditioning on any one box gives either product Poisson
smoothing, smoothing in one coordinate with the other
absolutely continuous, or a restriction of the original
regular law. Thus they can be perturbed in variation to
regular simultaneous tests (19) for the same row.
No assertion is made for \(r=\infty\) in the vanishing
conditional bound.

## 4. A rate

For \(0<\epsilon=D_F(\mu)\) sufficiently small the construction
can be taken with variation \(O((\log(1/\epsilon))^{-1/2})\)
and both conditional \(r\) bounds
\(C(\log(1/\epsilon))^{-1/(2r)}\), with an absolute constant.
Indeed if \(s=\tau_z(\mathbb T)+m(Z)\) in (RCE3), then
\[
 \int(1-a_1)dm\le 1-A_1(0)
    =t\log\frac{1+e^{1/t}s/t}{1+s/t}
    \le e^{1/t}s .
\]
Use the same estimate on the opposite circle. For
\(s_j=2\epsilon+m(Z_j)+m(W_j)\) equation (RCE4) gives
\(s_j\le(1+e^{1/t}/t)s_{j-1}\). Take \(J=\lceil1/t\rceil\).
All mean losses including \(1-A_j(0),1-B_j(0)\) are at
most \(2\epsilon\exp(C/t^2)\). Taking
\(t=C_2/\sqrt{\log(1/\epsilon)}\) with a sufficiently
large absolute \(C_2\) makes this at most \(2\sqrt\epsilon\).
The stated bounds follow from Section 3. For density
regularization allow the initial first norm \(2\epsilon\)
and arbitrarily small final smoothing losses. At zero
error the unchanged law with \(E=0\) suffices without
regularization.
