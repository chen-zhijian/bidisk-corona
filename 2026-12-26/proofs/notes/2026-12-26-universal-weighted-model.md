# One exceptional law models every weighted analytic space

26 December 2026. Approximation and endpoint tracks.
Use [One exceptional law](2026-12-26-one-exceptional-law.md),
especially the freedom to insert new products in its Section 3.
The second type of insertion adapts the two-sign calculation
[075, (5)–(7)](../../output/pdf/bidisk-corona-2026-12-24/notes/075-one-representing-measure-for-the-bidisk-corona-problem.tex).
The arbitrary-weight insertion here uses monomials. No decay
of the Fourier coefficients of the limiting law is claimed.

Write \(\mathcal H_\lambda=\overline A^{L^2(\lambda)}\),
\(A=A(\mathbb D^2)\), for any probability on the distinguished
boundary. Let \(P_\lambda\) be orthogonal projection onto
\(\mathcal H_\lambda\), and \(M_a^\lambda\) multiplication by
\(a\in A\) on this space. Put
\[
 b_K(F,\lambda;h)=
     \inf_{\|G\|_{L^2(\lambda)}\le K,\ G\in\mathcal H_\lambda^m}
                               \|h-FG\|_{L^2(\lambda)} .
\]
The scalar target \(h\) is in \(\mathcal H_\lambda\). For
\(h=1\) suppress it. When \(K>0\) using algebra columns in the
infimum gives the same answer by approximation and scaling.

## 1. Simultaneous conclusion

The origin probability \(\nu\) of (EL1) can be chosen to have
both properties below, with the **same** \(\nu\), independently
of \(F,K,\lambda\).

* If \(\lambda\) represents zero, there are integers \(M_j\to\infty\)
  such that, for the map \(T_j b=b\circ\pi_{M_j}\),
  \(\pi_M=(z^M,w^M)\), one has for every continuous \(b\)
  \[
        \|T_j b\|_\nu\to\|b\|_\lambda,\qquad
        \|P_\nu T_j b\|_\nu\to\|P_\lambda b\|_\lambda .           \tag{UW1}
  \]
* For **any** probability \(\lambda\) there are analytic polynomials
  \(e_j=(z^{N_j}-w^{N_j})/\sqrt{2\epsilon_j}\), \(N_j\to\infty\),
  \(\epsilon_j>0,\ \|e_j\|_\nu\to1\), such that (UW1) holds with
  \(T_j b=e_j b\), and \(T_j b\rightharpoonup0\) in \(L^2(\nu)\)
  for every continuous \(b\).

Consequently for every \(K\ge0\) and every algebra row \(F\) of
any fixed finite length,
\[
 \boxed{\quad
    \sup_{\lambda\in\mathcal P_0} b_K(F,\lambda)
       =\limsup_{M\to\infty} b_K(F\circ\pi_M,\nu)
       =\sup_{M\ge1} b_K(F\circ\pi_M,\nu).\quad}                 \tag{UW2}
\]
In the arbitrary probability assertion the multipliers themselves
stay fixed, and for the sequence belonging to that \(\lambda\),
\[
 b_K(F,\nu;e_j h)\ \longrightarrow\ b_K(F,\lambda;h)
                                      \qquad(h\in A).            \tag{UW3}
\]
The weighted approximation difficulty of the origin tests
therefore persists even on **one** measure carried by a set
null for every signed process hull in (EL1). For the constant-axis
class of [Point coefficients](2026-12-26-point-coefficients.md)
the power substitutions preserve the class, gap and axis values.
Taking its supremum in (UW2) gives its entire fixed-budget
quadratic coefficient in (PC1) on this one measure.

## 2. Projection continuity in the needed directions

For continuous \(b\) put \(p_\lambda(b)=\|P_\lambda b\|_\lambda\).
It is the supremum of
\(|\langle G,b\rangle_\lambda|/\|G\|_\lambda\) over analytic
polynomials of nonzero norm, with the first argument linear.
In particular it is lower semicontinuous under weak convergence
of probabilities. It also has the following two upper bounds.

