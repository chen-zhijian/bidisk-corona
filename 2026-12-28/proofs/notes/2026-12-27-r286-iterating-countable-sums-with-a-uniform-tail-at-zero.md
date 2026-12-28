# R286. Iterating countable sums with a uniform tail at zero

27 December 2026, endpoint. Working proof of a uniform division theorem for a subclass. The unrestricted theorem and the strict endpoint remain open. We use [006 §§15–17, Lemmas 1 and 2 and (31)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) and [R281 §§1–5](2026-12-27-r281-iterating-the-scalar-level-extension.md). The changes below allow nesting of sums and an arbitrary uniform modulus of absolute summability at small values.

## 1. Assertion

Let \(F=(g,b_1,\ldots,b_{m-1})\) be holomorphic on the bidisk, with Euclidean bounds \(\delta\le |F|\le1\). The scalar \(g\) is arbitrary. Each \(b_i\) is given by a tree of functions of fixed maximum depth \(D\). Internal nodes are sums \(A=\sum_j a_j\) of countably many holomorphic children, with
\[
 \sum_j |a_j(x)|\le K,\qquad
 \sum_{j:\,|a_j(x)|<s}|a_j(x)|\le\omega(s),\qquad
                         \lim_{s\downarrow0}\omega(s)=0 .         \tag{NS1}
\]
These bounds hold at every point, uniformly at every node in every example. Here \(K\ge1\). Finite lists are allowed, and zero terms can always be added. Terminal functions are bounded uniformly, and for every fixed \(\tau>0\) have oscillation below \(\tau\) on each leaf of a tree of disk partitions with uniform bounds as in R281 §1. These partition trees may depend on the individual function and \(\tau\). Their depth, parameters and bounds are uniform at each \(\tau\) in the precise recursive sense of (LE1)–(LE2). They are distinct from the trees of sums.

Then
\[
                      FG=1,\qquad \|G\|_\infty\le C              \tag{NS2}
\]
for a holomorphic column, uniformly in terms of \(m,\delta,D,K,\omega\) and the terminal bounds. For parents in the bidisk algebra with the gap on the **closed bidisk**, radial dilation of the column followed by scalar correction gives algebra cost at most \(2C\), as in R281 §1. No continuity of the individual terms at the boundary is needed.

For example (NS1) follows from \(\sum_j|a_j|^p\le K_0\) with a fixed \(0<p<1\), by the bound \(K_0s^{1-p}\) on the second sum. There is no smallness of the children of \(a_j\) in proportion to \(|a_j|\). In particular the absolute bound on a flattened sum need not hold. The zero function may be given infinitely many zero children each represented by \(1-1\).

Pad to common depth \(D\) by singleton lists, increasing \(K\) as needed and replacing \(\omega(s)\) by \(\omega(s)+s\). The assertion when \(m=1\) is immediate. If \(D=0\), concatenate the terminal partition trees at accuracy below \(\delta/(2\sqrt m)\) and apply (LE3). Assume henceforth \(m\ge2,\ D\ge1\).

## 2. Two uniform bounds for characters

For \(Y\) a countable disjoint union of open sets as in 006 §15 use \(B=H^\infty(Y)\). We may use different lists on different copies, with the same (NS1). Indices below can encode different choices on different copies. Each function on an individual copy remains holomorphic.

There exists a continuous increasing concave function \(\Phi\) on \([0,K]\) with
\[
 \Phi(0)=0,\quad \Phi(x)/x\longrightarrow\infty\quad(x\downarrow0),
 \qquad \sum_{i=1}^l\Phi(|\chi(a_i)|)\le1                       \tag{NS3}
\]
for every character of \(B\) and every finite list of distinct siblings, distinct on each copy. To see this, choose \(0<t_j\downarrow0\) so fast that
\[
 \sup_{x,\text{ lists}}\sum_i t_j\log(1+|a_i(x)|/t_j)\le 2^{-j},
 \qquad t_j\log(1+K/t_j)\le2^{-j}.
\]
This is possible by splitting at \(s\), using \(\omega(s)\) below it and at most \(K/s\) terms above or at it. Set \(\Phi(x)=\sum_j t_j\log(1+x/t_j)\). Uniform convergence proves continuity, and every finite partial sum with \(n\) terms has right derivative \(n\) at zero. Concavity gives subadditivity within the interval. We also use the same increasing concave formula on larger bounded intervals, where convergence follows by concavity.

