# The bidisk corona problem

**Research checkpoint · 24 December 2026**

The notes do not prove the slice estimate $S_z\le1$ or the full bounded inverse theorem. There is no counterexample here. The latest reduction identifies a projection that must vanish along every nearly singular test. A proof of that vanishing would reach the proposed endpoint. A strict improvement or a separate argument would still be needed to finish the corona problem.

[Research guide](bidisk-corona-research-guide.pdf) · [Selected proofs](endpoint-and-theorem-d.pdf) · [Search the notes](index.html) · [Proof dependencies](proof-map.md) · [Collected volume](bidisk-corona-collected-notes.pdf)

## First question to resume

Fix $m<\infty$ and $0<\delta\le1$. Write $\mathcal A=A(\mathbb D^2)$, and use all rows $F\in\mathcal A^{1\times m}$ with $\delta\le |F|\le1$, using Euclidean norms. For a probability $\sigma$ on $\mathbb T^2$, let $\mathcal H_\sigma=\overline{\mathcal A}^{L^2(\sigma)}$. Let $M_F:\mathcal H_\sigma^m\to\mathcal H_\sigma$ and $M_z:\mathcal H_\sigma\to\mathcal H_\sigma$ be multiplication operators.

**Can the following supremum be proved to tend to zero, uniformly over the rows, probabilities and unit vectors?**

$$
\omega(t)=\sup\{\,\|P_{\ker M_z^*}x\|:\|x\|=1,\ \|M_F^*x\|\le t\,\},\qquad t\downarrow0 .
$$

