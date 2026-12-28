# Narrow peaks and large degree

26 December 2026. Working proof. This gives converses to proposed
extensions of [(PR7)](2026-12-26-polynomial-relations-on-grouped-variables.md).
It also locates all of the difficulty of the approximation test in
concentrated laws. There is no assumption on the Fourier degree
of the optimizing columns.

Use normalized Haar measure \(m_2\), the closed bidisk algebra \(A\),
\(F\in A^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk,
and
\[
 b_K(F,\nu)=\inf_{\|G\|_{L^2(\nu)}\le K,\ G\in A^m}
                    \|1-FG\|_{L^2(\nu)},\quad 0<K<\infty .
\]
The same value is obtained in the analytic Hilbert closure, by
leaving slack and then approximating. All suprema below can be
taken for each **fixed** row first.

## 1. Oscillations invisible to every bounded-budget analytic column in the limit

Suppose \(\sigma_n\) are probabilities whose nonconstant Fourier
support lies in
\[
 \{(a,b): a\ge h_n,\ b\le-h_n\}
 \ \cup\ \{(a,b):a\le-h_n,\ b\ge h_n\},\qquad h_n\longrightarrow\infty.
                                                                  \tag{NP1}
\]
For any continuous \(p>0\) of integral one let \(c_n=(\int p\,d\sigma_n)^{-1}\).
Then
\[
     b_K(F,c_np\sigma_n)\longrightarrow b_K(F,p\,dm_2).
                                                                  \tag{NP2}
\]
Indeed \(\sigma_n\rightharpoonup m_2\), \(c_n\to1\), and the upper
limit follows using a fixed column with slack. For the lower limit,
choose near minimizers \(G_n\) along a subsequence realizing the
lower limit. Put \(\nu_n=c_n p\sigma_n\). The vector measures
\(G_n\nu_n\) have total variations at most \(K\). After passage to
a subsequence they have a weak limit. For any continuous vector
test \(\psi\) its pairing with that limit is bounded by
\(K\|\psi\|_{L^2(p\,dm_2)}\), by Cauchy-Schwarz and weak convergence.
Thus the limit is \(g p\,dm_2\) with \(\|g\|_{L^2(p\,dm_2)}\le K\).
The same argument applied to \((1-FG_n)\nu_n\) gives
\[
   \|1-Fg\|_{L^2(p\,dm_2)}
             \le\liminf_n\|1-FG_n\|_{L^2(\nu_n)}
\]
on that subsequence, because \(F\) is fixed and continuous.

For a fixed monomial \(u=z^a w^b\) with at least one negative
exponent, pair the measures against \(\overline u/p\) componentwise.
For \(h_n>\max(|a|,|b|)\),
\[
     \int \overline u\,G_n\,d\sigma_n=
                  \int\overline u\,G_n\,dm_2=0.
\]
Every frequency of \(\overline u G_n\) has both entries greater than
\(-h_n\) and at least one positive. Use uniform polynomial
approximation for each column separately. Passing to the limit
puts \(g\) in ordinary \(H^2\) since \(p\) is bounded below, and
hence in the analytic closure for \(p\,dm_2\). This proves (NP2).
No \(L^2(m_2)\) bound on \(G_n\) was used. If \(p\) is a
trigonometric polynomial of coordinate degrees less than \(h_n\),
then \(c_n=1\) and all analytic moments are exactly preserved,
in particular membership in \(\mathcal P_z\) when applicable.

The same limit holds if \(\nu_n\) is replaced by a probability
\(\nu_n'\) with density ratio in \([1-\alpha_n,1+\alpha_n]\)
relative to \(\nu_n\), \(\alpha_n\to0\). Indeed rescale a competitor
by \((1+\alpha_n)^{-1/2}\) in one direction, and by
\((1-\alpha_n)^{1/2}\) in the other. The residual changes by
\(O(\alpha_n)(1+K)\) in the target norm using \(|F|\le1\).

## 2. A family of monic denominators

Fix arbitrary integers \(\ell_n\to\infty\) with \(n-\ell_n\to\infty\).
The growth can be arbitrarily slow. Choose positive real-valued
trigonometric polynomials \(q_n\) of coordinate degrees at most
\(\ell_n\) converging uniformly to \(1/(2p)\), and choose
\(\epsilon_n>0\) tending to zero at any desired rate. Discard
initial indices so \(R_n=1-\epsilon_n q_n\) lies in \([1/2,1)\).
Write
\[
   v=(z\overline w)^n,\qquad
   V_n=\frac{1-R_n^2}{|1-vR_n|^2}
        =1+2\operatorname{Re}\sum_{j=1}^{\infty} v^jR_n^j .
                                                                  \tag{NP3}
\]
The series is absolutely uniformly convergent for each fixed \(n\).
Its \(j\)-th positive term has both coordinate magnitudes at
least \(j(n-\ell_n)\) and opposite signs. Thus \(\sigma_n=V_n\,dm_2\)
satisfies (NP1) with \(h_n=n-\ell_n\). Consider the analytic polynomial
\[
         P_n(z,w)=w^{n+\ell_n}-z^n w^{\ell_n}R_n(z,w).
                                                                  \tag{NP4}
\]
The second term is supported in the rectangle
\([n-\ell_n,n+\ell_n]\times[0,2\ell_n]\) and has supremum norm
strictly below one. Hence \(P_n\) is monic in \(w\), with all
roots in a strict subdisk uniformly for \(|z|\le1\) at each
individual \(n\), by Rouché's theorem on the unit circle and
compactness. On the torus,
\[
   |P_n|=|1-vR_n|,\qquad
       p(1-R_n^2)/\epsilon_n=p(2q_n-\epsilon_n q_n^2)\longrightarrow 1
\]
uniformly. Thus for the probability \(\mu_n\) proportional to
\(|P_n|^{-2}dm_2\), (NP2) and comparison give
\[
              b_K(F,\mu_n)\longrightarrow b_K(F,p\,dm_2).
                                                                  \tag{NP5}
\]
Here \(\|P_n-w^{\ell_n}(w^n-z^n)\|_\infty\) can be required to be
smaller than any prescribed positive sequence by the choice of
\(\epsilon_n\). The root radii can approach one, and the
**degree** in (PR1) grows. We do not assert \(\mu_n\in\mathcal P_z\).

For each fixed \(F,K\), the supremum of \(b_K\) over all
probabilities equals its supremum over these reciprocal polynomial
weights. Indeed a probability can first be smoothed by a strictly
positive polynomial approximate identity, with convergence of
\(b_K\) by the averaging argument of Theorem 1, p. 4 of
[moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Then use (NP5) with the smoothing fixed. Arbitrarily large \(n\)
suffice. In particular if for fixed \(m,\delta\) one can get a
single budget and a bound \(b_K\le b<1\) uniformly on this
restricted family and all parent rows, one gets the **full**
uniform corona bound.

For completeness, by the supremum identity the same \(b\) holds for
every probability. Choose \(\eta>0\) with \(b^2+\eta K^2<1\).
For fixed \(F\) minimize the integral of
\(|1-FG|^2+\eta |G|^2\) over all algebra columns. The supremum
of these infima over probabilities is at most \(b^2+\eta K^2\).
The probabilities are compact convex in the weak star topology
and the payoff is continuous affine in the measure and continuous
convex in the column. Minimax therefore gives an algebra column
whose pointwise payoff on the torus is bounded by any prescribed
\(b^2+\eta K^2<q<1\). The maximum principle and division by \(FG\)
give an inverse of norm at most \(\sqrt{q/\eta}/(1-\sqrt q)\).
The reverse implication uses an actual uniformly bounded inverse.

## 3. Exact moments and the tail assumption

For a strictly positive trigonometric polynomial \(p\) with
\(p\,dm_2\in\mathcal P_z\), use instead the probability
\(p V_n\,dm_2\). Its moments match those of \(p\) for large \(n\).
If polynomial densities are required, take Fejér averages **in \(j\)**
in (NP3) at each fixed \(n\). At a given point these are Fejér
averages of a Poisson kernel of radius \(R_n(z,w)\) and are
strictly positive. The support condition is unchanged. Take the
cutoff large enough to give uniform relative error \(o(1)\).
Call the resulting polynomial density \(\rho_n\), including \(p\).
By (NP2) the supremum at each \(K\) over \(\mathcal P_z\) is
unchanged on this family. This statement concerns \(B_z\), without
a strictness conclusion.

The sets
\[
      E_n=\{|\arg((z\overline w)^n)|\le\epsilon_n\}
\]
have Haar area \(\epsilon_n/\pi\). On \(E_n\), \(1-R_n\) lies
between two fixed positive multiples of \(\epsilon_n\) and
\(|1-vR_n|\le C_p\epsilon_n\). Thus \(\rho_n\ge c_p/\epsilon_n\)
there for large \(n\), with \(c_p>0\) independent of \(n\).
An even stronger assertion holds with the threshold
\(\sqrt{\epsilon_n}\) in the definition of \(E_n\). The complement
then has mass \(O_p(\sqrt{\epsilon_n})+o(1)\) by the pointwise
upper bound \(C_p\epsilon_n/|\arg v|^2\). Hence for each fixed \(H\)
the mass of the set \(\rho_n>H\) tends to one. This last conclusion
uses the area of the enlarged sets and their mass.

Now fix \(\rho_n\) before choosing \(N=N(n)\) in Theorem 1
of the same source. The approximation error in (2) can be made
less than \(1/n\), with the envelope on the degrees and range
there for any prescribed divergent \(L(N)\). The argument about
areas and masses of the enlarged sets still applies, since \(v\)
has exactly Haar distribution on the curve \((s^N,s^{N+1})\).
Each cell of length \(1/N\) in the normalized \(w\)-coordinate,
using a fixed partition by half-open intervals, contains exactly
one of the \(N\) equally spaced roots, and its conditional mass
is \(\rho_n/N\) at that root. Consequently, for every fixed
\(H<\infty\),
\[
 \int \sum_{I:N\nu_{n,\zeta}(I)>H}
                      \nu_{n,\zeta}(I)\,dm(\zeta)\ \longrightarrow 1 .
                                                                  \tag{NP6}
\]
Here \(\nu_n=\rho_n\tau_{N(n)}\) in the cell formula.
This is the strongest failure of the uniform tail condition (10).
One can require it along a sequence attaining the worst value
at a fixed budget, since the choices of \(p,F\) can first be
fixed separately at each desired accuracy, followed by \(n\)
and finally \(N\), enforcing (NP6) up to a growing threshold.
This reduction does not provide an estimate on those sequences.