For a fixed \(j\), rotate each \(a_i\) by a unimodular constant \(\xi_i\) to make \(\xi_i\chi(a_i)\) nonnegative real. Apply the character to \(\prod_i (1+\xi_i a_i/t_j)\), use multiplicativity and the norm bound, and take the logarithm. This gives the same \(2^{-j}\) bound at the character. Summing proves (NS3). This argument uses no representing measure for the character on \(Y\).

The second bound is term detection. For every \(h>0\) there is \(0<\kappa(h)\le\min(h,K)\) such that
\[
 \left|\chi\left(\sum_j a_j\right)\right|\ge h
 \ \Longrightarrow\
 \exists\chi'\in M(\ell^\infty(B)):\quad
       \chi'|_B=\chi,\qquad |\chi'((a_j)_j)|\ge\kappa(h).         \tag{NS4}
\]
It applies unchanged to any remaining list after finitely many deletions. The proof of 006 Lemma 2 works since
\[
  \log\left\|\prod_j(1-\zeta a_j)\right\|
       \le |\zeta|\omega(s)+(K/s)\log(1+K|\zeta|).
\]
The product is defined pointwise. Its norm growth on disks of radius \(R\) is at most \(\exp(o(R))\) by first fixing \(s\), then sending \(s\) to zero. All series and products involved define bounded holomorphic functions in the domain variable by normal families on each copy. The parameter dependence is entire in norm by pointwise Cauchy estimates with uniform bounds on each larger disk. The derivative at zero is \(-\sum_j a_j\) in \(B\). If the character of the product were zero-free on the radius \(R\) disk, the real part of its logarithm vanishing at zero would have upper bound \(o(R)\), so its derivative there would be at most \(2o(R)/R\) in modulus. For a sufficiently large fixed \(R(h)\) this is impossible. The identities (30) of 006 apply with the same estimates since the inserted sum has absolute bound \(K\|H\|\) times the product majorant. At a zero of multiplicity \(l\), the first nonzero derivative of the inserted functional has order at most \(l-1\). It kills the ideal generated by \(\ker\chi\) and \(1-\zeta_0(a_j)_j\), giving (NS4) with the reciprocal radius decreased if necessary. No step applies a character termwise to an infinite sum.

## 3. Preserving finitely many values in a localization

