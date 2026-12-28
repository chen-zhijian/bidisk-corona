# R550. Separated rectangles with common lower tests in both directions

28 December 2026. Endpoint. We split the rectangular law of R548, retain disjoint frequency intervals in **both** variables, and apply R549 to one bounded field. A second conclusion gives a family of trigonometric polynomial dual fields with the same separation and no negative-negative spectrum. The assertions are necessary conditions at large actual inverse cost.

## 1. Splitting in any prescribed order

Use the setup of R548 (RB1), including infinite endpoints. There exist \(L>1,\ \kappa\ge1,\ h_*>0\) with the same dependencies as in R545 such that from (RB1) at \(h\le h_*\) one can split in **either** coordinate. Each of the two resulting rectangles has a law absolutely continuous with respect to the old law satisfying (RB1) with \(Lh,\kappa\). At \(s=S_z(m,\delta)\le1\) one may prescribe any \(L>1\) before the other constants. The coordinate-swapped threshold is the same by symmetry of the class.

For example split the first interval at \(a+n\). The old law has \(d(\mu)\le h\) by taking the first input \(z^a w^c Y\) and zero residuals. It has \(\alpha_1^\mu(b-a)\le\kappa h\) at a finite end by taking \(U=w^c H\) for the output \(z^{b-a}H\). Thus R545 §4, using precisely these two bounds and the eventual bounded cost of a high power for each fixed row, locates \(n\). With its cut \(p\in z^n A,\ z^n(1-p)=FG\) use the minimization (SP3)–(SP4) there. For the left child the equation
\[
 z^a w^c T=FY+z^{a+n} U+w^e V
\]
multiplied by \(1-p\) has first input \((1-p)Y+z^a G U\), no \(z^b\) term, and last input \((1-p)V\). The minimizer with weight \(1-p\) costs the common factor \(1/\beta\) of (SP6). With \(\kappa\ge\|G\|\), both the first and last old inputs have the required bounds with \(L\ge\max(1,\|1-p\|)/\beta\). For the right child multiply the three inputs by the minimizer in \(\overline{z^n A}^{L^2(\mu)}\) divided by \(z^n\), via approximants as in (SP7). All three use the same factor \(1/\beta\). This verifies propagation even when both upper ends are finite. No summation over rectangles is involved.

## 2. Size and separation

Start at \([0,\infty]\times[0,\infty]\) with any R099 law of the given row and \(h=M^{-1},\ M=C_F\). For a depth \(d_0\) with \(L^{2d_0+2}\le h_* M\), take \(q=2^{d_0}\) leaves in the first coordinate. Below each take \(8q\) leaves in the second. The final parameter is \(h=L^{2d_0+3}/M\). We use choices with \(h\to0\).

On every final rectangle, \(N\ge (C\kappa h)^{-1}-1\) by (RB2). A one-axis transfer between its endpoints, multiplied by the other lower-end monomial, is a rectangular solution. Therefore both ratios \(b/(1+a), e/(1+c)\) tend uniformly to infinity, using just bounded-ratio transfers. More quantitatively at \(s=1\) and \(h\le M^{-\theta}\) for fixed \(\theta>0\), the logarithms of both ratios exceed \(M^A\) eventually for every fixed \(A>0\) on finite rectangles. Apply R353 (EOC1) with \(0<\gamma<\theta/A\) and fixed slack. This also applies to the individual one-axis intervals left unused below.

Discard edges with zero lower or infinite upper endpoint. Keep every other first interval, retaining at least \(q/4\) first intervals for large \(q\). Their closures enlarged to \([a/2,8b]\) are pairwise disjoint by the intervening ratio. In each corresponding second-coordinate list proceed similarly, giving at least \(3q\) candidates per first interval with enlarged closures \([c/2,8e]\) disjoint within the list.

We can choose one candidate per list with the enlarged closures disjoint even between lists. Pick a shortest remaining enlarged closed interval globally, retain it and retire its list. In each other list delete all candidates meeting this choice. At most two are deleted per list since they have length at least the chosen length and are pairwise disjoint. Indeed each meeting interval must contain at least one endpoint of the chosen interval. There are at most \(q\) lists. Continue until all are represented. The argument also works with further fixed enlargements when the intervening ratios justify them.

Order by first interval. One can now retain at least \(\sqrt{q/4}\) positions whose second intervals run either increasingly or decreasingly. For each position record the longest increasing and decreasing subsequence lengths ending there. The pairs are all distinct by comparing any two positions, proving the assertion. The direction is not prescribed.