First, approximate any \(\lambda\) by convolution with positive
product Fejér kernels, including a vanishing Haar mixture so
the approximants are strictly positive polynomial densities.
For a rotation \(\gamma\) of the two circles,
\[
 |\langle G\circ\gamma,b\circ\gamma\rangle_\lambda|
       \le\|G\circ\gamma\|_\lambda\,p_\lambda(b\circ\gamma).
\]
Average by the convolution law and use Cauchy--Schwarz.
The new projection norm is at most the quadratic mean of
\(p_\lambda(b\circ\gamma)\), tending to \(p_\lambda(b)\) by
uniform continuity. The approximation preserves origin
representation when present.

Second, fix a strictly positive polynomial origin density \(A_0\)
and \(\lambda=A_0 m\), with \(m\) product Haar. Suppose
\(\theta\) is an origin probability all of whose nonconstant
frequencies have both absolute indices \(>H\). For \(H>\deg A_0\),
\(\alpha=A_0\theta\) is a probability. Uniformly over such \(\theta\),
\[
                          p_\alpha(b)\to p_\lambda(b)
                                      \quad(H\to\infty).         \tag{UW4}
\]
Indeed the weak convergence is automatic by the frequency gaps.
The orthogonal complement of \(\mathcal H_\lambda\) is the
closure in \(L^2(\lambda)\) of \(u/A_0\) with \(u\) trigonometric
supported off the nonnegative quadrant. This follows by multiplying
by \(A_0\), which gives an equivalent norm and converts the
orthogonality to that for ordinary Haar. Each fixed \(u/A_0\)
is also orthogonal for \(\alpha\) if \(H>\deg u\). Pairing with
any analytic polynomial \(G\) reduces to integrating
\(G\bar u\) against \(\theta\). The Haar term is zero by the
support of \(u\), and the strictly mixed frequencies of \(\theta\)
have a positive index too large to cancel. Thus
\(p_\alpha(b)\le\|b-u/A_0\|_\alpha\). Pass to the upper limit
with fixed \(u\) and take the infimum to prove (UW4).
These arguments also apply entrywise to finite vectors.
For fixed finitely many tests one common \(H\) suffices.

## 3. Inserting an origin test

