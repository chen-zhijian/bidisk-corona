# Averaging frequency boundaries in corona division

26 December 2026. A working proof using
[the separated rectangle argument](2026-12-26-separated-frequency-rectangles.md)
and [(11) in the live supplement](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
as inputs. The exponent strictly below one in that unconditional
estimate is enough. Neither endpoint hypothesis is imposed.

## 1. A sufficient condition with no large gap

Use \(A=A(\mathbb D^2)\). Consider a length-\(m\) chain of rows
(here length refers to row size), with arbitrarily many steps
\[
 F_t=F_0+\sum_{s=1}^t D_s,\quad F_0\text{ constant},\quad
 F=F_n,\qquad \delta\le |F_t|\le b\quad(0\le t\le n)
                                                               \tag{AV1}
\]
on the closed bidisk. Let \(U_t,V_t\ge1\) be positive integers,
nondecreasing including \(t=0\). Suppose for fixed constants
\(0<c\le1,\ \lambda>1,\ C\ge1\) we have
\[
 \begin{gathered}
 {\rm supp}\,\widehat D_t\subset
   [c U_{t-1},U_t]\times[c V_{t-1},V_t],\\
     U_t/U_s,\ V_t/V_s\ \ge C^{-1}\lambda^{t-s},
     \qquad
     \min(U_t/U_s,V_t/V_s)\le C^{1+t-s}\quad(0\le s<t\le n).
                                                               \tag{AV2}
 \end{gathered}
\]
The last condition controls the cost of crossing a group of
steps. It does not demand an upper bound in each coordinate.

For a probability \(\sigma\) on the torus and closed
\(A\)-invariant \(H\subset L^2(\sigma)\), write
\(P_H(M)\) for projection onto \(H\ominus MH\) for a monomial
\(M\), and put \(H'=\overline{H^\perp}\), where the bar denotes
complex conjugation. Use \(M_t=z^{U_t}w^{V_t}\). The square
hypothesis for the test \((\sigma,H)\) is
\[
 \sum_{t=1}^n\big\| D_t P_E(M_t) x\big\|_{2}^2
            \le L\|x\|_2^2,\qquad x\in E,\quad E=H,H'.         \tag{AV3}
\]
Norms on rows are Euclidean. Under (AV1)–(AV3) multiplication
by \(F\) maps \(H^m\) onto \(H\), with right inverse of norm
bounded solely in terms of \(m,\delta,b,c,C,\lambda,L\).
The choice of chain can depend on the test. If the hypotheses
hold with common constants for all \(\sigma\) with \(H\) the
analytic closure, there is an **algebra inverse** with the same
type of uniform bound. Also, (AV3) can be replaced for this last
conclusion by the pointwise condition
\[
                  \sup_{\mathbb T^2}\sum_{t=1}^n|D_t|^2\le L . \tag{AV4}
\]
We do not assume a bound for the pointwise sum of \(|D_t|\).

## 2. Cost of one grouping and the boundary column

Take a large integer \(J\) and choose \(h\) uniformly among
\(0,\ldots,J-1\). End groups at every \(t\) with
\(0<t<n,\ t\equiv h\pmod J\), and also at \(n\). Each group
has at most \(J\) steps. Denote a group by \((k,l]\) and put
\[
     p_k=\lceil c U_k\rceil,\quad q_k=\lceil c V_k\rceil,\quad
                  L_k=z^{p_k}w^{q_k}.
\]
Then for fixed \(0<\gamma<1\) supplied by (11) at gap
\(\delta/b\), one can solve
\[
             F_l Y_{kl}=L_k,\qquad
           \|Y_{kl}\|_\infty\le B_J=C_1(1+J)^\gamma.          \tag{AV5}
\]
Indeed use the coordinate with ratio at most \(C^{1+l-k}\),
say \(z\). Apply (11) to \(F_l/b\) with lower power \(p_k\)
and upper power \(d=2 U_l\). For fixed residual allowance this
costs \(O((1+J)^\gamma)\) by (AV2). The upper residual is
\(z^d\) times a bounded function. Solve for \(z^d\) at bounded
cost by [(V1)](2026-12-26-frequency-variation.md) and polynomial
differentiation in \(z\). Add the two columns with the required
coefficient, restore \(b\), and multiply by \(w^{q_k}\). This
uses the finite upper bound for the slice residual from the disk
theorem. The \(w\) case is symmetric. In fact one may replace
the ratio upper bound by the supply of (AV5) with any
\(B_J=o(J)\) independent of \(h,n\) and the data.

Write \(Z_{kl}=Y_{kl}/L_k\) near the torus. On the torus use
the selection (FRa5) at each group endpoint, starting at the
minimal column \(c_0\) for \(F_0\):
\[
          c_l=\mathcal U(F_k,c_k,F_l-F_k,Z_{kl}).
\]
Use radius parameter \(M=C_{\delta,b}(1+2B_J)\).
The proof of (FRa5) is unchanged on row norms in \([\delta,b]\)
by changing the constants. The columns obey \(F_l c_l=1\)
and \(|c_l|\le C_2 M\). We shall work with the normalized
columns \(a_t=c_t/M\). For \(k<t<l\) define the intermediate
values by the very same expression
\[
        a_t=M^{-1}\mathcal U(F_k,M a_k,F_t-F_k,Z_{kl}).        \tag{AV6}
\]
This agrees at both ends. No inverse identity for \(F_t\) at
the intermediate points is needed or asserted. In particular
we do not divide by a pairing of \(Z_{kl}\) with \(F_t\).

Here are the uniformity details for this use of (FRa5). With
\(f=F_k,\ p=f^*/s,\ s=ff^*,\ v_0=a_k-p/M,\ d=F_t-F_k\),
the formula for the normalized increment is
\[
 \begin{split}
 a_t-a_k={}&-(dp)p/M+(dp)^2 Z_{kl}/M+(b_0+k_0-1)v_0\\
      &+(b_0+k_0)\{(dp)v_0-(d v_0)p\},\\
 b_0={}&1+d f^*/(1+s),\qquad
 k_0=d v_0/(M s^2(1+s)).                                   \tag{AV7}
 \end{split}
\]
This uses only \(f a_k=1/M\). All rational coefficients are
uniform on bounded sets separated from the two poles in \(s\).
In particular Lipschitz constants for bounded normalized inputs
may be taken independent of \(J\). The products of an entry of
\(d\) with \(Z_{kl}/M\) are analytic and uniformly bounded,
since \(L_k\) divides \(d\).

## 3. Annuli for the fine steps

For a sufficiently small fixed \(\eta>0\), use
\(\Omega_t=\{e^{-\eta/U_t}\le |z|\le1,\
e^{-\eta/V_t}\le |w|\le1\}\). Continue the formulas using
\(F_s^\sharp(z,w)=F_s(1/\bar z,1/\bar w)^*\) instead of
\(F_s^*\), including for \(s=t\) wherever needed. On
\(\Omega_t\) all the normalized histories through \(t\) and
the rational denominators inverted in them are bounded by a
common constant independent of \(J,n,h\) for \(J\) large enough.

Indeed at any point of \(\Omega_t\) and \(s\le t\) the error in
the adjoint is bounded by
\[
                 C_3 \eta\lambda^{s-t}
\]
by reversal and polynomial derivative bounds as in (FRa3).
All denominators stay separated from zero by (AV1).
Each \(Z_{kl}\) used through \(t\) has norm at most
\(e^{2\eta} B_J\le 2 B_J\) there, including the one used in
the possibly unfinished group. The genuine-adjoint recurrence
has bounded normalized values by the ball estimate at group
ends and by (AV7) at intermediate points. The holomorphic
modification has the algebraic inverse identities at group ends.
Through completed groups its error satisfies
\[
              e_l\le A_0 e_k + A_0\eta\lambda^{k-t}
\]
as long as the error is at most one, by (AV7). The same holds
at an intermediate point with index \(l\) replaced by that point.
The initial error is zero and the perturbation for starting
index zero is zero. Successive positive starting indices
are spaced by \(J\). Thus by taking \(\lambda^J>2A_0\)
and then \(\eta\) sufficiently small, geometric summation proves
the bounds inductively even for a short first or final group.
The intermediate values are never iterated within a group.
This accounts for the spacing needed in the collar argument.

Write the group-end increment by (AV7) as
\[
     a_l-a_k=\sum_\nu (F_l-F_k)_{j(\nu)}\,
               W_{kl,\nu}\, H_\nu(F_k,F_k^\sharp,a_k).         \tag{AV8}
\]
The factors \(W\) are uniformly bounded analytic products as
in (FRa7), now with \(Z_{kl}/M\). The \(H_\nu\) may include
powers of \(1/M\). Telescope each \(H_\nu\) over **all** fine
indices \(t\le k\), using (AV6) between group ends. Its
difference at \(t\) is a fixed sum of entries of \(D_t\)
or \(D_t^\sharp\) times uniformly bounded holomorphic functions
on the interior of \(\Omega_t\), continuous to the boundary.
For the only new point here, subtract (AV7) at \(t\) and
\(t-1\) within their common group, using the formula with
\(d=0\) if \(t-1\) is its starting point. Even the difference
of the two terms quadratic in \(d\) and containing \(Z/M\)
has the factor \(D_t\), with remaining factors bounded on
\(\Omega_t\). All rational differences use the denominators at
the two endpoints. They are uniformly bounded for the reasons
just given.

## 4. Counting boundaries

Split the explicit first increment in (AV8) into \(D_r\) for
\(k<r\le l\). The constant-history terms are analytic. Modulo
these terms \(a_n\) is a sum of
\[
            D_{r,j}\,D_{t,i}^{\pm}\,W_{kl,\nu}\,\Psi ,
                    \qquad 1\le t<r\le n .                   \tag{AV9}
\]
Here \(D_{t,i}^{\pm}\) denotes an entry or its conjugate,
\(\Psi\) is uniformly bounded on \(\Omega_t\) with the
holomorphy and continuity already stated, and the multiplicity
per pair is uniformly bounded. Crucially, **\(t\) and \(r\)
belong to distinct groups**. Denote the indicator of this event
by \(I_h(t,r)\). Its average over \(h\) is at most
\((r-t)/J\).

Apply the one-sided expansion (FRa9) to each \(\Psi\), with
\(U_t,V_t\) and levels \(a\ge0\), obtaining norm bounds
\(C_4 e^{-\kappa 2^a}\). Put \(Q_{t,a}=M_t^{4\cdot 2^a}\).
Then each term \(T\) in (AV9) at level \(a\) has \(Q_{t,a}T\)
analytic. Also \(T\) is analytic whenever both lower exponents
\(c U_{r-1}, c V_{r-1}\) cover the negative frequencies of
the other factors. Thus terms matter only when
\[
            1\le d=r-t\le C_5(1+a)                           \tag{AV10}
\]
by the lower growth in (AV2).

For \(E=H,H'\) we have
\[
 \sum_{t:\ t+d\le n}\| D_{t+d}P_E(Q_{t,a})x\|^2
              \le C_6 (L+1+a+d)\|x\|^2,\quad d\ge0 .          \tag{AV11}
\]
Indeed \(P_E(M_{t+d})\) and \(P_E(Q_{t,a})\) both lie between
\(P_E(M_t)\) and \(P_E(M_{t+d+\lceil C_7(1+a)\rceil})\), the
latter replaced by identity when the index is above \(n\).
Take \(C_7\) sufficiently large by (AV2). Their difference
is supported on the intervening orthogonal increments, which
overlap at most \(O(1+a+d)\) times. Use \(\|D_s\|_\infty\le2b\)
on this difference and (AV3) for \(P_E(M_{t+d})\).

Let \(x\in H,\ y\in H^\perp\) be unit vectors. As in Section 7
of the rectangle proof,
\[
 |\langle T x,y\rangle|\le C_8 e^{-\kappa2^a}
       \|D_r P_H(Q_{t,a})x\|_2\,
       \|D_t P_{H'}(Q_{t,a})\bar y\|_2 .
\]
Although the terms change with the grouping, **the bound on
the right does not**. Thus on averaging the normalized columns
over \(h\), the bound for the contribution of \((t,r)\) gains
the factor \(d/J\). Apply Cauchy-Schwarz in \(t\) with (AV11)
for \(d\) and \(0\). In each entry the whole bound is
\[
    \frac{C_9}{J}\sum_{a\ge0} e^{-\kappa2^a}
       \sum_{d=1}^{\lfloor C_5(1+a)\rfloor}
                     d(L+1+a+d)
                \le \frac{C_{10}(1+L)}{J}.                   \tag{AV12}
\]
Under (AV4) instead, test (AV9) pointwise, keeping the
same terms in (AV10) and discarding all analytic parts
before estimating. Use \(\sum_t |D_{t+d}||D_t|\le L\) at
each point. This gives (AV12) for the supremum norm modulo
the algebra directly, without any projections.

## 5. Conclusions and quantifiers

Let \(g\) be the average of the **unnormalized** final
columns \(c_n\). Then \(Fg=1\) on the torus, and
\(\|g\|_\infty\le C M\). By (AV12) its multiplication from
\(H\) to \((H^\perp)^m\) after projection has norm at most
\(C_{11}M(1+L)/J\). This tends uniformly to zero by (AV5).
Choose a single \(J\) making this less than \(1/(2b)\).
Project multiplication by \(g\) into \(H^m\). Its composition
on the left with multiplication by \(F\) is within \(1/2\)
of the identity on \(H\). Neumann inversion gives the
asserted bounded linear right inverse. This proves exact
weighted division on that test.

If all probabilities with analytic closure are covered, the
uniform bound on solving for the constant target implies an
algebra bound. In fact, if \(K\ge1\) is that uniform Hilbert
bound, then for each probability one has
\[
  \inf_{G\in A^m}\int \left(|1-FG|^2+(16 K^2)^{-1}|G|^2\right)
                    \,d\sigma\le 1/16 .
\]
Use analytic approximants to the Hilbert solution. The
weak-star compact convex probability set and the convex
continuous objective in \(G\) allow minimax, so one common
column makes the integrand less than \(1/4\) everywhere.
Divide by \(FG\) to obtain the uniform algebra inverse.
Alternatively under (AV4), use the supremum norm version of
(AV12) and division as in (FRa6).

The integer \(J\) depends on the displayed constants alone.
For fixed \(J\) all chains, all sizes of frequencies and all
probabilities satisfying (AV3) use the same budget. No
probability is averaged into another, and the gap assumption
is an assumption on the full bidisk at the indicated steps.
The failure of (AV3) for naive smooth cuts in general is
illustrated by [the two graphs](2026-12-26-smooth-cuts-on-graphs.md).