Set an empty supremum to zero. Start with [the guide, p. 4](bidisk-corona-research-guide.pdf#page=4) and [098, pp. 3–4](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=3). For any $t>0$, an estimate $\omega(t)\le q<1$ gives

$$
 I\ \le\ t^{-2}M_FM_F^*+(1-q^2)^{-1}M_zM_z^*.
$$

This follows by splitting unit vectors according to whether $\|M_F^*x\|\le t$. The Hilbert space argument and separation in 098 give algebra columns solving $FG+zY=1$ for every $F$, with any budgets $K>1/t$ and $s>(1-q^2)^{-1/2}$ for $G$ and $Y$. A fixed $q<1$ gives a finite estimate. The proposed endpoint needs $q\to0$.

## What the endpoint means

Define

$$
 S_z=\lim_{K\to\infty}\ \sup_F\
 \inf\{\,\|Y\|_\infty:FG+zY=1,\ \|G\|_\infty\le K,\ G,Y\text{ in }\mathcal A\,\}.
$$

A uniform corona bound at this length and gap gives $S_z=0$. If $S_z<1$, choose a common finite budget with residual bound $s<1$, then divide $G$ by $1-zY$. Thus the proposed equality $S_z=1$ belongs **only to the argument assuming failure of the uniform bound**. Failure has not been shown.

Let $\mathcal H_K(F)$ denote the algebra columns $H$ of norm at most $K$ satisfying $(FH)(0,w)=1$. In [096, pp. 1–10](notes/096-conditional-variance-and-the-half-radius-threshold.pdf), $V_K$ is the worst, over all $F$ and probabilities with Haar first marginal, of the least conditional standard deviation $\|FH-\mathbb E(FH\mid\zeta)\|_2$ over these columns. It equals the worst least disk radius $\inf_{H,c}\|FH-c\|_\infty$ above the disk solution budget. Put $V=\lim_K V_K$. Define $A_z$ by the same limiting worst infimum of $\|1-FH\|_{L^2(\nu)}$, now over probabilities annihilating $z\mathcal A$.

Under failure at this $m,\delta$, the resulting identities are

$$
 V\ge\tfrac12,\qquad
 S_z=V+\frac1{4V}=\sqrt{1+A_z^2}=(1-\omega(0+)^2)^{-1/2}.
$$

Consequently $S_z=1$, $V=1/2$, $A_z=0$ and $\omega(0+)=0$ are equivalent under that assumption. The strict criterion $V_K<1/2$ at **one finite budget** gives the full uniform bound $K/(1-2V_K)$ for that class.

## Fixed powers and a finite quadratic test

The [supplement, pp. 17–24](bidisk-corona-research-guide.pdf#page=17) incorporates the power-transfer argument recorded on 24 December. The identity for fixed powers uses the shifted estimate from [093 (18)](notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf#page=18). The quadratic formulation has a direct proof by projection and duality.

For every integer $N\ge1$ let $\mathcal P_N$ consist of all probabilities annihilating $z^N\mathcal A$. Define

$$
 B_{N,K}=\sup_{F,\nu\in\mathcal P_N}
 \inf_{\substack{G\in\mathcal A^m\\\|G\|_{L^2(\nu)}\le K}}
 \|1-FG\|_{L^2(\nu)},\qquad B_z=\lim_{K\to\infty}B_{1,K}.
$$

The budget here is in $L^2(\nu)$, with no interpolation condition. The finite-budget formula in [the guide, pp. 17–18](bidisk-corona-research-guide.pdf#page=17) gives $B_z=\omega(0+)$. Thus **$B_z=0$ is equivalent to $S_z\le1$**. It suffices to work with strictly positive trigonometric polynomial densities and polynomial rows. The budget must be independent of both degrees. The degree of the approximating column may depend on the data.

For each fixed $N$, [the guide, pp. 21–23](bidisk-corona-research-guide.pdf#page=21) obtains $S_{z^N}=S_z$. In $FG+z^N H=1$ this allows $\|H\|_\infty\le S_z+\varepsilon$ with $\|G\|_\infty\le C_{\delta,m,\varepsilon}[1+\log(1+N)]^\gamma$. The distinction is exact for the $L^2$ formulation. Under failure of uniform corona bounds,

$$
 \sup_N\lim_{K\to\infty}B_{N,K}=\sqrt{1-S_z^{-2}}<1,\qquad
 \lim_{K\to\infty}\sup_N B_{N,K}=1.
$$

See [the order-of-limits proof, p. 24](bidisk-corona-research-guide.pdf#page=24). The second equality follows because every trigonometric polynomial probability density belongs to $\mathcal P_N$ for large enough $N$. Under failure, unrestricted probabilities make the supremum equal to one at every finite budget.

## Three limits to keep separate

Write $p=zw$, $q(t)=(1+t)/(1-t)$, $h=\exp(-q(p))$, and $\beta_c(t)=(t-c)/(1-\bar c t)$.

| Parameter | Equation and quantifiers | Current conclusion |
|---|---|---|
| $\lvert c\rvert\to1$ | $FG+\beta_c(h)Y=1$, with all admissible bounded holomorphic rows and a common budget for $G$ at fixed $c$ | Under failure, $\liminf_{\lvert c\rvert\to1}D(c)=1$ is equivalent to the slice endpoint. |
| $c\to0$ | The same translated equation, with the original generator at $c=0$ | Under failure, $D(c)\ge1/\lvert c\rvert$ for $c\ne0$, so the bound degenerates. |
| $a\downarrow0$ | $FG_a+hH_a=h^a$, now $F=R\circ\Psi$ for one fixed row $R$ | Bounded joint column norms along some sequence suffice to solve that row. This estimate remains missing. |

Here $D(c)$ is defined by replacing $z$ by $\beta_c(h)$ in the formula for $S_z$ and allowing bounded holomorphic data and solutions. In [098, pp. 20–23](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=20) a single zero gives $D(c)\ge S_z$ for $c\ne0$. Under failure **and** the endpoint hypothesis, $D(c)=1/|c|$. For each $0<r<1$, a single budget for $G$ works over $r\le|c|<1$ at any strict margin above $1/r$. This last upper estimate uses the very hypothesis one wants to prove.

## Direct route through Theorem D

Read [008, §7](notes/008-corona-estimates.pdf#page=11) and [087, §23](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=24). The explicit self-map $\Psi$ is independent of the row. For $F=R\circ\Psi$, let $M_a$ be the best joint column norm for $FG_a+hH_a=h^a$. If $M(R)$ is the infimum of $\|G\|_\infty$ for $RG=1$, normal families give

$$
 M(R)=M((F,h))=\lim_{a\downarrow0}M_a
$$

with infinite values allowed. [093, pp. 17–18](notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf#page=17) sharpens [087](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf) and [092](notes/092-fractional-tests-and-sublogarithmic-corona-inverses.pdf). For $0<a\le1$,

$$
 \|H_a\|_\infty\le C_\delta,\qquad
 \|G_a\|_\infty\le C_\delta[1+\log(1/a)]^\gamma,
 \qquad\gamma=2\arccos(\kappa)/\pi\in(0,1).
$$

The gap parameter $\kappa$ depends on $\delta$. The growing upper bound supplies no lower bound on the optimal cost. Two places to test a new argument are particularly concrete.

1. **Signed integral.** Compare [087, equation (9)](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=6) with [093, equation (15)](notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf#page=15). Keep the reflected Fourier index and the two commuting pencils with product $tI$. Test the last pairing for $a>0$ on the actual inputs $V=D^*M_A^*x$. The full sublevel absolute embedding parameter is infinite at the constant target, as shown in [087, p. 25](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=25).
2. **Simultaneous strip choices.** Individual inverse bounds are available in [091, pp. 17–18](notes/091-annulus-extensions-and-gluing-for-the-bidisk-corona-problem.pdf#page=17). The missing estimate is a uniform Carleson box bound for the density built from differences of neighboring choices. A global inverse would give zero differences.

## How to use the archive

Extract the entire folder before opening [index.html](index.html). Search by note number, phrase or a literal LaTeX expression. The catalog preserves IDs 001–089 and adds 090–098. Local page numbers refer to the individual PDFs. The two volume columns in the [CSV catalog](catalog.csv) and [JSON catalog](catalog.json) give one-based physical pages. The JSON also contains outlines, related note IDs and external URL strings. The external sources were not revalidated for this compilation.

The [guide](bidisk-corona-research-guide.pdf) has 24 pages, including the eight-page supplement. The [selected volume](endpoint-and-theorem-d.pdf) has 168 pages and contains the guide followed by 096, 098, 008, 087, 093, 092 and 091, in that order. The [collected volume](bidisk-corona-collected-notes.pdf) has 1,804 pages including the guide. Each individual PDF has an adjacent editable LaTeX source. The volumes concatenate reading copies with added bookmarks and page labels. The running headers and footers of several reading copies were added after typesetting.

The [manifest](SHA256SUMS.txt) covers the other files in this folder. The drafts have been organized and checked for file consistency. The collection has no independent mathematical review or formal verification. For a new argument, record the fixed parameters, the order of the limits, the exact note and page used, and the first estimate requiring a new proof.