Let \(A_0\) now denote the finite product before the insertion.
Let \(W\) be a strictly positive polynomial origin density.
Choose \(M\) much larger than \(\deg A_0\) and all required
earlier frequency restrictions. The new factor \(W\circ\pi_M\)
is admissible for Section 3 of (EL1). For the new measure
\(\lambda'=A_0(W\circ\pi_M)m\) we have exactly
\[
 \|b\circ\pi_M\|_{\lambda'}=\|b\|_{Wm},\quad
 p_{\lambda'}(b\circ\pi_M)=p_{Wm}(b).                            \tag{UW5}
\]
In fact the roots over a given pair have conditional weights
\(A_0/M^2\), summing to one by the degree restriction.
Their weighted average of an analytic polynomial \(G\) is an
analytic polynomial in the pair. It keeps the coefficients of
\(A_0G\) at pairs of multiples of \(M\), with exponents divided
by \(M\). No negative multiples occur. Hence conditional
expectation is contractive and preserves analyticity. Testing
with \(G\) gives one projection inequality. Taking
\(G=g\circ\pi_M\) gives the other.

## 4. Inserting an arbitrary test

Keep a fixed strictly positive origin density \(A_0\) as above,
and fix any strictly positive trigonometric polynomial probability
density \(W\). No moment restrictions on \(W\) are required.
In this section only, take \(\epsilon\downarrow0\).
For each \(\epsilon\) choose a real trigonometric polynomial
\(0<r<1\) such that
\[
            W_\epsilon=A_0(1-r)/\epsilon\longrightarrow W
                          \quad\text{uniformly}.
\]
Approximate \(1-\epsilon W/A_0\) within \(o(\epsilon)\).
For \(t=z^N\bar w^N\), take
\[
       P=1+2\Re\sum_{k=1}^{L} r^k t^k,\quad
          \lambda'=A_0 Pm,\qquad e=(z^N-w^N)/\sqrt{2\epsilon}.
\]
Take \(L\) so large at each \(\epsilon\) that
\(P\ge(1-r)/4\) for all \(|t|=1\), by uniform convergence
to the Poisson kernel with minimum \((1-r)/(1+r)\).
Then take \(N\to\infty\) fast enough that \(N\) minus all
coefficient degrees including \(A_0\) tends to infinity.
All changes in \(P-1\) have strictly mixed frequencies beyond
any fixed earlier restriction. Thus \(P\) is itself admissible
as a new factor. In particular \(\lambda'\) represents zero.

For a fixed trigonometric polynomial \(b\), analytic polynomial
\(Y\), and \(Q_\pm=z^N\pm w^N\), we have eventually
\[
 \begin{split}
 \langle Y,Q_\pm b\rangle_{\lambda'}
      &=\langle \bar z^N Y\pm\bar w^N Y,A_0(1\pm r)b\rangle_m,\\
 \|Q_\pm b\|_{\lambda'}^2&=2\int A_0(1\pm r)|b|^2\,dm .
 \end{split}                                                     \tag{UW6}
\]
These are the two signs of [075, (6)] with the earlier
density inserted. For the first pairing, in \(P\bar z^N\)
only \(\bar z^N+r\bar w^N\) can survive, since every other
term has some positive index at least \(N\) before the
fixed coefficient shifts. The same holds with the variables
interchanged. For the second use \(|Q_\pm|^2=2\pm(t+\bar t)\).
The choices are independent of the degree of analytic \(Y\).

We claim
\[
 \|eb\|_{\lambda'}\to\|b\|_{Wm},\qquad
 p_{\lambda'}(eb)\to p_{Wm}(b),\qquad
 \int e b\,d\lambda'\to0,                                   \tag{UW7}
\]
The first assertion follows from (UW6), the last by frequency
support, and testing with \(Y=e G\) gives the lower projection
bound. For the upper bound, choose norm-at-most-one analytic
polynomial tests \(Y\) approaching the supremum along a
subsequence realizing the upper limit. Put \(Y'=\sqrt{2\epsilon}Y\).
The lower bound \(A_0P\ge\epsilon W_\epsilon/4\) makes \(Y'\)
bounded in ordinary \(L^2\), since the fixed \(W\) is strictly
positive. Take weak limits, along a further subsequence,
\(\bar z^N Y'\rightharpoonup U,\ \bar w^N Y'\rightharpoonup V\).
The plus sign of (UW6) gives \(U+V=0\), using that the
left side for \(Y'\) tends to zero and \(A_0(1+r)\to 2A_0\)
uniformly. Thus \(U\) is analytic in both variables, because
the first weak limit is analytic in \(w\), the second in \(z\).
The minus sign, divided by \(2\epsilon\), gives for all fixed
trigonometric \(b\)
\[
       \langle Y,e b\rangle_{\lambda'}
          =\tfrac12\langle \bar z^N Y'-\bar w^N Y',
                                      W_\epsilon b\rangle_m
             \longrightarrow \langle U,b\rangle_{Wm}.
\]
The first limit in (UW7) and Cauchy--Schwarz imply
\(\|U\|_{Wm}\le1\). This gives the upper projection bound.
It proves (UW7), first for trigonometric polynomials and
then by uniform approximation.

## 5. Scheduling and passage to one measure

For each of the two kinds of probability use a countable array
of strictly positive polynomial densities dense for simultaneous
convergence of the measure and the projection norms on trigonometric
polynomials. Such arrays exist by Section 2, using also that
uniform approximation of each positive density by rational ones
of the same support type has multiplicative error tending to
zero. Under such approximation the suprema for \(p_\lambda(b)\)
converge, since one can bound the difference of pairings by
the relative error times \(\|G\|_\lambda\|b\|_\lambda\).
Alternatively use separability of the product of the space of
probabilities with countably many scalar projection values.
Use a countable uniform-dense family of trigonometric tests,
for example with rational complex coefficients.

Between successive stages of (EL2) insert one test of each
type, repeating each density infinitely often. At the \(j\)-th
insertion of each type impose (UW5) or (UW7) within \(1/j\)
for the first \(j\) continuous polynomial tests, including the
constant. Include \(\int eb\,d\lambda'\) in the second type.
The preceding \(A_0\) is fixed **before** these choices.
On completion choose the next frequency restriction so
(UW4) and ordinary norm and mean convergence preserve all
these finitely many transferred tests within another \(1/j\).
Require these restrictions also of all subsequent tail products.
This is possible by taking each new minimum absolute mixed
index larger than the sum of the earlier degrees plus all
lower bounds recorded so far. Every future tail product
then represents zero with the required gaps, including its
weak limit. The final measure is the density of each given
finite stage times its limiting tail measure. The earlier
separation argument is unchanged.

Any \(\lambda\) in the corresponding class is a simultaneous
limit along a subsequence of these insertions. This proves
(UW1) on the countable tests and hence for all continuous
functions by uniform approximation, since the norms of \(T_j1\)
are bounded. In the second case \(\int e_j b\,d\nu\to0\)
for every continuous \(b\) proves weak convergence in \(L^2\)
also after multiplying by a fixed continuous function, by
density and the norm bound. This construction can additionally
ensure full topological support of \(\nu\). At any finite stage
record the positive integrals of a finite list of nonzero
nonnegative continuous functions supported in specified
basic open sets and preserve them within half by the same
frequency gap argument. Exhaust a countable base.

## 6. From projections to weighted costs

For \(h\in A\) and \(K\ge0\) one has the Hilbert space identity
\[
 b_K(F,\lambda;h)=
 \sup_{\|x\|_\lambda\le1}
    \left(\Re\langle h,x\rangle_\lambda
            -K\|(M_F^\lambda)^*x\|_\lambda\right),
               \qquad x\in\mathcal H_\lambda .                  \tag{UW8}
\]
This follows by projection onto the weakly compact image of
the closed column ball, also when the distance is zero.
One can test on analytic polynomials by density and scaling.

In either case \(T_j\) intertwines multiplication by \(a\in A\)
with multiplication by \(a\circ\pi_{M_j}\) or by the fixed \(a\),
respectively. Take any analytic polynomial \(x\) in (UW8)
and transfer it by \(T_j\), scaling to the unit ball if needed.
The two terms converge by (UW1), using
\((M_{f}^\lambda)^*x=P_\lambda(\bar f x)\) entrywise.
This proves the lower limit for the transferred \(b_K\).
The reverse limit follows by transferring a fixed analytic
polynomial competitor and using the same scaling to budget,
with the zero column for \(K=0\). Thus in the first case
\(b_K(F\circ\pi_{M_j},\nu;h\circ\pi_{M_j})\to b_K(F,\lambda;h)\)
and the second gives (UW3). For every other positive integer \(M\),
pulling back competitors from the image law of \(\nu\)
under \(\pi_M\) gives
\(b_K(F\circ\pi_M,\nu)\le b_K(F,(\pi_M)_*\nu)\).
The image still represents zero. This proves (UW2).

For completeness (UW1) also realizes each \(\mathcal H_\lambda\)
isometrically as a reducing subspace for the transferred algebra
multipliers in a Hilbert space ultraproduct along any free
ultrafilter on this subsequence. Define the isometry first by
\([T_j x]\) for analytic polynomials \(x\), then extend. The
multipliers intertwine there by uniform approximation. For adjoints,
their orthogonal projection onto the range is the transferred
adjoint by this intertwining. Its norm is already the norm of
the full adjoint on those vectors, by (UW1). Hence the range
is reducing. In the second case this range is orthogonal
to all constant sequences of vectors, by the weak convergence.
No ultraproduct statement is needed to deduce (UW2) or (UW3).

In particular this construction retains the exact full inverse cost
from [075] for each fixed gapped algebra row. Namely
\[
 \inf_{FG=1,\ G\in A^m}\|G\|_\infty
             =1/\gamma_{\rm ess}((M_F^\nu)^*) .                 \tag{UW9}
\]
To see the nontrivial inequality, for every probability \(\lambda\)
the adjoint on \(\mathcal H_\lambda\) has minimum modulus at least
the essential minimum modulus on \(\mathcal H_\nu\), by transferring
unit polynomial tests that become weakly null and projecting away
any fixed finite-dimensional space. The adjoint lower bound
provides a Hilbert space solution of \(FG=1\) of norm at most
its reciprocal. Algebra solutions achieve arbitrarily close
norms in \(\mathcal H_\lambda\), by approximation followed by
correction using any fixed algebra inverse of this individual row.
The supremum of these costs over all probabilities is the uniform
cost by separation of the convex upward set of continuous
majorants of squared solution norms from the open set below a
smaller constant. The reverse bound follows by applying any
algebra inverse as a multiplier. This establishes (UW9) without
a uniform inverse theorem. The exact norm and the approximation
limits have not been bounded here independently of the row.