We have obtained finite rectangles with laws \(\mu_i\) satisfying (RB1) at common \(h,\kappa\), all absolutely continuous with respect to the original law. In particular:

* Unconditionally one can retain at least \(M^\alpha\) rectangles for some \(\alpha>0\), with \(h\le M^{-1/2}\), for all sufficiently large \(M\). Take \(d_0=\lfloor(\log_L M)/5\rfloor\).
* For \(s\le1\), for every \(P>0,\ 0<\epsilon<1\), one can retain at least \(M^P\) rectangles with \(h\le M^{-1+\epsilon/2}\) for all sufficiently large \(M\). Take \(d_0=\lceil(2P+1)\log_2 M\rceil\) and choose \(L>1\) with \(2(2P+1)\log_2 L<\epsilon/2\). The constants can depend on \(P,\epsilon\).

For \(s\le1\) (BI6)–(BI8) of R546 continue to hold on the final laws for interpolation using the first-axis partition. Indeed for an earlier cut \(j\), multiply its lift by \(w^c\) in (RB1), and for a later cut multiply the second input of (BI6) by \(w^c\). Use any one second-coordinate leaf in each unused first interval. With \(D>1\) sufficiently near one the interpolation norm is at most \(M^\epsilon\), by the same depth estimate.

## 3. A bounded field and polynomial dual tests

Use the one \(B\) of R549. Let \(L_i\) denote the product of the two differences of smooth multipliers in (MF1) on the selected rectangle \(i\). Thus \(Q_i=-L_i P^z_{<0} B,\ Q_i'=L_i P^z_{\ge0}B\). For a covector \(\beta_i=\ell_i\iota_F\) from (MF4), take
\[
                        D_i=L_i(\beta_i\,\mu_i)
\]
as a trigonometric polynomial density for normalized Haar. The even symbols give the same multiplier in transposition for the bilinear pairing. We have
\[
 \begin{gathered}
 \|D_i\|_{L^1(dm_2)}\le C,\qquad
 \operatorname{spec}D_i\subset
       \{a_i/2<|k|\le8b_i,\ c_i/2<|l|\le8e_i\},\\
 \widehat D_i(k,l)=0\qquad(k\le a_i,\ l\le c_i),\\
 \left|\int D_i R\,dm_2-h^{-1}\right|\le C(1+\kappa),\qquad
 \left|\int D_i R'\,dm_2-h^{-1}\right|\le C(1+\kappa).          \tag{SR1}
 \end{gathered}
\]
The norm follows by the uniform convolution kernel bounds and \(\|\beta_i\mu_i\|\le1\). The vanishing uses (MF4) on monomials, with both inequalities in the displayed direction. The last line uses (MF4) at one and the bounded difference \(Q_i-Q'_i\). In particular the pieces have disjoint absolute projections of their frequency supports on both axes. For \(j\ne i\) one has \(\int D_i Q_j\,dm_2=\int D_i Q_j'\,dm_2=0\), by separation. The unsmoothed tests also have \(\int\beta_i Q_j v\,d\mu_i=0\) for every \(v\in A\) when \(8b_j<a_i\), since \(Q_j\in z^{-a_i} A_2\) there.

A quantitative consequence of (SR1) is
\[
 \min\big(\|P^z_{>0}D_i\|_1,\|P^z_{<0}D_i\|_1\big)
                       \ \ge\ c h^{-1}-C(1+\kappa).            \tag{SR2}
\]
Indeed \(R=-P^z_{<0}B\) and \(R'=P^z_{\ge0}B\), with \(B\) bounded. Move each projection across the bilinear pairing and use the absence of zero first frequencies of \(D_i\). The same lower bounds hold with the second axis by applying the entire argument with the roles of the variables reversed, possibly with new covectors and polynomial densities. No one-sided projection bound on \(L^1\) is available from the size estimate alone.

As a check, (MF2) at \(v=1,\ W=0\) gives \(\int|Q_i|d\mu_i\ge h^{-1}-C(1+\kappa)\), whereas \(\sum_i\|Q_i\|_{2,dm_2}^2\le C\) for these very polynomials. If a probability \(\lambda\) dominates all the \(\mu_i\) it can still put substantial mass on sets of tiny Haar measure. Neither the absolute continuity obtained here nor (SR2) contradicts (MF7). The next question is the amount of dependence between the two coordinates that is necessary **inside** these bands, using their analytic approximations one coordinate at a time.
