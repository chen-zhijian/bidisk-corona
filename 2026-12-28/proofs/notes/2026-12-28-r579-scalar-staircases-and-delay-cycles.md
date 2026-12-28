# R579. Scalar staircases and delay cycles

28 December 2026. Endpoint. Working proof. The large moving tests of R578 can coexist with uniform Hardy division on **all** inputs. We also identify the general scalar staircase problem inside the closure used there. This distinction matters because A036, Theorem 1 requires coefficient subspaces of arbitrary dimension.

## 1. Equality at a fixed parent

Let \(F\) be any admissible parent in the bidisk algebra. Write \(K\) for the Hardy right inverse cost of a row, equivalently the reciprocal lower norm of its Hilbert adjoint. On closed invariant subspaces this cost is finite by the individual algebra inverse. Define the following suprema of \(K\).
* \(K_{\rm st}\) uses the restrictions of multiplication by \(F\) to scalar upper sets in \(\mathbb N^2\), that is, the closed spans of the corresponding monomials in \(H^2\). Both coordinate increments preserve each set.
* \(K_{\rm path}\) uses \(F(t,C(t))\) on \(H^2(\mathbb C^q)\), with \(C e_j=t^{d_j} e_{j+1}\) for \(0\le j<q-1\), \(C e_{q-1}=0\), and arbitrary integers \(d_j\ge0\).
* \(K_{\rm cyc}\) uses cycles \(B e_j=t^{d_j}e_{j+1}\) of length \(p\) with \(d_j\ge0,\ \sum d_j=p\), taking indices cyclically.
* \(K_{\rm sym}\) restricts the cycles to those of R578 §2 with **arbitrary** \(k\ge1\) and \(s_i\ge0\) integral and any \(p\ge 8(k+S+1)\), \(S=\sum s_i\). Only the delays from that construction enter, with the length now free.

Then
\[
               K_{\rm st}=K_{\rm path}=K_{\rm cyc}=K_{\rm sym}.
                                                                  \tag{SCY1}
\]
Every cycle in the last family lies in the coefficientwise closure of actual (PM1) at that same length. This follows from R578 §3: the displayed size condition on \(p\) guarantees \(a\ge p/2,\ a\ge2S\) at every step, and a step with \(s_r=0\) is unnecessary.

For the path equality, at each nonempty \(w\)-level \(j\) of a staircase the allowed \(z\)-degrees start at some \(a_j\), nonincreasing in \(j\). Ignore leading empty levels. Identify \(z^{l+a_j} w^j\) with \(t^l e_j\). The delays are \(a_j-a_{j+1}\), and every finite path occurs on an initial segment by taking \(a_{q-1}=0\) and continuing with zeros. The adjoints on the initial segment agree exactly with those for the path by forward invariance of the omitted tail. Finite-level targets are dense. This proves equality.

To bound cycles by paths, take the bilateral shift chain with \(j\in\mathbb Z\) and \(p\)-periodic delays. For a finite-coordinate polynomial input to the adjoint and a polynomial row, a finite path containing all backward steps gives exactly the same norm. For \(F\) pass by uniform approximation: all these pairs of shifts admit the contractive calculus, either by the monomial models (with Laurent powers on the bilateral chain), or boundary evaluation of the shift matrices. More explicitly, on the bilateral chain take successively longer finite paths containing the input. Polynomial approximation shows convergence of their adjoint norms for \(F\), so the lower bound for \(F\) passes. Now Fourier transform in the number of periods. This gives the direct integral of the cycles with an extra phase on the last edge. The lower bound holds at **every** phase by continuity of the adjoint on each fixed input, first for polynomial symbols and then for \(F\). Take phase one.

Finally, for a path of length \(q\ge2\) use \(k=q-1,\ s_i=d_{i-1}\) in the last family. Given a polynomial input supported on this initial path, take \(p\) large enough that \(p-2S\) is greater than its \(t\)-degree. Every backward step past index zero then vanishes because of the delay at \(p-1\); earlier adjoint steps only decrease the \(t\)-degree. Thus on these inputs the full adjoint for the cycle agrees exactly with that for the path, by polynomials and uniform approximation. The one-site path embeds by adding a site. Density gives \(K_{\rm path}\le K_{\rm sym}\). The opposite inclusion needed in (SCY1) is immediate.

## 2. Strengthening (UD2)

On the specific examples with \(s_i=4^{i-1},\ p=16\cdot4^k\) of R578, the matrices in (UD1) may be chosen so that
\[
             K(B)\le C(m,\delta)\qquad\text{for all parents}.       \tag{SCY2}
\]
We use R043 (GS1)–(GS3), which concern the number of row changes on each dyadic annulus about a chosen cut. This is where the particular delays matter.

Delete the last edge of the limit cycle to get a path \(C\). Split its indices into the first half and the second half. On the first half the cumulative delays \(D_j\) from the start there have distinct positive values \(1,1+4,\ldots,S\). In the notation of R043 §4 take the threshold \(-D_j\) at level \(j\), extending by the final constant threshold. Their distinct positive distances from zero increase by a factor at least four, and the dyadic count in (GS1) with cut zero is bounded. Thus division on this first path has a uniform cost after projecting off the extension. For the second half take cumulative delays from its own start. They stay zero at first, then increase by \(s_k,s_{k-1},\ldots,s_1\), ending at \(S\). For thresholds \(-D_j\) the distinct positive distances from the cut \(-S\) are again among \(1,1+4,\ldots,S\). The convention using distance plus one on the right changes the dyadic count by at most an absolute factor. This gives the same uniform conclusion. In both applications only a bounded number of distinct rows occurs on each dyadic interval, counting the zero row as well.

The full path row is block lower triangular with these two diagonal rows, because the second half is forward invariant. Its norm is at most 1 by the contraction calculus at each \(t\) (or by the staircase realization). Solve the first part, subtract its output in the second part, and solve the remaining second part. This has uniform cost. Now \(F(t,B_*)\) differs from the path row by a term divisible by \(t^{p-2S}\), by the omitted edge. This follows first for polynomials and then by uniform approximation. For the passage to (PM1) matrices \(B_\nu\) use the approximate comparison of R577 §2, or the following direct argument. The tail \(t^{p-1}\) has uniform division on \(B_*\) by \(t^{p-1}\Theta^{-1}\) just as in R577, since the thresholds lie in \([0,p-1]\). Apply that proof with the path as comparison and \(d=p-2S\ge p/2\) to obtain uniform division on \(B_*\). By R578 §4 the actual rows converge in multiplier norm uniformly over all parents for fixed \(p\), so the adjoint lower bound persists up to a factor two. This proves (SCY2) simultaneously with (UD1).

R043 (GS4) already gives a nondecaying energy example on a noncyclic path. R578 and (SCY2) put the growing **integrated maximum** and its commutator version inside the exact prescribed-power class, with uniform division preserved. A proof using the algebraic identities of R508 alone cannot require a uniform estimate for either maximum.

## 3. Remaining distinction

The path identification at a fixed parent is exact. For vector coefficient subspaces of A036 the corresponding edge entries are inner matrices recording inclusions of two nested shift-invariant spaces. They need not be simultaneously diagonal in the intermediate fibers. Uniform scalar estimates, even if proved, would still need a passage through these changes of basis. The next test is to realize general finite coefficient arrays by products of elementary orthogonal projection delays and identify what estimate at just one delay per edge would suffice.