Use countable unions of pairs of domains \(X\Subset_* X'\) of R281 §2, with uniform bounds for all pairs at any one stage. Denote these unions by \(Y,Y^+\). Start with the empty lists of restrictions. If a finite row \(R\) on \(Y^+\) has no uniformly bounded inverse on \(Y\), with \(a-\lambda\) one of its entries and \(a\) a terminal function on each ambient bidisk, there are new paired unions \(Z,Z^+\) mapping by copies of inclusions into \(Y^+\), with
\[
 |a-\lambda|<\tau\ \text{on }Z^+,\qquad
                R\ \text{has no bounded inverse on } Z .         \tag{NS5}
\]
Here \(R\) must be uniformly bounded on \(Y^+\), as it will be in use. This is the construction of 006 (31) retaining the entry \(a-\lambda\). For clarity, on each old larger domain intersect the terminal partition leaves of oscillation below \(\tau/4\) with that domain. For the smaller cells tighten the old thresholds to their midpoints and all new thresholds to \(c\in(0,1/(16B_*))\) for a uniform partition overlap \(B_*\). Pad to uniform positive depth if necessary. If the larger cell meets \(|a-\lambda|<\tau/2\), keep the pair when the smaller cell is nonempty. On every other cell with nonempty smaller part the reciprocal of that entry suffices. A bounded inverse on all retained smaller cells would now give a uniform inverse on all smaller cells. Remove the partition tree as in R281 §§3,5, tightening prefix thresholds from \(c\) up to at most \(1/(8B_*)\) and subdividing the remaining old margins to reach \(Y\). All calls to (LE5) are on the required pairs. For a bounded row above norm one rescale it by a fixed constant. This proves (NS5).

In particular, if a current character annihilates \(g\) and takes prescribed values \(v_A\) on a finite list of nodes including \(a\), take \(R\) to consist of \(g\) and **all** \(A-v_A\), with \(v_a=\lambda\). The maximal ideal theorem on the new union gives a new character satisfying all these equalities exactly. The old and new characters need not agree on any other function. The row and all node functions can always be evaluated on the larger domains by their original formulas. Old pointwise bounds on the larger domains persist. A finite number of localizations is allowed regardless of losses in positive margins.

## 4. Choice of constants and procedure

Set \(\Delta=\delta/\sqrt m,\ d_0=\Delta/8\). Recursively for \(0\le l<D\) choose \(0<h_l<K/4\) with
\[
  4h_l\left(2+\frac1{\Phi(h_l/2)}\right)\le d_l/2 .
\]
Then use
\[
 \kappa_l=\kappa(h_l),\qquad M_l=\lceil 1/\Phi(\kappa_l/2)\rceil,
 \qquad d_{l+1}=\min\{\kappa_l/4,d_l/(4M_l)\}.                   \tag{NS6}
\]
The choices exist by (NS3). Use \(\tau=d_D/2\) for (NS5).

Assume no uniform bound (NS2). Take a countable sequence on whose disjoint union there is no bounded inverse. A character annihilates the whole row. Declare the roots \(b_i\) active with initial values zero. All other nodes become active one by one. Their initial values \(\lambda_A\) are their character values at activation. For each active nonterminal \(A\) put
\[
                 B_A=A-\sum_{\text{active children }a}a .
\]
All active lists are finite at each finite stage and have the same abstract shape on all current copies. An active child corresponds to a specific index on each copy. Only \(g\) must have value zero at every stage.

* **Selection at \(A\) of depth \(l\).** When \(|\chi(B_A)|\ge h_l\), apply (NS4) to the remaining list. Enumerate it separately on each copy, using infinitely many distinctly indexed zero terms if necessary. The new union consists of countably many copies of the old one, with the newly selected child chosen according to the copy index. This preserves all old active values and gives \(|\lambda_a|\ge\kappa_l\) for the new child. Associate its entire subtree to it on each copy. If it is terminal apply (NS5) immediately preserving **all** active values, including this one. Prior terminal restrictions are kept. There are no other changes of values during selection.
* **Processing one node.** At initialization of an internal node, select consecutively there until \(|\chi(B_A)|<h_l\), possibly selecting nothing. All new internal children await their own initialization. At a later visit begin only when \(|\chi(B_A)|=2h_l\), and again select until \(|\chi(B_A)|<h_l\). Call such a later visit a batch. During processing, the value of \(A\) and of every already active child remains fixed.
* **Change of character.** After initialization of all pending nodes and processing all nodes due for a batch, every active internal node has \(|\chi(B_A)|<2h_l\). On \(K_g\) use the continuous function
\[
              T(\psi)=\max_A\frac{|\psi(B_A)|}{2h_{\mathrm{depth}(A)}} ,
                                                                  \tag{NS7}
\]
where the maximum is over active internal nodes. Replace the character by one with \(T=1\). Process every node at equality, and initialize all new internal nodes before the next change. Nodes strictly below their upper thresholds are left alone, unless newly initialized. Processing one node leaves all other previously defined residual values unchanged, since their finite lists of active children and those children's values persist.

We justify the changes and show that the procedure is impossible by bounding every finite prefix. This also rules out infinite processing before a change.

## 5. Counting batches and controlling the changes

For every finite prefix, including one ending just after an allowed change or part way through processing, we have
\[
      |\chi(A)-\lambda_A|\le d_l\quad\text{for every active node at depth }l,
      \qquad \#\{\text{active children of }A\}\le M_l\quad(l<D).  \tag{NS8}
\]
Here activation of a terminal includes its immediate localization. Prove this at the final character of the prefix by induction from the terminal level upwards. At terminals (NS5) yields the assertion by the character norm. At a node \(A\) of depth \(l\), every active child has final modulus at least half its initial modulus by (NS6) and the induction hypothesis. The number bound follows from (NS3).

During any completed post-initial batch of \(A\), the sum of the initial values of its new children has modulus at least \(h_l\) by subtracting the two values of \(\chi(B_A)\) at the ends of the batch. Thus the same group of children contributes at least \(\Phi(h_l/2)\) to the **final** sum in (NS3), by subadditivity and the half-modulus estimate. These groups are disjoint. There are at most \(1/\Phi(h_l/2)\) such completed batches.

The value of \(A\) changes only at the changes of character. Sum the signed increments there using \(A=B_A+\sum a\). For each child the increments from its activation telescope to its final value minus its initial one. For \(B_A\) they telescope on each stretch between visits to \(A\), since all other selections leave its value fixed. Both endpoints of any stretch containing a change have modulus at most \(2h_l\). There is no change before initialization of \(A\) is finished or inside any visit. Even with a final incomplete visit, the number of stretches containing changes is at most one plus the number of completed post-initial batches. Thus the total drift has modulus bounded by
\[
          4h_l(1+1/\Phi(h_l/2))+M_l d_{l+1}\le d_l .
\]
This proves (NS8). It is important that the number of changes while processing other branches does not multiply the estimate.

To justify a proposed change, take the current character after all processing. If \(\psi\in K_g\) has \(T(\psi)\le1\), then
\[
                            |\psi(A)-\chi(A)|\le d_l             \tag{NS9}
\]
for every active node. Indeed the terminal claim follows from (NS5) with \(2\tau=d_D\). At an internal node the difference is at most \(4h_l+M_l d_{l+1}\) by (NS7) and induction. By (NS8) and (NS9), every root at \(\psi\) has modulus at most \(2d_0<\Delta\). This is impossible for \(\psi\in C_Y\cap K_g\), with \(C_Y\) the closure of evaluations, because \(\max(|g|,\max_i|b_i|)\ge\Delta\) there. Hence \(T>1\) on that set. Since \(T(\chi)<1\), 006 Lemma 1 gives a character on \(K_g\) with \(T=1\), as required.

By (NS8) the total number of activations is bounded by
\((m-1)\sum_{l=0}^D\prod_{j<l}M_j\).
This rules out an infinite sequence of selections inside processing. Every change forces at least one selection. The ability to continue therefore contradicts the bound. This proves (NS2).

## 6. Scope and remaining issue

There is also a version with errors. Choose the bounds in (NS6) from the top down with \(\kappa_l=\kappa(h_l/2)\). At each internal node allow \(A=\sum a_j+E_A\) with \(\|E_A\|_\infty\le h_l/2\), keeping (NS1) on the children. Retain the definition of \(B_A\) as a finite subtraction. Whenever selection is required, the remaining sum has character value of modulus at least \(h_l/2\). Every increment calculation is unchanged. At terminals it suffices to have the uniform partition bounds at the one tolerance \(d_D/8\) used in (NS5). These bounds are included in the dependence of \(C\).

This proof needs a single unrestricted scalar in order to use the clopen-set lemma on a principal zero set. Only finite lists of active values are transferred, and the size of all such lists is bounded before the sequence of rows. The argument gives no bound independent of depth or of a degenerating tail modulus. A test for coverage is to ask whether every scalar Schur family admits such representations, possibly after a fixed small uniform perturbation. The one-level obstruction of 006 §§18–21 must be checked anew for nesting, since a child can itself vary in subsequent limits.
