# Chapter 27. Mixed splitting and changes of cone

[The bidisk corona problem](../README.md) · Volume V. Frequency geometry and ordered tests

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/fourier-geometry.html#chapter-mixed-splitting-and-changes-of-cone) · [PDF](../books/fourier-geometry.pdf#page=533) · [LaTeX](../books/fourier-geometry.tex) · [Bibliography](../references.md)

A choice of Fourier cone affects both the solvability of a particular splitting and the size of the resulting column. The matrix examples separate algebraic and analytic costs. The enlarged-cone estimates then quantify the price of approaching the two coordinate axes. A final family of symbols illustrates how moving the test centers can improve the detection of oscillation.

- [§27.1 Matrix rotations and tail energy](#section-matrix-rotations-and-tail-energy)
- [§27.2 Triangular splitting with two frequency orders](#section-triangular-splitting-with-two-frequency-orders)
- [§27.3 Moment centers and the enlarged cone](#section-moment-centers-and-the-enlarged-cone)
- [§27.4 Returning to the bidisk algebra](#section-returning-to-the-bidisk-algebra)
- [§27.5 Moving centers and ordered completion](#section-moving-centers-and-ordered-completion)

<a id="section-matrix-rotations-and-tail-energy"></a>

## 27.1. Matrix rotations and tail energy

Successive matrix rotations produce lacunary pairs with a prescribed order of frequencies. Tail inverse estimates depend on energy in the projections. The comparison with products of disk factors distinguishes control by the number of factors from control by that energy.

<a id="proposition-lacunary-inner-pairs-beyond-bounded-products-of-matrix-factors"></a>

### Proposition 27.1.1. Lacunary inner pairs beyond bounded products of matrix factors

This argument proves two statements together.

- There are algebra pairs with a fixed positive bidisk gap for which **no constant unit linear combination** can be uniformly approximated within $1/10$ by a bounded number of bounded products as in [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors). The number of monomial directions, their exponents, and the matrix dimensions are free, subject only to the bound on the total length. The combination itself may vary with the pair.

- These same pairs have algebra inverses of norm at most $6$. We give a uniform inverse estimate for a more general class of iterated reflections, with no bound on the number of steps.

For background, the obstruction for products in the two separate coordinates alone is suggested by Pisier's example of commuting operators individually similar to contractions with product not polynomially bounded, as recalled by Badea and Mbekhta, Example 4.3, p. 674 [[1]](../references.md#ref-badea-mbekhta). That example does not give the estimate below for freely chosen monomial parameters. All the arguments here are direct.

<a id="part-lacunary-inner-pairs-beyond-bounded-products-an-estimate-for-arbitrary-monomial-directions"></a>

#### (i) An estimate for arbitrary monomial directions

Write $p_j=(r_j,s_j)=(16^j,256^j)$, $M_j=z^{r_j}w^{s_j}$ for $1\le j\le N$. For analytic polynomials $h_j$ of bidegrees at most $(r_j/16,s_j/16)$, with $\|h_j\|_\infty\le1$, put

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-an-estimate-for-arbitrary-monomial-directions"></a>

$$
\Lambda(q)=\sum_{j=1}^N [q h_j]_{p_j} .
\tag{27.1.1}
$$

 Here $[\,\cdot\,]_p$ denotes the coefficient at $p$. The translates $M_j\bar h_j$ have disjoint Fourier supports, so $|\Lambda(q)|\le\sqrt N\|q\|_{H^2}$. For a scalar product of $l$ analytic matrix contractions

$$
q=u^* A_l(z^{a_l}w^{b_l})\cdots A_1(z^{a_1}w^{b_1}) v,
      \qquad \|u\|,\|v\|\le1,\quad a_k,b_k\ge0 ,
$$

 with integer exponents and arbitrary finite Hilbert dimensions, we claim

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-an-estimate-for-arbitrary-monomial-directions-2"></a>

$$
|\Lambda(q)|\le3l .
\tag{27.1.2}
$$

 For constant products the left side vanishes. The same estimate with the sum of absolute values follows by changing the phases of the $h_j$.

Here is the proof. Call an index $j$ exceptional if some nonconstant monomial used as a parameter has slope $b_k/a_k$ in $[s_j/(2r_j),2s_j/r_j]$. Axis slopes are understood as zero and infinity. These intervals are disjoint, so at most $l$ indices are exceptional. Bound their terms separately by one.

Fix another $j$. Let $P_j$ project onto the low rectangle $[0,r_j/4)\times[0,s_j/4)$ and $Q_j$ onto its complement in $[0,r_j]\times[0,s_j]$, in ordinary two-variable Hardy space. They act componentwise. Write $V_k=A_k\cdots A_1v$, $U_k=u^* A_l\cdots A_{k+1}$, with the indicated substitutions. Each has Euclidean Hardy norm at most one. In computing $[U_l V_l h_j]_{p_j}$, insert the first exit of the prefix frequency from the low rectangle. This gives exactly

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-an-estimate-for-arbitrary-monomial-directions-3"></a>

$$
[q h_j]_{p_j}=\sum_{k=1}^l
       [ (Q_j U_k) (Q_j A_k P_j V_{k-1}) h_j ]_{p_j}.
\tag{27.1.3}
$$

 Indeed all frequencies are nonnegative, so no path can reenter after exit, and the leftover low prefix at $l$ cannot reach $p_j$ after multiplying by $h_j$. A contribution with low suffix $U_k$ would require the increment from $A_k$ to exceed $r_j/2,s_j/2$ in both coordinates and to be at most $r_j,s_j$, respectively. This makes the slope exceptional. Indices outside the full rectangle cannot contribute either.

By analyticity,

$$
\|Q_j A_k P_j V_{k-1}\|_2
      \le \|Q_j V_k\|_2+\|Q_j V_{k-1}\|_2 .
$$

 This uses $Q_j A_k(I-P_j-Q_j)V_{k-1}=0$. The bound on $h_j$ and Cauchy-Schwarz on the torus estimate each coefficient in [(27.1.3)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-an-estimate-for-arbitrary-monomial-directions-3) by the displayed right side times $\|Q_j U_k\|_2$. The $Q_j$'s have disjoint supports. Summing in $j$ by Cauchy-Schwarz therefore costs at most two per $k$. This proves [(27.1.2)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-an-estimate-for-arbitrary-monomial-directions-2). The use of analytic contractions is legitimate also without boundary continuity, by the finite Taylor coefficient identities and the Hardy bounds.

For sums of products the right side becomes $3\mathcal L$ where $\mathcal L$ sums the lengths times the respective products of all operator and endpoint vector norms, including any outside scalar. In particular the estimate permits arbitrary finite sums with that total bounded.

<a id="part-lacunary-inner-pairs-beyond-bounded-products-a-paley-estimate-on-a-chain"></a>

#### (ii) A Paley estimate on a chain

For this section use any scalar algebra inner functions $M_j$, with $M_0=1$ and $M_j\bar M_{j-1}^2\in A$, where $A$ denotes the bidisk algebra on its distinguished boundary. Then

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-a-paley-estimate-on-a-chain"></a>

$$
{\rm dist}_{C(\mathbb T^2)}\left(\sum_j d_j\bar M_j,A\right)
                   \le 2\left(\sum_j |d_j|^2\right)^{1/2}.
\tag{27.1.4}
$$

 For a measure $\mu\perp A$ of total variation one take $\mathcal H=\overline A$ in $L^2(|\mu|)$ and let $u=\overline{d\mu/d|\mu|}$, so $u\perp\mathcal H$. Write $P_j$ for the projection onto $\bar M_j\mathcal H$, now an increasing sequence of spaces. For the inner product linear in the first argument,

$$
\int\bar M_j\,d\mu
    =\langle\bar M_j,(P_j-P_{j-1})u\rangle
             +\langle1,M_jP_{j-1}u\rangle .
$$

 The first terms have square sum at most one. Each vector $M_jP_{j-1}u$ has norm at most one and belongs to $M_{j-1}\mathcal H\ominus M_j\mathcal H$. The inclusion uses the square divisibility, and the orthogonality uses $\mathcal H\subset\bar M_{j-1}\mathcal H$ and $u\perp\mathcal H$. Thus the second terms have square sum at most one as well. Duality proves [(27.1.4)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-a-paley-estimate-on-a-chain). This argument applies on any compact space with a unital uniform algebra and unimodular $M_j$ satisfying those divisibilities.

<a id="part-lacunary-inner-pairs-beyond-bounded-products-a-uniform-inverse-for-many-reflections"></a>

#### (iii) A uniform inverse for many reflections

Let $F_0=(0,1)$, $K=(-g,f)^t$ for $F=(f,g)$. Inductively form on the torus

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-a-uniform-inverse-for-many-reflections"></a>

$$
F_j=a_j F_{j-1}+b_j M_j K_{j-1}^*,\qquad
        a_j>0,\quad a_j^2+|b_j|^2=1.
\tag{27.1.5}
$$

 These $a_j,b_j$ are scalar constants, unrelated to the exponents of [Proposition 27.1.1(i)](#part-lacunary-inner-pairs-beyond-bounded-products-an-estimate-for-arbitrary-monomial-directions). Then $F_j\in A^{1\times2}$, $M_j F_j^*\in A^{2\times1}$ by induction, and $|F_j|=1$ on the torus by orthogonality. For $A_N=\prod_{j=1}^N a_j$ the inverse cost satisfies

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-a-uniform-inverse-for-many-reflections-2"></a>

$$
\inf_{F_N G=1}\|G\|_\infty\le
                 (2 A_N^{-4}-1)^{1/2} .
\tag{27.1.6}
$$

To check this, start with $D_0=0$ and form

$$
D_j=a_j^{-2}D_{j-1}-(\bar b_j/a_j)\bar M_j,\qquad
   C_j=F_j^*+D_j K_j .
$$

 On the torus $F_j C_j=1$, and direct expansion using $K_j=a_jK_{j-1}-b_j M_j F_{j-1}^*$ gives

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-a-uniform-inverse-for-many-reflections-3"></a>

$$
C_j=a_j^{-1}C_{j-1}
             -b_j a_j^{-2} M_j D_{j-1} F_{j-1}^* .
\tag{27.1.7}
$$

 Since $M_{j-1}D_{j-1}$ and $M_{j-1}F_{j-1}^*$ are analytic, the square divisibility makes $C_j$ analytic. The coefficient list of $D_N$ in the $\bar M_j$'s has squared norm

$$
\sum_{j=1}^N |b_j|^2 a_j^{-2}\prod_{i>j}a_i^{-4}
       \le (A_N^{-4}-1)/2
$$

 by $2|b_j|^2 a_j^{-2}\le a_j^{-4}-1$ and telescoping. Adding $hK_N$ with $h\in A$ to $C_N$ gives squared boundary norm $1+|D_N+h|^2$. Apply [(27.1.4)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-a-paley-estimate-on-a-chain) and take arbitrarily small slack to prove [(27.1.6)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-a-uniform-inverse-for-many-reflections-2). In particular $|F_N|\ge(2 A_N^{-4}-1)^{-1/2}$ on the entire closed bidisk. For the monomials of [Proposition 27.1.1(i)](#part-lacunary-inner-pairs-beyond-bounded-products-an-estimate-for-arbitrary-monomial-directions), evaluation at the origin also gives the necessary lower bound $A_N^{-1}$ on inverse cost.

<a id="part-lacunary-inner-pairs-beyond-bounded-products-all-scalar-directions-of-the-same-pair"></a>

#### (iv) All scalar directions of the same pair

Take even $N\ge2$, the monomials of [Proposition 27.1.1(i)](#part-lacunary-inner-pairs-beyond-bounded-products-an-estimate-for-arbitrary-monomial-directions), $a=(1-1/N)^{1/2}$, $b=N^{-1/2}$ at every step in [(27.1.5)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-a-uniform-inverse-for-many-reflections). Then $A_N^2=(1-1/N)^N\ge1/4$, so the inverse cost is at most $\sqrt{31}<6$. In particular $\delta=1/6$ works independently of $N$.

For a unit constant column $v\in\mathbb C^2$ let $q=F_N v$ and take $h_j=v^*K_{j-1}$ for $j>N/2$, zero for the others. They meet the hypotheses of [(27.1.1)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-an-estimate-for-arbitrary-monomial-directions) since $F_{j-1}$ has bidegree at most $p_{j-1}$ for $j>1$. Iterating [(27.1.5)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-a-uniform-inverse-for-many-reflections), the high blocks have disjoint supports in the rectangles from $p_j-p_{j-1}$ to $p_j$, with $p_0=(0,0)$. Thus

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-all-scalar-directions-of-the-same"></a>

$$
\Lambda(F_N v)=\sum_{j>N/2} b a^{N-j}
                               \|v^*K_{j-1}\|_2^2.
\tag{27.1.8}
$$

 The functions $f_i,g_i$ are orthogonal in Haar $H^2$ and have squared norms $t_i,1-t_i$, respectively, where

$$
t_i=\tfrac12\left(1-(1-2/N)^i\right).
$$

 Indeed the new reflected frequencies are disjoint from the old ones, so orthogonality propagates and $t_i=a^2 t_{i-1}+b^2(1-t_{i-1})$. Consequently for each term of [(27.1.8)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-all-scalar-directions-of-the-same) $\|v^*K_{j-1}\|_2^2\ge t_{j-1}\ge(1-e^{-1})/2$, and $a^{N-j}\ge1/\sqrt2$. For every finite sum $P$ of the products in [Proposition 27.1.1(i)](#part-lacunary-inner-pairs-beyond-bounded-products-an-estimate-for-arbitrary-monomial-directions),

<a id="equation-lacunary-inner-pairs-beyond-bounded-products-of-all-scalar-directions-of-the-same-2"></a>

$$
\|F_N v-P\|_{H^2}\ \ge\
      \frac{1-e^{-1}}{4\sqrt2}-\frac{3\mathcal L(P)}{\sqrt N} .
\tag{27.1.9}
$$

 The first constant exceeds $1/10$. The lower bound is uniform in $v$, with the test chosen after $v$. It also applies to approximation in supremum norm. Hence even extracting one scalar direction of the parent in this manner cannot be the universal step in the product method.

For the entire scalar Schur ball the worst uniform distance to any fixed budget $\mathcal L(P)\le L$ is one. Indeed use the functional in [(27.1.8)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-all-scalar-directions-of-the-same) for any one $v$. Its norm on the algebra grows at least as $c\sqrt N$, whereas [(27.1.2)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-an-estimate-for-arbitrary-monomial-directions-2) bounds its absolute value on that product budget by $3L$. Take near norming functions in the unit ball and divide by the functional norm. The same reasoning works on the closed unit ball of polynomials by density and rescaling.

The pairs themselves obey [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) with a single budget $6$ and zero residual, since their inverses restrict to the semigroup algebra on every test curve. The obstruction concerns one proposed route to the approximation theorem. It does not provide a bad sequence for [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="proposition-separated-analytic-matrix-rotations"></a>

### Proposition 27.1.2. Separated analytic matrix rotations

We give an extension of [Proposition 27.1.1](#proposition-lacunary-inner-pairs-beyond-bounded-products-of-matrix-factors). All matrix norms here are operator norms except the two Hilbert space norms in the dual proof. We write $A$ for the bidisk algebra on the torus. The symbols $M_j$, with $M_0=1$, are arbitrary scalar algebra inner functions with $M_j\bar M_{j-1}^2\in A$.

<a id="part-separated-analytic-matrix-rotations-a-block-version-of-the-paley-estimate"></a>

#### (i) A block version of the Paley estimate

Suppose $\Phi_j$ are continuous matrices of a common rectangular size $k\times n$, and

<a id="equation-separated-analytic-matrix-rotations-a-block-version-of-the-paley"></a>

$$
M_j\Phi_j\in A,\qquad \bar M_{j-1}^2\Phi_j^*\in A .
\tag{27.1.10}
$$

 Membership of a matrix in $A$ is entrywise. Put

$$
c^2=\|\textstyle\sum\Phi_j^*\Phi_j\|_\infty,\qquad
    r^2=\|\textstyle\sum\Phi_j\Phi_j^*\|_\infty,\qquad
    b=\sup_j\|\Phi_j\|_\infty .
$$

 Then

<a id="equation-separated-analytic-matrix-rotations-a-block-version-of-the-paley-2"></a>

$$
{\rm dist}_\infty(\textstyle\sum_j\Phi_j,A^{k\times n})
                    \le c+r+b .
\tag{27.1.11}
$$

 In particular a pointwise square sum suffices in the scalar case.

Pad with zeros to a common square size $d$. The square and rectangular distances agree by compression. Any norm-one functional annihilating analytic matrices is represented by $\langle T x,y\rangle$, with $x,y$ unit vectors in $L^2(\sigma; S_2^d)$, the space of Hilbert-Schmidt matrices with a probability weight. Indeed apply Riesz representation entrywise, take variation in trace norm and factor the matrix density of trace norm one as $xy^*$ by its polar decomposition. The total mass of this variation is the functional norm, by operator and trace norm duality and continuous approximation of bounded measurable matrix contractions in the integral. Multiplication acts on the left.

Let $\mathcal H=\overline{A^{d\times d}x}$. Then $x\in\mathcal H$, $y\perp\mathcal H$. Denote by $E_j,H_j$ the orthogonal projections onto $\bar M_j\mathcal H$ and $M_j\mathcal H$, and let $e_j=E_j-E_{j-1}$, $h_j=H_{j-1}-H_j$. The first part of [(27.1.10)](#equation-separated-analytic-matrix-rotations-a-block-version-of-the-paley) gives $\Phi_j\mathcal H\subset E_j L^2$ and $\Phi_j H_j L^2\subset\mathcal H$. The second part gives $\Phi_j^* E_{j-1}L^2\subset H_{j-1}L^2$. Consequently

$$
\langle\Phi_j x,y\rangle
   =\langle\Phi_j x,e_j y\rangle+
     \langle\Phi_j h_j x,y\rangle-
     \langle\Phi_j h_j x,e_j y\rangle .
$$

 Indeed the $E_{j-1}$ pairing sees only $H_{j-1}x$, and its $H_jx$ part vanishes. Cauchy-Schwarz and orthogonality bound the three sums by $c,r,b$, respectively. This proves [(27.1.11)](#equation-separated-analytic-matrix-rotations-a-block-version-of-the-paley-2) by duality.

<a id="part-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses"></a>

#### (ii) The matrices and the hypotheses

Take analytic blocks $A_j,B_j,C_j,D_j$ such that on the torus

<a id="equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses"></a>

$$
U_j=\begin{pmatrix}A_j&B_j\\-D_j^*&C_j^*\end{pmatrix}
       \quad\text{is unitary},\qquad
     A_j\in A^{n\times n},\quad C_j\in A^{k\times k}.
\tag{27.1.12}
$$

 Assume $A_j,C_j$ are invertible in the matrix algebra over $A$. Put $P_0=I_n,\ Q_0=I_k$,

$$
P_j=A_j P_{j-1},\qquad Q_j=Q_{j-1} C_j,\qquad
       Z_j=Q_{j-1}B_j^* P_j=Q_j D_j^* P_{j-1}.
$$

 The last equality uses $B_j^*A_j=C_jD_j^*$. Here are sufficient frequency assumptions, all entrywise in $A$.

<a id="equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-2"></a>

$$
\begin{aligned}
  &M_j\bar M_{j-1} A_j^*,\quad M_j\bar M_{j-1} C_j^*,\quad
        M_j B_j^*,\quad M_j D_j^*,\\
  &\bar M_{j-1}^2 B_j,\qquad \bar M_{j-1}^2 Z_j^* .
 \end{aligned}
\tag{27.1.13}
$$

 In particular these are explicit polynomial support tests if the $M_j$'s are monomials and the blocks are polynomials. They hold in [(27.1.5)](#equation-lacunary-inner-pairs-beyond-bounded-products-of-a-uniform-inverse-for-many-reflections) with $A_j=C_j=a_j$ and $B_j=D_j=b_j M_j$.

Start with any constant unitary matrix with first $n$ rows $F_0$ and remaining $k$ rows $W_0$, then form

$$
\binom{F_j}{W_j}=U_j\binom{F_{j-1}}{W_{j-1}} .
$$

 Write $K_A=\|P_N^{-1}\|_\infty,\ K_C=\|Q_N^{-1}\|_\infty$. Then $F_N$ is an analytic row of blocks, and

<a id="equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-3"></a>

$$
\inf_{F_N G=I_n,\ G\in A^{(n+k)\times n}}\|G\|_\infty
              \le \big(1+9 K_A^2 K_C^2\big)^{1/2}.
\tag{27.1.14}
$$

 The bound has no length or dimension factor. Also $K_C\le K_A^n$ since $|\det C_j|=|\det A_j|$ pointwise on the torus by $C_j C_j^*=I-B_j^*B_j$ and $A_j A_j^*=I-B_j B_j^*$, and $Q_N$ is contractive. The maximum principle applies to the inverses by assumption.

<a id="part-separated-analytic-matrix-rotations-proof-of"></a>

#### (iii) Proof of [(27.1.14)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-3)

First $F_j,W_j^*,M_jF_j^*,M_jW_j$ are analytic by induction using [(27.1.13)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-2). In the term $D_j^*F_{j-1}$ in $W_j$ use $D_j=A_j^{-1}B_j C_j$, from the orthogonality of the block rows. This gives $D_j/M_{j-1}^2\in A$. The remaining terms follow by the indicated single factors.

Put $G_0=F_0^*$, $T_0=0$, and inductively set, omitting subscripts $j$ on the four blocks in this display,

<a id="equation-separated-analytic-matrix-rotations-proof-of"></a>

$$
\begin{aligned}
 G_j&=G_{j-1}A^{-1}
       -F_{j-1}^* A^{-1}B T_{j-1} A^{-1},\\
 T_j&= C^{-1} T_{j-1} A^{-1}-D^* A^{-1}.
 \end{aligned}
\tag{27.1.15}
$$

 Then $F_j G_j=I_n$, $W_j G_j=T_j$. For the second equality use $C^*+D^*A^{-1}B=C^{-1}$, obtained from [(27.1.12)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses) by the block inverse formula. Since $M_jT_j$ is analytic by induction, $\bar M_{j-1}^2 B_j\in A$ makes the formula for $G_j$ analytic. In particular these identities already give an algebra inverse before the uniform estimate.

Multiplying the second recursion on the left by $Q_j$ and on the right by $P_j$ gives the exact telescoping identity

<a id="equation-separated-analytic-matrix-rotations-proof-of-2"></a>

$$
Q_N T_N P_N=-\sum_{j=1}^N Z_j .
\tag{27.1.16}
$$

 We have [(27.1.10)](#equation-separated-analytic-matrix-rotations-a-block-version-of-the-paley) for $Z_j$ by [(27.1.13)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-2). Furthermore on the torus

$$
\begin{aligned}
 Z_j^*Z_j &\le P_{j-1}^*(I-A_j^*A_j)P_{j-1},\\
 Z_jZ_j^* &\le Q_{j-1}(I-C_j C_j^*)Q_{j-1}^* .
 \end{aligned}
$$

 For the first line use $Z_j=Q_jD_j^*P_{j-1}$, contractivity of $Q_j$ and $D_jD_j^*=I-A_j^*A_j$. For the second use $Z_j=Q_{j-1}B_j^*P_j$ and $B_j^*B_j=I-C_j C_j^*$. Both sums telescope, giving $c,r,b\le1$. By [(27.1.11)](#equation-separated-analytic-matrix-rotations-a-block-version-of-the-paley-2) and [(27.1.16)](#equation-separated-analytic-matrix-rotations-proof-of-2), the distance of $T_N$ to analytic matrices is at most $3K_AK_C$. Finally the analytic inverses $G_N+W_N^*H$ with $H\in A^{k\times n}$ have squared norm $1+\|T_N+H\|_\infty^2$ by unitarity on the torus. This proves [(27.1.14)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-3).

<a id="part-separated-analytic-matrix-rotations-examples-and-the-gap-condition"></a>

#### (iv) Examples and the gap condition

One may take constant diagonal blocks, $B_j=M_j L_j$ for arbitrary **constant** rectangular strict contractions $L_j$, $D_j=B_j$, $A_j=(I-L_jL_j^*)^{1/2}$, $C_j=(I-L_j^*L_j)^{1/2}$. If all $M_j$ vanish at a common point of the bidisk ($j\ge1$), a gap $\delta$ for $F_N$ at that point bounds $K_A$ by $1/\delta$ because $F_N=P_N F_0$ there. This gives a bound depending only on $n,\delta$ and in particular independent of $k,N$ for scalar parents. One may replace $M_jL_j$ by arbitrary inner matrix blocks times scalar constants for $k=n$, keeping [(27.1.13)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-2).

For a scalar example with varying diagonal entries take $A_j=C_j=\alpha_j$, $B_j=D_j=R_j\beta_j$, where $R_j$ is a monomial and $\alpha_j,\beta_j$ are analytic polynomials with $|\alpha_j|^2+|\beta_j|^2=1$ on the torus and $\alpha_j$ invertible. Use a componentwise degree bound $d_j$ on both. Let $l_j$ be the bidegree of $M_j$ and $q_j$ the bidegree of $R_j$. Then [(27.1.13)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-2) holds for example if

$$
q_j\ge 2l_{j-1}+2\sum_{i\le j}d_i,\qquad
       l_j\ge q_j+d_j,\qquad l_0=(0,0).
$$

 Indeed the low factors in $Z_j^*$ require at most $2\sum_{i\le j}d_i$ powers in either coordinate, interpreted componentwise. The bound here depends on $\|1/\prod\alpha_j\|_\infty$. A gap for the final row alone has not been shown to control that product for variable diagonal entries. Nor is a factorization [(27.1.12)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses)–[(27.1.13)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-2) of arbitrary boundary-inner rows established.

<a id="proposition-tail-inverses-and-projection-energy-for-scalar-rotations"></a>

### Proposition 27.1.3. Tail inverses and projection energy for scalar rotations

This removes the product bound in [Proposition 27.1.2](#proposition-separated-analytic-matrix-rotations) for scalar rotations. A common lower bound for the individual diagonal entries suffices together with the gap on the final row. For sufficiently delayed polynomial rotations only the final gap is needed. No sharp endpoint assumption is used.

<a id="part-tail-inverses-and-projection-energy-for-hypotheses-and-conclusion"></a>

#### (i) Hypotheses and conclusion

Use the bidisk algebra $A$ on the torus. Let $M_0=1$ and $M_j$ be products of one scalar disk algebra inner in $z$ and one in $w$, including monomials. Suppose $M_j\bar M_{j-1}^2\in A$. Take $a_j,B_j\in A$ with

<a id="equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion"></a>

$$
|a_j|^2+|B_j|^2=1\ \text{on the torus},\qquad
 |a_j|\ge\kappa>0\ \text{on the closed bidisk}.
\tag{27.1.17}
$$

 Use these four support conditions on the torus

<a id="equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-2"></a>

$$
M_j\bar M_{j-1}\bar a_j,\quad M_j\bar B_j,\quad
        \bar M_{j-1}^2 B_j,\quad
        \bar M_{j-1}^2 B_j\bar a_j\ \in A.
\tag{27.1.18}
$$

 With an arbitrary constant unitary starting matrix, form

$$
\binom{F_j}{W_j}=
      \begin{pmatrix} a_j & B_j\\-\bar B_j&\bar a_j \end{pmatrix}
                 \binom{F_{j-1}}{W_{j-1}}.
$$

 Here $F_j$ is a two-entry row. If $|F_N|\ge\delta>0$ on the closed bidisk, then

<a id="equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-3"></a>

$$
F_N G=1,\qquad \|G\|_\infty\le C(\delta,\kappa) .
\tag{27.1.19}
$$

 The bound is independent of $N$, the inner functions and the degrees. In particular there is no assumption on the minimum of $\prod a_j$ as $N$ varies.

As in [(27.1.15)](#equation-separated-analytic-matrix-rotations-proof-of), the rows $F_j,W_j^*,M_jF_j^*,M_j W_j$ are analytic. The first three conditions in [(27.1.18)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-2) suffice for this and for the following initial algebra inverse. With $T_j=\prod_{i>j}a_i$, $G_0=F_0^*,D_0=0$, set

$$
\begin{aligned}
  G_j &= a_j^{-1}G_{j-1}
                - F_{j-1}^* a_j^{-2}B_j D_{j-1},\\
  D_j &= a_j^{-2}D_{j-1}-\bar B_j/a_j .
 \end{aligned}
$$

 Then $M_jD_j,G_j$ are analytic and $F_jG_j=1$, $W_jG_j=D_j$. Thus

<a id="equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-4"></a>

$$
D_N=-\sum_{j=1}^N \bar B_j a_j^{-1}T_j^{-2},\qquad
 \|G_N+W_N^* h\|_\infty^2=1+\|D_N+h\|_\infty^2
                   \quad (h\in A).
\tag{27.1.20}
$$

 The task is to control the distance of $D_N$ from $A$.

<a id="part-tail-inverses-and-projection-energy-for-bounded-representatives-for-every-tail"></a>

#### (ii) Bounded representatives for every tail

We have $F_N-T_j F_j\in M_j A^{1\times2}$, by expanding the recursion and using $B_i W_{i-1}\in M_{i-1} A^{1\times2}$. The quotient norm is at most two by its torus norm. Consequently

$$
|T_j|\ge\delta/2\quad\text{on }|M_j|<\delta/4 .
$$

 There is $U_j\in A$ with $\|U_j\|_\infty\le K(\delta)$ such that $1-U_jT_j\in M_j A$. Indeed write $M_j=u(z)v(w)$. Use [(19.1.2)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-the-local-form-and-a-disk) on $1/T_j$ first for $|u|<\delta/4$ and separately for $|v|<\delta/4$, on the whole other disk. Obtain inverses modulo $u,v$ with a common bound. Their residuals multiply to one residual divisible by $uv$. This also works for a constant factor. The patch gives algebra columns by dilation and correction with a bounded factor of two.

In particular

<a id="equation-tail-inverses-and-projection-energy-for-scalar-bounded-representatives-for-every-tail"></a>

$$
R_j=a_j^{-1}T_j U_j^2\equiv T_{j-1}^{-1}\pmod{M_j A},
       \qquad
      \sum_j |B_j R_j|^2\le K^4/\kappa^2
                        \quad\text{on }\mathbb T^2,
\tag{27.1.21}
$$

 since $|B_j|^2|T_j|^2=|T_j|^2-|T_{j-1}|^2$. These are representatives for the inverse tails *including* factor $j$. Their norm on the full torus is used with precisely this extra weight.

<a id="part-tail-inverses-and-projection-energy-for-two-energy-estimates-with-the-same-constant"></a>

#### (iii) Two energy estimates with the same constant

Take any probability measure $\sigma$ on the torus and a closed subspace $H\subset L^2(\sigma)$ invariant under $A$. Use the inner product linear in the first argument. Write $L_j=H\ominus M_jH$, with projection $P_j$. For unit $x\in H$ put

$$
x_j=P_j(T_j^{-1}x),\qquad
    v_j=a_j^{-1}x_j,\qquad h_j=v_j-x_{j-1}.
$$

 Then $v_j-R_j x\in M_j H$ by [(27.1.21)](#equation-tail-inverses-and-projection-energy-for-scalar-bounded-representatives-for-every-tail), and $h_j\in M_{j-1}H$ because both $v_j$ and $x_{j-1}$ agree with $T_{j-1}^{-1}x$ modulo $M_{j-1}H$. There is no assertion that $h_j\in L_j$. Let

$$
u_j=\|h_j\|_2,\quad t_j=\|B_j v_j\|_2,\quad
  r_j=\|B_j R_j x\|_2,\quad \rho=\sqrt{1-\kappa^2}.
$$

 By orthogonality of $x_{j-1}$ and $h_j$ and [(27.1.17)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion),

<a id="equation-tail-inverses-and-projection-energy-for-scalar-two-energy-estimates-with-the-same"></a>

$$
\|x_j\|_2^2-\|x_{j-1}\|_2^2=u_j^2-t_j^2,\qquad
                   \|u\|_{\ell^2}^2\le1+\|t\|_{\ell^2}^2.
\tag{27.1.22}
$$

 Here $x_0=0,\ x_N=P_Nx$. The key term with $x_{j-1}$ can use the bounded representative. Indeed $M_j\bar M_{j-1}|B_j|^2\in A$ by $|B_j|^2=1-|a_j|^2$ and [(27.1.18)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-2). Thus

$$
\begin{aligned}
 t_j^2
  &=\langle B_jR_j x,B_j x_{j-1}\rangle
                  +\langle B_j v_j,B_j h_j\rangle\\
  &\le r_j(t_j+\rho u_j)+\rho t_j u_j ,
 \end{aligned}
$$

 where the last line bounds the real part. The first equality uses $|B_j|^2(v_j-R_jx)\in M_{j-1}H$. If $t_j>\rho u_j$, divide by $t_j$. Together with the other case this gives $t_j\le\rho u_j+2r_j$. Consequently

<a id="equation-tail-inverses-and-projection-energy-for-scalar-two-energy-estimates-with-the-same-2"></a>

$$
\|t\|_{\ell^2}\le\frac{\rho+2K^2/\kappa}{1-\rho},\qquad
 \|u\|_{\ell^2}\le1+\|t\|_{\ell^2},\qquad
 \Big(\sum_j\|B_j x_{j-1}\|_2^2\Big)^{1/2}
                 \le\|t\|_{\ell^2}+\rho\|u\|_{\ell^2}.
\tag{27.1.23}
$$

 This is the only absorption in the proof.

Apply the same argument in $H^\perp$ with the conjugated algebra and factors, since $H^\perp$ is invariant under $\bar A$. For unit $y\in H^\perp$ this gives the identical bounds for

$$
y_j=P_{\bar M_j H\ominus H}(\bar T_j^{-1}y),\qquad
    v'_j=\bar a_j^{-1} y_j,\qquad h'_j=v'_j-y_{j-1}.
$$

 Indeed $H^\perp\ominus\bar M_j H^\perp=\bar M_j H\ominus H$. The norms weighted by $|B_j|$ are the same for $B_j$ and its conjugate.

<a id="part-tail-inverses-and-projection-energy-for-pairing-the-two-estimates"></a>

#### (iv) Pairing the two estimates

For each $j$ the term of the pairing in [(27.1.20)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-4), without the minus sign, is

<a id="equation-tail-inverses-and-projection-energy-for-scalar-pairing-the-two-estimates"></a>

$$
\begin{aligned}
  \langle \bar B_j a_j^{-1} T_j^{-2} x,y\rangle
    &=\langle\bar B_j a_j^{-1} x_j,y_j\rangle
      =\langle\bar B_j a_j v_j, v'_j\rangle .
 \end{aligned}
\tag{27.1.24}
$$

 To verify the first equality, move one $T_j^{-1}$ to the second vector as $\bar T_j^{-1}$. The first multiplier $\bar B_j a_j^{-1}$ takes $M_jH$ into $H$ and $H$ into $\bar M_j H$. This permits exactly the two stated projections. In the second equality $y_j=\bar a_j v'_j$ and the inner product is conjugate linear in $y_j$.

The low-low term $\langle\bar B_j a_j x_{j-1},y_{j-1}\rangle$ vanishes since $y_{j-1}\in\bar M_{j-1}H$ and $B_j\bar a_j\bar M_{j-1}^2\in A$. The two remaining terms, after first splitting off $h'_j$ and then $h_j$, are bounded in absolute sum by

$$
t_j\|h'_j\|_2+u_j\|B_j y_{j-1}\|_2 .
$$

 Sum by [(27.1.23)](#equation-tail-inverses-and-projection-energy-for-scalar-two-energy-estimates-with-the-same-2) and Cauchy-Schwarz. This proves a uniform bound on $|\langle D_N x,y\rangle|$.

For any norm-one measure annihilating $A$, take its variation as $\sigma$, the analytic closure for $H$, $x=1$, and the conjugate polar density for $y$. Duality on $C(\mathbb T^2)$ therefore bounds the distance in [(27.1.20)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-4). This proves [(27.1.19)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-3).

<a id="part-tail-inverses-and-projection-energy-for-a-formulation-using-only-delay-and-the-parent-gap"></a>

#### (v) A formulation using only delay and the parent gap

Take nonnegative vector exponents $l_0=(0,0),l_j,q_j$ and $M_j=(z,w)^{l_j}$, $B_j=(z,w)^{q_j} b_j$. Let $a_j,b_j$ be analytic polynomials with degrees in each coordinate bounded by the corresponding component of $d_j$, and $|a_j|^2+|b_j|^2=1$ on the torus. Require componentwise

<a id="equation-tail-inverses-and-projection-energy-for-scalar-a-formulation-using-only-delay-and"></a>

$$
q_j\ge 2 l_{j-1}+d_j,\qquad l_j\ge q_j+d_j .
\tag{27.1.25}
$$

 This gives [(27.1.18)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-2) and the divisibility of the $M_j$'s. For each $j$, suppose that in at least one coordinate $i$ (which may change with $j$)

<a id="equation-tail-inverses-and-projection-energy-for-scalar-a-formulation-using-only-delay-and-2"></a>

$$
p=q_{j,i}-l_{j-1,i}>0,\qquad
       4e\, d_{j,i}\log(4/\delta)\le\delta p .
\tag{27.1.26}
$$

 Then $|F_N|\ge\delta$ on the closed bidisk implies [(27.1.17)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion) with $\kappa=\delta/4$, hence [(27.1.19)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-3) with $C=C(\delta)$.

In fact $F_N-T_j a_j F_{j-1}$ is divisible by the $p$-th power of that coordinate with quotient norm at most two, by the same expansion as in [Proposition 27.1.3(ii)](#part-tail-inverses-and-projection-energy-for-bounded-representatives-for-every-tail). Thus $|a_j|\ge\delta/2$ through radius $(\delta/4)^{1/p}$ in that coordinate for every value of the other variable. For a polynomial of degree at most $d$ bounded by one on the disk the derivative is at most $ed$ there. For $d>0$ apply Cauchy at radius $1/d$, using the bound $|p(z)|\le |z|^d$ outside the disk by reversal. The distance from the indicated radius to one is at most $\log(4/\delta)/p$. This proves the assertion, including degree zero.

<a id="part-tail-inverses-and-projection-energy-for-a-test-with-a-vanishing-product"></a>

#### (vi) A test with a vanishing product

The product hypothesis would be a genuine loss even for [(27.1.25)](#equation-tail-inverses-and-projection-energy-for-scalar-a-formulation-using-only-delay-and)–[(27.1.26)](#equation-tail-inverses-and-projection-energy-for-scalar-a-formulation-using-only-delay-and-2). Here is an explicit inductive construction with $\delta=1/2$. Fix $c=1/10$, $t_j=z w^j$. First choose the polynomial

$$
b_j=c((1+t_j)/2)^{s_j}.
$$

 As a function of $t_j$, take the zero-free polynomial spectral factor $a_j$ of $1-|b_j|^2$, positive at zero, of degree at most $s_j$. This follows by pairing reflected roots of the positive Laurent polynomial and choosing the zeros outside the disk. In particular $\sqrt{1-c^2}\le|a_j|\le1$ on the closed disk. As $s_j\to\infty$ we have $\log |a_j|\to0$ uniformly on each compact subdisk. Indeed the boundary logarithms are uniformly bounded and tend to zero almost everywhere, so use Poisson integration. At $(z,w)=(1,1)$ we have $|a_j|=\sqrt{1-c^2}$ for every $j$.

At step $j$ choose $0<r<1$ so close to one that $|F_{j-1}|>0.98$ whenever both moduli are at least $r$, by boundary unitarity and continuity. On the rest of the bidisk $|t_j|\le r$. Choose $s_j$ so large that $|a_j|\ge1-\epsilon_j$ there, with $\epsilon_j=2^{-j-6}$. Then choose both delays $q_{j,i}$ large enough for [(27.1.25)](#equation-tail-inverses-and-projection-energy-for-scalar-a-formulation-using-only-delay-and), [(27.1.26)](#equation-tail-inverses-and-projection-energy-for-scalar-a-formulation-using-only-delay-and-2) and $r^{q_{j,i}-l_{j-1,i}}\le\epsilon_j$, and set $l_j=q_j+d_j$ with $d_j=(s_j,js_j)$. On the latter region $|B_j W_{j-1}|\le\epsilon_j$ since $M_{j-1}W_{j-1}$ is analytic of norm one. On the former region this term has norm at most $c$. Thus at each step the minimum is at least the smaller of $0.98\sqrt{1-c^2}-c$ and the previous minimum minus $2\epsilon_j$. This proves the fixed gap. Nonetheless

$$
\inf|\textstyle\prod_{j=1}^N a_j|
                     =(1-c^2)^{N/2}\longrightarrow0.
$$

 The uniform bound uses the gap on the **actual final parent**. It supplies a common zero-error budget for all restrictions to the semigroup curves and all probability weights on them. No reduction of general parents to this form has been proved.

<a id="proposition-matrix-tail-energy-and-a-bound-independent-of-the-kernel"></a>

### Proposition 27.1.4. Matrix tail energy and a bound independent of the kernel dimension

We extend [Proposition 27.1.3](#proposition-tail-inverses-and-projection-energy-for-scalar-rotations) to all the blocks of [Proposition 27.1.2](#proposition-separated-analytic-matrix-rotations). Use the notation [(27.1.12)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses), [(27.1.15)](#equation-separated-analytic-matrix-rotations-proof-of), with diagonal blocks of sizes $n,k$. The row $F_N$ has $n$ outputs and $n+k$ columns. In particular $n=1$ gives ordinary scalar corona division for rows of arbitrary finite length in this class.

<a id="part-matrix-tail-energy-and-a-bound-a-uniform-result"></a>

#### (i) A uniform result

As in [(27.1.17)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion)–[(27.1.18)](#equation-tail-inverses-and-projection-energy-for-scalar-hypotheses-and-conclusion-2) let $M_0=1$, and use products of a disk inner in each variable, in the algebra, with $M_j\bar M_{j-1}^2\in A$. Assume [(27.1.12)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses), $\|A_j^{-1}\|_\infty,\|C_j^{-1}\|_\infty\le1/\kappa$ in the algebra, and

<a id="equation-matrix-tail-energy-and-a-bound-independent-a-uniform-result"></a>

$$
\begin{aligned}
   &M_j\bar M_{j-1} A_j^*,\quad M_j\bar M_{j-1} C_j^*,\quad
       M_j B_j^*,\quad M_j D_j^*,\\
   &\bar M_{j-1}^2 B_j,\qquad \bar M_{j-1}^2 A_j^*B_j\in A .
 \end{aligned}
\tag{27.1.27}
$$

 The final condition is local to one step. We do not need the condition involving $Z_j$ in [(27.1.13)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-2). Then

<a id="equation-matrix-tail-energy-and-a-bound-independent-a-uniform-result-2"></a>

$$
F_N F_N^*\ge\delta^2 I_n\ \text{on the closed bidisk}
       \quad\Longrightarrow\quad
 F_N G=I_n,\quad \|G\|_\infty\le C(n,\delta,\kappa)
\tag{27.1.28}
$$

 with algebra coefficients, independently of $k,N$. In fact it suffices to assume the bound on $A_j^{-1}$ and algebra invertibility of $C_j$, since the smallest singular values of $A_j,C_j$ agree on the torus by unitarity.

<a id="part-matrix-tail-energy-and-a-bound-bounded-representatives-by-scalar-determinants"></a>

#### (ii) Bounded representatives by scalar determinants

Set

$$
S_j=A_N\cdots A_{j+1},\qquad R_j=C_{j+1}\cdots C_N,\qquad
                    \lambda_j=\det S_j .
$$

 Use identity matrices for the empty products. The quotient of $\det R_j$ by $\lambda_j$ is a unimodular constant by [(27.1.12)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses), invertibility and the maximum principle for both ratios. Since $F_N-S_j F_j$ is divisible by $M_j$ with quotient norm at most two, $S_j S_j^*\ge(\delta/2)^2 I$ on $|M_j|<\delta/4$. Indeed $(S_j F_j)^*$ is bounded below there and $F_j^*$ is contractive. Hence $|\lambda_j|\ge(\delta/2)^n$ on this set. As in [Proposition 27.1.3(ii)](#part-tail-inverses-and-projection-energy-for-bounded-representatives-for-every-tail) of the scalar proof, each of $\lambda_j,\det R_j$ has a bounded analytic inverse modulo $M_j A$, denoted by $U_j,V_j$ respectively, with norm at most $K(n,\delta)$.

There are matrix representatives

<a id="equation-matrix-tail-energy-and-a-bound-independent-bounded-representatives-by-scalar-determinants"></a>

$$
\begin{aligned}
 X_j &= A_j^{-1}\operatorname{adj}(S_j)\lambda_j U_j^2
                      \equiv S_{j-1}^{-1} \pmod {M_j A},\\
 Y_j &= C_j^{-*}\operatorname{adj}(R_j^*)\overline{\det R_j}
             \bar V_j^2\equiv R_{j-1}^{-*}\pmod{\bar M_j\bar A},
 \end{aligned}
\tag{27.1.29}
$$

 where $L^{-*}=(L^*)^{-1}$. Their norms are pointwise at most $K^2|\lambda_j|/\kappa$ on the torus since the adjugate of a contraction has norm at most one, by singular values. On the torus

$$
\|B_j\|^2=\|D_j\|^2\le1-|\det A_j|^2,\qquad
       \sum_j (1-|\det A_j|^2)|\lambda_j|^2\le1 .
$$

 The first uses the least singular value of $A_j$, the second telescopes. This gives a pointwise bound $K^4/\kappa^2$ for each of $\sum_j\|D_j^*X_j\|^2,\sum_j\|B_jY_j\|^2$. The determinant of the small block governs both quantities.

<a id="part-matrix-tail-energy-and-a-bound-pairing-the-inverse-tails"></a>

#### (iii) Pairing the inverse tails

By [(27.1.15)](#equation-separated-analytic-matrix-rotations-proof-of), which requires only the first five conditions of [(27.1.27)](#equation-matrix-tail-energy-and-a-bound-independent-a-uniform-result),

<a id="equation-matrix-tail-energy-and-a-bound-independent-pairing-the-inverse-tails"></a>

$$
T_N=-\sum_j R_j^{-1}D_j^* A_j^{-1}S_j^{-1}.
\tag{27.1.30}
$$

 For the matrix distance to $A$ use the representation in the proof of [(27.1.11)](#equation-separated-analytic-matrix-rotations-a-block-version-of-the-paley-2), with $x,y$ of unit Hilbert-Schmidt $L^2$ norm, of sizes $n\times d,k\times d$ respectively. They may be obtained by factoring the rectangular polar density of the annihilator. For each output size $s$ take $H_s=\overline{A^{s\times n}x}$. Thus $x\in H_n,\ y\perp H_k$ and analytic rectangular multipliers map the spaces into each other. Put

$$
\begin{array}{ll}
 x_j=P_{H_n\ominus M_j H_n}S_j^{-1}x,&
  v_j=A_j^{-1}x_j=x_{j-1}+h_j,\\
 y_j=P_{\bar M_j H_k\ominus H_k}R_j^{-*}y,&
  v'_j=C_j^{-*}y_j=y_{j-1}+h'_j .
 \end{array}
$$

 We have $h_j\in M_{j-1}H_n,\ h'_j\in\bar M_{j-1}H_k^\perp$, and $v_j-X_jx\in M_j H_n,\ v'_j-Y_jy\in\bar M_j H_k^\perp$.

Exactly [(27.1.22)](#equation-tail-inverses-and-projection-energy-for-scalar-two-energy-estimates-with-the-same)–[(27.1.23)](#equation-tail-inverses-and-projection-energy-for-scalar-two-energy-estimates-with-the-same-2) hold with

$$
u_j=\|h_j\|,\quad t_j=\|D_j^*v_j\|,\quad
     r_j=\|D_j^*X_jx\|
$$

 and in the second space with $h'_j,B_j v'_j,B_jY_jy$. Indeed $I-A_j^*A_j=D_jD_j^*$ and $I-C_j C_j^*=B_j^*B_j$. The substitutions in the low terms are valid because $M_j\bar M_{j-1}D_jD_j^*$ is analytic and $\bar M_j M_{j-1} B_j^* B_j$ is coanalytic. For the former use $M_j\bar M_{j-1}A_j^*\in A$ and for the latter its counterpart for $C_j$. In each case the contraction factor is $\rho=\sqrt{1-\kappa^2}$ since $\|D_j\|,\|B_j\|\le\rho$. Thus the square sums of both increments, of $D_j^*v_j$, and of $B_j y_{j-1}$ are uniformly bounded.

Project in the pairing of each summand in [(27.1.30)](#equation-matrix-tail-energy-and-a-bound-independent-pairing-the-inverse-tails), using $M_jD_j^*\in A$, to get

$$
\langle D_j^* A_j^{-1} x_j,y_j\rangle
              =\langle C_jD_j^*v_j,v'_j\rangle .
$$

 The low-low term vanishes by [(27.1.27)](#equation-matrix-tail-energy-and-a-bound-independent-a-uniform-result) since $C_jD_j^*=B_j^* A_j$. The part with $h'_j$ is bounded by $\|D_j^*v_j\|\,\|h'_j\|$, and the part with $h_j,y_{j-1}$ by $\|h_j\|\,\|B_j y_{j-1}\|$. Cauchy-Schwarz and duality give the required distance bound. Add $W_N^* H$ to $G_N$ as in the proof of [(27.1.14)](#equation-separated-analytic-matrix-rotations-the-matrices-and-the-hypotheses-3), proving [(27.1.28)](#equation-matrix-tail-energy-and-a-bound-independent-a-uniform-result-2).

For polynomial matrices with constant determinant of $U_j$ on the torus, invertibility of $C_j$ follows from invertibility of $A_j$. In fact the block Schur complement gives $\det U_j=\det A_j/\det C_j$ wherever both are nonsingular. This identity extends as $\det A_j=(\det U_j)\det C_j$ on the torus by complementary minors for a unitary matrix. Hence with constant determinant the two determinants are constant multiples in the algebra. If the polynomial degrees of $A_j$ and the delays in $B_j$ satisfy [(27.1.25)](#equation-tail-inverses-and-projection-energy-for-scalar-a-formulation-using-only-delay-and)–[(27.1.26)](#equation-tail-inverses-and-projection-energy-for-scalar-a-formulation-using-only-delay-and-2), the final gap forces the bound for each $A_j^{-1}$ by the same argument as in [Proposition 27.1.3(v)](#part-tail-inverses-and-projection-energy-for-a-formulation-using-only-delay-and-the-parent-gap) of the scalar proof, now testing the least singular value and applying the polynomial derivative bound to scalar pairings. This latter conclusion assumes the indicated frame analyticity. Without initial invertibility it follows, for example, by additionally requiring $\bar M_{j-1}D_j\in A$ along with [(27.1.27)](#equation-matrix-tail-energy-and-a-bound-independent-a-uniform-result). No factorization of an arbitrary gap row by such matrices is assumed.

<a id="section-triangular-splitting-with-two-frequency-orders"></a>

## 27.2. Triangular splitting with two frequency orders

Under hypothetical failure a two-sided disk equation can force triangular splitting on separated bands. The related factorization estimates for a given algebra row are unconditional. The finite-cost version uses a small prescribed target in an exterior equation.

<a id="proposition-separated-bands-force-triangular-splitting-with-logarithmic-loss"></a>

### Proposition 27.2.1. Separated bands force triangular splitting with logarithmic loss (conditional)

Assume **failure alone** at the fixed $m,\delta$. A disk operator equation with two unknowns already detects failure on analytic targets of fixed finite rank as the rank increases. Both sides of this equation can be used. The proof uses [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) and [Proposition 25.3.2](stopped-histories-and-physical-laws.md#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption), with no Brownian or endpoint assumption. We obtain the exact triangular parts on the limiting matrix, up to an undetermined diagonal. This also gives an equivalent sufficient target for uniform division.

<a id="part-separated-bands-force-triangular-splitting-with-an-operator-equation"></a>

#### (i) An operator equation

Use regular bidisk laws of first marginal Haar, with strictly positive trigonometric polynomial density. In their $z$-Wold model write $W$ for the wandering space and $A=A_F:W^m\to W$ for the disk symbol of multiplication by a bidisk algebra row with $\delta\le |F|\le 1$ on the closed bidisk. Analytic operators below are bounded analytic functions on the disk. Take $C\ge1$ a common disk inverse bound with slack as in [Proposition 25.3.2](stopped-histories-and-physical-laws.md#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption).

Fix $k\ge2$. Under failure there are such varying rows and laws with analytic contractions $E:\mathbb C^k\to W,\ R:W^m\to\mathbb C^k$. For every numerical $k\times k$ matrix $B$ with $\|B\|\le1$ and diagonal zero, put $Y=E B R$. Consider

<a id="equation-separated-bands-force-triangular-splitting-with-logarithmic-an-operator-equation"></a>

$$
Y=\Lambda A+A\Phi+o_{L^2(dm;S_2)}(1)
\tag{27.2.1}
$$

 with uniformly bounded analytic $\Lambda:W\to W,\ \Phi:W^m\to W^m$. In the error condition only the **difference** need be Hilbert–Schmidt. For fixed $B$ let $d(B)$ be the infimum of the limsup of $\max(\|\Lambda\|_\infty,\|\Phi\|_\infty)$ in such splittings. Then, with $B_-$ strictly lower and $B_+$ strictly upper,

<a id="equation-separated-bands-force-triangular-splitting-with-logarithmic-an-operator-equation-2"></a>

$$
\boxed{\quad
         \tfrac12\|B_-\|\ \le\ d(B)\
                      \le C\max(\|B_-\|,\|B_+\|) .\quad}
\tag{27.2.2}
$$

 The lower estimate holds on every subsequence and even with $o(1)$ in integrated operator norm. The upper construction can take both terms with fixed finite ranks at most $k$ in the unknowns. All limiting errors in the constructions are uniform over $B$ at fixed $k$.

<a id="part-separated-bands-force-triangular-splitting-with-boundary-vectors-and-row-tests"></a>

#### (ii) Boundary vectors and row tests

Start with [Proposition 25.3.2(ii)](stopped-histories-and-physical-laws.md#part-division-on-the-marked-graphs-without-additional-choices-in) at grid size $k$, and use just the $k$ laws $\rho_i=\rho_{i1}$ in the equal mixture. Adjoin the mark $i$ to the physical space, with mass $1/k$ for each conditional on the first coordinate. Realize the analytic closure by functions constant across copies of the same $(z,w)$, with the mixture norm. Its shift is pure. Write

$$
\chi_i=\sqrt{k}\mathbf1_{\{\text{mark }i\}},\qquad
       e_i(\zeta)=J_\zeta^*\chi_i,\qquad
       E_0=[e_1\ \cdots\ e_k],\qquad R_0=E_0^* A .
$$

 Here $J_\zeta:W\to L^2(\widehat\mu_\zeta)$ is the physical isometry on the marked fibers, extended to lists componentwise. The isometry and $J_\zeta A_g=M_{g(\zeta,\cdot)}J_\zeta$ for each bidisk multiplier follow by testing against all $z$-shifts of wandering vectors. The columns $\chi_i$ are orthonormal on every fiber. Thus $E_0,R_0$ are contractions.

There are analytic vector approximants to $e_i$ with frequencies at least $L_i$, fixed-grid bounded in supremum norm, with $o(1)$ error in second mean. Indeed use

$$
a_i=\sqrt{k}\, B_i(X)B'_1(Y_{\rm tag})
                             (\bar\xi_i X)^{l_i} ,
$$

 where $X,Y_{\rm tag}$ are the two physical inner maps of [(25.3.11)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-additional-choices-in). These scalar functions belong to $z^{L_i}A(\mathbb D^2)$ and approximate $\chi_i$ in second norm on the marked law, by concentration and the peak sum bound in [(25.3.11)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-additional-choices-in). Their Wold representatives have the required properties. In particular $J_\zeta e_i=\chi_i+o_{L^2}(1)$ and $E_0^*E_0=I+o_{L^2}(1)$. On the other hand $e_i$ has **no frequencies above $D_i$**, by testing against $z^l W$ for $l>D_i$, using the first degree of $\rho_i$ and approximation of wandering vectors by analytic polynomials.

Row $i$ of $R_0$, denoted $r_i$, is within $o(1)$ in uniform boundary row norm of an analytic row with frequencies strictly above $L_i$. In fact replace $F$ by $V_{i1}/\rho_i$ in the physical pairing with $\chi_i$. The error follows by conditional Cauchy–Schwarz from [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) and the isometry, and the frequency assertion by testing against every wandering vector times $z^{-l},\ l\le L_i$, using [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements). For each individual law the density is bounded above and away from zero, so polynomial approximation in the mixture suffices in these pairings. These descriptions imply approximants $E,R$ as in [Proposition 27.2.1(i)](#part-separated-bands-force-triangular-splitting-with-an-operator-equation) within $o(1)$ in second norm of $E_0,R_0$, still with the high frequency conditions. The normalization is explained in [Proposition 27.2.1(iii)](#part-separated-bands-force-triangular-splitting-with-local-inverses-and-norm-control).

<a id="part-separated-bands-force-triangular-splitting-with-local-inverses-and-norm-control"></a>

#### (iii) Local inverses and norm control

For $j<k$ take $n_j=\lfloor L_{j+1}/2\rfloor$. We have $D_j+n_j<L_{j+1}$ eventually. Use [(25.3.13)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss) with $n_j$ in place of $L_{j+1}$ to obtain $H_j\in z^{-n_j} A(\mathbb D^2)^m$ of norm at most $C$ with $\|F H_j-1\|_{L^2(\rho_j)}=o(1)$. The proof is unchanged since $n_j\kappa_j/(TM)\to\infty$ by [(25.3.12)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2). Write $A_{H_j}=\zeta^{-n_j} A_{z^{n_j}H_j}$ on the boundary. Write $A^{\rm col}=A_{F^{\mathsf T}}:W\to W^m$, also an analytic contraction, and $A_{H_j^{\mathsf T}}$ for the row made of the components of $A_{H_j}$. Form columns and rows

$$
d_j=J_\zeta^{*\,\oplus m}(\chi_j H_j),\qquad
      \ell_j=e_j^* A_{H_j^{\mathsf T}}.
$$

 For the last index one may use a still higher finite $n_k$ with the same error by continuity and Fejér averaging of the frozen inverses, as in [(25.3.13)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss). Write $D=[d_j]$ and $L$ for the stack of $\ell_j$. Then

<a id="equation-separated-bands-force-triangular-splitting-with-logarithmic-local-inverses-and-norm-control"></a>

$$
\|D\|,\|L\|\le C,\qquad A D=E_0+o_{L^2}(1),\qquad
                 L A^{\rm col}=E_0^*+o_{L^2}(1).
\tag{27.2.3}
$$

 For $D$ use orthogonality of mark supports. For $L$ use the exact physical pairings with $\chi_j$, and Cauchy–Schwarz on each separate mark. The columns $d_j$ are within $o(1)$ in second mean of $A_{H_j}e_j$ by the physical approximation to $\chi_j$. This proves the first approximation in [(27.2.3)](#equation-separated-bands-force-triangular-splitting-with-logarithmic-local-inverses-and-norm-control) by applying $F$, and also gives approximants to $d_j$ with frequencies at least $-n_j$ by using the high approximants of [Proposition 27.2.1(ii)](#part-separated-bands-force-triangular-splitting-with-boundary-vectors-and-row-tests). The second approximation in [(27.2.3)](#equation-separated-bands-force-triangular-splitting-with-logarithmic-local-inverses-and-norm-control) uses the physical row pairing with $\chi_j(FH_j-1)$. The rows $\ell_j$ have frequencies at least $-D_j-n_j$, by the exact upper cutoff for $e_j$.

Here is the normalization used throughout. If a finite-rank boundary expression $Q_0$ has operator norm at most $K>0$ and has bounded analytic approximants $Q$ in $L^2(S_2)$ error $o(1)$, with uniformly bounded Hilbert–Schmidt norm for this fixed grid, multiply $Q$ by a scalar outer function with boundary modulus $\min(1,K/\|Q\|)$, positive at zero. Indeed the integrated negative logarithm of this modulus is at most $K^{-1}\int\|Q-Q_0\|$, so the outer function tends to one in second mean by its value at zero. This preserves lower frequency cuts and the second norm approximation. It gives the asserted contractions in [Proposition 27.2.1(ii)](#part-separated-bands-force-triangular-splitting-with-boundary-vectors-and-row-tests). The outer function can be constructed by exponentiating the analytic Poisson integral of the log modulus.

<a id="part-separated-bands-force-triangular-splitting-with-forced-splitting"></a>

#### (iv) Forced splitting

For every solution of [(27.2.1)](#equation-separated-bands-force-triangular-splitting-with-logarithmic-an-operator-equation), multiply on the left by $E_0^*$ and right by $D$, then average on the circle. By [(27.2.3)](#equation-separated-bands-force-triangular-splitting-with-logarithmic-local-inverses-and-norm-control) and the fixed $k$ approximations,

<a id="equation-separated-bands-force-triangular-splitting-with-logarithmic-forced-splitting"></a>

$$
B=\int E_0^*\Lambda E_0\,dm+
                        \int R_0\Phi D\,dm+o(1).
\tag{27.2.4}
$$

 The first integral has vanishing entries for $i<j$ up to $o(1)$ by $D_i<L_j$ and the high approximants to $e_j$. The second integral has vanishing entries for $i>j$ up to $o(1)$ by the lower bounds $L_i+1$ and $-n_j$ for the approximants to $r_i,d_j$. Only uniform operator bounds on the unknowns are used. Thus the first integral is $B_-$ plus a diagonal up to $o(1)$. Removing a diagonal costs at most two in operator norm, giving the lower bound.

For the converse take the two boundary expressions

$$
E_0 B_- L,\qquad D B_+ R_0 .
$$

 They have operator norms at most $C\|B_-\|,C\|B_+\|$, respectively. In the first replace $e_i$ by its high analytic approximant, which covers the negative frequencies of $\ell_j$ when $i>j$. In the second replace $d_i,r_j$ by their lower-cut approximants, again giving analytic products for $i<j$. Use the normalization of [Proposition 27.2.1(iii)](#part-separated-bands-force-triangular-splitting-with-local-inverses-and-norm-control) on each expression, omitting zero terms. This constructs analytic $P,\Phi$ of ranks at most $k$ with

$$
P A^{\rm col}= E_0 B_- E_0^*+o_{L^2(S_2)}(1),\qquad
        A\Phi=E_0 B_+ R_0+o_{L^2(S_2)}(1).
$$

 Here $P:W^m\to W$. In [(27.2.1)](#equation-separated-bands-force-triangular-splitting-with-logarithmic-an-operator-equation) take $\Lambda$ equal to the analytic approximation of $E_0 B_- E_0^*$, namely $P A^{\rm col}$. Its bound is at most $C\|B_-\|$. One can alternatively apply [Proposition 27.2.1(iii)](#part-separated-bands-force-triangular-splitting-with-local-inverses-and-norm-control) directly to $E_0 B_- E_0^*$, using $L_i>D_j$, to improve this bound to $\|B_-\|$. This proves the upper estimate and exhibits an additional left factorization of the lower triangle through $A^{\rm col}$.

<a id="part-separated-bands-force-triangular-splitting-with-a-sufficient-target-without-endpoint-hypotheses"></a>

#### (v) A sufficient target without endpoint hypotheses

The matrices $B_{ij}=1/(\pi(i-j))$ off the diagonal and zero on the diagonal are contractions. Indeed they compress multiplication on the circle by $i(\pi-t)/\pi$ for $0<t<2\pi$ (here $i$ multiplying the function denotes the imaginary unit), by direct Fourier integration. Their lower triangle evaluated on the normalized constant vector gives the pairing $(\sum_{j=1}^{k-1}1/j-(k-1)/k)/\pi$. Consequently a uniform exact splitting [(27.2.1)](#equation-separated-bands-force-triangular-splitting-with-logarithmic-an-operator-equation) for all the indicated Wold symbols and all analytic contractive targets factored through $\mathbb C^k$, with maximum norm $o(\log k)$, would imply uniform bidisk division at the fixed length and gap. Conversely uniform division supplies an exact bound independent of $k$ by multiplying the target on the left by the Wold symbol of a bounded column inverse to obtain $\Phi$.

The difficulty is to prove a sublogarithmic bound on the two unknowns. The known pointwise right inverses of $A(b)$ do not give analytic $\Phi$. The option to use $\Lambda$ simultaneously is essential to test, since the constructed targets split into two individually liftable terms even in a hypothetical failing family.

<a id="proposition-sharp-product-costs-for-factorizations-with-a-shared-variable"></a>

### Proposition 27.2.2. Sharp product costs for factorizations with a shared variable

This is unconditional for an individual algebra row. It also applies to any hypothetical sequence with unbounded inverse costs. The freely growing dimensions of the Hilbert factorizations are important. We do not require the two inverse costs of [Proposition 27.2.1](#proposition-separated-bands-force-triangular-splitting-with-logarithmic-loss) to be bounded independently of the rank to obtain this test.

<a id="part-sharp-product-costs-for-factorizations-with-definitions-and-result"></a>

#### (i) Definitions and result

Fix a row $F_*$ with $\delta\le|F_*|\le1$ throughout the closed bidisk, algebra inverse infimum $M$, and $\lambda=1/M$. Let $F=F_*\circ\pi$ range over compositions with bidisk algebra self-maps into the closed bidisk. For $d\ge1$ use the row

$$
F(z,w_1)\otimes\cdots\otimes F(z,w_d).
$$

 In a column contraction with Hilbert factorizations the entries are

$$
G_{j_1\ldots j_d}=
                P_{1,j_1}(z,w_1)\cdots P_{d,j_d}(z,w_d).
$$

 Use arbitrary finite-dimensional Hilbert spaces $H_l$, $H_0=H_d=\mathbb C$, with algebra entries $P_{l,j}:H_l\to H_{l-1}$. In the following most permissive version require only

<a id="equation-sharp-product-costs-for-factorizations-with-a-definitions-and-result"></a>

$$
\sup_{(z,w)\in\mathbb T^2,\ |a|\le1}
              \left\|\sum_j a_j P_{l,j}(z,w)\right\|\le1
\tag{27.2.5}
$$

 at every position, with $a$ an arbitrary numerical row. Call the infimum scaling to solve division of 1 in this class $M_{d,h}(F)$. That is, one multiplies $G$ by a single positive scalar cost. Then

<a id="equation-sharp-product-costs-for-factorizations-with-a-definitions-and-result-2"></a>

$$
\boxed{\quad \sup_\pi M_{d,h}(F_*\circ\pi)=M^d .\quad}
\tag{27.2.6}
$$

 The result remains true under the stronger requirement of row or column contraction on the operator lists in [(27.2.5)](#equation-sharp-product-costs-for-factorizations-with-a-definitions-and-result), or both. For $d=2$ it in particular holds for the usual product of the suprema of the Euclidean norms of the two lists of vector-valued factors, equivalently the following factorization bound:

$$
G_{ij}(z,w,v)=\sum_\alpha p_{i\alpha}(z,w)q_{\alpha j}(z,v),
       \quad
  \sup_{z,w}\Big(\sum_{i,\alpha}|p_{i\alpha}|^2\Big)^{1/2}
  \sup_{z,v}\Big(\sum_{\alpha,j}|q_{\alpha j}|^2\Big)^{1/2}.
$$

 All upper bounds follow from the scalar intermediate spaces and the product of composed near-optimal inverses. In these formulations the same conclusion holds with bounded holomorphic factors and supremum norms in the open bidisks. One can first dilate all factors, then use uniform continuity of the composed algebra row to obtain division up to arbitrarily small uniform error, which suffices in the lower estimates.

<a id="part-sharp-product-costs-for-factorizations-with-circle-operators"></a>

#### (ii) Circle operators

Use [Proposition 24.4.7(ii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators)–[Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) on this **fixed** row for any $k$ and additive error $\gamma>0$. The proof starts from [(24.4.46)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators) for the individual row and permits all these finite choices independently of a failure assumption. Keep cells $i,1$, densities $\rho_i$, corrected rows $V_i$. Their first marginals are Haar, $D_i<L_{i+1}$, and

<a id="equation-sharp-product-costs-for-factorizations-with-a-circle-operators"></a>

$$
\sup_z\int |F-V_i/\rho_i|(z,w)\rho_i(z,w)\,dm(w)
                    \le\lambda+\gamma=:\eta
\tag{27.2.7}
$$

 by the stronger conditional estimate [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2). For each position and mark use operator symbols on the common circle,

$$
\begin{aligned}
  T_{l,i}(z)&=\int\sum_j F_j P_{l,j}\,\rho_i\,dm(w),\\
  Q_{l,i}(z)&=\int\sum_j V_{i,j}P_{l,j}\,dm(w),\qquad
  U_{l,i}=T_{l,i}-Q_{l,i}.
 \end{aligned}
$$

 As multiplication operators $L^2(\mathbb T;H_l)\to L^2(\mathbb T;H_{l-1})$ these have norms at most $1,1+\eta,\eta$, respectively. The frequencies of $Q_{l,i}$ are strictly above $L_i$, by [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements) and analyticity, and those of $T_{l,i},U_{l,i}$ are at least $-D_i$. For the $d$-fold proof impose $L_{i+1}>dD_i$ using [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders). Therefore in any product of $Q$'s and $U$'s the circle integral is zero if **one** $Q$ has index strictly larger than all other indices. The operator order of the product is immaterial for this Fourier statement.

If the contraction paired with the tensor row is the constant $c$, integration in the separate leaves with any marks gives

<a id="equation-sharp-product-costs-for-factorizations-with-a-circle-operators-2"></a>

$$
\langle \mathbf1,T_{1,i_1}\cdots T_{d,i_d}
                                  \mathbf1\rangle=c
\tag{27.2.8}
$$

 in the convention linear in the second slot. The same identity has absolute error bounded by the uniform error if the pairing is only close to $c$.

<a id="part-sharp-product-costs-for-factorizations-with-explicit-two-leaf-bound"></a>

#### (iii) Explicit two-leaf bound

When $d=2$, $i>j$, the only terms remaining are

$$
c=\langle\mathbf1,U_{1,i}Q_{2,j}\mathbf1\rangle+
                     \langle\mathbf1,U_{1,i}U_{2,j}\mathbf1\rangle .
$$

 Weight by $1/(i-j)$ and sum over $i>j$. The first summand vanishes in the **opposite** triangle. Thus its weighted sum in absolute value is bounded by $\pi k\eta(1+\eta)$, applying the full skew matrix of [Proposition 27.2.1(v)](#part-separated-bands-force-triangular-splitting-with-a-sufficient-target-without-endpoint-hypotheses) on the Hilbert sum to the lists $U_{1,i}^*\mathbf1,Q_{2,j}\mathbf1$. The second summand is bounded individually. Consequently

<a id="equation-sharp-product-costs-for-factorizations-with-a-explicit-two-leaf-bound"></a>

$$
|c|\le \eta^2+
           \frac{\pi\eta(1+\eta)}
                    {\sum_{s=1}^{k-1}1/s-(k-1)/k}.
\tag{27.2.9}
$$

 An error in [(27.2.8)](#equation-sharp-product-costs-for-factorizations-with-a-circle-operators-2) just adds its supremum. This proves the two-leaf assertion with a quantitative grid size.

<a id="part-sharp-product-costs-for-factorizations-with-arbitrary-fixed-length"></a>

#### (iv) Arbitrary fixed length

Take $k\to\infty,\ \gamma\to0$ and a sequence of admissible factorizations with pairings within $o(1)$ uniformly of constants tending to $c$. We show $|c|\le\lambda^d$. For each position pass to the Hilbert ultraproduct of its circle spaces along a free ultrafilter on this sequence. For each **fixed** mark $i$ the lists of operators give bounded operators between the corresponding spaces, with norms at most $1,1+\lambda,\lambda$; ignore finitely many missing indices. Equations [(27.2.8)](#equation-sharp-product-costs-for-factorizations-with-a-circle-operators-2) and the vanishing property of [Proposition 27.2.2(ii)](#part-sharp-product-costs-for-factorizations-with-circle-operators) hold exactly on these ultraproducts for fixed indices, with $\mathbf1$ represented by the constant unit vectors at the two ends.

Now take a weak operator limit along a free ultrafilter in the mark $i$ for each $T_l,Q_l,U_l$. This only uses scalar limits of matrix entries against pairs of fixed vectors and the norm bounds. For any fixed ordered product its matrix element at the two constant vectors is separately weak operator continuous in each entry. Hence that matrix element for the product of the limits is given by successive scalar limits of the indices in **any** nesting order. In particular the product of the $T_l$ has matrix element $c$. Expand the product of $Q_l+U_l$. In each term containing a $Q$, take the scalar limit for one such index first, with the other indices fixed. The index exceeds all the others eventually along the ultrafilter, so the term is zero. Only the product of the $U_l$ remains. Its norm is at most $\lambda^d$, as required. This does not use joint weak continuity of a product. Using scalar near-optimal inverses for the upper estimate now proves [(27.2.6)](#equation-sharp-product-costs-for-factorizations-with-a-definitions-and-result-2).

<a id="part-sharp-product-costs-for-factorizations-with-what-this-rules-out"></a>

#### (v) What this rules out

For hypothetical failure one may choose $k$ at each original row so that every one of the first finitely many lengths has cost at least $(1-o(1))M^d$. Indeed for each fixed original row the proof works along the same sequence with $L_{i+1}/D_i\to\infty$. Also $C_F\le M$ and $C_F\ge M_{d,h}(F)^{1/d}$. Thus there is no uniform fractional saving in the product for such Hilbert factorizations. This includes the usual procedure of inserting an arbitrary operator between the factors and lifting the two variables by analytic functional calculus.

This does not give the same lower bound for unrestricted bounded analytic columns on the shared star. Their dependence on all leaves is allowed to be joint there. Nor does it give a lower bound of $M^d$ for $F^{\otimes d}(z,w)$ on one bidisk, in which all leaves coincide. The ordered lifts in [Proposition 41.1.1](tensor-powers-and-ordered-lifts.md#proposition-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power) and [Proposition 41.4.2](tensor-powers-and-ordered-lifts.md#proposition-infinite-ordered-lifts-and-operator-perturbations-of-the-normalized-row) concern that other problem.

<a id="proposition-the-two-sided-koszul-equation-on-separated-bands"></a>

### Proposition 27.2.3. The two-sided Koszul equation on separated bands

We quantify [Proposition 27.2.1](#proposition-separated-bands-force-triangular-splitting-with-logarithmic-loss) at a fixed inverse cost and use the correction row itself to prescribe a small analytic target on the Koszul differential. This gives a test of the cost of solving from both sides of a general operator. The lower bound reaches order $M^2$ already when the logarithm of the rank reaches order $M$. The upper construction solves the equation exactly.

<a id="part-the-two-sided-koszul-equation-on-statement"></a>

#### (i) Statement

Use an individual $F_*$, $M$, $\lambda=M^{-1}$ as in [Proposition 27.2.2](#proposition-sharp-product-costs-for-factorizations-with-a-shared-variable), $m\ge2$. Use the constant $C$ of [Proposition 27.2.1](#proposition-separated-bands-force-triangular-splitting-with-logarithmic-loss) for disk inverses. Fix $k\ge2$ and the numerical skew contraction $B$ of [Proposition 27.2.1(v)](#part-separated-bands-force-triangular-splitting-with-a-sufficient-target-without-endpoint-hypotheses), and put

$$
t=\|B_-\|=\|B_+\|,\qquad
   \frac1\pi\left(\sum_{j=1}^{k-1}\frac1j-\frac{k-1}{k}\right)
                  \le t\le\frac1\pi\sum_{j=1}^{k-1}\frac1j .
$$

 Write $p_k=1+\log(k-1)$. The upper bound follows by summing shift norms. Take compositions $F$ of this single parent and marked mixtures as in [Proposition 27.2.1](#proposition-separated-bands-force-triangular-splitting-with-logarithmic-loss), with accuracy going to zero at this **fixed $M,k$**. Use the analytic disk symbols

$$
A=A_F:W^m\to W,\qquad d=\iota_{A_F}:
             W\otimes\wedge^2\mathbb C^m\to W^m .
$$

 The notation for $d$ means the matrix of the usual Koszul differential in degree two, replacing each scalar entry by its Wold symbol. It is contractive, since physically it is multiplication by the differential of the row $F$. We have $A d=0$. There are analytic contractions $Z:W\otimes\wedge^2\mathbb C^m\to W$ factoring contractively through $\mathbb C^k$, for which the infimum $N$ of $\|\Omega\|_\infty$ over analytic operator solutions

<a id="equation-the-two-sided-koszul-equation-on-separated-statement"></a>

$$
A\Omega d=Z,\qquad\Omega:W^m\to W^m
\tag{27.2.10}
$$

 satisfies

<a id="equation-the-two-sided-koszul-equation-on-separated-statement-2"></a>

$$
\boxed{\quad
    \frac{(t-\lambda C p_k)_+}{2\lambda+C\lambda^2 p_k}
       \ \le\ \liminf N\ \le\ \limsup N\
       \le\min\{M^2,(1+C(1+\lambda)) M t\}.
   \quad}
\tag{27.2.11}
$$

 In particular for $M\ge8\pi C$ this is order $M\min(\log k,M)$, with constants depending only on the disk bound. For pairs $d=(-A_{F_2},A_{F_1})^{\mathsf T}$ up to sign. Thus the lower estimate is for ordinary two-sided division of an analytic operator by a row and the column of its components, after a numerical unitary rotation. For larger $m$ the target satisfies the compatibility condition at degree three automatically.

<a id="part-the-two-sided-koszul-equation-on-preparation-with-a-common-outer-function"></a>

#### (ii) Preparation with a common outer function

Use the notation of [Proposition 27.2.1](#proposition-separated-bands-force-triangular-splitting-with-logarithmic-loss) with a few distinctions. All $o(1)$ terms through [Proposition 27.2.3(iv)](#part-the-two-sided-koszul-equation-on-lower-estimate-and-the-second-use-of-the-row-error) refer to the accuracy at fixed $M,k$, not to the size of $\lambda$. Write $R_0=E_0^*A$, and let $R$ be the stack of **corrected** rows from [Proposition 27.2.3(ii)](#part-the-two-sided-koszul-equation-on-preparation-with-a-common-outer-function) there, before normalization. Then

<a id="equation-the-two-sided-koszul-equation-on-separated-preparation-with-a-common-outer-function"></a>

$$
R_0=R+\eta S,\qquad
          \eta=\lambda+\gamma,\qquad \|S\|\le1,\quad\|R\|\le1+\eta ,
                    \qquad\gamma\downarrow0.
\tag{27.2.12}
$$

 For the joint bound on the difference apply Cauchy–Schwarz separately on each marked fiber, with the first factor the conditional second norm of $F-V_i/\rho_i$, at most $\eta$. Summing with the factor $1/k$ from normalization of the mark indicators gives $\eta^2$ times the squared input norm by the isometry. The rows of $R$ have frequencies $>L_i$. Each row of $S$ has frequencies $\ge-D_i$, because this holds for $e_i^*A$.

Use the high analytic column approximants $E$ to $E_0$ of [Proposition 27.2.1](#proposition-separated-bands-force-triangular-splitting-with-logarithmic-loss) with frequencies $\ge L_i$ in column $i$. Use also the approximants to $D$ in [Proposition 27.2.1(iii)](#part-separated-bands-force-triangular-splitting-with-local-inverses-and-norm-control) with frequencies $\ge-n_i$ in column $i$. Denote this latter list now by $D'$. We can take

<a id="equation-the-two-sided-koszul-equation-on-separated-preparation-with-a-common-outer-function-2"></a>

$$
\|E\|_\infty\le1,\quad\|D'\|_\infty\le C,\quad
       \|A D'-E\|_\infty=o(1),\quad
    \|E-E_0\|_{L^2(S_2)}+\|D'-D\|_{L^2(S_2)}=o(1).
\tag{27.2.13}
$$

 Indeed first use the normalization in [Proposition 27.2.1(iii)](#part-separated-bands-force-triangular-splitting-with-local-inverses-and-norm-control) on both lists separately, multiplying even the delayed columns by a common analytic scalar on each list. The difference $A D'-E$ now tends to zero in second mean. If its second norm is $\epsilon^2$, multiply both lists by the same outer function of modulus $\min(1,\epsilon/\|A D'-E\|)$ on the boundary, taking the value 1 where the difference vanishes. Omit this step for zero difference. The integrated negative log is at most $\epsilon$, so [(27.2.13)](#equation-the-two-sided-koszul-equation-on-separated-preparation-with-a-common-outer-function-2) follows without changing any lower frequency bounds. In particular $E_0^*E=I+o(1)$ in second mean. Choose an analytic inverse symbol $G$ obtained by composing an algebra inverse of the old row, with

$$
A G=I,\qquad \|G\|_\infty\le M+o(1).
$$

<a id="part-the-two-sided-koszul-equation-on-target-and-upper-estimates"></a>

#### (iii) Target and upper estimates

Set

$$
Y=E B R,\qquad Z=\eta^{-1}Y d .
$$

 This factors contractively since $R d=-\eta S d$ on the boundary. We may always take $\Omega=G Y/\eta$, but a better elementary estimate uses $Z$ directly. In fact with the analytic operator $J_G u=G\wedge u$, from degree one to degree two, $d J_G+G A=I$. Its norm is at most $M+o(1)$ by the physical multiplication realization and the alternating tensor norm. It follows that $Z J_G d=Z$. Thus $G Z J_G$ solves [(27.2.10)](#equation-the-two-sided-koszul-equation-on-separated-statement) with cost at most $M^2+o(1)$.

For the lower triangle $E B_- S$ is analytic by $L_i>D_j$ for $i>j$. Use $-G E B_- S$ for this part of $\Omega$, of cost $(M+o(1))t$. For the upper triangle use

$$
\eta^{-1}
          \big[D' B_+ R+G(E-A D')B_+R\big].
$$

 Both terms are analytic by $L_j>n_i$ for $i<j$, and the cost is at most $(C+o(1))(1+\eta)t/\eta$. Applying $A$ and $d$ gives exactly the required part. This proves the upper estimates.

<a id="part-the-two-sided-koszul-equation-on-lower-estimate-and-the-second-use-of-the-row-error"></a>

#### (iv) Lower estimate and the second use of the row error

Take analytic solutions with bounded norms at this fixed $M,k$. By the upper estimates this suffices to bound the infimum. The homotopy identity in [Proposition 27.2.3(iii)](#part-the-two-sided-koszul-equation-on-target-and-upper-estimates) yields

$$
Y=\Lambda A+\eta A\Omega,\qquad
                       \Lambda=(Y-\eta A\Omega)G ,
$$

 since the difference before multiplication by $G$ kills $d$. Write $\int$ for a circle average. On multiplying by $E_0^*$ and $D'$ as in [Proposition 27.2.1](#proposition-separated-bands-force-triangular-splitting-with-logarithmic-loss), put

$$
L=\int E_0^*\Lambda E,\qquad P=\int R\Omega D'.
$$

 Using [(27.2.12)](#equation-the-two-sided-koszul-equation-on-separated-preparation-with-a-common-outer-function)–[(27.2.13)](#equation-the-two-sided-koszul-equation-on-separated-preparation-with-a-common-outer-function-2), $R D'=E_0^*A D'-\eta S D'$, and $\|B\|\le1$, we obtain

<a id="equation-the-two-sided-koszul-equation-on-separated-lower-estimate-and-the-second-use"></a>

$$
B=L+\eta P+V,\qquad
            \|V\|\le\eta C+\eta^2 C\|\Omega\|_\infty+o(1).
\tag{27.2.14}
$$

 The matrix $L$ is lower triangular including its diagonal by the upper cutoff on $E_0$ and lower cutoff on $E$. The matrix $P$ is upper triangular including its diagonal by the bounds on $R,D'$. More importantly,

<a id="equation-the-two-sided-koszul-equation-on-separated-lower-estimate-and-the-second-use-2"></a>

$$
\|L\|\le\eta^2(M+o(1))\|\Omega\|_\infty
                                                    +o(1).
\tag{27.2.15}
$$

 Indeed $\int E_0^* Y G E=\int B R G E+o(1)=o(1)$ because $R$ has strictly positive frequencies. In $\eta\int E_0^* A\Omega G E$ the same argument kills the part with $R$, leaving only $\eta^2\int S\Omega G E$. This second cancellation is needed for the scale in [(27.2.11)](#equation-the-two-sided-koszul-equation-on-separated-statement-2).

Apply strict lower triangular truncation to [(27.2.14)](#equation-the-two-sided-koszul-equation-on-separated-lower-estimate-and-the-second-use). Removing the diagonal of $L$ costs a factor at most two and the upper matrix disappears. The truncation applied to $V$ costs at most $p_k$, by averaging unitary diagonal conjugations with the kernel $\sum_{s=1}^{k-1} e^{-isu}$, of modulus at most $\min(k-1,\pi/|u|)$ for $0<|u|\le\pi$. Therefore

$$
t\le 2\eta^2(M+o(1))\|\Omega\|_\infty+
                p_k(\eta C+\eta^2 C\|\Omega\|_\infty)+o(1) .
$$

 This gives [(27.2.11)](#equation-the-two-sided-koszul-equation-on-separated-statement-2). To check the order, $p_k\le 2\sum_{s=1}^{k-1}1/s\le4\pi t$, since $\sum_{s=1}^{k-1}1/s\ge2(k-1)/k$ by induction from $k=2$. Thus $M\ge8\pi C$ makes the numerator at least $t/2$. The order assertion follows, including the two-point case.

<a id="part-the-two-sided-koszul-equation-on-the-second-intertwining-relation"></a>

#### (v) The second intertwining relation

Each composition has inverse cost at most $M$, and at least $1/\eta$ by the individual corrected tests. Taking $k$ of order $\exp M$ forces the full quadratic order even for these specially factored $Z$. This does not contradict the smaller tensor costs of selected rows for coefficients commuting with the parent. The intervening operator here is arbitrary. For upper bounds using commutation a necessary condition to examine is which part of the off-diagonal prescription can be retained on operators that also intertwine the second shift. No upper estimate better than [(27.2.11)](#equation-the-two-sided-koszul-equation-on-separated-statement-2) is proved for the unrestricted operators.

<a id="section-moment-centers-and-the-enlarged-cone"></a>

## 27.3. Moment centers and the enlarged cone

Recentering changes the moments to be estimated at each scale. An adaptive polynomial correction lets one sum them with a power of a double logarithm in the larger cone. The nested atom example tests the limitations of a correction whose degree stays fixed.

<a id="proposition-angular-separation-and-the-direction-of-a-vector-measure"></a>

### Proposition 27.3.1. Angular separation and the direction of a vector measure

Coordinates are $(z,w)=(t,t\lambda)$ on the torus. For $D>1$ let $\mathcal A_D$ be the uniform closure of polynomials in $t^n\lambda^j$, $n\ge0,\ |j|\le Dn$. Every original algebra function in the new coordinates has support $0\le j\le n$. The question at this stage is division in a fixed larger cone. The margin $D-1$ enters constants.

<a id="part-angular-separation-and-the-direction-of-a-scalar-estimate-simultaneously-on-all-components"></a>

#### (i) A scalar estimate simultaneously on all components

Let $V$ be any finite complex Euclidean-vector-valued measure whose components annihilate $\mathcal A_D$, using the bilinear pairing. Its Fourier support lies in

<a id="equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all"></a>

$$
r>-|s|/D
\tag{27.3.1}
$$

 for indices $(r,s)$ in $t,\lambda$. For dyadic $N\ge1$ we construct positive trigonometric probability kernels $K_N$, supported in frequency in $(-N,N)^2$, and transitions $Q_{N,B}$ with $K_N=Q_{N,B}*K_{BN}$ for a fixed sufficiently large dyadic factor $B$. Put, pointwise on the torus,

$$
V_N=K_N*V,\qquad M_N=Q_{N,B}*|V_{BN}|,\qquad
                          E_N=M_N-|V_N|.
$$

 Then

<a id="equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-2"></a>

$$
E_N\ge0,\qquad \sum_{N\ \mathrm{dyadic}}\int E_N\,dm
                                                  \le(\log_2 B)\|V\|.
\tag{27.3.2}
$$

 Here $m$ in integrals is product Haar and $\|V\|$ is total variation. For any fixed $c_0\ge0$, take $B=B(D,c_0)$ sufficiently large. At each $N,x$ there is one linear functional $a_{N,x}$ on

$$
\mathcal L_N=\{t^{-\lfloor c_0 N\rfloor}G(t,t\lambda):
                                      G\in A(\mathbb D^2)\}
$$

 with norm at most $C=C(D,c_0)$ on the uniform norm, such that

<a id="equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3"></a>

$$
|(K_N*(T V))(x)-a_{N,x}(T)V_N(x)|
                       \le C\|T\|_\infty \sqrt{M_N(x)E_N(x)}
                                      \qquad(T\in\mathcal L_N).
\tag{27.3.3}
$$

 This works even if the multiplier is chosen after the scale and point, and the constants do not grow with the dimension of $V$. In particular when $V_N$ is nonzero the error relative to its length has a squared estimate with weight of the **first power** of that length on the set $M_N\le2|V_N|$. The remaining $M_N$ mass, summed over the other sets, is bounded by $2(\log_2 B)\|V\|$. A total square error without such a weight is not asserted.

<a id="part-angular-separation-and-the-direction-of-kernels"></a>

#### (ii) Kernels

Write $P_N(\theta)=N/(1+N^2\theta^2)$ on $[-\pi,\pi]$ as a size majorant, not a normalized measure. In one coordinate take the normalized Fejér kernel $L_N$ with Fourier multiplier $(1-|k|/N)_+$. Define the one-coordinate $K_N$ as the convolution product of $L_{2^iN}$ for $i\ge0$, and $Q_{N,B}$ as the product for $0\le i<\log_2 B$. On the two-torus use tensor products with the same index in both coordinates. We distinguish the dimensions by the argument. The infinite product converges uniformly for fixed $N$ since only finitely many Fourier coefficients remain and each multiplier converges. All kernels are nonnegative probabilities. The required transition identity follows from the products. In particular [(27.3.2)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-2) follows by telescoping the nondecreasing first norms of the $V_N$, bounded by total variation.

In one coordinate

<a id="equation-angular-separation-and-the-direction-of-a-kernels"></a>

$$
K_N\le C P_N,\qquad  c_B P_N\le Q_{N,B}\le C_B P_N
                                                  \quad (B\ge4).
\tag{27.3.4}
$$

 For the first bound the symbol is $q(k/N)$, where

$$
q(x)=\prod_{i\ge0}(1-2^{-i}|x|)_+ .
$$

 This notation means each factor is truncated at zero. The even function is supported on $[-1,1]$ and has bounded first and second derivatives on each of $(-1,0),(0,1)$, by the summability of the factors' derivative bounds. Its first derivative has bounded variation, allowing the jumps at $0,\pm1$. Thus the sum of absolute second differences at step $1/N$ is $O(1/N)$, giving the bound by twice summing by parts together with the trivial $O(N)$ bound. The same proof gives the upper bound for the finite product. For $L_N*L_{2N}$, integrate with $|y|\le1/(2N)$ in the second factor. There $L_{2N}(y)\ge cN$, and

$$
L_N(\theta-y)\ge c\,\frac{N}{1+N^2\theta^2}
                                         \sin^2(N(\theta-y)/2).
$$

 The average of that sine square on this interval is bounded below by an absolute positive constant by translation and fixed interval length after scaling. This gives the lower bound. Further convolutions preserve it up to constants depending on $B$, by restricting each additional variable to a centered interval of length comparable to its reciprocal index. This proves [(27.3.4)](#equation-angular-separation-and-the-direction-of-a-kernels). We also use $P_N*P_N\le C P_N$, by splitting according to which distance is at least half the output distance.

<a id="part-angular-separation-and-the-direction-of-frequency-separation-and-removal-of-the-fine-smoothing"></a>

#### (iii) Frequency separation and removal of the fine smoothing

For any test in $\mathcal L_N$, the low output $K_N*(TV)$ uses only input frequencies of $T$ and $V$ in a square $[-C_1 N,C_1 N]^2$, where $C_1$ depends on $c_0,D$. Indeed write a frequency of $T$ as $(n-d,j)$ with $0\le j\le n,\ d=\lfloor c_0 N\rfloor$, and that of $V$ as $(r,s)$. At an allowed output $|s|\le N+n$ and

$$
N>n-d+r>n-d-(N+n)/D .
$$

 This bounds $n$ since $D>1$. The remaining bounds follow by subtraction. One first uses polynomials, then uniform approximation. Apply a smooth product multiplier in both variables to $T$, equal to one on this square and zero off the square of twice its size, obtaining $T_0$ with $\|T_0\|\le C\|T\|$ by two finite differences. Thus

<a id="equation-angular-separation-and-the-direction-of-a-frequency-separation-and-removal-of-the"></a>

$$
(K_N*(T V))(x)=\int K_N(x-y) T_0(y)\,dV(y)
                        =\int H_{T,x}(y) V_{BN}(y)\,dm(y),
\tag{27.3.5}
$$

 using additive coordinates. To obtain the last integrand apply to $K_N(x-\cdot)T_0$ a product multiplier with symbol in each coordinate $\chi(k/(BN))/q(k/(BN))$. Here $\chi$ is smooth, one on $[-1/4,1/4]$, supported in $(-1/2,1/2)$, and $B\ge4$ is large enough for the frequencies of the product to be in the indicated plateau. The multiplier is real even, and it cancels $K_{BN}$ there. Its convolution kernel is bounded by $C P_{BN}$ by the same derivative and difference argument as in [(27.3.4)](#equation-angular-separation-and-the-direction-of-a-kernels), since $q$ is bounded below on that support. Thus

$$
|H_{T,x}(y)|\le C \|T\|\, Q_{N,B}(x-y)
$$

 by [(27.3.4)](#equation-angular-separation-and-the-direction-of-a-kernels), the convolution comparison, and fixed $B$.

<a id="part-angular-separation-and-the-direction-of-the-direction-estimate"></a>

#### (iv) The direction estimate

For $M_N(x)>0$ take

$$
a_{N,x}(T)=M_N(x)^{-1}\int H_{T,x}(y)|V_{BN}(y)|\,dm(y).
$$

 Use zero when $M_N=0$. Take a unit vector $e$ in the direction of $V_N(x)$, arbitrary if it vanishes. Under weight $Q_{N,B}(x-y)|V_{BN}(y)|\,dm(y)$, the integral of the squared difference of the unit direction at $y$ from $e$ is exactly $2E_N(x)$ by expansion. Zero values have zero weight. Subtract $a_{N,x}(T)M_N e$ in [(27.3.5)](#equation-angular-separation-and-the-direction-of-a-frequency-separation-and-removal-of-the), use Cauchy–Schwarz, then replace $M_N e$ by $V_N$ at cost $\le C\|T\| E_N$. This proves [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3).

<a id="part-angular-separation-and-the-direction-of-a-gap-consequence"></a>

#### (v) A gap consequence

Suppose that $V$ contains simultaneous components $U,F_1U,\ldots,F_m U$, with $U$ a scalar or vector measure and $F$ an original parent with gap $\delta$ and upper bound one. These products do annihilate $\mathcal A_D$ when $U$ does, since it is an algebra. Take $c_0=1$. Write $f_N=(a_{N,x}(F_i))_i$. Then

<a id="equation-angular-separation-and-the-direction-of-a-a-gap-consequence"></a>

$$
\begin{aligned}
 |(FU)_N-f_N\otimes U_N|&\le C\sqrt{M_N E_N},\\
 |U_N|&\le C |(F U)_N|+C\sqrt{M_N E_N}.
 \end{aligned}
\tag{27.3.6}
$$

 Constants may now depend on $m,\delta$. In fact [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) at $u=N,\ v=(1+q_0)N$, $q_0$ a sufficiently large fixed integer, gives $J_N\in\mathcal L_N^m$, $\|J_N\|\le C$ with $FJ_N=1+t^{q_0 N}H$, $H$ an original algebra multiplier in these coordinates. The last term times $U$ has zero $K_N$ smoothing by the frequency argument in [Proposition 27.3.1(iii)](#part-angular-separation-and-the-direction-of-frequency-separation-and-removal-of-the-fine-smoothing), since $q_0>1+1/D$ suffices. Thus $U_N=\sum_i K_N*((J_N)_i F_i U)$. Apply [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) to get the second inequality. In the important case $V=(U,FU)$ the two inequalities imply that off a set of finite total $M_N$ mass, $U_N$ has norm comparable to $M_N$ and $f_N$ is bounded away from zero. More precisely this holds if $E_N/M_N$ is below a sufficiently small fixed constant and $M_N>0$, by rearranging [(27.3.6)](#equation-angular-separation-and-the-direction-of-a-a-gap-consequence). Bounds are uniform over original parents, component dimensions and measures.

The two estimates concern a common measure direction, not an assertion that the angularly smoothed row itself has the gap. One possibility is to combine them with the determinant identities of a norming measure. Taking $D=1$ would invalidate the frequency separation in [Proposition 27.3.1(iii)](#part-angular-separation-and-the-direction-of-frequency-separation-and-removal-of-the-fine-smoothing).

<a id="lemma-a-conserved-scalar-and-a-necessary-large-change-of-direction"></a>

### Lemma 27.3.2. A conserved scalar and a necessary large change of direction (conditional)

This result concerns the larger cones of [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure), all row lengths. A vector of finitely many moments has a scalar observation which is zero at the first scale and has integral approaching one at the final scale under failure. There are two formulas for it. One has controlled changes through any fixed number of scales. The other has zero second derivative on the relevant tangent spaces. Together they isolate a necessary concentration, with a lower bound on mass rather than a count of exceptional locations.

<a id="part-a-conserved-scalar-and-a-necessary-common-data-and-conclusion"></a>

#### (i) Common data and conclusion

Fix $D>1,\ m\ge2,\ 0<\delta<1$. Let $F(t,t\lambda)$ come from an original algebra parent with $\delta\le|F|\le1$ on the closed bidisk. Write $h^{-1}$ for the minimum cost as an infimum in $\mathcal A_D$ of [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure). This is finite by individual algebra inversion in the original variables. Test whether $h$ can tend to zero, allowing the parent to change. By the argument of [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) for this uniform algebra there are a probability $\sigma$ on the two-torus and a column $g$, $|g|=1,\ Fg=h$ almost everywhere for $\sigma$, such that

$$
\mu_i=(F_i-h\bar g_i)\sigma
                 \quad\text{annihilates }\mathcal A_D
                         \qquad(1\le i\le m).
$$

 Indeed minimax gives a law attaining unit squared distance for columns with target $h$. Passing to the Hilbert closure uses one fixed algebra inverse to make exact corrections. Near-minimizers converge there to a unit-modulus minimizer $g$, and the norm-one multiplier of $g$ gives $M_F^*1=h g$ as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects). This proof uses only an inverse in the algebra, its action by multiplication, and the supremum norm. Define the vector measures

<a id="equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion"></a>

$$
\nu_{ij}=(F_i\mu_j-F_j\mu_i)/h\quad (i<j),\qquad
 U=(\mu,\nu),\qquad V=(U,F\otimes U,F^{\otimes2}\otimes U).
\tag{27.3.7}
$$

 The numerator in $\nu$ has the factor $h$ pointwise, hence $\|V\|\le C_m$. All coordinates annihilate $\mathcal A_D$ since it is an algebra. In particular $K_1*V=0$.

Use [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure) with $c_0=3$ and a fixed large dyadic $B$ as there. For the rest of this argument take $N=1,2,4,\ldots$, $V_N=K_N*V,\ M_N=Q_{N,B}*|V_{BN}|,\ E_N=M_N-|V_N|$. Write $e_N=V_N/|V_N|$ at nonzero values, choosing a fixed unit vector at zeros. When looking at **successive** scales use $Q=Q_{N,2}$ and $R_N=Q*|V_{2N}|$. We claim

<a id="equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-2"></a>

$$
h\le h_0\quad\Longrightarrow\quad
 \sum_N\int\!\!\int Q_{N,2}(x-y)|V_{2N}(y)|
                         |e_{2N}(y)-e_N(x)|^3\,dm(y)dm(x)
                                                   \ge c>0,
\tag{27.3.8}
$$

 with constants depending only on the fixed data. The same sum with exponent two instead of three is exactly $2\|V\|$, by telescoping. Thus a fixed positive mass of the weighted squared change must occur at direction changes of a fixed positive size. We will use the one-sided bound, writing $\mathcal J$ for the left side of [(27.3.8)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-2),

<a id="equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-3"></a>

$$
\sum_N\int E_N^{3/2}/\sqrt{M_N}\,dm
                                                        \le C_B\mathcal J .
\tag{27.3.9}
$$

 Ratios with zero denominator here and below are taken as zero. This inequality need not be reversed for the proof.

<a id="part-a-conserved-scalar-and-a-necessary-the-moment-vectors-near-their-regular-set"></a>

#### (ii) The moment vectors near their regular set

Write $u=(u_\mu,u_\nu)\in\mathbb C^m\oplus\mathbb C^{\binom m2}$. Consider the real smooth cone

<a id="equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular"></a>

$$
v=(u,b\otimes u,b^{\otimes2}\otimes u),\qquad
                b\ne0,\quad u\ne0,\quad u_\mu=c\, b
\tag{27.3.10}
$$

 for complex $c$, viewing $b$ as its list of entries. Its parameters on the unit sphere stay in a fixed compact part when $|b|$ is bounded above and below. The embedding has a smooth inverse there: recover $u$ from the first block, $b$ by contracting the second block with $u^*/|u|^2$ on its last index, and $c=b^*u_\mu/|b|^2$ in column notation.

There is a fixed compact part $S_0$ of the unit directions of [(27.3.10)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular) with

<a id="equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular-2"></a>

$$
\operatorname{dist}(e_N,S_0)
                         \le C\big(\sqrt{E_N/M_N}+h\big)
                                            \quad(M_N>0).
\tag{27.3.11}
$$

 Indeed take $f_N=(a_{N,x}(F_i))_i$ from [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure). Use [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) on the first and second blocks to get $V_N=(U_N,f_N\otimes U_N,f_N^{\otimes2}\otimes U_N)+O(\sqrt{M_N E_N})$. Here and below constants may change with the fixed data. When $E_N/M_N$ is small this gives $|U_N|\ge c M_N$, so [(27.3.6)](#equation-angular-separation-and-the-direction-of-a-a-gap-consequence) implies $|f_N|\ge c'>0$. By [(27.3.7)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion), $f_N\wedge(\mu_N)=O(\sqrt{M_N E_N}+hM_N)$. Replace $\mu_N$ by its orthogonal projection onto the span of $f_N$ and normalize. This proves [(27.3.11)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular-2) when the right side is small. In the other case increase the constant. Take the bounds on $|b|$ slightly wider if necessary so that $S_0$ includes all directions in [(27.3.10)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular) with $\delta\le |b|\le1$.

<a id="part-a-conserved-scalar-and-a-necessary-two-scalar-observations"></a>

#### (iii) Two scalar observations

We construct a real valued function $\Phi$, positively homogeneous of degree one, smooth on the sphere with bounded derivatives through order three. Near the compact directions in [Lemma 27.3.2(ii)](#part-a-conserved-scalar-and-a-necessary-the-moment-vectors-near-their-regular-set) let $b=b(v)$ be recovered as above, $p=b^*/|b|^2$, and use

<a id="equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations"></a>

$$
\Phi(v)=\Re L_b(v),\qquad
         L_b(v)=3p v_{0,\mu}
                 -3(p\otimes p)v_{1,\mu}
                 +(p\otimes p\otimes p)v_{2,\mu}.
\tag{27.3.12}
$$

 Here $v_{i,\mu}$ selects the part with last index in the $\mu$ block. Extend with a smooth cutoff on the sphere equal to one on a neighborhood of $S_0$ and zero outside a slightly larger regular neighborhood, and set the value at zero to zero. On [(27.3.10)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular) in that neighborhood $L_b(v)=c$. More precisely, with another fixed anchor $b_0$ the value there is $c[1-(1-p_0 b)^3]$. Therefore

<a id="equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-2"></a>

$$
D^2\Phi(v)[w,w]=0
           \quad\text{for }w\text{ tangent to (27.3.10) at }v
                                                 \quad(v\in S_0).
\tag{27.3.13}
$$

 In detail the first derivative of $L_{b(v)}(v)$ at such a point is the linear functional $L_{b_0}$ with $b_0=b(v)$, since the derivative in its moving argument vanishes. On any smooth curve of [(27.3.10)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular) through the point the difference from the fixed functional is $O(|s|^3)$ in curve parameter $s$. Its ambient first derivative is zero, proving [(27.3.13)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-2). A linear inverse approximation instead of the displayed second order correction would not give this identity.

The second observation uses delayed inverses $J_N$ with $\|J_N\|\le C,\ t^N J_N$ original algebra columns and $FJ_N=1+t^{qN}H_N$, with $q$ a large fixed integer, from [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results). Put

$$
T_N=K_N*(J_N\cdot\mu).
$$

 Then

<a id="equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3"></a>

$$
\begin{aligned}
 |\Re T_N-\Phi(V_N)|&\le C(\sqrt{M_N E_N}+h M_N),\\
 |T_N-Q_{N,2}*T_{2N}|&\le C h M_N.
 \end{aligned}
\tag{27.3.14}
$$

 For the first, [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) gives $T_N=a_{N,x}(J_N)\cdot\mu_N+O(\sqrt{M_N E_N})$. Applying it also in $U_N=\sum_i K_N*((J_N)_i F_i U)$, valid by the high delay, gives $|1-a_{N,x}(J_N)\cdot f_N|\le C\sqrt{E_N/M_N}$ when $E_N/M_N$ is small. Use the projection in [Lemma 27.3.2(ii)](#part-a-conserved-scalar-and-a-necessary-the-moment-vectors-near-their-regular-set) and [(27.3.12)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations), and the crude bound $C M_N$ otherwise. For the second, subtract $(FJ_{2N})(J_N\cdot\mu)$ and $(FJ_N)(J_{2N}\cdot\mu)$ after smoothing by $K_N$. Terms with $H_N,H_{2N}$ vanish by the frequency separation of [Proposition 27.3.1(iii)](#part-angular-separation-and-the-direction-of-frequency-separation-and-removal-of-the-fine-smoothing), since $qN-2N$ is large compared with $N$. What remains is, up to signs, $h$ times smoothed products of $\nu_{ij}$ with $2$-by-$2$ minors of the two columns. These multipliers have delay at most $3N$. Formula [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) gives the bound. This verifies the one-step comparison without any determinant condition imposed on unrelated measures.

<a id="part-a-conserved-scalar-and-a-necessary-direction-changes-and-normal-components"></a>

#### (iv) Direction changes and normal components

For each $N,x$ integrate over $y$ with weight $Q_{N,2}(x-y)|V_{2N}(y)|\,dm(y)$, denoting that integral by $I_{N,x}$. Write $d=e_{2N}(y)-e_N(x)$. Then

$$
I_{N,x}(1)=R_N,\qquad I_{N,x}(|d|^2)=2(R_N-|V_N|),
               \qquad 0\le R_N-|V_N|\le E_N .
$$

 In particular $(R_N-|V_N|)^{3/2}/\sqrt{R_N}\le C I_{N,x}(|d|^3)$ by Hölder. To see [(27.3.9)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-3), write $B=2^l$ and expand

$$
E_N=\sum_{i=0}^{l-1} Q_{N,2^i}*
                   (R_{2^i N}-|V_{2^i N}|).
$$

 Use the identity transition for $i=0$. Each $Q_{N,2^i}* R_{2^i N}\le M_N$. Apply the inequality for the $3/2$-power of a sum of $l$ terms and weighted Jensen to each term with this denominator. Then integrate and sum in $N$, proving [(27.3.9)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-3).

For a smooth real function $P$ on the sphere extended positively homogeneously, write

$$
\mathcal D_N P=Q_{N,2}*P(V_{2N})-P(V_N).
$$

 With the convention at zero already stated, Euler's formula gives the exact cancellation of the constant and linear terms in the following expansion:

<a id="equation-a-conserved-scalar-and-a-necessary-large-direction-changes-and-normal-components"></a>

$$
\mathcal D_N P
            =\tfrac12 I_{N,x}\big(D^2P(e_N)[d,d]\big)
                                     +O_P(I_{N,x}(|d|^3)).
\tag{27.3.15}
$$

 For $|d|\le1/2$ use Taylor's formula on a compact annulus, and for larger $d$ use boundedness. Indeed $I_{N,x}(e_{2N})=V_N$, so the integrated affine Taylor polynomial at $e_N$ equals $P(V_N)$ even if the latter vector is zero.

There is a smooth nonnegative degree-one homogeneous $P$ vanishing on the regular directions of [(27.3.10)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular) near $S_0$, whose Hessian there is bounded below by a positive constant times squared orthogonal distance to the tangent space of the cone. To construct it, define $\pi(v)$ by taking $b(v)$ as in [Lemma 27.3.2(ii)](#part-a-conserved-scalar-and-a-necessary-the-moment-vectors-near-their-regular-set), projecting the first block's $\mu$ component onto $b(v)$ and rebuilding [(27.3.10)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular) with unchanged $\nu$ component. This is a smooth homogeneous retraction locally. Take $P(v)=|v-\pi(v)|^2/|v|$ there, extended with a smooth nonnegative cutoff as in [Lemma 27.3.2(iii)](#part-a-conserved-scalar-and-a-necessary-two-scalar-observations). At a unit point on the cone the Hessian is $2|(I-D\pi)d|^2$, which has the stated lower bound since $D\pi$ maps into the tangent space.

Let $z_N(x)$ be a nearest point of $S_0$ to $e_N(x)$, and $d^\perp$ the real normal component of $d$ at $z_N(x)$. A measurable near-nearest choice with twice the distance is enough, obtained from a countable dense set off $S_0$ and using $e_N$ on it. By [(27.3.11)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular-2), the Hessian in [(27.3.15)](#equation-a-conserved-scalar-and-a-necessary-large-direction-changes-and-normal-components) is bounded below by

$$
2 |d^\perp|^2-C(\sqrt{E_N/M_N}+h)|d|^2 .
$$

 This uses Lipschitz dependence of the ambient Hessian on the unit sphere. The integrated sum of the error is $O(\mathcal J+h)$ by [(27.3.9)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-3), [(27.3.2)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-2) and the bound on $I_{N,x}(|d|^2)$.

For any of the continuous homogeneous functions used here,

<a id="equation-a-conserved-scalar-and-a-necessary-large-direction-changes-and-normal-components-2"></a>

$$
\lim_{N\to\infty}\int P(V_N)\,dm
                                =\int P(dV/d\sigma)\,d\sigma .
\tag{27.3.16}
$$

 For a continuous density relative to $\sigma$, subtract $P((K_N*\sigma)(x)\,(dV/d\sigma)(x))$ and use the bounded Lipschitz constant of $P$, uniform continuity and concentration of $K_N$. Then approximate bounded measurable densities in first norm with respect to $\sigma$ by continuous ones. This also applies to the Euclidean norm and proves the telescoping statement after [(27.3.8)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-2). The terminal direction is within $O(h)$ of $S_0$ for $h\le\delta/2$, since $d\mu/d\sigma=F+O(h)$, $|F|\ge\delta$ and the other coordinates are bounded. Thus the limiting integral for the nonnegative $P$ above is $O(h^2)$. At $N=1$ it is zero. Sum [(27.3.15)](#equation-a-conserved-scalar-and-a-necessary-large-direction-changes-and-normal-components) and use the lower bound to get

<a id="equation-a-conserved-scalar-and-a-necessary-large-direction-changes-and-normal-components-3"></a>

$$
\sum_N\int I_{N,x}(|d^\perp|^2)\,dm(x)
                                              \le C(\mathcal J+h).
\tag{27.3.17}
$$

<a id="part-a-conserved-scalar-and-a-necessary-the-required-concentration"></a>

#### (v) The required concentration

Now use [(27.3.15)](#equation-a-conserved-scalar-and-a-necessary-large-direction-changes-and-normal-components) for $\Phi$. At $z_N$ the Hessian on two copies of a tangent vector vanishes by [(27.3.13)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-2). Decomposing $d$ and comparing Hessians bounds the absolute quadratic term by

$$
C|d^\perp||d|+C(\sqrt{E_N/M_N}+h)|d|^2 .
$$

 Use [(27.3.17)](#equation-a-conserved-scalar-and-a-necessary-large-direction-changes-and-normal-components-3), the total squared change bound and Cauchy–Schwarz, then [(27.3.9)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-3). It follows that

$$
\sum_N\int |\mathcal D_N\Phi|\,dm
                      \le C(\sqrt{\mathcal J+h}+\mathcal J+h).
$$

 But the initial value is zero, and [(27.3.16)](#equation-a-conserved-scalar-and-a-necessary-large-direction-changes-and-normal-components-2) gives terminal integral $1+O(h)$, by [(27.3.12)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations) with $c=1$ and the $O(h)$ terminal perturbation. This proves [(27.3.8)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-2).

The last argument uses only the smooth scalar formula. The finite-interval formula [(27.3.14)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3) concerns the same change and leaves a further constraint: a large change need not give a large integrated scalar discrepancy, since $T_N$ can carry a compensating term across nearby scales. For example an isolated interval can be handled if its end errors in [(27.3.14)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3) are small and its length times $h$ is small. Summing absolute end errors at unboundedly many spatially varying intervals is unsupported by [(27.3.2)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-2). A related question concerns a localization of [(27.3.14)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3) to those scales and locations responsible for the fixed cubic mass in [(27.3.8)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion-2). The moment argument has not yet ruled out such mass.

<a id="proposition-first-power-control-of-recentered-moment-measures"></a>

### Proposition 27.3.3. First-power control of recentered moment measures

We work in the coordinates and larger algebra of [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure). We give a second application of the direction estimate there. Its weight can now be the size of a small residual measure at the observed scale. Merely repeating [(27.3.2)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-2) with a different measure at every position and scale would be invalid.

<a id="part-first-power-control-of-recentered-moment-estimates-with-a-moving-center"></a>

#### (i) Estimates with a moving center

Take the gap and upper bound of [Lemma 27.3.2](#lemma-a-conserved-scalar-and-a-necessary-large-change-of-direction) and any finite vector measure $U$ annihilating $\mathcal A_D$, $D>1$. Use the observations

$$
V=(F^{\otimes j}\otimes U)_{0\le j\le l},
                           \qquad l\ge3 \text{ fixed}.
$$

 All tensor spaces have Euclidean norms. In this argument $N$ ranges over dyadic indices, $Q=Q_{N,B}$ for $B$ from [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure) with $c_0=3$, and $V_N,M_N,E_N,e_N$ refer to this $V$ as in [Lemma 27.3.2](#lemma-a-conserved-scalar-and-a-necessary-large-change-of-direction). Constants may depend on the fixed data including $l$, independently of the dimension of $U$.

There is a bounded Lipschitz choice $b=b(e_N)$ on unit directions such that

<a id="equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center"></a>

$$
\begin{aligned}
 |b|&\ge c &&(M_N>0,\ E_N\le c_1 M_N),\\
 |(K_N*((F-b)\otimes F^{\otimes j}\otimes U))(x)|
                 &\le C\sqrt{M_NE_N} &&(0\le j<l).
 \end{aligned}
\tag{27.3.18}
$$

 The center here and in each convolution below is held fixed at the observing $N,x$. It is never inserted as a function of the variable of integration. Indeed, for $E_N/M_N$ small, the proof of [(27.3.11)](#equation-a-conserved-scalar-and-a-necessary-large-the-moment-vectors-near-their-regular-2) gives $V_N=(f_N^{\otimes j}\otimes U_N)_j+O(\sqrt{M_NE_N})$, $|U_N|\ge c M_N,\ |f_N|\ge c$, without the wedge hypothesis. Take the quotient contracting block one with the adjoint of block zero divided by its squared length, with a smooth cutoff where the latter length on the sphere is small. This gives $b=f_N+O(\sqrt{E_N/M_N})$ there, proving [(27.3.18)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center). Elsewhere use $|V_N|\le M_N$.

Fix an integer $2\le k<l$ and put

$$
\begin{aligned}
 A_b V &= W^b =
 \left(F^{\otimes j}\otimes (F-b)^{\otimes k}\otimes U\right)_{0\le j\le l-k},\\
 w_N&=A_b V_N,\qquad
 Z_N(x)=\int Q(x-y)|A_b V_{BN}(y)|\,dm(y),\qquad
                         D_N=Z_N-|w_N| .
 \end{aligned}
$$

 Here $A_b$ is a fixed linear combination of blocks and tensor permutations for each $b$, with uniformly bounded coefficients and first derivatives on bounded center sets. In particular $W^b$ annihilates the larger algebra. Then

<a id="equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center-2"></a>

$$
\boxed{\qquad
       \sum_N\int D_N\,dm\le C\|U\|,\qquad
       \sum_N\int Z_N^2/M_N\,dm\le C\|U\|.
       \qquad}
\tag{27.3.19}
$$

 We use zero ratios when the denominators vanish. The first estimate controls the angular square changes for $W^b$ with the **first power of its own size**. The second still has the ambient weight. These statements do not imply summability of $Z_N$.

<a id="part-first-power-control-of-recentered-moment-proof-of-the-recentering-estimate"></a>

#### (ii) Proof of the recentering estimate

By [(27.3.18)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center) and expansion of $k-1$ factors,

$$
|w_N|\le C\sqrt{M_NE_N}.
$$

 Also

<a id="equation-first-power-control-of-recentered-moment-measures-proof-of-the-recentering-estimate"></a>

$$
\int Q(x-y)|V_{BN}(y)|\, |e_{BN}(y)-e_N(x)|^2\,dm(y)
                                                   =2 E_N(x).
\tag{27.3.20}
$$

 Writing $A_b e_{BN}=A_b e_N+A_b(e_{BN}-e_N)$ and integrating norms shows $Z_N\le C\sqrt{M_NE_N}$. For the first term use $|V_N|\ge M_N/2$ to divide in the estimate on $w_N$, and the boundedness of $A_b$ otherwise. This proves the second estimate of [(27.3.19)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center-2) by [(27.3.2)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-2).

Write $b'=b(e_{BN}(y))$ and $d=|e_{BN}(y)-e_N(x)|$. Expand the $k$ centered factors about $b'$ to compare $A_b$ and $A_{b'}$. Terms with at least two differences cost $C d^2|V_{BN}(y)|$ since $b$ is Lipschitz. In the terms linear in the difference, at least one centered factor remains because $k\ge2$. Thus

<a id="equation-first-power-control-of-recentered-moment-measures-proof-of-the-recentering-estimate-2"></a>

$$
\begin{aligned}
    |(A_b-A_{b'})V_{BN}(y)|
       &\le C(d\,R_{BN}(y)+d^2|V_{BN}(y)|),\\
 R_J&=\sum_{i=0}^{l-1}
       |(K_J*((F-b(e_J))\otimes F^{\otimes i}\otimes U))|,\\
                    R_J^2/|V_J|&\le C E_J.
 \end{aligned}
\tag{27.3.21}
$$

 The middle expression follows the frozen convention. For the last line use [(27.3.18)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center) when $|V_J|\ge M_J/2$ and $R_J\le C|V_J|$ otherwise. Using [(27.3.20)](#equation-first-power-control-of-recentered-moment-measures-proof-of-the-recentering-estimate), Cauchy–Schwarz and [(27.3.2)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-2) gives

<a id="equation-first-power-control-of-recentered-moment-measures-proof-of-the-recentering-estimate-3"></a>

$$
\sum_N\iint Q(x-y)|(A_b-A_{b'})V_{BN}(y)|\,dm(y)dm(x)
                                                    \le C\|U\| .
\tag{27.3.22}
$$

 Consequently $\int D_N$ is bounded above by $\int |w_{BN}|-\int |w_N|$ plus the indicated error for this $N$. Sum over each residue class of $\log_2 N$ modulo $\log_2 B$. The terminal norms are bounded by $C\|U\|$, and each $D_N\ge0$ by positivity and the transition identity. This proves the first part of [(27.3.19)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center-2). The argument with $k=1$ would leave a term $d|V_{BN}|$ without the factor $R_{BN}/|V_{BN}|$.

<a id="part-first-power-control-of-recentered-moment-a-second-use-of-simultaneous-scalarization"></a>

#### (iii) A second use of simultaneous scalarization

Let $\mathcal L_N$ be as in [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure) with $c_0=3$. At each $N,x$ there is a single functional $a^b$ of norm $\le C$ such that

<a id="equation-first-power-control-of-recentered-moment-measures-a-second-use-of-simultaneous-scalarization"></a>

$$
|K_N*(T W^b)-a^b(T)w_N|
                        \le C\|T\|_\infty\sqrt{Z_ND_N}
                                 \qquad(T\in\mathcal L_N).
\tag{27.3.23}
$$

 Indeed apply [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) to $W^b$ at this one point. The selection of $b$ is allowed after fixing $N,x$. Formula [(27.3.19)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center-2) supplies the estimate that is uniform over these pointwise choices. For instance the sum of the integrals of the squared errors in [(27.3.23)](#equation-first-power-control-of-recentered-moment-measures-a-second-use-of-simultaneous-scalarization) divided by $Z_N$ for any measurable choice of unit tests is at most $C\|U\|$. The explicit kernel of [(27.3.5)](#equation-angular-separation-and-the-direction-of-a-frequency-separation-and-removal-of-the) provides measurable choices of the functionals. The same estimate holds for a fixed number of such tests or components.

Since $l-k\ge1$, on $D_N\le c_2 Z_N,\ Z_N>0$, the block of order zero of $w_N$ has norm at least $c Z_N$. The row $b_1=(a^b(F_i))_i$ has length at least $c$, and

<a id="equation-first-power-control-of-recentered-moment-measures-a-second-use-of-simultaneous-scalarization-2"></a>

$$
w_N=\big(b_1^{\otimes j}\otimes (w_N)_0\big)_j
                                      +O(\sqrt{Z_ND_N}).
\tag{27.3.24}
$$

 This follows by repeating the proof of [(27.3.18)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center) with the new functional and [(27.3.6)](#equation-angular-separation-and-the-direction-of-a-a-gap-consequence). The lower bound is relative to $Z_N$ even on sets where $Z_N/M_N$ is arbitrarily small. No equality between the rows $b$ and $b_1$ has been used.

<a id="part-first-power-control-of-recentered-moment-a-scalar-consequence-at-exponent"></a>

#### (iv) A scalar consequence at exponent $4/3$

Use $U=(\mu,\nu)$ of [(27.3.7)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion), and $J_N,T_N,h$ of [(27.3.14)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3). For $2\le k<l$, choose the following bounded coefficients as functions of the observed vector. On the region of [(27.3.18)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center) with small $E_N/M_N$, take the column $p=b^*/|b|^2$ in row notation. For $w_N$ with $D_N/Z_N$ small take $p_1=b_1^*/|b_1|^2$, with $b_1$ from [(27.3.24)](#equation-first-power-control-of-recentered-moment-measures-a-second-use-of-simultaneous-scalarization-2). The latter row can equally be taken from the block quotient defining [(27.3.18)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center) applied to $w_N$, since the perturbation is $O(\sqrt{D_N/Z_N})$. Make both choices using smooth cutoffs on the respective spheres to keep them bounded, equal to the formula when the indicated ratios are sufficiently small. On zero vectors set the respective column to zero. Define pointwise

$$
\begin{aligned}
 r&=1-Fp,\qquad
 P(F)=p\sum_{j=0}^{k-1}r^j+r^k p_1,\\
                       S_N&=(K_N*(P(F)\cdot\mu))(x) .
 \end{aligned}
$$

 This last operation is a bounded linear combination of the first $k+1$ blocks with the two columns held fixed inside the convolution. Then

<a id="equation-first-power-control-of-recentered-moment-measures-a-scalar-consequence-at-exponent"></a>

$$
\boxed{\qquad
   \sum_N\int
         \frac{(|T_N-S_N|-C h M_N)_+^{4/3}}{M_N^{1/3}}\,dm
                                                          \le C .\qquad}
\tag{27.3.25}
$$

 In particular on arbitrary selected sets of total $M_N$ mass $L<\infty$, the sum of integrated errors is at most $C L^{1/4}+C hL$. The single-center estimate [(27.3.14)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3) has $L^{1/2}$ in place of $L^{1/4}$ for its real scalar.

To check [(27.3.25)](#equation-first-power-control-of-recentered-moment-measures-a-scalar-consequence-at-exponent), first dispose of $E_N\ge c_1 M_N$ at total cost $O(1)$, using $|T_N|+|S_N|\le C M_N$ and [(27.3.2)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-2). On the remaining region $pb=1$ in the sense of scalar contraction, so $r^k$ is exactly the contraction of $(F-b)^{\otimes k}$ with $(-p)^{\otimes k}$. The determinant identity gives

<a id="equation-first-power-control-of-recentered-moment-measures-a-scalar-consequence-at-exponent-2"></a>

$$
T_N-S_N
       =K_N*((1-FP(F))J_N\cdot\mu)+O(h M_N)
       =K_N*((1-Fp_1)J_N\cdot r^k\mu)+O(h M_N).
\tag{27.3.26}
$$

 For the first equality replace $P(F)\cdot\mu$ by $(FJ_N)P(F)\cdot\mu$ after smoothing, valid by the same delay as [(27.3.14)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3). The difference of the two cross products uses $h\nu$ and minors with delay $\le N$, estimated by [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3). All multiplier norms here are uniform for fixed $k$.

For the remaining term, if $D_N\ge c_2 Z_N$, the crude bound from [(27.3.23)](#equation-first-power-control-of-recentered-moment-measures-a-second-use-of-simultaneous-scalarization) is $C Z_N\le C'\sqrt{Z_ND_N}$. Otherwise use [(27.3.23)](#equation-first-power-control-of-recentered-moment-measures-a-second-use-of-simultaneous-scalarization) with $J_N$ on both blocks of orders zero and one in $W^b$. Formula [(27.3.24)](#equation-first-power-control-of-recentered-moment-measures-a-second-use-of-simultaneous-scalarization-2) with the block quotient gives a factor $1-b_1 p_1=0$ in the leading term. The error is at most $C\sqrt{Z_ND_N}$, including the case $Z_N=0$ by [(27.3.23)](#equation-first-power-control-of-recentered-moment-measures-a-second-use-of-simultaneous-scalarization). Thus Hölder and [(27.3.19)](#equation-first-power-control-of-recentered-moment-measures-estimates-with-a-moving-center-2) bound the remaining sum by

$$
C\left(\sum_N\int Z_N^2/M_N\right)^{1/3}
        \left(\sum_N\int D_N\right)^{2/3}.
$$

 This proves [(27.3.25)](#equation-first-power-control-of-recentered-moment-measures-a-scalar-consequence-at-exponent). For $k=3$ the first term of $P$ is exactly the fixed-anchor polynomial of [(27.3.12)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations).

The uniformity in the centers is important for continuing. A test is to repeat the estimate with residuals $(F-b_1)^{\otimes k_1}\otimes (F-b)^{\otimes k}\otimes U$. There is a moving first center inside the data for the second. Its replacement across a transition is controlled in first norm by [(27.3.22)](#equation-first-power-control-of-recentered-moment-measures-proof-of-the-recentering-estimate-3), but the possible small denominator at the second center must still be handled. Even [(27.3.25)](#equation-first-power-control-of-recentered-moment-measures-a-scalar-consequence-at-exponent) by itself loses a positive power of $L$.

<a id="proposition-iteration-of-the-moment-centers-and-logarithmic-loss"></a>

### Proposition 27.3.4. Iteration of the moment centers and logarithmic loss

This continues [Proposition 27.3.3](#proposition-first-power-control-of-recentered-moment-measures) with one sequence of weights independent of the number of centers. At depth $d$ the error exponent on a selected region changes to $2^{-d}$. Constants grow at most exponentially with $d$, giving a logarithmic power on optimizing. We keep explicit the separate loss involving $h$.

<a id="part-iteration-of-the-moment-centers-and-a-uniform-supply-of-moments"></a>

#### (i) A uniform supply of moments

Use the hypotheses of [Lemma 27.3.2](#lemma-a-conserved-scalar-and-a-necessary-large-change-of-direction) and $U=(\mu,\nu)$ there. The angular estimates below hold for any such finite vector measure annihilating $\mathcal A_D$. Use the Hilbert direct sum of tensor spaces with

$$
V=(\rho^j F^{\otimes j}\otimes U)_{j\ge0},
                      \qquad 0<\rho<1/2 .
$$

 Here $\rho$ is fixed independently of all depths. The variation is at most $(1-\rho^2)^{-1/2}\|U\|$. The estimates in [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure) hold unchanged by Hilbert norm approximation or the same integral proof. In particular the constant in [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) for a vector is independent of the moment weights. Take $c_0=3$ and $B$ as there.

On the blocks let $S_i$ pick out the first tensor coordinate $i$ in the next block and divide by $\rho$. Thus $S=(S_i)_{i=1}^m$ has norm $\le1/\rho$ into the direct sum and $S_i V=F_i V$. The same is true after tensoring new indices on the coefficient space, leaving the moment indices first. For bounded $b\in\mathbb C^m$ write $A_b$ for the operator producing the list

$$
((S_i-b_i)(S_j-b_j)v)_{ij}
$$

 with the new indices stored on the coefficient space. In particular it appends $(F-b)^{\otimes2}$ to each moment measure. Its norm, its Lipschitz constant in $b$ on bounded sets and the bound for its second derivative are fixed. The shifts on different new indices commute on the moment data. All estimates below use actual moment data, so no commutation on unrestricted tensor sequences is needed.

Consider any measure $Y=(\rho^j F^{\otimes j}\otimes U')_j$ of this form with $U'$ annihilating $\mathcal A_D$. Write $y=K_N*Y(x)$, $M=Q_{N,B}*|K_{BN}*Y|(x)$, $E=M-|y|$, $e=y/|y|$ with a fixed unit choice at zero. There is a bounded Lipschitz map $b(e)$, uniform in the coefficient dimension, satisfying

<a id="equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments"></a>

$$
\begin{aligned}
    &|b(e)|\ge c\quad\text{if } M>0,\ E\le c_1 M,\\
    &|(S-b(e))y|^2\le C |y| E,\qquad
        Q_{N,B}*|A_{b(e)}(K_{BN}*Y)|(x)
                                        \le C\sqrt{M E}.
 \end{aligned}
\tag{27.3.27}
$$

 Indeed [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) gives $S y=f y+O(\sqrt{ME})$ with $f=(a_{N,x}(F_i))$, $|f|\le C$, where $f y$ denotes a tensor product. The delayed identity applied to $Y$ gives $|y|\le C |S y|+C\sqrt{ME}$ as in [(27.3.6)](#equation-angular-separation-and-the-direction-of-a-a-gap-consequence). Hence $|f|\ge c$ for small $E/M$. One can take simply $b_i(e)=\langle S_i e,e\rangle$ with the first entry linear. This gives the asserted bounds by $b=f+O(\sqrt{E/M})$ for small ratios, and boundedness of $S$ otherwise. The last inequality follows from $|A_{b(e)} y|\le C|(S-b(e))y|$ and [(27.3.20)](#equation-first-power-control-of-recentered-moment-measures-proof-of-the-recentering-estimate) as in [Proposition 27.3.3(ii)](#part-first-power-control-of-recentered-moment-proof-of-the-recentering-estimate). With this choice of center any fixed $0<\rho<1/2$ works. For example $\rho=1/4$ suffices. There is no need for dominance of an initial moment block.

<a id="part-iteration-of-the-moment-centers-and-the-induction-with-moving-previous-centers"></a>

#### (ii) The induction with moving previous centers

At the site $(N,x)$ define

$$
\begin{aligned}
 C_0&=I,\quad v_i=C_i V_N(x),\quad b_i=b(v_i/|v_i|),
                  \qquad C_{i+1}=A_{b_i} C_i,\\
 M_i&=\int Q_{N,B}(x-y)|C_i V_{BN}(y)|\,dm(y),\qquad
                               E_i=M_i-|v_i| .
 \end{aligned}
$$

 Use the zero convention of [Proposition 27.3.4(i)](#part-iteration-of-the-moment-centers-and-a-uniform-supply-of-moments). These $M_i,E_i$ have a depth subscript, with the site implicit. In particular $M_0$ is the ambient mass. The frozen $C_i V$ is of the required form for [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments). Thus

<a id="equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers"></a>

$$
M_{i+1}\le C\sqrt{M_i E_i}.
\tag{27.3.28}
$$

 In transition integrals write $C_i'$ for the choice at $(BN,y)$, and set

$$
R_i=\sum_N\iint Q_{N,B}(x-y)
              |(C_i-C_i') V_{BN}(y)|\,dm(y)dm(x),
                   \qquad L_i=\sum_N\int E_i\,dm .
$$

 Then there is a fixed $C>1$ such that for all $i\ge0$,

<a id="equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-2"></a>

$$
R_i+L_i\le C^{i+1}\|U\| .
\tag{27.3.29}
$$

Here are details of the potentially singular step. Telescoping as in [Proposition 27.3.3](#proposition-first-power-control-of-recentered-moment-measures) gives

$$
L_i\le R_i+(\log_2 B)\sup_{N}\int |v_i|\,dm
                             \le R_i+C_0' (C_1')^i\|U\|.
$$

 This is first applied over finite initial ranges in $N$. For the induction write $a=C_i V_{BN}(y),\ a'=C_i' V_{BN}(y)$, and use $e(v)$ for a unit direction. Put $g=|e(v_i)-e(a')|$. Then

<a id="equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-3"></a>

$$
|a'|g^2\le C|a|\,|e(v_i)-e(a)|^2+C|a-a'| .
\tag{27.3.30}
$$

 If the lengths are within a factor two this follows by the triangle inequality and $\min(|a|,|a'|)|e(a)-e(a')|\le2|a-a'|$. Otherwise $|a'|\le2|a-a'|$ or $|a'|<|a-a'|$. The sum of the integrated right sides with transition weights is $\le C(L_i+R_i)$ by [(27.3.20)](#equation-first-power-control-of-recentered-moment-measures-proof-of-the-recentering-estimate) for the frozen $C_i V$.

The next difference is bounded by

$$
\begin{aligned}
   |A_{b_i} a-A_{b_i'}a'|
     &\le C |a-a'|+C g\,|(S-b_i')a'|+C g^2|a'| .
 \end{aligned}
$$

 This uses the two centered factors and the Lipschitz property of the center. By [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments) at the child, $|(S-b_i')a'|^2\le C |a'| E_i(BN,y)$. Use $2rs\le r^2+s^2$ in the middle term. After integration [(27.3.30)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-3) yields

$$
R_{i+1}\le C(R_i+L_i).
$$

 Starting from $R_0=0$, the preceding inequalities prove [(27.3.29)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-2) after increasing $C$. This step avoids a factor depending on a lower bound for any of the moving lengths.

<a id="part-iteration-of-the-moment-centers-and-a-common-integrable-upper-bound"></a>

#### (iii) A common integrable upper bound

There is a nonnegative function $H=H(N,x)$ such that

<a id="equation-iteration-of-the-moment-centers-and-logarithmic-a-common-integrable-upper-bound"></a>

$$
H\le M_0,\qquad \sum_N\int H\,dm\le C\|U\|,\qquad
       M_i\le A^i M_0^{2^{-i}} H^{1-2^{-i}}\quad (i\ge1)
\tag{27.3.31}
$$

 for a fixed $A>1$. Indeed use $H=\sum_{j\ge0}a^{-j-1} E_j$ for $a$ sufficiently large. The integrated estimate follows from [(27.3.29)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-2), and $E_j\le M_j\le C^j M_0$ follows from the operator bounds. Increasing $a$ gives the pointwise upper bound on $H$. Now [(27.3.28)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers) and $E_i\le a^{i+1}H$ prove [(27.3.31)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-common-integrable-upper-bound) inductively for $A$ large. The case $H=0$ follows directly from [(27.3.28)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers).

<a id="part-iteration-of-the-moment-centers-and-approximation-of-the-delayed-scalar"></a>

#### (iv) Approximation of the delayed scalar

Use again the norming $U$, $h,J_N,T_N$ of [Lemma 27.3.2](#lemma-a-conserved-scalar-and-a-necessary-large-change-of-direction) and the same fixed $B$. For each $d\ge1$ there is a scalar $S^{[d]}_N(x)$ determined by $V_N(x)$ alone such that

<a id="equation-iteration-of-the-moment-centers-and-logarithmic-approximation-of-the-delayed-scalar"></a>

$$
\boxed{\quad
 |T_N-S^{[d]}_N|
      \le C^{d+1}\big(M_0^{2^{-d}}H^{1-2^{-d}}+hM_0\big).
 \quad}
\tag{27.3.32}
$$

 To define it stop at the first $i<d$ with $v_i=0$ or $|b_i|<c$ from [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments), using $d$ if there is none. Call this index $s$. With the centers held fixed let

$$
p_i=b_i^*/|b_i|^2,\quad r_i=1-Fp_i,\qquad
 P_s(F)=\sum_{i=0}^{s-1}\left(\prod_{j<i}r_j^2\right)(1+r_i)p_i,
 \quad S^{[d]}_N=(K_N*(P_s(F)\cdot\mu))(x).
$$

 The coefficient growth and the supremum norm of $P_s$ are at most $C^{d+1}$. Each polynomial contraction is evaluated on the observed moments, undoing their fixed weights. The definition uses the measured vector for the centers, not the finer-scale data $H$ or $M_0$. In particular it is Borel and homogeneous under multiplication by positive reals. No smoothness across the stopping thresholds is claimed.

As $1-FP_s=\prod_{j<s}r_j^2$, [(27.3.26)](#equation-first-power-control-of-recentered-moment-measures-a-scalar-consequence-at-exponent-2) gives

$$
|T_N-S^{[d]}_N|\le C^{d+1}(M_s+h M_0).
$$

 Indeed the remaining product is a contraction against $\bigotimes_{j<s}p_j^{\otimes2}$ on the new indices in $C_s V$. Apply [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) for $J_N$ on that measure, and for the minor error on the original measure. When $s<d$, [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments) or vanishing gives $M_s\le C E_s\le C a^{s+1} H$. Otherwise use [(27.3.31)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-common-integrable-upper-bound). This proves [(27.3.32)](#equation-iteration-of-the-moment-centers-and-logarithmic-approximation-of-the-delayed-scalar) since $H\le M_0$.

In particular for arbitrary measurable sets $\Omega_N$ of finite total mass $L=\sum_N\int_{\Omega_N} M_0\,dm$,

<a id="equation-iteration-of-the-moment-centers-and-logarithmic-approximation-of-the-delayed-scalar-2"></a>

$$
\begin{aligned}
 \sum_N\int_{\Omega_N}|T_N-S^{[d]}_N|\,dm
          &\le C^{d+1}(L^{2^{-d}}+h L),\\
 \inf_{d\ge1}\sum_N\int_{\Omega_N}|T_N-S^{[d]}_N|\,dm
          &\le C'(1+\log(1+L))^{q}(1+hL)
 \end{aligned}
\tag{27.3.33}
$$

 for fixed finite $q,C'$. Apply Hölder with [(27.3.31)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-common-integrable-upper-bound) and $\|U\|\le C_m$, then choose $d=\max(1,\lceil\log_2(1+\log(1+L))\rceil)$. The choice of $d$ is common to the selected region. For $L=0$ the integral vanishes. Equivalently, at any fixed depth the positive error after subtracting $C^{d+1}hM_0$, divided by $M_0$, is in $L^{1/(1-2^{-d})}(M_0\,dm)$ summed over scales, with norm at most $C^{d+1}$ after enlarging $C$. At depth two this recovers the exponent in [Proposition 27.3.3](#proposition-first-power-control-of-recentered-moment-measures), allowing a different choice of the local polynomial.

The bound has two limitations for a concentration argument. The power $q$ is uncontrolled in size, and the scalar changes with $d$. For instance a region enlarged by an exponential factor in a block length $K$ could cost $K^q$, which cannot at present be absorbed by averaging over $K$ possible boundaries. Also [(27.3.13)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-2) applies to the smooth observation of [Lemma 27.3.2](#lemma-a-conserved-scalar-and-a-necessary-large-change-of-direction) and does not automatically hold for these successive observations. A further test is to examine the changes in the determinant error itself under moving recentering, so that the small one-step factor $h$ can multiply a finer mass than $M_0$.

<a id="proposition-a-double-logarithm-bound-in-the-larger-cone"></a>

### Proposition 27.3.5. A double logarithm bound in the larger cone

The determinant comparison after an adaptive polynomial correction gives a gain over using [(27.3.14)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3) across all scales separately. The corrections themselves can move. In their first variation the additional identity $F\wedge\nu=0$ is important.

<a id="part-a-double-logarithm-bound-in-the-result-and-assumptions"></a>

#### (i) Result and assumptions

Fix $D>1,\ m\ge2,\ 0<\delta<1$. Write $(z,w)=(t,t\lambda)$ on the torus and let $\mathcal A_D$ be the uniform algebra with frequencies $n\ge0,\ |j|\le Dn$. For an original polynomial row $F$ of total degree at most $n$ with $\delta\le |F|\le1$ on the closed bidisk, set

$$
h^{-1}=\inf\{\|J\|_\infty:FJ=1,\ J\in\mathcal A_D^m\}.
$$

 Then for some finite $C,q$ depending only on the fixed data,

<a id="equation-a-double-logarithm-bound-in-the-larger-result-and-assumptions"></a>

$$
\boxed{\qquad h^{-1}\le
                C(1+\log(1+\log(2+n)))^q .\qquad}
\tag{27.3.34}
$$

 This is a growing bound. The enlargement of the inverse algebra is also essential to the proof.

Use [(27.3.7)](#equation-a-conserved-scalar-and-a-necessary-large-common-data-and-conclusion) with probability $\sigma$, column $g$, $\mu=(F-h\bar g)\sigma$, $\nu=(F\wedge\mu)/h$ and $U=(\mu,\nu)$ of bounded variation. Write

$$
h\nu[A,L]=(FA)(\mu\cdot L)-(FL)(\mu\cdot A)
$$

 for columns $A,L$, using bilinear products. In particular

<a id="equation-a-double-logarithm-bound-in-the-larger-result-and-assumptions-2"></a>

$$
(Fp)\nu[J,L]=(FJ)\nu[p,L]+(FL)\nu[J,p].
\tag{27.3.35}
$$

 The moment list and moving centers $V,C_i,v_i,b_i,M_i,E_i$ are those of [Proposition 27.3.4](#proposition-iteration-of-the-moment-centers-and-logarithmic-loss) with $\rho=1/4$. We use $N$ for the dyadic frequency and $i$ for the depth at the site $(N,x)$. The transition for the proof is $Q=Q_{N,2}$; all $M_i,E_i$ without another indication use the longer factor $B$ of that argument. Choose $J_N$ as in [Lemma 27.3.2](#lemma-a-conserved-scalar-and-a-necessary-large-change-of-direction) so $t^N J_N$ is an original column of bounded norm and $FJ_N=1+t^{q_0 N}H_N$ with $H_N$ original and $q_0\ge10$ fixed. All estimates below have fixed constants, written as $C^{d+1}$ for exponential growth in depth $d$. We may increase $C$ finitely many times.

<a id="part-a-double-logarithm-bound-in-the-transition-bookkeeping"></a>

#### (ii) Transition bookkeeping

At any fixed dyadic factor $L\in\{2,B,2B\}$ use

$$
E_{i,L}(N,x)=\int Q_{N,L}(x-y)|C_i V_{LN}(y)|\,dm(y)-|v_i|.
$$

 The estimates [(27.3.29)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-2) remain true for $E_{i,L}$ and the corresponding summed replacement error $R_{i,L}$ between $C_i$ at $(N,x)$ and its value at $(LN,y)$. In fact the telescoping estimate in [Proposition 27.3.4(ii)](#part-iteration-of-the-moment-centers-and-the-induction-with-moving-previous-centers) uses $\log_2 L$. The proof of [(27.3.30)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-3) and the next comparison use $E_{i,L}$ at the parent, and [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments) at the child with its original $E_i$. Thus, writing $L_{i,L}=\sum_N\int E_{i,L}$,

$$
R_{i+1,L}\le C(R_{i,L}+L_{i,L}+L_i),\qquad
                    R_{i,L}+L_{i,L}\le C^{i+1}.
$$

 Here we used $\|U\|\le C_m$ and the already proved bound on $L_i$.

At the successor $(2N,y)$ denote its choices by primes. Write

$$
a=C_i V_{2N}(y),\quad a'=C_i' V_{2N}(y),\quad e=e(v_i),
          \quad e'=e(a'),\quad e_a=e(a),\qquad u=|e'-e|
$$

 where $e(v)$ denotes unit direction with a fixed convention at zero. Define

$$
\begin{aligned}
 \widetilde M&=Q_{2N,B}*|C_i V_{2BN}|(y),\quad
               \widetilde E=\widetilde M-|a|,\qquad
 W=\int Q(x-y)|a|\,dm(y)=|v_i|+E_{i,2}\le M_i .
 \end{aligned}
$$

 The $C_i$ in the convolution is frozen at the parent. Use $\mathcal I$ to denote summation in $N$ and integration in $x,y$ with weight $Q(x-y)$. Then

<a id="equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping"></a>

$$
\begin{aligned}
 \mathcal I\big(|a-a'|+\widetilde E+|a|\,|e_a-e|^2
                              +\widetilde M u^2\big)&\le C^{i+1},\\
 \mathcal I\big(\widetilde M E_i/M_i\big)&\le C^{i+1}.
 \end{aligned}
\tag{27.3.36}
$$

 Indeed the first replacement uses $R_{i,2}$, and $\int Q\widetilde E\,dm(y)=E_{i,2B}-E_{i,2}$ by composition. Also $\int Q|a||e_a-e|^2\,dm(y)=2E_{i,2}$. To pass to $u$ use $|a||e_a-e'|\le2|a-a'|$ and $u\le2$. The second line follows from $W\le M_i$ and the bound on $\widetilde E$. Ratios with zero denominator are taken to be zero. If $M_i=0$ the $W$ contribution vanishes.

The following consequence will be useful. For a bounded parent column $p$ with $b_i p=1$, and any unit multiplier $T$ allowed by [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) at $2N$ with $c_0=3$, one has

<a id="equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping-2"></a>

$$
\mathcal I\left(u\,\big|K_{2N}*(T(1-Fp) C_i V)(y)\big|\right)
                                                       \le C^{i+1}
\tag{27.3.37}
$$

 on any selected parent sites with that normalization. In this formula the multiplier coefficients may depend on $N,x,y$, frozen in each convolution. To see it, $(1-Fp)C_i V=(1-p\cdot S)C_i V$ with the shifts of [Proposition 27.3.4(i)](#part-iteration-of-the-moment-centers-and-a-uniform-supply-of-moments). By [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) on the frozen measure $C_i V$ the convolution is bounded by

$$
C\big(\sqrt{\widetilde M\widetilde E}
                           + |(1-p\cdot S)a|\big).
$$

 Moreover

$$
|(1-p\cdot S)a|\le C|a|\big(|e_a-e|+\sqrt{E_i/M_i}\big)
$$

 by [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments) when $|v_i|\ge M_i/2>0$ and by boundedness when $0<|v_i|<M_i/2$ or $v_i=0<M_i$. The term with $|a|$ is zero almost everywhere under the transition when $M_i=0$. Multiply by $u$, use Cauchy–Schwarz and [(27.3.36)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping). This proves [(27.3.37)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping-2). We also use the crude bound $C\widetilde M$ without the factor $1-Fp$, and therefore summability with multiplier $u^2$. Estimates for contractions of the displayed vectors with fixed bounded functionals, in particular selecting their order-zero $\nu$ blocks, follow with the corresponding norm factors.

<a id="part-a-double-logarithm-bound-in-the-the-moving-polynomial-correction"></a>

#### (iii) The moving polynomial correction

Take a smooth bounded column $p(e)$ on the unit sphere, equal to $b(e)^*/|b(e)|^2$ for $|b(e)|\ge c$ of [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments), with a smooth cutoff to zero for $|b(e)|\le c/2$. Use a smooth homogeneous degree-zero extension away from zero for differentiation. All first and second derivatives on the sphere are bounded independently of the coefficient dimension, by the formula in [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments). Set

<a id="equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction"></a>

$$
\begin{aligned}
    p_i&=p(e(v_i)),\quad r_i=1-Fp_i,\quad B_i=(1+r_i)p_i,
                         \qquad R_i=\prod_{j<i} r_j^2,\\
    P&=\sum_{i<d}R_i B_i,\qquad 1-FP=R_d .
 \end{aligned}
\tag{27.3.38}
$$

 Here $R_i$ denotes the residual polynomial only, distinct from the summed replacement error with two indices in [Proposition 27.3.5(ii)](#part-a-double-logarithm-bound-in-the-transition-bookkeeping). This version uses all $d$ factors, including after a cutoff. Call a parent index bad if $M_i=0$ or $E_i>c_1 M_i$ with $c_1$ as in [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments). For a good index $b_i p_i=1$. If the first $i$ indices $0,\ldots,i-1$ are good, multiplication of $\nu$ by $R_i$ is the contraction of the order-zero $\nu$ block of $C_i V$ against $\bigotimes_{j<i}p_j^{\otimes2}$, of norm at most $C^i$.

We claim

<a id="equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-2"></a>

$$
\sum_N\int\left|
    \int Q(x-y)\,
         (K_{2N}*\nu[J_{2N},P'-P])(y)\,dm(y)\right|dm(x)
                                                        \le C^{d+1}.
\tag{27.3.39}
$$

 All choices in $P'$ and $P$ are held fixed inside $K_{2N}$, and the absolute value outside the $Q$ integral is essential. Use the hybrid expansion replacing factors from the last to the first,

<a id="equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-3"></a>

$$
P'-P=\sum_{i<d} R_i
         \big[ B_i'-B_i+(r_i'^2-r_i^2)P'_{>i}\big],
\tag{27.3.40}
$$

 where $P'_{>i}$ is the polynomial on the remaining factors $i+1,\ldots,d-1$ with prefix began again at one. All multiplier norms have at most $C^{d+1}$ growth, including derivatives of the single-factor polynomial in its direction parameter. If a first bad index $j\le i$ occurs, factor off $R_j$ and use [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) on $C_j V$ at the child. This part costs at most $C^{d+1}\widetilde M$ with depth $j$. Its integrated sum on the indicated parent sites is bounded by $C^{d+1}$ after increasing $C$, since $W\le M_j\le c_1^{-1}E_j$ on those sites and $\mathcal I(\widetilde E)\le C^{j+1}$. This also covers $M_j=0$. There are at most $d^2$ index choices, absorbed into the exponential constant.

Now consider good parents through index $i$, so the prefix is a contraction on $C_i V$. Write $p=p_i$, $J=J_{2N}$, $L=B_i'-B_i$. Then

<a id="equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-4"></a>

$$
\|p_i'-p_i\|\le C u,\qquad \|L\|_\infty\le C u,\qquad
    FL=r_i^2-r_i'^2=2(1-Fp)F(p_i'-p_i)-(F(p_i'-p_i))^2.
\tag{27.3.41}
$$

 All terms with $FL$ in [(27.3.40)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-3) cost at most $C^{d+1}$ in the summed first norm by [(27.3.37)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping-2) and the $u^2$ estimate. The multiplier may include $J$ with delay $2N$ allowed at the child. For the first term use [(27.3.35)](#equation-a-double-logarithm-bound-in-the-larger-result-and-assumptions-2) to write

$$
\nu[J,L]=\nu[p,L]+(1-Fp)\nu[J,L]+(FL)\nu[J,p]
                                     +(FJ-1)\nu[p,L].
$$

 The last term after multiplication by $R_i$ has zero smoothing at $2N$ by the delay in $FJ-1$. The two preceding errors have exactly the bounds just proved using [(27.3.37)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping-2), [(27.3.41)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-4) and [(27.3.36)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping). It remains to sum the term with $R_i\nu[p,L]$, which no longer involves $J$.

<a id="part-a-double-logarithm-bound-in-the-cancellation-of-the-linear-term"></a>

#### (iv) Cancellation of the linear term

For this last term consider the single-factor polynomial

$$
B(e,F)=(2-Fp(e))p(e).
$$

 Expand the coefficient difference $B(e',F)-B(e,F)$ in real directions at $e$, with error bounded in coefficient norm by $C u^2$. The polynomial is of degree one in $F$. After the prefix contraction, smoothing of this error costs at most $C^{i+1}|a|u^2$ by using the order-zero and order-one blocks of $a$, hence is summable by [(27.3.36)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping). The linear term after smoothing has the form

$$
\Lambda_x(a,e'-e),
$$

 where $\Lambda_x$ is real bilinear with values in $\mathbb C$, bounded by $C^{i+1}$ and fixed at the parent. Indeed select the same two blocks, undo the weight $\rho$ on the order-one block, and contract against the frozen prefix, $p$ and the coefficient derivatives. As $B(e,F)$ was extended homogeneously of degree zero, $\Lambda_x(v,e)=0$ for every $v$.

Replace $e'$ by $e_a$ at cost $C^{i+1}|a-a'|$, and $a$ in the first argument by $|a|e$ at cost $C^{i+1}|a||e_a-e|^2$. Both errors are summable by [(27.3.36)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping). But

$$
\int Q(x-y)\Lambda_x(e,|a|(e_a-e))\,dm(y)
             =\Lambda_x(e,v_i-W e)=0 .
$$

 Here $v_i=|v_i|e$ also holds at zero. These cancellations apply over every selected set of parent sites, since there is no restriction on children in the last integral. Summing [(27.3.40)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-3) now proves [(27.3.39)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-2). The appearance of $1-Fp$ in [(27.3.41)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-4) is the reason for the second power in the correction.

<a id="part-a-double-logarithm-bound-in-the-conservation-across-many-scales"></a>

#### (v) Conservation across many scales

Define the corrected scalar

$$
\mathcal T_N(x)=
        \big(K_N*((P+R_d J_N)\cdot\mu)\big)(x),
                   \qquad T_N=K_N*(J_N\cdot\mu),
$$

 with $P,R_d$ fixed at the site. Then

<a id="equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales"></a>

$$
\mathcal T_N-T_N=h K_N*\nu[J_N,P]
\tag{27.3.42}
$$

 since terms involving $FJ_N-1$ vanish by the high delay. In particular $\|\mathcal T_N-T_N\|_{L^1(dm)}\le C^{d+1}h$ at each scale by [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) or positivity and the uniform bounds.

Freeze the parent choice $P,R_d$ also in the child. After composing the two smoothing kernels the increment is

$$
K_N*(R_d(J_{2N}-J_N)\cdot\mu)
                       =h K_N*(R_d\nu[J_N,J_{2N}]).
$$

 This equality again uses the delays, now allowing the negative shift $2N$ in the other column. The minor has delay at most $3N$ as in [(27.3.14)](#equation-a-conserved-scalar-and-a-necessary-large-two-scalar-observations-3). If all indices through $d-1$ are good the right side is bounded by $C^{d+1}h M_d$, by the contraction on $C_d V$ and [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3). At a first bad index $j<d$ instead use the prefix of length $j$ and the remaining bounded multipliers, for a bound $C^{d+1}h M_j\le C^{d+1}h E_j$ on increasing the constant. The change from frozen to actual child correction is exactly the integrand in [(27.3.39)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-2) multiplied by $h$, by [(27.3.42)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales).

For arbitrary measurable sets $\Omega_N$ with $L=\sum_N\int_{\Omega_N}M_0\,dm<\infty$, [(27.3.31)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-common-integrable-upper-bound), Hölder and [(27.3.39)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-2) now yield

<a id="equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-2"></a>

$$
\boxed{\quad
    \sum_N\int_{\Omega_N}
       | Q_{N,2}*\mathcal T_{2N}-\mathcal T_N |\,dm
                            \le C^{d+1} h(1+L^{2^{-d}}).
       \quad}
\tag{27.3.43}
$$

 Unlike [(27.3.33)](#equation-iteration-of-the-moment-centers-and-logarithmic-approximation-of-the-delayed-scalar-2) the whole right side carries the factor $h$. The comparison with $T_N$ in [(27.3.42)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales) costs only at the two ends of a fixed interval after integrating over the whole torus. In particular for $1\le A<B'$ dyadic and $l=\log_2(B'/A)$,

<a id="equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-3"></a>

$$
\left|\int (T_{B'}-T_A)\,dm\right|
                   \le C^{d+1}h(1+l^{2^{-d}})
                   \le C' h(1+\log(1+l))^{q}
\tag{27.3.44}
$$

 where the final bound uses $d=\max(1,\lceil\log_2(1+\log(1+l))\rceil)$ and some fixed finite $q>0$. We used $\int M_0\le\|V\|\le C_m$ on every scale. The argument through [(27.3.44)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-3) applies to all original algebra rows with the gap, without degree restriction.

<a id="part-a-double-logarithm-bound-in-the-the-ends-for-a-polynomial-row"></a>

#### (vi) The ends for a polynomial row

At $N=1$, choose an original column $J_0$ of bounded norm with $FJ_0=1+t^{q_0}H_0$ by [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) with $u=0,\ v=q_0$. Then $\int J_0\cdot d\mu=0$ and

$$
\left|\int T_1\,dm\right|\le C h
$$

 by the same determinant comparison against $J_1$. Indeed $t^{q_0}H_0 J_1$ and $t^{q_0}H_1 J_0$ are original and pair to zero with $\mu$.

For the upper scale we require no regularity of $\sigma$. On the torus take the trigonometric column

$$
P_* = F^*\sum_{i=0}^{a-1}(1-|F|^2)^i ,
$$

 where $a$ is fixed sufficiently large in terms of $\delta$ and the uniform bound on $J_N$. Then $\|P_*\|\le1/\delta$, $\|1-FP_*\|\le(1-\delta^2)^a$, and both absolute frequency bounds in $(t,\lambda)$ are at most $2an$. Choose the first dyadic $N\ge4a(n+1)$. The product $(FJ_N-1)P_*$ belongs to $\mathcal A_D^m$, since each product of $t^{q_0N}$ and a monomial in $P_*$ is in the cone and $H_N$ is original. Therefore

$$
\begin{aligned}
 \left|\int T_N\,dm-1\right|
 &\le \left|\int P_*\cdot d\mu-1\right|
     +\left|\int (1-FP_*)J_N\cdot d\mu\right|
     + h\left|\int d\nu[J_N,P_*]\right|\\
 &\le C(1-\delta^2)^a+C h\le 1/4+C h .
 \end{aligned}
$$

 This uses the determinant identity without any assumption that $P_*$ itself is analytic. The constants on the last line can be chosen independently of $a,n$. Combining the end estimates with [(27.3.44)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-3) proves [(27.3.34)](#equation-a-double-logarithm-bound-in-the-larger-result-and-assumptions), since $\log_2 N\le C(1+\log(2+n))$. The proof also works for an original algebra row having a uniformly accurate trigonometric pointwise inverse at a specified frequency bound, with that bound replacing the degree up to constants.

The two end estimates have different mechanisms. At the coarse end a fixed analytic delay suffices; at the fine end it is the vanishing of the pairing with the high shift times a nonanalytic polynomial that permits using a pointwise inverse. Neither gives a uniform terminal scale for all rows. One possibility is to replace the target $1$ by a delay and impose a free terminal residual, so that only the ratio of the two frequencies enters [(27.3.44)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-3). It matters in that test whether products with the terminal residual still annihilate the relevant smoothing kernels.

<a id="proposition-free-delayed-division-and-an-annihilator-variant"></a>

### Proposition 27.3.6. Free delayed division and an annihilator variant

We test [(27.3.44)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-3) without using a norming probability, so the low-frequency functional can respect an initial delay. All powers below are powers of $t=z$ and the residual is in the enlarged cone.

<a id="part-free-delayed-division-and-an-annihilator-general-drift-bound"></a>

#### (i) General drift bound

Use the original row $F$ of gap $\delta$ and bound one, in the algebra class, with $D>1$ as in [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure). For any finite vector measure $\mu$ annihilating $\mathcal A_D$, any number $h>0$, and $\nu=(F\wedge\mu)/h$, let $U=(\mu,\nu)$. Both measures annihilate $\mathcal A_D$. At each dyadic $N$ take $J_N$ of [Proposition 27.3.5(i)](#part-a-double-logarithm-bound-in-the-result-and-assumptions), and set $T_N=K_N*(J_N\cdot\mu)$. For dyadic $N_1\le N_2$,

<a id="equation-free-delayed-division-and-an-annihilator-variant-general-drift-bound"></a>

$$
\left|\int (T_{N_2}-T_{N_1})\,dm\right|
       \le C h\|U\|\big(1+\log(1+\log(N_2/N_1))\big)^q.
\tag{27.3.45}
$$

 Indeed after normalizing $\|U\|=1$, the proof of [(27.3.44)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-3) through [Proposition 27.3.5(v)](#part-a-double-logarithm-bound-in-the-conservation-across-many-scales) used only this bound, annihilation, and $h\nu=F\wedge\mu$. It never used positivity of a law or any inverse of cost $1/h$ there. The zero measure case is immediate. In particular letting $h$ tend to zero gives the useful form

<a id="equation-free-delayed-division-and-an-annihilator-variant-general-drift-bound-2"></a>

$$
\boxed{\quad
   \left|\int(J_{N_2}-J_{N_1})\cdot d\mu\right|
     \le C\|F\wedge\mu\|\big(1+\log(1+\log(N_2/N_1))\big)^q .
   \quad}
\tag{27.3.46}
$$

 Here $\|\cdot\|$ on measures denotes total variation. The left side is independent of $h$ because the smoothing kernels have integral one, and $h\|U\|\le h\|\mu\|+\|F\wedge\mu\|$. In particular the size of the undifferenced measure disappears. Equivalently one can run the entire argument on moments of $\nu$ alone for the increments in [(27.3.42)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales)–[(27.3.43)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-2), since the changing terms involve no other measure.

One consequence by duality is exact membership

$$
J_{N_2}-J_{N_1}=P+\iota_F B,\qquad P\in\mathcal A_D^m,
           \quad B\in C(\mathbb T^2,\wedge^2\mathbb C^m),
$$

 with $\|B\|_\infty$ at most the right coefficient in [(27.3.46)](#equation-free-delayed-division-and-an-annihilator-variant-general-drift-bound-2) plus arbitrarily small slack. To justify the membership, first note that $F(J_{N_2}-J_{N_1})$ is original. Thus the difference already belongs to that sum: take $P=J_* F(J_{N_2}-J_{N_1})$ using any fixed algebra inverse $J_*$, then $B=J_*\wedge(J_{N_2}-J_{N_1}-P)$. The distance in the quotient of the continuous two-vector space by the closed subspace $\{B:\iota_F B\in\mathcal A_D^m\}$ is the supremum against its annihilator. Any such dual functional factors through $\iota_F B$ modulo $\mathcal A_D^m$ with a bounded norm depending on this particular $J_*$: for any analytic $P$ one may use $J_*\wedge(\iota_F B-P)$ as representative of the same class. Indeed their contractions differ by $P-J_*FP$, which is analytic. Therefore Hahn–Banach extends the functional to the ambient column quotient, giving a measure $\mu$ annihilating $\mathcal A_D$, with pullback $F\wedge\mu$ of precisely the original functional norm. Now [(27.3.46)](#equation-free-delayed-division-and-an-annihilator-variant-general-drift-bound-2) bounds the distance. Only the final bound needs to be uniform.

<a id="part-free-delayed-division-and-an-annihilator-free-terminal-residual"></a>

#### (ii) Free terminal residual

For $0\le u<v$ integers let

$$
K_{u,v}=\inf\{\|G\|_\infty:t^u=FG+t^v H,\quad
                         G\in\mathcal A_D^m,\ H\in\mathcal A_D\}.
$$

 Then

<a id="equation-free-delayed-division-and-an-annihilator-variant-free-terminal-residual"></a>

$$
\boxed{\qquad
      K_{u,v}\le C\big(1+\log(1+\log(1+v/(u+1)))\big)^q .
   \qquad}
\tag{27.3.47}
$$

 This applies uniformly to all original algebra rows without a degree restriction. It is enough to use the dual formula

$$
K_{u,v}=\sup\{|\ell(t^u)|:\ell\in\mathcal A_D^*,\
         \ell(t^v\mathcal A_D)=0,\ \|\ell\circ M_F\|\le1\},
$$

 where $M_F$ is row multiplication on columns. The terminal ideal is closed by isometric multiplication. The induced map to the quotient is onto by an individual inverse and admits the usual quotient norm, equivalent for this fixed row to the given quotient norm. Hahn–Banach proves the formula.

Fix a test $\ell$ and take any finite complex measure $\sigma$ representing it. Represent $\ell\circ M_F$ by a column of measures $\xi$ of variation $\le1$ by extension to continuous columns. Then

$$
\mu=t^u(F\sigma-\xi)
$$

 annihilates $\mathcal A_D$, and $\|F\wedge\mu\|=\|t^u F\wedge\xi\|\le1$. There is no assumption of a uniform bound for $\sigma$ or for $\mu$ itself. This is why removing that bound in [(27.3.46)](#equation-free-delayed-division-and-an-annihilator-variant-general-drift-bound-2) is helpful.

For $u\ge1$ take $N_1$ the largest dyadic $\le u$; then $t^u J_{N_1}$ is original, so $\int J_{N_1}\cdot d\mu=0$. For $u=0$ take $N_1=1$ and the original $J_0$ of [Proposition 27.3.5(vi)](#part-a-double-logarithm-bound-in-the-the-ends-for-a-polynomial-row). By the determinant comparison used there,

$$
\left|\int J_1\cdot d\mu\right|
                \le C\|F\wedge\mu\|\le C .
$$

 Take $N_2$ the least dyadic $\ge v$. Since $u+q_0 N_2\ge v$, the identity for $FJ_{N_2}$ yields

$$
\int J_{N_2}\cdot d\mu
                    =\ell(t^u)-\int t^u J_{N_2}\cdot d\xi .
$$

 The last term is bounded by a fixed constant. Thus [(27.3.46)](#equation-free-delayed-division-and-an-annihilator-variant-general-drift-bound-2) gives [(27.3.47)](#equation-free-delayed-division-and-an-annihilator-variant-free-terminal-residual) since $N_2/N_1\le 8v/(u+1)$. The argument uses the terminal annihilation only on the original multiplier $t^{u+q_0 N_2}H_{N_2}$, not on a product with a negative delay before the high factor has been inserted.

Any choice within unit slack in [(27.3.47)](#equation-free-delayed-division-and-an-annihilator-variant-free-terminal-residual) has $\|H\|\le1+\|G\|$ by the boundary identity. This is a free residual estimate. It does not give a fixed upper bound on the residual independently of $v/(u+1)$. A test for continuation is to apply [(27.3.46)](#equation-free-delayed-division-and-an-annihilator-variant-general-drift-bound-2) to variable-length blocks with one common initial delay inside a block and a high terminal shift. Comparing adjacent such blocks involves products of the two long columns and the motion of the polynomial correction at the join.

<a id="proposition-nested-angular-atoms-defeat-fixed-degree-moment-residuals"></a>

### Proposition 27.3.7. Nested angular atoms defeat fixed-degree moment residuals

Adversarial test for [Proposition 27.3.3](#proposition-first-power-control-of-recentered-moment-measures)–[Proposition 27.3.6](#proposition-free-delayed-division-and-an-annihilator-variant). We show why replacing the estimate on the remaining mass in [(27.3.43)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-2) by a first-norm estimate on a fixed-degree polynomial residual can fail. Even the coefficients can be chosen separately at every observation. The example itself has an explicit bounded analytic inverse.

<a id="part-nested-angular-atoms-defeat-fixed-degree-statement"></a>

#### (i) Statement

Use the positive kernels $K_L$ of [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure) on $(t,\lambda)$, $L$ dyadic. Fix any positive integer $d$ and any $A>0$. There exist a scalar original polynomial $f=f(t,t\lambda)$, with $1/4\le |f|\le3/4$ on the closed bidisk, and a probability $\beta$ on finitely many angles such that the complex measure

$$
\eta=t\,dm_t\,d\beta(\lambda)
$$

 of variation one satisfies

<a id="equation-nested-angular-atoms-defeat-fixed-degree-moment-statement"></a>

$$
\boxed{\displaystyle
   \sum_L\int_{\mathbb T^2}
     \inf_{\substack{R\in\mathbb C[X],\ \deg R\le d\\R(0)=1}}
       \left(\sum_{j=0}^d
         |(K_L*(f^j R(f)\eta))(x)|^2\right)^{1/2} dm(x)> A .}
\tag{27.3.48}
$$

 The polynomial in each test is frozen inside its convolution. The infimum is measurable by taking coefficients from a countable dense set with the prescribed constant term. The measure annihilates every $\mathcal A_D$, by the positive $t$-frequency. For the row $F=(f,0)$ this is also an admissible determinant measure $F\wedge\mu$ for [(27.3.46)](#equation-free-delayed-division-and-an-annihilator-variant-general-drift-bound-2), since $\mu=(0,\eta/f)$ annihilates the same algebra. Thus one cannot in general sum the absolute smoothed residual moments with a fixed degree, even for a determinant measure and a row with reciprocal norm $\le4$. This test does not assert the extra identities of an extremal law with $h$ tending to zero.

The one-circle kernel has two-sided bounds

<a id="equation-nested-angular-atoms-defeat-fixed-degree-moment-statement-2"></a>

$$
K_L(\theta)\asymp L/(1+L^2\theta^2)
                          \qquad(-\pi\le\theta\le\pi).
\tag{27.3.49}
$$

 The upper bound and finite transition lower bounds are in [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure). For the lower bound convolve $Q_{L,B}$ with $K_{BL}$ for a sufficiently large fixed $B$. The latter has at least half its mass on $|\theta|\le 1/L$ by the upper bound, which gives [(27.3.49)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-statement-2). Its Fourier multiplier $q(j/L)$ obeys $|1-q(j/L)|\le C|j|/L$, directly from the product formula, and vanishes for $|j|\ge L$.

<a id="part-nested-angular-atoms-defeat-fixed-degree-the-tree-and-the-polynomial"></a>

#### (ii) The tree and the polynomial

Take an ordered rooted tree of depth $d$. Every vertex at depth $r-1$ has $k_r$ children. The incoming mass of the root is one. A nonleaf keeps half its incoming mass at its own angle and gives each child $1/(2k_r)$ of its incoming mass. A leaf keeps all of it. Write $m_v$ for incoming mass and $p(v)$ for the parent. Enumerate the nonroot vertices in preorder, so that an entire child subtree is visited before its next sibling. Give them strictly increasing dyadic integers $N_v$ in that order, successive ratios at least $R_0$, a sufficiently large constant depending only on $d$. Define

$$
\theta_{\rm root}=0,\qquad
    \theta_v=\theta_{p(v)}+\pi/N_v .
$$

 Take $N_v\ge16$. Let $\beta$ be the retained masses at these angles. Distinct angles differ in absolute value by a quantity between $c/N_w$ and $C/N_w$ where $w$ is the earliest edge of the symmetric difference of their root paths. This follows by geometric summation of all later terms.

For integer $N\ge16$ use the analytic angular polynomial

$$
\psi_N(x)=c_N(1-x^N)
               \left(\frac{1+x+\cdots+x^{N-1}}{N}\right)^2,
                 \qquad \psi_N(e^{i\pi/N})=1 .
$$

 The normalizing constants are bounded by the geometric sum formula. The coefficient first norm is uniformly bounded, the degree is at most $3N$, and

<a id="equation-nested-angular-atoms-defeat-fixed-degree-moment-the-tree-and-the-polynomial"></a>

$$
|\psi_N(e^{i\phi})|\le
        C |1-e^{iN\phi}|\min(1,(N|\phi|)^{-2})
\tag{27.3.50}
$$

 with circular distance. Use

<a id="equation-nested-angular-atoms-defeat-fixed-degree-moment-the-tree-and-the-polynomial-2"></a>

$$
f(t,t\lambda)=\frac12+\sum_{v\ne{\rm root}}
    \alpha_{|v|}\,t^{4N_v}\psi_{N_v}(e^{-i\theta_{p(v)}}\lambda),
                      \qquad \alpha_r=\alpha\, 8^{-r}.
\tag{27.3.51}
$$

 Here $|v|$ is depth. This is an original polynomial because the angular degrees are between zero and the corresponding $t$-degrees.

We verify a uniform bound on the sum of the absolute packets. Fix the angle $\theta$ of $\lambda$, and in the set $N_v|\theta-\theta_{p(v)}|\le B$, $B\ge1$, take $w$ with the largest $N_w$ if the set is nonempty. For $v$ in that set, $N_v\theta_{p(v)}$ is a multiple of $2\pi$ by dyadic divisibility. Compare $\theta$ to $\theta_{p(w)}$, a sum over at most $d$ edges. This gives

$$
|1-e^{iN_v\theta}|
  \le B\,N_v/N_w+
       \pi\sum_{\substack{u\text{ on the path to }p(w)\\N_u\ge N_v}}
                                                N_v/N_u .
$$

 Indeed earlier path terms are multiples of $2\pi$ after scaling. The sum of the right side over the set is $O(B+d)$ by geometric separation. Apply [(27.3.50)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-the-tree-and-the-polynomial) first with $B=1$, then on shells $B/2<N_v|\theta-\theta_{p(v)}|\le B$ with $B=2,4,\ldots$, using the factor $4/B^2$. The total is at most $C(1+d)$. Choose $\alpha>0$ so small that $|f-1/2|\le1/4$ everywhere on the torus and therefore throughout the closed bidisk.

At the exact angle of any vertex $v$, all packets later than $v$ vanish by the same divisibility. Write $x_v(t)=f(t,t e^{i\theta_v})$, where the second entry denotes the original variable $w$. Then

<a id="equation-nested-angular-atoms-defeat-fixed-degree-moment-the-tree-and-the-polynomial-3"></a>

$$
x_v(t)=\tfrac12+\sum_{u\text{ on the path to }v}
                   \alpha_{|u|} t^{4N_u}+O_d(1/R_0).
\tag{27.3.52}
$$

 In fact each path packet differs from its normalized value by $O(1/R_0)$, using the bound $C N_u$ on its angular derivative. For a nonpath edge $a$ before $v$, its factor $|1-e^{iN_a\theta_v}|$ is bounded by $\pi\sum_{u\text{ on path},\,N_u>N_a}N_a/N_u$. Sum in $a$ first for each path edge, at cost $C/R_0$. This also proves that the coefficient first norms in $t$ of all $x_v$ are bounded independently of the tree, as already follows from the packet sum. By increasing $R_0$ the $d+1$ values on any complete path, including the root, are separated from each other by a fixed $c_d>0$ for every $t\in\mathbb T$. Indeed the leading noncommon path term dominates the geometric sum of later ones. The degrees in $t$ are at most $4N_v$, with the root constant.

<a id="part-nested-angular-atoms-defeat-fixed-degree-choice-of-sizes"></a>

#### (iii) Choice of sizes

Fix a large integer $s$, the number of observation scales per leaf. Fix a sufficiently small $\epsilon>0$ depending only on $d$ and the preceding choices. Let $H$ be a sufficiently large dyadic integer depending only on these fixed data and $\epsilon$. For each leaf $v$ observe

$$
L=2^j H N_v,\qquad j=0,\ldots,s-1 .
$$

 Put $W_d=2^s H$. Inductively from $r=d$ down to $1$, choose

$$
k_r\ge W_r^2,\qquad
       G_r\ge R_0,\qquad
       G_r\ge \epsilon^{-1}\prod_{b=r}^d (2k_b),
            \qquad W_{r-1}=(G_r W_r)^{k_r}
$$

 with $G_r$ dyadic. Set a dummy root scale $N_{\rm root}=16$ for scheduling only. If $u$ has depth $r-1$, place its children $v_j$, $1\le j\le k_r$, at

$$
N_{v_j}=N_u G_r (G_r W_r)^{j-1}.
$$

 Every subtree of a depth-$r$ vertex $w$ now fits, including all its observations, between $N_w$ and $W_r N_w$. The preorder scale separation is satisfied, and all leaf observation ranges are disjoint. A leaf below a child of $u$ obeys $m_u/m_v=\prod_{b=r}^d(2k_b)$. Thus the gaps $G_r$ control errors relative to the much smaller leaf mass. There is no upper bound on the total degree being imposed.

<a id="part-nested-angular-atoms-defeat-fixed-degree-smoothed-moments-at-a-leaf"></a>

#### (iv) Smoothed moments at a leaf

Fix $v,L$ as above, and $|\theta-\theta_v|\le 1/(4L)$. Denote the root path by $u_0,\ldots,u_d=v$. For $j=0,\ldots,2d$ we claim that at all $t\in\mathbb T$,

<a id="equation-nested-angular-atoms-defeat-fixed-degree-moment-smoothed-moments-at-a-leaf"></a>

$$
(K_L*(f^j\eta))(t,e^{i\theta})
       =t\sum_{b=0}^d a_b(\theta)\, x_{u_b}(t)^j
                             + O_d(\epsilon m_v L),
               \qquad a_b(\theta)\ge c m_v L .
\tag{27.3.53}
$$

 Here $H$ is chosen $\ge1/\epsilon$. The positive weights are independent of $j,t$. Use the angular kernel times the retained mass of each path vertex, and add to that vertex's weight the same contributions of all subtrees of children later than its path child. The leaf weight has the lower bound by [(27.3.49)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-statement-2). For the vertex $u=u_{r-1}$ and its path child $w=u_r$ the weight without additions is at least $c m_u N_w^2/L$, since the angular distance is at most $C/N_w$ and $L\ge N_w$. This is $\ge c m_v L$ by $L\le W_r N_w$ and $m_u/m_v\ge 2k_r$.

There are three error estimates.

- For a path vertex $u=u_{r-1}$, the first kernel in $t$ changes $t x_u(t)^j$ in supremum norm by at most $C_d N_u/L$. This follows from the degree, the coefficient first norm and the multiplier estimate after [(27.3.49)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-statement-2), including the dummy root scale. Its total angular weight, including additions, is at most $C m_u L$. Since $N_u/L\le1/G_r$, the product costs $C_d\epsilon m_v L$. For the leaf itself use $N_v/L\le1/H$.

- A subtree of an earlier child $w'$ of $u$ is at angular distance at least $c/N_{w'}$ from the observation. All such $N_{w'}\le L/G_r$. By [(27.3.49)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-statement-2) their combined angular weight is at most $C m_u L/G_r^2$. The integrand in $t$ is bounded by one. These terms are omitted entirely.

- A subtree of a later child $w'$ has $N_{w'}\ge G_r L$, and every one of its angles is within $C/N_{w'}$ of $\theta_u$. In evaluating the smoothed $t$ moment only packets with $4N_a<L$ can occur, since $j\ge0$, the input carries the factor $t$, and the frequencies add. The sum of these packets has angular derivative bounded by $C L$ by geometric summation. At both angles the truncated row is bounded by the absolute packet estimate. Hence the smoothed $t$ moment at the subtree angle differs from the one at $\theta_u$ by at most $C_d/G_r$, using positivity in $t$ and applying the truncation before taking the power. The combined angular weights are at most $C m_u L$.

Summing over the fixed path length proves [(27.3.53)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-smoothed-moments-at-a-leaf). In particular the approximation errors here are small relative to the **least** weight, even when the largest weight is much greater. Relative control separately on each weight would not suffice for the next use of an inverse matrix.

<a id="part-nested-angular-atoms-defeat-fixed-degree-lower-bound-and-scope-of-the-test"></a>

#### (v) Lower bound and scope of the test

The matrix with entries $K_L*(f^{i+j}\eta)$ for $0\le i,j\le d$ is, by [(27.3.53)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-smoothed-moments-at-a-leaf), within $C_d\epsilon m_v L$ in operator norm of

$$
t\,X\operatorname{diag}(a_0,\ldots,a_d)X^{\mathsf T},
                 \qquad X_{i b}=x_{u_b}(t)^i .
$$

 The transpose here has no conjugation. The inverse norm of $X$ is bounded in terms of $d$ by the separation in [(27.3.52)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-the-tree-and-the-polynomial-3) and the Vandermonde determinant. The same holds for its transpose. The displayed matrix therefore has least singular value at least $c_d' m_v L$. Choose $\epsilon$ small enough, independently of $s$, to preserve half this bound. Each coefficient vector of $R$ in [(27.3.48)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-statement) has length at least one. The integrand is consequently at least $c_d'' m_v L$ throughout that angular interval and all $t$. Its integral is at least a fixed multiple of $m_v$.

There are $s$ such scales for each leaf and the sum of leaf masses is $2^{-d}$. Thus the left side of [(27.3.48)](#equation-nested-angular-atoms-defeat-fixed-degree-moment-statement) is at least $c_d''' s\,2^{-d}$, proving the assertion by choice of $s$.

For instance this rules out a uniform first-norm bound obtained by keeping a fixed number of factors in [(27.3.38)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction) and estimating the final residual on finitely many moment blocks by absolute values. One takes $d$ at least the residual degree and observes that fixed positive moment weights do not affect divergence. The example does not refute [(27.3.43)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales-2), nor does it force large scalar increments: here one can take every $J_N=(1/f,0)^{\mathsf T}$ with exact product one. One possibility is to exploit freedom of choosing the delayed columns or cancellations in their minors. The example makes it necessary to distinguish that freedom from fitting a fixed-degree polynomial in the values of $F$.

<a id="section-returning-to-the-bidisk-algebra"></a>

## 27.4. Returning to the bidisk algebra

For total degree $n$, allowing each coordinate index to go down to $-\eta n$ gives a quantitative dependence on the margin in [Proposition 27.4.1](#proposition-a-quantitative-angular-margin-and-a-return-to-the-bidisk). Returning to the original algebra in [Proposition 27.4.2](#proposition-physical-division-at-a-sequence-of-rectangular-scales) requires restrictions on the spectrum in the two low coordinate strips. A different reduction in [Proposition 27.4.4](#proposition-positive-real-targets-on-representing-laws-recover-uniform-inversion) uses targets with positive real part. The examples in [Proposition 27.4.6](#proposition-positive-real-targets-defeat-both-truncation-bounds-under-doubling) defeat proposed truncation bounds even when approximate division is inexpensive.

<a id="proposition-a-quantitative-angular-margin-and-a-return-to-the-bidisk"></a>

### Proposition 27.4.1. A quantitative angular margin and a return to the bidisk algebra

We use the moment estimates of [Proposition 27.3.1](#proposition-angular-separation-and-the-direction-of-a-vector-measure), [Proposition 27.3.4](#proposition-iteration-of-the-moment-centers-and-logarithmic-loss), [Proposition 27.3.5](#proposition-a-double-logarithm-bound-in-the-larger-cone) and [Proposition 27.3.6](#proposition-free-delayed-division-and-an-annihilator-variant). We quantify the loss as the two edges of the enlarged cone approach the physical edges. A long step uses **one** long column between two short ones. The application inside the bidisk algebra requires a restriction on the parent spectrum.

<a id="part-a-quantitative-angular-margin-and-a-claims"></a>

#### (i) Claims

Use the original bidisk algebra $A$, $m$ fixed, $0<\delta<1$, $F\in A^{1\times m}$ with $\delta\le|F|\le1$ on the whole closed bidisk. Norms of columns are Euclidean supremum norms. Write $D=zw$. For $0<\eta\le1$ let $A_\eta$ be the uniform closure on the torus of the monomials with

$$
(k,l)\in\mathbb Z^2,\qquad n=k+l\ge0,\qquad
               -\eta n\le l\le(1+\eta)n .
$$

 Thus $k,l\ge-\eta n$. Define

$$
B_\eta=1+\log(1/\eta),\qquad
 \mathcal L_\eta(x)=B_\eta^\gamma
       \left[1+\log\left(1+\frac{\log(2+x)}{B_\eta}\right)\right]^q .
$$

 In the following enlarged-algebra claims use any fixed available power $\gamma>0$ of [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) for $m,\delta$. Some $\gamma<1$ is available. There exist $q,C<\infty$ depending only on the fixed data, independent of $\eta$, such that for integers $0\le u<v$

<a id="equation-a-quantitative-angular-margin-and-a-return-claims"></a>

$$
\inf\{\|G\|:D^u=FG+D^v H,\ G\in A_\eta^m,\ H\in A_\eta\}
                   \le C\mathcal L_\eta(v/(u+1)).
\tag{27.4.1}
$$

 The residual is free. If $F$ is a polynomial of total degree $\le n$, its inverse cost in $A_\eta$ is at most $C\mathcal L_\eta(n)$.

For the **original algebra**, take $0<\kappa\le1/2$, and assume that each frequency of the polynomial $F$ satisfies

$$
k,l\ge\kappa(k+l).
$$

 Then

<a id="equation-a-quantitative-angular-margin-and-a-return-claims-2"></a>

$$
C_F\ \le\ C\mathcal L_\kappa(n) .
\tag{27.4.2}
$$

 In [(27.4.2)](#equation-a-quantitative-angular-margin-and-a-return-claims-2) take the available exponent for $m,\delta/2$, with the corresponding $C,q$. This gives a power of a double logarithm for any fixed positive margin. Both dependence on degree and the exclusion of nonconstant axis frequencies matter. At $\kappa=1/2$ the data are actually one-variable functions of $D$ and disk division is stronger.

<a id="part-a-quantitative-angular-margin-and-a-estimates-at-separated-scales"></a>

#### (ii) Estimates at separated scales

Choose a dyadic $b$ between $C_0/\eta$ and $2C_0/\eta$, with a sufficiently large absolute $C_0$. Use the kernels of [Proposition 27.3.1(ii)](#part-angular-separation-and-the-direction-of-kernels) in the two **physical angles**. Work on $N=1,b,b^2,\ldots$. The short transition is $Q_{N,b}$, the longer observation factor is $B=b^3$. For every vector measure $V$ annihilating $A_\eta$ define

$$
V_N=K_N*V,\quad M=Q_{N,B}*|V_{BN}|,\quad E=M-|V_N|.
$$

 [(27.3.3)](#equation-angular-separation-and-the-direction-of-a-a-scalar-estimate-simultaneously-on-all-3) holds with a uniform constant for **every** $T\in D^{-3bN} A$, with a common bounded scalar functional $a=a_{N,x}$,

<a id="equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales"></a>

$$
|K_N*(T V)(x)-a(T)V_N(x)|\le C\|T\|\sqrt{M(x)E(x)}.
\tag{27.4.3}
$$

 Here and below convolution uses the indicated frozen multiplier at the observation site.

For the support check, write a frequency of $T$ as $(i-d,j-d)$, $i,j\ge0,\ d=3bN$. At output $|k|,|l|<N$, the negative of the needed input frequency of $V$ is $(i-d-k,j-d-l)$. If $i+j\ge 2(d+N)+(d+N)/\eta$, the latter belongs to the defining cone, so this input vanishes. All remaining frequencies of both factors have size $O(bN/\eta)$. Thus the smooth truncation and inverse multiplier of [Proposition 27.3.1(iii)](#part-angular-separation-and-the-direction-of-frequency-separation-and-removal-of-the-fine-smoothing) operate in the plateau at $BN$, with uniform bounds by taking $C_0$ large. The kernel estimate in [(27.3.5)](#equation-angular-separation-and-the-direction-of-a-frequency-separation-and-removal-of-the) is uniform as well. In one variable $P_N*P_{BN}\le C P_N$ follows by the real-line Cauchy kernel convolution and periodization, with uniform comparison of the periodized and circle kernels. For the lower bound $Q_{N,B}\ge c P_N$ keep the first two Fejér factors as in [(27.3.4)](#equation-angular-separation-and-the-direction-of-a-kernels). The remaining convolution has at least half its probability at distances $\le C/N$ with an absolute $C$. Indeed its moment of order $1/2$ is bounded by $C'\sum_{j\ge2}(2^j N)^{-1/2}$ by the triangle inequality for the square root of circle distance and the Fejér bounds. Shifting $P_N$ there changes it by at most a fixed factor. Products give the two-variable bound. This proves [(27.4.3)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales) by the direction calculation of [Proposition 27.3.1(iv)](#part-angular-separation-and-the-direction-of-the-direction-estimate). The same estimates apply with Hilbert coefficient spaces by truncation.

There is also an exact vanishing rule. If $T\in D^N A$, then $K_N*(T V)=0$, since every needed negative input frequency has its opposite in the nonnegative quadrant. In particular this vanishing is independent of the angular margin.

Use [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) with both axes at the indicated powers to obtain

<a id="equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales-2"></a>

$$
\begin{array}{ll}
  D^N J_N\in A^m, & FJ_N=1+D^{10N}H_N,\quad
                          \|J_N\|+\|H_N\|\le C,\\
  D^N L_N\in A^m, & FL_N=1+D^{10 b N}I_N,\quad
                          \|L_N\|\le C B_\eta^\gamma,\quad\|I_N\|\le C .
 \end{array}
\tag{27.4.4}
$$

 Both residual coefficients are original. Indeed the two added powers in the long column have ratio $10bN/(N+1)\le10b$. We also use $J_0\in A^m$ with $FJ_0=1+D^{10}H_0$ of bounded cost from initial power zero.

<a id="part-a-quantitative-angular-margin-and-a-drift-on-the-new-progression"></a>

#### (iii) Drift on the new progression

For a finite vector measure $\mu$ annihilating $A_\eta$ we claim

<a id="equation-a-quantitative-angular-margin-and-a-return-drift-on-the-new-progression"></a>

$$
\left|\int (J_{N_2}-J_{N_1})\cdot d\mu\right|
       \le C\|F\wedge\mu\| B_\eta^\gamma
         [1+\log(1+l)]^q,\qquad l=\log_b(N_2/N_1)
\tag{27.4.5}
$$

 for $N_2\ge N_1$ on the progression. Norms on measures are total variation. As in [Proposition 27.3.6](#proposition-free-delayed-division-and-an-annihilator-variant) it is enough to use $h>0,\ \nu=(F\wedge\mu)/h,\ U=(\mu,\nu)$, prove the estimate with $h\|U\|$ in place of $\|F\wedge\mu\|$, then let $h\downarrow0$. Normalize $\|U\|=1$ for the proof, the zero case being trivial. All products with $F$ annihilate $A_\eta$. We spell out how the constants in the moment argument remain uniform.

Use $V=(4^{-j}F^{\otimes j}\otimes U)_{j\ge0}$, shifts $S_i$, moving operators $C_i$, vectors $v_i=C_i V_N(x)$, centers $b_i$, masses $M_i$ and deficits $E_i$ of [Proposition 27.3.4(i)](#part-iteration-of-the-moment-centers-and-a-uniform-supply-of-moments)–[Proposition 27.3.4(ii)](#part-iteration-of-the-moment-centers-and-the-induction-with-moving-previous-centers) with the present $B$. In particular $C_0=I$ in this operator notation and $C_{i+1}=A_{b_i} C_i$ appends two factors of $F-b_i$. The fixed center at a nonzero vector $v$ has components $\langle S_j v,v\rangle/|v|^2$ in the linear-first convention. Equation [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments) is uniform. In fact apply [(27.4.3)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales) to the frozen moment measure $Y=C_i V$ with $T=F_j$ to approximate $S_j v_i$ by $a(F_j)v_i$. The lower bound on the resulting center at small $E_i/M_i$ follows from

$$
v_i=\sum_j K_N*((J_N)_j S_jY)(x)
$$

 by [(27.4.4)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales-2), vanishing and [(27.4.3)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales) with the bounded **short** column. The two centered factors then give $M_{i+1}\le C\sqrt{M_i E_i}$ by the squared change of unit directions $2E_i$ at the longer transition, as in [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments).

For each $L=b,B,bB$ use $E_{i,L},R_{i,L}$ of [Proposition 27.3.5(ii)](#part-a-double-logarithm-bound-in-the-transition-bookkeeping), the deficit with that factor and the summed first-norm error of replacing the frozen operator at the child by the child operator. Write $L_{i,L}=\sum_N\int E_{i,L}$. In [(27.3.29)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-2) and the extension in [Proposition 27.3.5(ii)](#part-a-double-logarithm-bound-in-the-transition-bookkeeping) the telescoping length now equals $\log_b L\le4$, because the sum is along powers of $b$. Explicitly,

$$
L_{i,L}\le R_{i,L}+4 C^{i+1},\qquad
 R_{i+1,L}\le C(R_{i,L}+L_{i,L}+L_{i,B}).
$$

 The latter inequality uses [(27.3.30)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-3) for the two unit directions and [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments) at the child with its own longer transition. The child sum there is a subset of the same progression. Thus all these quantities are bounded by $C^{i+1}$ with a uniform enlarged $C$, starting at $R_{0,L}=0$. Consequently [(27.3.31)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-common-integrable-upper-bound) holds with an auxiliary function $0\le H\le M_0$ of summed integral at most $C$,

$$
M_i\le C^i M_0^{2^{-i}}H^{1-2^{-i}} .
$$

Use the correction in [(27.3.38)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction) at depth $d\ge1$,

$$
P=\sum_{i<d} R_i (2-Fp_i)p_i,\qquad
 R_i=\prod_{j<i}(1-Fp_j)^2,\qquad 1-FP=R_d ,
$$

 where $p_i$ is the smooth cutoff of $b_i^*/|b_i|^2$ used there. Define $\mathcal T_N=K_N*((P+R_d J_N)\cdot\mu)$ with site choices frozen. Then [(27.3.42)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales) holds with the same sign by the determinant identity and vanishing. Its integrated difference from $K_N*(J_N\cdot\mu)$ costs $C^{d+1}h$. In comparing with the $bN$ child, changing the correction from the frozen one to the actual child one costs at most $C^{d+1}h$ **summed** in $N$ in the norm of [(27.3.39)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-2). To verify applicability of that proof, replace $2N$ by $bN$ throughout [Proposition 27.3.5(ii)](#part-a-double-logarithm-bound-in-the-transition-bookkeeping)–[Proposition 27.3.5(iv)](#part-a-double-logarithm-bound-in-the-cancellation-of-the-linear-term). The three transition lengths used in [(27.3.36)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping) become $b,B,bB$ above and $Q_{N,b}*Q_{bN,B}=Q_{N,bB}$. In [(27.3.37)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping-2) and [(27.3.40)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-3)–[(27.3.41)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-4) the only delayed multiplier is the short $J_{bN}$ at the child, hence [(27.4.3)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales) and the operator bounds are uniform there. The term with $FJ_{bN}-1$ vanishes by its positive shift. The last linear term cancels by $\int Q_{N,b}(x-y) C_i V_{bN}(y)\,dm(y)=v_i$ and degree-zero homogeneity of the cutoff, independently of $b$. No $L^\infty$ norm of the transition kernel is used in those estimates.

The frozen increment needs a separate computation because $FJ_N-1$ need not absorb the shift of $J_{bN}$. Use [(27.4.4)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales-2) twice to get

<a id="equation-a-quantitative-angular-margin-and-a-return-drift-on-the-new-progression-2"></a>

$$
\begin{aligned}
 K_N*(R_d(J_{bN}-J_N)\cdot\mu)
  &=h K_N*\big(R_d\{\nu[J_N,L_N]+\nu[L_N,J_{bN}]\}\big).
 \end{aligned}
\tag{27.4.6}
$$

 Here $h\nu[A,B]=(FA)(\mu\cdot B)-(FB)(\mu\cdot A)$. The first comparison leaves residual powers at least $9N$, the second at least $9bN$. The minor multipliers have delay at most $(b+1)N$ in each coordinate and norm $\le C B_\eta^\gamma$. Apply [(27.4.3)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales) at the parent. When all centers through $d-1$ pass the good-index test in [Proposition 27.3.5(iii)](#part-a-double-logarithm-bound-in-the-the-moving-polynomial-correction), $R_d\nu$ is the contraction of a block of $C_d V$ with coefficient norm $\le C^d$. The bound for [(27.4.6)](#equation-a-quantitative-angular-margin-and-a-return-drift-on-the-new-progression-2) is $C^{d+1}h B_\eta^\gamma M_d$. At a first bad index $j<d$ use the prefix through $j-1$ and put the remaining bounded analytic factors in the multiplier. This gives $C^{d+1}h B_\eta^\gamma M_j\le C^{d+1}h B_\eta^\gamma E_j/c_1$, including the zero-mass case.

Summing over the interval, $\sum\int M_0\le C l$. Hölder with the auxiliary $H$, the change of correction above and the two end costs give

$$
\left|\int (J_{N_2}-J_{N_1})\cdot d\mu\right|
                \le C^{d+1}h B_\eta^\gamma (1+l^{2^{-d}}).
$$

 Take $d=\max(1,\lceil\log_2(1+\log(1+l))\rceil)$, undo normalization and let $h\downarrow0$. This proves [(27.4.5)](#equation-a-quantitative-angular-margin-and-a-return-drift-on-the-new-progression).

<a id="part-a-quantitative-angular-margin-and-a-the-two-end-tests"></a>

#### (iv) The two end tests

As in [Proposition 27.3.6(ii)](#part-free-delayed-division-and-an-annihilator-free-terminal-residual) let $\ell$ be a functional on $A_\eta$ with $\|\ell\circ M_F\|\le1$. Represent $\ell$ and its composition by measures $\sigma,\xi$ of norms $\|\ell\|$ and at most one. Use $\mu=D^u(F\sigma-\xi)$, which annihilates $A_\eta$ and satisfies $\|F\wedge\mu\|\le1$. For [(27.4.1)](#equation-a-quantitative-angular-margin-and-a-return-claims) impose also $\ell(D^v A_\eta)=0$. Take $N_1$ the last power of $b$ at most $u$ if $u>0$, otherwise take $N_1=1$. In the first case the initial integral of $J_{N_1}$ against $\mu$ is zero since $J_{N_1}D^u$ is original and the unshifted measure annihilates $A_\eta$. In the second it costs $O(1)$ by the determinant comparison with $J_0$. Take $N_2$ the first power of $b$ at least $v$. The last integral differs from $\ell(D^u)$ by at most $C$ by [(27.4.4)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales-2) and terminal annihilation. Since

$$
\log_b(N_2/N_1)\le 2+\log_b(2v/(u+1)),
$$

 [(27.4.5)](#equation-a-quantitative-angular-margin-and-a-return-drift-on-the-new-progression) proves [(27.4.1)](#equation-a-quantitative-angular-margin-and-a-return-claims) by the dual formula of [Proposition 27.3.6](#proposition-free-delayed-division-and-an-annihilator-variant) with the isometric closed ideal $D^v A_\eta$. Individual inversion in $A$ ensures surjectivity in that formula.

For polynomial inversion take $u=0$ and omit the terminal constraint. Now $\sup_{\|\ell\circ M_F\|\le1}|\ell(1)|$ is the inverse cost $M$ in $A_\eta$, and every such $\|\ell\|\le M$ by multiplying a scalar by near-optimal inverse columns. Take

$$
P_*=F^*\sum_{i=0}^{a-1}(1-|F|^2)^i .
$$

 Its norm is $\le1/\delta$ and $\|1-FP_*\|\le(1-\delta^2)^a$. Choose fixed $a$ making the latter times the bound on $\|H_N\|$ in [(27.4.4)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales-2) at most $1/2$. For $N_2$ the first power of $b$ at least $2a(n+1)$, the column $D^{10N_2}H_{N_2}P_*$ is original by its coordinate frequencies. Hence

$$
|\ell(D^{10N_2}H_{N_2})|\le C+M/2 .
$$

 The final integral is $\ell(1)+\ell(D^{10N_2}H_{N_2})-\int J_{N_2}\cdot d\xi$. Apply [(27.4.5)](#equation-a-quantitative-angular-margin-and-a-return-drift-on-the-new-progression) and absorb $M/2$ after taking the supremum. This gives the polynomial assertion.

<a id="part-a-quantitative-angular-margin-and-a-returning-under-the-parent-support-hypothesis"></a>

#### (v) Returning under the parent support hypothesis

Choose an integer $p=\lceil 8/(\kappa\delta)\rceil$ and set

$$
\widetilde F(X,Y)=\sum_{k,l}F_{kl} X^{p k-l}Y^{p l-k}.
$$

 The exponents are nonnegative by hypothesis, the degree is at most $(p-1)n$, and the upper bound one follows from torus substitution. We verify the lower bound $\delta/2$ on the **entire** closed bidisk in $X,Y$. At nonzero coordinates this is evaluation of $F$ at $u=X^p/Y,\ v=Y^p/X$. If $|u|,|v|\le1$ use the original gap. If $|u|>1$ write $|u|=e^s,\ |v|=e^{-t}$. Then $0<s\le t/p$, since $p s-t=(p^2-1)\log|X|\le0$. For fixed $\arg v$, $|F(u,v)|\le1$ on the larger $u$-disk of radius $e^{\kappa t}$. In fact on its boundary take the bounded holomorphic row

$$
\zeta\longmapsto
        F(e^{i\theta+\kappa t\zeta}, e^{i\arg v-t\zeta})
                           \quad (\Re\zeta>0).
$$

 It is bounded because $\kappa k-l\le0$ termwise and the sum is finite. The bound one on the imaginary axis passes to the half-plane, for instance by dividing by $1+\epsilon\zeta$, using large half-disks and sending $\epsilon\downarrow0$. Use $\zeta=1$ and then the disk maximum principle. Cauchy on the logarithmic variable along $[0,s]$ gives a change of norm at most $2s/(\kappa t)\le 2/(p\kappa)$ in the row from $u/|u|$ to $u$. This is less than $\delta/2$. The other side is symmetric and continuity covers zero coordinates. A torus bound by itself would not have proved this gap.

Apply [Proposition 27.4.1(iv)](#part-a-quantitative-angular-margin-and-a-the-two-end-tests) at gap $\delta/2$ with $\eta=1/(p-1)$ to $\widetilde F$. Substitute $X=z^p w,\ Y=z w^p$ in its inverse on the torus. For each allowed frequency $(i,j)$, the new indices

$$
p i+j,\qquad i+p j
$$

 are both nonnegative since $i,j\ge-(i+j)/(p-1)$. Thus the substituted inverse lies in $A^m$ by uniform closure. Its parent is exactly $F(z^{p^2-1},w^{p^2-1})$. Average the column over independent rotations by $(p^2-1)$-st roots of unity. The average descends isometrically to a column for $F$, by factoring the invariant monomials in uniformly approximating averages. Since $B_\eta\asymp_\delta B_\kappa$ and $\log(2+(p-1)n)\le C_\delta(B_\kappa+\log(2+n))$, this proves [(27.4.2)](#equation-a-quantitative-angular-margin-and-a-return-claims-2).

<a id="part-a-quantitative-angular-margin-and-a-tests-and-remaining-gap"></a>

#### (vi) Tests and remaining gap

The shift $D^N$ in both coordinates makes the exact vanishing uniform in the margin. It does not make [(27.4.3)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales) uniform at $\eta=0$ at a fixed observation factor. For example take a density $z^{-M}w$ against Haar and $T=z^M$. The measure annihilates $A$, and for fixed $N\ge2$ and $BN<M$ the fine observation is zero. Yet $K_N*(T V)$ is a nonzero multiple of $w$. One may take $T$ as one entry of a normalized gapped pair with a nonzero constant entry. This tests the estimate for arbitrary annihilators, without asserting a bad norming measure. Also if $F$ has a monomial $z^k$, $k>0$, the substitution of [Proposition 27.4.1(v)](#part-a-quantitative-angular-margin-and-a-returning-under-the-parent-support-hypothesis) would produce a negative $Y$-index. The spectral condition cannot simply be dropped from that argument.

No uniform estimate in $n$ is proved, including for a fixed positive parent margin. One can ask whether the separation used in [(27.4.3)](#equation-a-quantitative-angular-margin-and-a-return-estimates-at-separated-scales) can be confined to those scales where a negative input frequency can actually enter a comparison, with disk division controlling the remaining one-sided interactions.

<a id="proposition-physical-division-at-a-sequence-of-rectangular-scales"></a>

### Proposition 27.4.2. Physical division at a sequence of rectangular scales

We remove the cone enlargement from [Proposition 27.4.1](#proposition-a-quantitative-angular-margin-and-a-return-to-the-bidisk) by constructing exact delayed columns with controlled Fourier tails. A restriction remains on how far the high frequencies of the **parent** can enter the low coordinate strips. The aspect ratios of the rectangles can vary and can be unbounded. For example the spectrum $k=l^2$ is allowed with constants independent of degree.

<a id="part-physical-division-at-a-sequence-of-setting"></a>

#### (i) Setting

Use the bidisk algebra $A$, fixed $m,\delta$ and $F\in A^{1\times m}$ with $0<\delta\le |F|\le1$ on the whole closed bidisk. Use any fixed available exponent $0<\gamma<1$ in [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) for this length and gap. All norms on values are Euclidean.

Let $a_i,b_i$, $i\ge0$, be two sequences of positive powers of two (allow one), each at least doubling at every step. Write

$$
d_i=z^{a_i}w^{b_i},\quad R_i=\max\{a_{i+1}/a_i,b_{i+1}/b_i\},\qquad
                     U_i=(1+\log R_i)^\gamma .
$$

 Fix an integer $k_0\ge2$. For each $i$ require bounds $A_i\ge11a_{i+1}, B_i\ge11 b_{i+1}$ with

<a id="equation-physical-division-at-a-sequence-of-rectangular-setting"></a>

$$
\begin{aligned}
    U_i A_i\le a_{i+k_0},\qquad U_i B_i\le b_{i+k_0},\\
 (k,l)\in\operatorname{spec} F,\quad
   k<11a_{i+1}\ \text{or}\ l<11b_{i+1}
           \quad\Longrightarrow\quad k\le A_i,\ l\le B_i .
 \end{aligned}
\tag{27.4.7}
$$

 The condition on the second line is imposed on frequencies of $F$ in the union of the two strips. Use integer $A_i,B_i$, taking floors if needed. Constants below depend only on $m,\delta,\gamma,k_0$. Let $W_{r,s}=\max_{r\le i<s}U_i$.

For $0\le r<s$ we claim **in the original algebra**

<a id="equation-physical-division-at-a-sequence-of-rectangular-setting-2"></a>

$$
\inf\{\|G\|_\infty:d_r=FG+d_s H,\ G\in A^m,\ H\in A\}
             \le C W_{r,s}[1+\log(1+s-r)]^q .
\tag{27.4.8}
$$

 The residual here is free. For a polynomial parent of degrees $\le n_1,n_2$ in the two variables, take $s\ge1$ with $a_s\ge C_*(n_1+1),\ b_s\ge C_*(n_2+1)$, where $C_*$ is sufficiently large depending only on the length and gap and fixed exponent. Then

<a id="equation-physical-division-at-a-sequence-of-rectangular-setting-3"></a>

$$
C_F\le C\left((1+\log(\max(a_0,b_0)))^\gamma
                      + W_{0,s}[1+\log(1+s)]^q\right).
\tag{27.4.9}
$$

 In particular this permits an initial unrestricted range of frequencies and has no loss of gap. For [(27.4.9)](#equation-physical-division-at-a-sequence-of-rectangular-setting-3) it suffices to check [(27.4.7)](#equation-physical-division-at-a-sequence-of-rectangular-setting) through $s$, with the indicated scales through $s+k_0$, provided the continuation also meets the size inequalities of [(27.4.7)](#equation-physical-division-at-a-sequence-of-rectangular-setting). The spectral inclusion is automatic at later indices.

<a id="part-physical-division-at-a-sequence-of-exact-columns-with-controlled-tails"></a>

#### (ii) Exact columns with controlled tails

We need the short and long columns

<a id="equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails"></a>

$$
\begin{array}{ll}
    d_i J_i\in A^m,\qquad & FJ_i=1+d_i^{10}H_i,\\
    d_i L_i\in A^m,\qquad & FL_i=1+d_{i+1}^{10}I_i ,
 \end{array}
\tag{27.4.10}
$$

 with $H_i,I_i\in A$. Each column is a uniformly convergent sum of Laurent polynomial columns indexed by $j\ge0$. Their norms are bounded by $C\,8^{-j}$ for $J_i$ and $C U_i\,8^{-j}$ for $L_i$. Both have absolute coordinate degrees at most

<a id="equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails-2"></a>

$$
C\, 2^{2j} a_{i+k_0},\qquad C\, 2^{2j} b_{i+k_0} .
\tag{27.4.11}
$$

 Moreover $\|H_i\|\le C,\ \|I_i\|\le C U_i$. The shrinking terms are needed even at an exact division step.

Take $D=d_i$, and let $D'=d_i^{10}$ or $d_{i+1}^{10}$. Denote the respective budget factor by $U=1$ or $U_i$. By a smooth product multiplier equal to one through $A_i,B_i$ and zero beyond $2A_i,2B_i$, write

$$
F=P+D D' Q,\qquad \|P\|+\|Q\|\le C .
$$

 Indeed the deleted terms have both indices at least $11a_{i+1},11 b_{i+1}$; division by the monomial preserves their norm. The same applies to continuous algebra data by product Fejér approximation of the difference. The coordinate derivatives of $P$ in angle are bounded by $C A_i,C B_i$ by the smooth multiplier kernel bounds, or Bernstein's inequality.

For $j\ge0$ put

$$
e_j=z^{\lfloor a_i/2^{j+1}\rfloor} w^{\lfloor b_i/2^{j+1}\rfloor},
                          \qquad E_j=\prod_{v=0}^j e_v .
$$

 Every $E_j$ divides $D$. Use [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) with target $e_j$ and terminal monomial $DD'$ to get

$$
F X_j=e_j+D D' Y_j,\qquad
         \|X_j\|\le C U(1+j)^\gamma,\qquad\|Y_j\|\le C .
$$

 For instance the first terminal exponent divided by $1+\lfloor a_i/2^{j+1}\rfloor$ is at most $11\cdot 2^{j+1}$ in the short case and $11 R_i 2^{j+1}$ in the long case. This calculation also applies after one or both initial exponents reach zero.

Take a smooth product cutoff $S_j$ equal to one through the two widths

$$
M_{j,1}=\lceil C_1\,2^j U A_i\rceil,\qquad
                  M_{j,2}=\lceil C_1\,2^j U B_i\rceil
$$

 and zero after twice those widths. Its norm is bounded and its absolute first moments in the two angles are at most $C/M_{j,1},C/M_{j,2}$. For example use a fixed smooth compactly supported one-dimensional profile and sum by parts three times at each width, giving the majorant $C M(1+M|\theta|)^{-3}$. In

<a id="equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails-3"></a>

$$
F S_j X_j=e_j+D D' Z_j+T_j,\qquad T_j=[P,S_j]X_j,
\tag{27.4.12}
$$

 all terms are analytic, and $T_j$ is polynomial. Indeed the omitted commutator with $DD'Q$ and $S_j(DD' Y_j)$ both retain the factor $DD'$. Also $S_j e_j=e_j$. Thus $\|Z_j\|\le C U(1+j)^\gamma$, and

$$
\|T_j\|\le C(A_i/M_{j,1}+B_i/M_{j,2})\|X_j\|
                          \le C C_1^{-1} 2^{-j}(1+j)^\gamma\le1/32
$$

 with fixed large $C_1$.

The column in [(27.4.10)](#equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails) is

<a id="equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails-4"></a>

$$
\sum_{j\ge0}(-1)^j E_j^{-1}\left(\prod_{v<j}T_v\right) S_j X_j .
\tag{27.4.13}
$$

 By [(27.4.12)](#equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails-3) the first and last terms of successive pairings telescope, starting at one. Every terminal term retains $D'$, since $E_j$ divides $D$. The absolutely convergent series gives [(27.4.10)](#equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails) and the asserted residual bounds. The norm and support bounds follow from $32^{-j} C U(1+j)^\gamma$, summation of the polynomial degrees through $j$, and $U A_i\le a_{i+k_0}, U B_i\le b_{i+k_0}$. In particular no arbitrarily large negative shifts were introduced by scalar division.

<a id="part-physical-division-at-a-sequence-of-a-weighted-family-of-finer-observations"></a>

#### (iii) A weighted family of finer observations

Write $K_i=K_{a_i}\otimes K_{b_i}$ for the two physical-angle kernels of [Proposition 27.3.1(ii)](#part-angular-separation-and-the-direction-of-kernels) and $Q_i^h$ for the product transitions to index $i+h$, $h\ge1$. They satisfy $K_i=Q_i^h*K_{i+h}$ and compose by addition of the index differences. Use normalized Haar on the torus. For a vector measure $Y$ annihilating $A$, set

<a id="equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations"></a>

$$
y_i=K_i*Y,\qquad M_i=\sum_{h\ge1}\pi_h Q_i^h*|y_{i+h}|,
          \qquad E_i=M_i-|y_i|,\qquad
       \pi_h=c\,2^{-h/2},\quad \sum\pi_h=1.
\tag{27.4.14}
$$

 Here and in [Proposition 27.4.2(iv)](#part-physical-division-at-a-sequence-of-telescoping-with-the-weighted-observations) the letters $E_i,M_i$ denote deficits and masses, separate from the monomials of [Proposition 27.4.2(ii)](#part-physical-division-at-a-sequence-of-exact-columns-with-controlled-tails). Each deficit is nonnegative. All the moment operations below also apply to Hilbert-valued measures.

At a fixed site $i,x$ the following estimate holds with a scalar $c(T)$ depending on the multiplier and the site,

<a id="equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2"></a>

$$
|c(T)|\le C,\qquad
  |K_i*(T Y)(x)-c(T)y_i(x)|\le C\sqrt{M_i(x) E_i(x)} .
\tag{27.4.15}
$$

 We need [(27.4.15)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2) only for entries of $F,J_i,J_{i+1},L_i/U_i$ and products of at most two of the displayed **column** entries. The same proof works with an extra coefficient space and frozen bounded contractions acting on $Y$. The scalar need not be chosen consistently between different multiplier lists, but is common to all components of the input for one list.

First suppose $T$ is a polynomial with absolute degrees at most $(a_{i+h}/8,b_{i+h}/8)$, $h\ge4$. The inverse multiplier of [(27.3.5)](#equation-angular-separation-and-the-direction-of-a-frequency-separation-and-removal-of-the) in each coordinate at the finer widths applies to $K_i(x-\cdot)T(\cdot)$. Its frequencies are inside the quarter-width plateau by doubling. The resulting kernel is bounded by $C\|T\| Q_i^h(x-\cdot)$ by [Proposition 27.4.1(ii)](#part-a-quantitative-angular-margin-and-a-estimates-at-separated-scales), whose constants are uniform in **each** scale ratio. Integration against $y_{i+h}$, subtraction of its unit direction at the parent and Cauchy–Schwarz give [(27.4.15)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2) with factor $\|T\|$ and the single-transition mass and deficit. This is the direction argument of [Proposition 27.3.1(iv)](#part-angular-separation-and-the-direction-of-the-direction-estimate). For $F$ use $P$ of [Proposition 27.4.2(ii)](#part-physical-division-at-a-sequence-of-exact-columns-with-controlled-tails), since $DD'Q$ times $Y$ has zero observation. More generally $K_i*(d_i A\,Y)=0$ by the open rectangular frequency support and annihilation.

For the columns in [(27.4.13)](#equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails-4) and the indicated products, group by the largest term index $j$. The norm is at most $C 8^{-j}$ after the specified normalization, by summing the smaller indices. The absolute degrees are at most $C 2^{2j}(a_{i+1+k_0},b_{i+1+k_0})$ coordinatewise. Thus $h=h_*+2j$ works for a fixed sufficiently large $h_*$ with $8^{-j}\le C\pi_h$. This also accommodates $P$ in the initial group. Sum the estimates with these bounds and apply Cauchy–Schwarz in $h$ to prove [(27.4.15)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2). In particular the crude bound $C M_i$ holds. Only genuine polynomial truncations are tested at a single finer scale.

<a id="part-physical-division-at-a-sequence-of-telescoping-with-the-weighted-observations"></a>

#### (iv) Telescoping with the weighted observations

Here are details to check that replacing one finer scale by the average in [(27.4.14)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations) does not accumulate error with the number of sites. For $\mu$ annihilating $A$ take $t>0,\ \nu=(F\wedge\mu)/t,\ U=(\mu,\nu)$, normalized to $\|U\|=1$ for the moment. Use the tensor list $V=(4^{-j}F^{\otimes j}\otimes U)_{j\ge0}$ and notation of [Proposition 27.3.4](#proposition-iteration-of-the-moment-centers-and-logarithmic-loss), now with site index $i$ and depth $\ell$. At the site the frozen moment operator $C_\ell$ gives $v_\ell=C_\ell V_i,\ V_i=K_i*V$; the center is $b_\ell$ as in [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments), and $C_{\ell+1}$ appends two centered factors. We use $M_\ell,E_\ell$ from [(27.4.14)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations) on $C_\ell V$, suppressing the site, and $M_{\ell,h},E_{\ell,h}$ for the single transition. The shifts denoted by $S$ below are the tensor shifts of [Proposition 27.3.4](#proposition-iteration-of-the-moment-centers-and-logarithmic-loss).

The proof of [(27.3.27)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-uniform-supply-of-moments) and [(27.3.28)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers) applies with uniform constants. Indeed [(27.4.15)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2) for $F$ approximates $S v_\ell$ by a scalar row times $v_\ell$, and [(27.4.10)](#equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails) for $J_i$ and [(27.4.15)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2) for its components imply the lower bound on the center for $E_\ell\le c_1 M_\ell,\ M_\ell>0$. In detail $v_\ell=\sum K_i*((J_i)_j S_j C_\ell V)$, and all $S_j$ are bounded operators commuting with scalar convolution. The squared direction change formula of [(27.3.20)](#equation-first-power-control-of-recentered-moment-measures-proof-of-the-recentering-estimate) averaged with $\pi_h$ has right side $2E_\ell$. Consequently

$$
|(S-b_\ell)v_\ell|^2\le C|v_\ell|E_\ell,\qquad
                   M_{\ell+1}\le C\sqrt{M_\ell E_\ell}.
$$

Write $\mathcal E_{\ell,h}=\sum_i\int E_{\ell,h}$ and let $\mathcal R_{\ell,h}$ be the summed first-norm replacement error of the parent operator on the child observation as in [(27.3.29)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-2), with transition $Q_i^h$. Use a bar for the $\pi_h$ average of these numbers. The same comparison gives

<a id="equation-physical-division-at-a-sequence-of-rectangular-telescoping-with-the-weighted-observations"></a>

$$
\begin{aligned}
     \mathcal E_{\ell,h}&\le\mathcal R_{\ell,h}+h C^{\ell+1},\\
     \mathcal R_{\ell+1,h}&\le C\big(\mathcal R_{\ell,h}
                        +\mathcal E_{\ell,h}+\overline{\mathcal E}_\ell\big).
 \end{aligned}
\tag{27.4.16}
$$

 Indeed the telescoping length is exactly $h$ in this index, and the squared centered factor comparison in [(27.3.30)](#equation-iteration-of-the-moment-centers-and-logarithmic-the-induction-with-moving-previous-centers-3) uses the averaged deficit at the child, whose sum is taken over a subset of sites. First work with finite sums for the telescoping inequality. Averaging, $\sum h\pi_h<\infty$ and $\mathcal R_{0,h}=0$ give $\overline{\mathcal E}_\ell+\overline{\mathcal R}_\ell\le C^{\ell+1}$. Substitution back gives $\mathcal E_{\ell,h}+\mathcal R_{\ell,h}\le (1+h)C^{\ell+1}$. In turn [(27.3.31)](#equation-iteration-of-the-moment-centers-and-logarithmic-a-common-integrable-upper-bound) holds with $\sum_i\int H\le C$ for its common majorant $H$. For the child replacement at $i+1$ the averaged $\widetilde E$ in [(27.3.36)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping) now integrates under $Q_i^1$ to $\sum_h \pi_h E_{\ell,1+h}-E_{\ell,1}$ by composition. This has the required summed bound by [(27.4.16)](#equation-physical-division-at-a-sequence-of-rectangular-telescoping-with-the-weighted-observations). Also $M_{\ell,1}\le M_\ell$ by composition and Jensen. These are exactly the transition estimates used in [(27.3.36)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping).

There is a multiplier restriction in [(27.4.15)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2), so we describe its use. A polynomial of degree $O(d)$ in the parent entries with coefficient sum $\le C^{d+1}$ can always be applied as a frozen operator to the tensor list via the shifts, with norm at most $C'^{d+1}$. This holds on the appended centered list as well. In [(27.3.37)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping-2) the factor $1-Fp$ is already applied that way. Apply all additional polynomial factors in the same manner, **after** the scalar convolution, commuting the bounded constant operators with convolution. Only the entries of the short child column or the constant one need [(27.4.15)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2) there. The scalar estimate for the entire list preserves the factor $|(1-p\cdot S)a|$ in [(27.3.37)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping-2), since these shift polynomials commute on the actual symmetric moments. At the frozen increment only products of two displayed columns are left after the same operation. This avoids any degree-dependent requirement on the observation scale.

<a id="part-physical-division-at-a-sequence-of-comparison-and-end-tests"></a>

#### (v) Comparison and end tests

We obtain

<a id="equation-physical-division-at-a-sequence-of-rectangular-comparison-and-end-tests"></a>

$$
\left|\int(J_s-J_r)\cdot d\mu\right|
       \le C\|F\wedge\mu\| W_{r,s}[1+\log(1+s-r)]^q .
\tag{27.4.17}
$$

 To see this, use the smooth depth $d$ correction of [(27.3.38)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction) as in [Proposition 27.4.1(iii)](#part-a-quantitative-angular-margin-and-a-drift-on-the-new-progression). The short columns in [(27.4.10)](#equation-physical-division-at-a-sequence-of-rectangular-exact-columns-with-controlled-tails) give [(27.3.42)](#equation-a-double-logarithm-bound-in-the-larger-conservation-across-many-scales) by the vanishing rule in [Proposition 27.4.2(iii)](#part-physical-division-at-a-sequence-of-a-weighted-family-of-finer-observations). The argument for [(27.3.39)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction-2) uses [(27.3.36)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping)–[(27.3.37)](#equation-a-double-logarithm-bound-in-the-larger-transition-bookkeeping-2) as checked in [Proposition 27.4.2(iv)](#part-physical-division-at-a-sequence-of-telescoping-with-the-weighted-observations) and the same linear cancellation at the transition $Q_i^1$ by the identity $Q_i^1*V_{i+1}=V_i$. Thus the change to the actual child correction has summed cost $C^{d+1}t$ in the normalized calculation.

At a frozen parent with correction residual $P_d$ (the product of the $d$ squared residuals of [(27.3.38)](#equation-a-double-logarithm-bound-in-the-larger-the-moving-polynomial-correction)) the increment equals

$$
K_i*(P_d (J_{i+1}-J_i)\cdot\mu)
       = t K_i*\big(P_d\{\nu[J_i,L_i]+\nu[L_i,J_{i+1}]\}\big).
$$

 Indeed $d_i^{10}/d_i,\ d_{i+1}^{10}/d_i,\ d_{i+1}^{10}/d_{i+1}$ are all multiples of $d_i$. By [(27.4.15)](#equation-physical-division-at-a-sequence-of-rectangular-a-weighted-family-of-finer-observations-2) and the coefficient observation in [Proposition 27.4.2(iv)](#part-physical-division-at-a-sequence-of-telescoping-with-the-weighted-observations) the bound is $C^{d+1}t U_i M_d$ if all centers before $d$ pass the test, and $C^{d+1}t U_i E_j$ at the first failed center $j<d$, exactly as in [(27.4.6)](#equation-a-quantitative-angular-margin-and-a-return-drift-on-the-new-progression-2). The common majorant and Hölder give

$$
\left|\int(J_s-J_r)\cdot d\mu\right|
         \le C^{d+1}t W_{r,s}(1+(s-r)^{2^{-d}})
$$

 including the two end corrections. Optimize $d$ as in [Proposition 27.4.1](#proposition-a-quantitative-angular-margin-and-a-return-to-the-bidisk), undo the normalization and let $t\downarrow0$ to get [(27.4.17)](#equation-physical-division-at-a-sequence-of-rectangular-comparison-and-end-tests).

For [(27.4.8)](#equation-physical-division-at-a-sequence-of-rectangular-setting-2) represent a scalar functional on $A$ killing $d_s A$ whose composition with row multiplication has norm $\le1$ by $\sigma$, and the composition by $\xi$ with variation $\le1$. Take $\mu=d_r(F\sigma-\xi)$. It annihilates $A$ and $\|F\wedge\mu\|\le1$. The initial integral is zero since $d_r J_r$ is analytic. The final one differs from $\int d_r\,d\sigma$ by at most $C$, since $d_r d_s^{10}H_s$ is terminal. Duality as in [Proposition 27.4.1(iv)](#part-a-quantitative-angular-margin-and-a-the-two-end-tests) proves [(27.4.8)](#equation-physical-division-at-a-sequence-of-rectangular-setting-2).

For [(27.4.9)](#equation-physical-division-at-a-sequence-of-rectangular-setting-3) omit the terminal condition and use $\mu=F\sigma-\xi$ with the same composition bound. Compare $J_0$ to an analytic $J_*$ satisfying $FJ_*=1+d_0^{10}H_*$ with $\|J_*\|\le C(1+\log(\max(a_0,b_0)))^\gamma$ from [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes). The determinant identity gives

$$
\left|\int J_0\cdot d\mu\right|\le C\|J_*\|
$$

 because $\int J_*\cdot d\mu=0$ and both residual products are analytic. The end test of [Proposition 27.4.1(iv)](#part-a-quantitative-angular-margin-and-a-the-two-end-tests) uses the pointwise polynomial inverse approximation $P_*=F^*\sum_{j=0}^{a-1}(1-|F|^2)^j$ for a fixed $a$, now separately in the coordinates. Both frequencies of $d_s^{10}P_*$ are nonnegative for large enough $C_*$; choose $a$ so that $\|H_s\|(1-\delta^2)^a\le1/2$. The functional norm is at most the individual $C_F$. Therefore the end integral differs from the value of the functional at one by at most $C+C_F/2$. Taking the supremum after [(27.4.17)](#equation-physical-division-at-a-sequence-of-rectangular-comparison-and-end-tests) and absorbing $C_F/2$ proves [(27.4.9)](#equation-physical-division-at-a-sequence-of-rectangular-setting-3).

<a id="part-physical-division-at-a-sequence-of-scope-and-checks"></a>

#### (vi) Scope and checks

- If $k,l\ge\kappa(k+l)-L$ for every frequency, $0<\kappa\le1/2,\ L\ge0$, start both widths at the smallest power of two $\ge\max(1,L)$. Multiply both by a dyadic $b\asymp 1/\kappa$, $b\ge16/\kappa$, at each step. In the two strips $k+l\le12a_{i+1}/\kappa$. Thus $A_i=B_i=\lceil12a_{i+1}/\kappa\rceil$ works with $k_0=4$, since $U_i\le 1+\log b\le b$. For degree $n$ this gives

  $$
  C_F\le C\left\{[1+\log(2+L)]^\gamma+
    [1+\log(1/\kappa)]^\gamma
   \left[1+\log\left(1+\frac{\log(2+n)}{1+\log(1/\kappa)}\right)\right]^q\right\}.
  $$

   This uses the exponent at the original gap $\delta$. An arbitrary axial polynomial up to degree $L$ is permitted by the support condition, subject to the whole-bidisk hypotheses on the full row.

- If $c l^\alpha\le k\le C' l^\alpha$ at every nonzero frequency for fixed $c,C'>0$ and fixed $\alpha\ge1$, take $b_i=2^i,\ a_i=2^{\lceil\alpha i\rceil}$. On either strip $l\le C''2^{i+1},\ k\le C'''2^{\alpha(i+1)}$. A fixed $k_0$ works and [(27.4.9)](#equation-physical-division-at-a-sequence-of-rectangular-setting-3) gives $C[1+\log(1+\log(2+n))]^q$ for degree $n$. One may transpose variables. These examples include frequencies of unbounded aspect ratio, for which a single uniform angular margin may be absent.

- A parent with frequencies $(n,0),(0,n)$ forces both initial strip bounds at least $n$. If starting at one and $k_0$ is fixed, some early step then has $\log R_i\ge(\log n)/k_0$. This issue occurs even for rows with a constant inverse, for example a suitable normalization of $(1,\epsilon(z^n+w^n))$. Thus [(27.4.7)](#equation-physical-division-at-a-sequence-of-rectangular-setting) is a sufficient restriction on the method, not a necessary condition for small inverse cost.

The first unresolved issue for extending this argument is how to treat arbitrarily long interactions in the low coordinate strips without a large early step. A second issue is the remaining growth with the number of steps even for bounded $R_i$. One possibility is to replace the two coordinate powers by inner functions that depend on the data while retaining both the commutator construction and the exact vanishing rule.

<a id="theorem-common-weighted-inverses-in-a-larger-cone-and-on-inner"></a>

### Theorem 27.4.3. Common weighted inverses in a larger cone and on inner parent spectra

The positive laws in [Proposition 20.7.2](stochastic-tests-and-representing-laws.md#proposition-fractional-means-with-long-flat-jets-and-disk-tests-in) can defeat the disk test on general symbols. In contrast, the actual minors in [Proposition 4.6.5](extremal-probabilities.md#proposition-cancellation-without-a-positive-transition-between-moment-measures) admit a uniform signed estimate on a class including those examples. We first prove a common weighted division result in every finite length. We use only [Criterion 16.2.1(i)](mixed-products-in-arbitrary-length.md#part-a-scalar-reduction-in-every-length-statement-and-notation)–[Criterion 16.2.1(iv)](mixed-products-in-arbitrary-length.md#part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the) for the enlarged algebra.

<a id="part-common-weighted-inverses-in-a-larger-claims"></a>

#### (i) Claims

Let $A,A_\eta,\Lambda_\eta,F,m,\delta$ be as in [Proposition 27.4.1(i)](#part-a-quantitative-angular-margin-and-a-claims), where $\Lambda_\eta$ is the cone defining $A_\eta$ and $0<\eta\le1$. In particular $F\in A^{1\times m}$ and $\delta\le |F|\le1$ on the whole closed bidisk. Fix $D_0$, $0<\kappa<1/\sqrt2$. Use full-support probability measures $\omega$ on the two-torus of doubling constant at most $D_0$ in the maximum angular metric. In the first claim assume also

$$
(k,l)\in\operatorname{spec}\omega\setminus\{0\}
    \ \Longrightarrow\ kl<0,\qquad
       \min(|k|,|l|)\ge\kappa\sqrt{k^2+l^2}.
$$

 There is a single linear prescription $h\mapsto G_h$ on analytic polynomials, independent of $\omega$, with

<a id="equation-common-weighted-inverses-in-a-larger-cone-claims"></a>

$$
\begin{gathered}
    G_h\in A_\eta^m,\qquad FG_h=h,\qquad
        \|G_h\|_{2,\omega}\le C\|h\|_{2,\omega},\\
                \int\exp(c|G_1|)\,d\omega\le C .
 \end{gathered}
\tag{27.4.18}
$$

 The constants depend only on $m,\delta,\eta,D_0,\kappa$. In the second norm the prescription therefore extends from the closure of $A$ to the vector closure of $A_\eta$ for each weight. We do not assert that the domain extends to the closure of $A_\eta$.

Here is a result in the original algebra. Fix $0<\beta\le1/2$. Let the nonconstant spectra of the parent and target obey

<a id="equation-common-weighted-inverses-in-a-larger-cone-claims-2"></a>

$$
k,l\ge\beta(k+l),\qquad k+l>0 .
\tag{27.4.19}
$$

 Allow all the above full-support doubling probabilities subject only to $kl\le0$ on their Fourier spectra, including both axes. There is one linear prescription satisfying

<a id="equation-common-weighted-inverses-in-a-larger-cone-claims-3"></a>

$$
G_h\in A^m,\quad FG_h=h,\quad
        \|G_h\|_{2,\omega}\le C\|h\|_{2,\omega},\qquad
              \int\exp(c|G_1|)\,d\omega\le C .
\tag{27.4.20}
$$

 The constants here depend only on $m,\delta,\beta,D_0$. The hypotheses on $h$ allow the target one. Both claims include arbitrary probability mixtures by integration of the same estimates.

<a id="part-common-weighted-inverses-in-a-larger-enlarged-cone"></a>

#### (ii) Enlarged cone

The scalar case follows by reciprocation. For smooth analytic data continued across the boundary, take the construction in [Criterion 16.2.1](mixed-products-in-arbitrary-length.md#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive) of the closed fields $A_j^e$ for $h$, and $C_F=F^*/|F|^2$, $d=\iota_F$. Choose a small positive $a$ with $a<\kappa/4$ and $a\le\eta/(1+\eta)$. Each band in $p>0,\ |q|\le ap$ lies in $\Lambda_\eta$, since $p+q\ge(1-a)p$ and $a\le\eta(1-a)$. The transpose obeys the same inclusion. Thus the last two terms of [(16.2.1)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-statement-and-notation) may be omitted. More precisely omit **all** the annular terms assigned to the narrow cones in [Criterion 16.2.1(iv)](mixed-products-in-arbitrary-length.md#part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the). There is no need for a coefficientwise completion across an axis. Keep the entire radial remainder, which uses a smooth multiplier on all frequencies.

Write $Q$ for this retained bivector. On every frequency outside $\Lambda_\eta$ its coefficients agree with the boundary potential [(16.2.4)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3). The omitted analytic coefficients are irrelevant since multiplication by $F$ preserves $\Lambda_\eta$. In detail, [(16.2.3)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2) gives $d A_j^e=h\bar D_j C_F$, and on a negative index the corresponding equation for the potential has the unique bounded solution given by the integral in [(16.2.4)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3). Thus $dQ$ agrees with $h C_F$ outside $\Lambda_\eta$. This follows first at interior depths and then on passing to the boundary as in [Criterion 16.2.1(ii)](mixed-products-in-arbitrary-length.md#part-a-scalar-reduction-in-every-length-a-closed-correction), [Criterion 16.2.1(iv)](mixed-products-in-arbitrary-length.md#part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the). The retained series are continuous by the smooth-data estimates there. Consequently

$$
G_h=h C_F-dQ
$$

 is in $A_\eta^m$ by product Fejér approximation and $FG_h=h$ by $d^2=0$.

For clarity, [(15.5.24)](fourier-support-and-analytic-square-functions.md#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization) and [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) give [(15.5.1)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses), so [(16.2.5)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-two-local-estimates) applies. The remainder and the pieces about the mixed measure spectrum use the products of $E_L(F)$ and $E_L(h,hF)$ in [(16.2.6)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2) and the exponentially decreasing multipliers in [(16.2.7)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-radial-reconstruction-and-negative-frequencies-of) for the latter pieces. The other retained annuli use a designated negative index of size at least $c_a L$. Their square sum is bounded by [(16.2.5)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-two-local-estimates), and sufficiently separated scales are orthogonal by exclusion of the directions of the measure spectrum. This gives $\|Q\|_{2,\omega}\le C\|h\|_{2,\omega}$. All fields and cutoffs may be fixed in advance for the indicated constants and are linear in $h$. In particular no choice of a minimizing completion depending on $\omega$ enters.

<a id="part-common-weighted-inverses-in-a-larger-exponential-bound"></a>

#### (iii) Exponential bound

For $h=1$, write $Q=\sum_L(A_L+C_L)$ with $A_L$ the remainder on the radial interval of size $1/L$ and the mixed pieces at $L$, and $C_L$ the remaining annuli. Include the initial interval at $L=1$. Write $e_L=E_L(F)^2$ in the notation of [(16.2.5)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-two-local-estimates)–[(16.2.6)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2), including the indicated weighted sum of finer scales in $E_L$. Then

$$
|A_L|+|C_L|^2\le C K_L*e_L,\qquad \sup_L\|e_L\|_\infty\le C .
$$

 Indeed the fields with a holomorphic derivative cost two factors in [(16.2.6)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2), and the other bands cost one, which can be squared by Jensen. In the remainder one uses the full telescoped low frequency kernel of [(15.5.14)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-2) at each depth, as in [Criterion 16.2.1(iv)](mixed-products-in-arbitrary-length.md#part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the). The kernels can have any sufficiently large fixed decay order by choosing the orders in [(16.2.5)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-two-local-estimates)–[(16.2.6)](mixed-products-in-arbitrary-length.md#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2) first for that purpose. The local estimate [(15.5.7)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate-2) for $e_L$ is proved in [Criterion 16.2.1(iii)](mixed-products-in-arbitrary-length.md#part-a-scalar-reduction-in-every-length-two-local-estimates) including the finer scales. All degrees are at most $C L$, with the $C_L$ supported in annuli separated from the measure directions.

These are precisely the inputs for [Proposition 15.5.8(ii)](fourier-support-and-analytic-square-functions.md#part-exponential-integrability-on-doubling-mixed-cone-a-local-mean-estimate)–[Proposition 15.5.8(iii)](fourier-support-and-analytic-square-functions.md#part-exponential-integrability-on-doubling-mixed-cone-exponential-estimate). On a ball of radius comparable to $1/N$, the terms before $N$ have bounded total change by differentiation. For a positive peak $V$ of degree $O(N)$ majorizing the indicator with rapid decay as in [(15.5.42)](fourier-support-and-analytic-square-functions.md#equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate-3), the local estimate gives

$$
\sum_{L\ge N}\int V(|A_L|+|C_L|^2)d\omega
                                      \le C\omega(B).
$$

 Products of two $C_L$'s at sufficiently separated scales, conjugating one, still have zero integral against $V\omega$, since shifts of size $O(N)$ preserve the exclusion for the larger band. Thus the vector mean oscillation of $Q$ is uniformly bounded. The global first norm follows from [Theorem 27.4.3(ii)](#part-common-weighted-inverses-in-a-larger-enlarged-cone). The dyadic stopping argument in [Proposition 15.5.8(iii)](fourier-support-and-analytic-square-functions.md#part-exponential-integrability-on-doubling-mixed-cone-exponential-estimate) applies to the vector norm by the triangle inequality, with coordinate marginals Haar. This gives the exponential integral of the norm of $Q$, hence of $G_1$.

For general algebra $F$, choose an individual algebra inverse $J$, and a radial dilation $F_r$ so close to $F$ that $\|J\|_\infty\|F_r-F\|_\infty\le1$. The gap persists. Correct the resulting columns by $G_h=G_{r,h}+J(F_r-F)G_{r,h}$. This preserves linearity, costs a factor at most two pointwise, and is independent of the weights. This proves [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims).

<a id="part-common-weighted-inverses-in-a-larger-pullback-of-the-laws-and-exact-return"></a>

#### (iv) Pullback of the laws and exact return

Put $p=\lceil 8/(\beta\delta)\rceil$, and use the torus covering

$$
\pi(X,Y)=(X^p/Y,Y^p/X),\qquad
   M=\begin{pmatrix}p&-1\\-1&p\end{pmatrix}.
$$

 It has $p^2-1$ sheets. By [(27.4.19)](#equation-common-weighted-inverses-in-a-larger-cone-claims-2) the functions $\widetilde F=F\circ\pi$ and $\tilde h=h\circ\pi$ are analytic on the bidisk in the algebra sense. The gap of $\widetilde F$ is at least $\delta/2$ **throughout** the closed bidisk. For polynomials this is the logarithmic Cauchy estimate of [Proposition 27.4.1(v)](#part-a-quantitative-angular-margin-and-a-returning-under-the-parent-support-hypothesis). For general $F$, use product Fejér polynomials preserving the spectrum and upper bound, with lower bound tending to at least $\delta$. The actual loss of the Cauchy estimate is at most $2/(p\beta)\le\delta/4$, uniformly for these polynomials. The torus convergence implies uniform convergence on the bidisk. This proves the gap used here.

Lift $\omega$ by the uniform law on each fiber of $\pi$, obtaining $\tilde\omega$. Its nonzero Fourier coefficients can occur only at $M(k,l)$, where they equal the corresponding coefficients of $\omega$. This follows by averaging characters on the kernel of $\pi$, whose annihilator is $M\mathbb Z^2$ by the inverse matrix, using symmetry. For $kl\le0$ and a nonzero input, the two output indices have opposite strict signs, with absolute values $p|k|+|l|$ and $|k|+p|l|$. Their minimum is at least $|k|+|l|$, so the required margin can be taken to be $1/(p+1)$.

This lifted law has full support and doubling controlled only by $p,D_0$. For $r\le r_p$ sufficiently small in terms of $p$, a ball $B(x,2r)$ lies on a single sheet. Its image is contained in $B(\pi x,2(p+1)r)$, and the image of $B(x,r)$ contains $B(\pi x,(p-1)r)$ by the norm of the inverse matrix. Each ball mass is its image mass divided by $p^2-1$. This proves doubling there, and at larger radii the uniform positive lower bound at radius $r_p$ follows by iterating original doubling up to the diameter.

Apply [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims) with $\eta=1/(p-1)$. Average the resulting columns over the kernel translations of $\pi$ and descend through $\pi$. For every remaining frequency $M(k,l)=(i,j)\in\Lambda_\eta$,

$$
k=(pi+j)/(p^2-1)\ge0,\qquad
                l=(i+pj)/(p^2-1)\ge0
$$

 by this choice of $\eta$. The descended columns belong to $A^m$ by averaging polynomial approximations. They solve the equation since the parent and target are invariant. Jensen on each finite fiber gives both bounds of [(27.4.20)](#equation-common-weighted-inverses-in-a-larger-cone-claims-3), with $\|\tilde h\|_{2,\tilde\omega}=\|h\|_{2,\omega}$. This also proves the claimed simultaneous choice.

<a id="part-common-weighted-inverses-in-a-larger-consequence-for-actual-minors"></a>

#### (v) Consequence for actual minors

Let $\nu$ be a two-vector measure annihilating $A_\eta$ with $F\wedge\nu=0$, for example $F\wedge\mu$ in [Proposition 4.6.5](extremal-probabilities.md#proposition-cancellation-without-a-positive-transition-between-moment-measures). Suppose $\nu\ne0$ and let $\tau=|\nu|/\|\nu\|$. Use any $\omega$ in [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims), or a mixture. For the columns of [(4.6.34)](extremal-probabilities.md#equation-cancellation-without-a-positive-transition-between-moment-statement),

<a id="equation-common-weighted-inverses-in-a-larger-cone-consequence-for-actual-minors"></a>

$$
\left|\sum_{N_1\le N<N_2}\int d\nu[J_N,J_{2N}]\right|
      \le C\|\nu\|\big(1+D(\tau\Vert\omega)\big).
\tag{27.4.21}
$$

 In fact $G=G_1$ gives the exterior identity of [Proposition 20.7.1(ii)](stochastic-tests-and-representing-laws.md#part-a-cutoff-variance-obstruction-and-division-a-sufficient-decomposition-for-the-signed-test) directly on the torus. Each extra factor $FJ_N-1$ has enough shift to absorb the delay of the other column and leave a multiplier in $A_\eta$ after multiplication by $G$. The sum thus telescopes to $\int d\nu[G,J_{N_2}-J_{N_1}]$. Bound by $C\|\nu\|\int |G|\,d\tau$, then apply Jensen to $e^{c|G|}/(d\tau/d\omega)$ under $\tau$ when relative entropy is finite. The infinite case is vacuous. The same conclusion holds with $A$ in place of $A_\eta$ under [(27.4.19)](#equation-common-weighted-inverses-in-a-larger-cone-claims-2) for the row and the laws of [(27.4.20)](#equation-common-weighted-inverses-in-a-larger-cone-claims-3). In the setting of [Proposition 4.6.5](extremal-probabilities.md#proposition-cancellation-without-a-positive-transition-between-moment-measures), [(4.6.35)](extremal-probabilities.md#equation-cancellation-without-a-positive-transition-between-moment-statement-2) transfers [(27.4.21)](#equation-common-weighted-inverses-in-a-larger-cone-consequence-for-actual-minors) to the signed residual sum.

For example choose the products of [Proposition 20.7.2(iii)](stochastic-tests-and-representing-laws.md#part-fractional-means-with-long-flat-jets-the-cone-and-the-spectrum-of-the-row-of-carriers)–[Proposition 20.7.2(iv)](stochastic-tests-and-representing-laws.md#part-fractional-means-with-long-flat-jets-separation-with-a-disk-bound) with the fixed factor $\rho_0$, imposing a sufficiently large fixed lower separation as well as all required individual separations. These laws have common doubling and strict margin by [(16.5.15)](mixed-products-in-arbitrary-length.md#equation-exact-division-for-products-with-arbitrarily-small-statement-3), whose proof uses only the degree, value and Fourier bounds. For the scalar coordinate $\nu=(\rho-1)dm_2$, take $\omega=(1+\rho)dm_2/2$. Its variation dominates $|\nu|/2$, and $\|\nu\|$ is bounded below by any fixed nonzero nonconstant Fourier coefficient in modulus of the first factor, which persists by separation. Thus [(27.4.21)](#equation-common-weighted-inverses-in-a-larger-cone-consequence-for-actual-minors) holds with a uniform constant times $\|\nu\|$ for **every** pair parent, whenever testing these minors, independent of the growing separation on general disk tests. No lift of $\nu$ to a particular $\mu$ is needed for the raw sum.

<a id="part-common-weighted-inverses-in-a-larger-limits"></a>

#### (vi) Limits

A measure concentrated on a single monomial disk need not admit a finite entropy comparison here. Neither all annihilators nor all norming laws have been reduced to the indicated measures. In [(27.4.20)](#equation-common-weighted-inverses-in-a-larger-cone-claims-3) a pure power of one variable would become nonanalytic under $\pi$. The argument gives no uniform constant as $\beta$ decreases to zero. One possibility is to use [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims) also for localized targets to allow measures with concentration beyond a single global entropy comparison, keeping the cancellation of the end terms.

<a id="proposition-positive-real-targets-on-representing-laws-recover-uniform-inversion"></a>

### Proposition 27.4.4. Positive real targets on representing laws recover uniform inversion

[Proposition 25.1.2](stopped-histories-and-physical-laws.md#proposition-entropy-factorization-of-the-unrestricted-weights) splits a probability into two factors up to a first norm error. Here an analytic damping gives **second norm** convergence of a new sequence of real parts on the very same limiting measure. This permits a relative norming inequality on all columns with a second norm budget. The resulting test requires a single kind of target. At zero enlargement it applies directly to the full problem.

<a id="part-positive-real-targets-on-representing-laws-a-quantitative-test-on-polynomial-data"></a>

#### (i) A quantitative test on polynomial data

Write $A=A(\mathbb D^2)$, $A_0=A$, and use [Proposition 27.4.1(i)](#part-a-quantitative-angular-margin-and-a-claims) for $A_t$ when $0<t\le1$, with frequency cone $\Lambda_t$ and $D=zw$. In this argument the origin functional on each $A_t$ means the constant coefficient, multiplicative by the strict positivity of the total degree on every nonzero frequency of the cone. Fix $0\le u\le v\le1$ and $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the whole closed bidisk. Put

$$
M_v=\inf_{FG=1,\ G\in A_v^m}\|G\|_\infty,\qquad
               \lambda_v=1/M_v.
$$

 Use every pair $(\omega,H)$ with the following properties.

- $\omega$ is a probability with strictly positive trigonometric polynomial density relative to normalized Haar $dm_2$, representing the origin of $A_u$.

- $H$ is a trigonometric polynomial in $A_u$ with constant coefficient one and $q=\Re H>0$ on the torus.

For $u=0$ these $H$ are ordinary analytic polynomials. For $u>0$ all nonconstant frequencies of $\omega$ are strictly mixed and have a positive margin depending only on $u$ since they avoid both $\pm\Lambda_u$. Write $\|\cdot\|_2$ for the second norm in $\omega$. Then

<a id="equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data"></a>

$$
\boxed{\quad
 \frac{\lambda_v}{\sqrt2}
 \ \le\
 \inf_{\omega,H}\
       \sup_{0\ne J\in A_v^m}
               \frac{|\int q FJ\,d\omega|}{\|q\|_2\|J\|_2}
 \ \le\ \lambda_v .\quad}
\tag{27.4.22}
$$

 If $L_{u,v}$ is the supremum over these pairs of the least second norm of $G\in A_v^m$, $FG=H$, divided by $\|H\|_2$, then

<a id="equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data-2"></a>

$$
M_v/\sqrt2\le L_{u,v}\le M_v .
\tag{27.4.23}
$$

 Indeed $\int H^2d\omega=1$, so $\|H\|_2^2=2\|q\|_2^2-1$, and $\Re\int qH\,d\omega=\|q\|_2^2$. Test the supremum on any such solution. Multiplication of $H$ by near-optimal inverses gives the other bound. In particular [(27.4.23)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data-2) at $u=v=0$ compares the original cost with a cost on representing laws, uniform in the target **relative** to its own second norm.

More generally, suppose for each pair there is a column in $A_v^m$ with

$$
\|G\|_2\le K\|H\|_2,\qquad
                 \|H-FG\|_2\le b\|H\|_2 .
$$

 If $b<1/\sqrt2$, [(27.4.22)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data) gives $M_v\le\sqrt2 K/(1-\sqrt2 b)$. When $u=v$, any $b<1$ suffices and

<a id="equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data-3"></a>

$$
M_v\le \sqrt2 K/(1-b).
\tag{27.4.24}
$$

 For this improvement test instead on $P=(H+1)/2$, another allowed polynomial. For every $R\in A_v$, $\int qR\,d\omega=\int\overline P R\,d\omega$ by multiplicativity, and $\|P\|_2^2=(1+\|q\|_2^2)/2$. Thus even $\|P-FG\|_2\le b\|P\|_2$ retains a pairing of modulus at least $(1-b)\|P\|_2^2$. At $u<v$ the orthogonality on errors in $A_v$ has not been assumed.

<a id="part-positive-real-targets-on-representing-laws-a-second-norm-form-of-the-entropy-split"></a>

#### (ii) A second norm form of the entropy split

Let $d\sigma=a\,dm_2$ be a probability with strictly positive continuous density. There exists a probability $\omega$ representing the origin of $A_u$, temporarily with no density requirement, and

<a id="equation-positive-real-targets-on-representing-laws-recover-a-second-norm-form-of-the"></a>

$$
d\sigma=q\,d\omega,\qquad
       q\ge0,\quad \int q^2d\omega\le\|a\|_\infty,\quad
       \int q\,dm_2\le1.
\tag{27.4.25}
$$

 Moreover $q$ lies in the second norm closure in $\omega$ of the real parts of the allowed polynomials $H$. We include details, since first norm convergence alone is insufficient for [(27.4.22)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data).

As in [Proposition 25.1.2(ii)](stopped-histories-and-physical-laws.md#part-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density), maximize $\int \log q_j\,d\sigma$ over nonnegative real parts of polynomials $H_j\in A_u$ of constant coefficient one, with both absolute indices at most $j$. These real parts form the constant one plus the real span of sines and cosines at the indicated nonzero frequencies, intersected with the nonnegative functions. Compactness follows from mean one and finite Fourier support. Upper semicontinuity follows by decreasing truncations of the logarithm. At any zero the reciprocal has infinite integral against $\sigma$ because the function vanishes at least quadratically in two real dimensions. Differentiating towards one gives positive infinite one-sided derivative by Fatou, excluding such a maximizer. Thus $q_j>0$; first variations give $\omega_j=\sigma/q_j$ mass one and the representing moments through that box. To see the mass use the direction $q_j-1$.

Write the increasing maxima as $l_j$. They are bounded above by $\int a\log a\,dm_2$ by Jensen. For $i\le j$, $q_i\omega_j$ is a probability and $D(\sigma\Vert q_i\omega_j)=l_j-l_i$, where $D$ here denotes relative entropy. The variation distance in the full variation norm is at most $2\sqrt{l_j-l_i}$, by the square-root estimate in [Proposition 25.1.2](stopped-histories-and-physical-laws.md#proposition-entropy-factorization-of-the-unrestricted-weights). Take any weak-star subsequential limit $\omega$ of $\omega_j$. All representing moments hold, and by lower semicontinuity $\|q_i\omega-\sigma\|_{\rm TV}\to0$. Thus $q_i\to q$ in first norm for $\omega$, $q\,\omega=\sigma$. Since $m_2\ll\omega$, Fatou on a subsequence gives $\int q\,dm_2\le1$. Then $\int q^2d\omega=\int q a\,dm_2\le\|a\|_\infty$, proving [(27.4.25)](#equation-positive-real-targets-on-representing-laws-recover-a-second-norm-form-of-the).

For $T>0$ put

$$
f_j=\frac{T H_j}{T+H_j},\qquad c_T=\frac{T}{T+1}.
$$

 These belong to $A_u$ with real constant coefficient $c_T$, $\Re f_j>0,\ |f_j|\le T$. For example expand the reciprocal by a geometric series after dividing $T+H_j$ by a sufficiently large positive real constant, using the strict right half-plane bound on the torus. Direct computation yields

<a id="equation-positive-real-targets-on-representing-laws-recover-a-second-norm-form-of-the-2"></a>

$$
\begin{aligned}
     |f_j|^2&=T\Re f_j-T q_j|1-f_j/T|^2,\\
     \int |f_j|^2d\omega
        &=-c_T +\int q_j(2\Re f_j-|f_j|^2/T)\,d\omega .
 \end{aligned}
\tag{27.4.26}
$$

 Here $T(c_T-1)=-c_T$ and $\int q_jd\omega=1$ **on the limiting law**. At fixed $T$, replacing $q_j$ on the right by $q$ costs $o(1)$ by the first norm convergence. With $x_j=\Re f_j$, multiplicativity gives $2\|x_j\|_2^2=\|f_j\|_2^2+c_T^2$. Consequently

$$
\int x_j(x_j-q)d\omega
             \le (c_T^2-c_T)/2+o_{j\to\infty}(1)\le o(1).
$$

 On the other hand $x_j\ge T q_j/(T+q_j)$ since the real part of $Tz/(T+z)$ is minimized on each vertical line of positive real part at its real point. The lower bound converges in second norm at fixed $T$ by boundedness and convergence in probability. Hence

<a id="equation-positive-real-targets-on-representing-laws-recover-a-second-norm-form-of-the-3"></a>

$$
\limsup_j\|x_j-q\|_2^2
     \le \int q\left(q-\frac{Tq}{T+q}\right)d\omega
                    \longrightarrow0\qquad(T\to\infty).
\tag{27.4.27}
$$

 In the last limit use $q^2$ as majorant. First fix $T$, then take $j$ sufficiently large. Divide by $c_T$ and take product Fejér approximations, preserving the cone, real constant coefficient one and strictly positive real part. This proves the asserted closure. Along such a converging sequence the complex polynomials themselves are Cauchy in second norm because their differences have mean zero and integral of the square zero. No uniform second norm bound for the undamped $H_j$ was required.

<a id="part-positive-real-targets-on-representing-laws-relative-norming-and-regularization"></a>

#### (iii) Relative norming and regularization

For completeness a relative norming probability $\sigma_0$ exists on the torus with

$$
|\int FJ\,d\sigma_0|
                     \le\lambda_v\int |J|\,d\sigma_0
                                 \qquad(J\in A_v^m).
$$

 Indeed the quotient norm of $1$ for the surjection $J\mapsto FJ$ on the indicated algebra is $M_v$. Choose a norming functional $l$ with $l(1)=M_v$, $\|l\circ M_F\|=1$. Multiplying near-optimal inverses by scalar algebra elements gives $\|l\|=M_v$ in the original supremum norm. Represent the composition by a vector measure $\xi$ of variation one and put $\sigma_0=|\xi|$. For any sequence $FG_i=1,\ \|G_i\|_\infty\to M_v$, the functions $(d\xi/d\sigma_0)\cdot G_i$ converge to $M_v$ in second norm since the integrals equal $M_v$ and their suprema are at most $M_v+o(1)$. Multiplying by scalar elements shows $l=M_v\sigma_0$ on the algebra. This proves the inequality.

Average small rotations of $\sigma_0$ against a continuous probability kernel supported where the rotation changes $F$ by at most $\epsilon>0$ in uniform norm. The resulting probability $\sigma_1$ satisfies the same inequality with $\lambda_v+\epsilon$, since rotations preserve the algebra. Use $\sigma=(1-\epsilon)\sigma_1+\epsilon m_2$ for $0<\epsilon<1$. Apply [(27.4.25)](#equation-positive-real-targets-on-representing-laws-recover-a-second-norm-form-of-the). The cost of the added Haar part in the relative estimate can be controlled in the new second norm:

$$
\left\|\frac{d(\epsilon m_2)}{d\omega}\right\|_2^2
    =\epsilon\int \frac{\epsilon q}{a}\,dm_2
    \le\epsilon ,
$$

 since $a\ge\epsilon$. It follows for all columns in $A_v^m$ that

<a id="equation-positive-real-targets-on-representing-laws-recover-relative-norming-and-regularization"></a>

$$
|\int q FJ\,d\omega|
            \le ((\lambda_v+\epsilon)\|q\|_2+\sqrt\epsilon)\|J\|_2.
\tag{27.4.28}
$$

 Here $\|q\|_2\ge1$. By [(27.4.27)](#equation-positive-real-targets-on-representing-laws-recover-a-second-norm-form-of-the-3) we may replace $q$ by an allowed polynomial real part $q_*$ with arbitrarily small change both in its norm and in the coefficient in [(27.4.28)](#equation-positive-real-targets-on-representing-laws-recover-relative-norming-and-regularization), by Cauchy–Schwarz. In particular the inequality has been preserved **simultaneously** on all columns.

Finally take a product Fejér convolution $\omega'$ of $\omega$, mixing in a vanishing Haar part to give strictly positive polynomial density. To verify the inequality uniformly in varying columns, write $\omega'$ as an average of rotations $r\omega$ with law $\gamma$ on rotations. Apply [(27.4.28)](#equation-positive-real-targets-on-representing-laws-recover-relative-norming-and-regularization) with $q_*$ and the rotated column, then replace $q_* F$ by its rotation. The first term costs the same coefficient times $\|J\|_{2,\omega'}$ by Cauchy–Schwarz in $\gamma$; the second costs at most

$$
\left(\int\|(q_*F)\circ r-q_*F\|_\infty^2d\gamma(r)\right)^{1/2}
                          \|J\|_{2,\omega'} .
$$

 This coefficient tends to zero and $\|q_*\|_{2,\omega'}\to\|q_*\|_{2,\omega}$. The representing conditions survive the rotations. Sending errors to zero proves the upper bound of [(27.4.22)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data). This argument avoids a weak convergence claim for a varying inverse.

<a id="part-positive-real-targets-on-representing-laws-implications-and-open-step"></a>

#### (iv) Implications and open step

For $u=v=0$, [(27.4.24)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data-3) requires only a uniform strict relative reduction in the second norm on these positive real targets with a uniform relative budget. It includes all strictly positive polynomial representing weights, and unbounded degrees of both the weight and the target. This is stronger than reducing a fixed scalar target on those laws. For $u=v>0$ it has the same interpretation in the enlarged algebra. In the intermediate test $u<v$ there is room to adjust the output spectrum and retain the exact comparison [(27.4.23)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data-2).

At $u=0<v$, [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims) proves the needed second norm estimate on doubling classes with strict mixed margin. At $u>0$ there is automatically a mixed margin for the law, but the input may also use the larger cone. The earlier construction does not assume such inputs. At $u=v=0$ full-support doubling laws with strict mixed margin are covered for pairs by [Theorem 15.5.2](fourier-support-and-analytic-square-functions.md#theorem-exact-pair-division-under-an-analytic-square-function-bound) and [Theorem 15.5.5](fourier-support-and-analytic-square-functions.md#theorem-the-analytic-square-function-for-doubling-cone-laws). No bound independent of the doubling constant follows. One can ask whether the positive real part and the cone of the target allow an improvement on the needed estimate without doubling, and whether a larger output cone suffices for targets using the whole input cone. For truncations without a separating cone see [Proposition 27.4.5](#proposition-division-with-truncated-targets-and-no-separation-at-their-edges). The proposed input estimates for that argument encounter the examples in [Proposition 27.4.6](#proposition-positive-real-targets-defeat-both-truncation-bounds-under-doubling).

<a id="proposition-division-with-truncated-targets-and-no-separation-at-their-edges"></a>

### Proposition 27.4.5. Division with truncated targets and no separation at their edges

We build on [Theorem 27.4.3](#theorem-common-weighted-inverses-in-a-larger-cone-and-on-inner) and [Proposition 27.4.4](#proposition-positive-real-targets-on-representing-laws-recover-uniform-inversion). We first allow a target cone touching the directions of the measure. The estimate uses a maximal function and a square sum of the target alone. It is uniform on one annulus however close the directions. We then give a result for arbitrary targets with a fixed angular separation.

<a id="part-division-with-truncated-targets-and-no-estimate"></a>

#### (i) Estimate

Fix $0<v\le1$ and use $A,A_v,F,m,\delta,\omega,D_0,\kappa$ as in [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims), with $\eta=v$. In particular the parent belongs to $A$, the gap holds throughout the closed bidisk, and the law is full-support doubling with spectrum satisfying the strict mixed margin of [Theorem 27.4.3(i)](#part-common-weighted-inverses-in-a-larger-claims). Write $D=zw$, and use dyadic $L\ge1$.

There is a fixed positive integer $a$ such that the following holds for any fixed $B\ge1$. Let $h\in A_v$, with a sequence of trigonometric polynomials $p_L$ of absolute coordinate degrees at most $B L$ satisfying

$$
h-p_L\in D^{aL}A_v .
$$

 Use the norms in $\omega$ and put

$$
U=\sup_L|p_L|,\qquad
 S^2=\|p_1\|_2^2+\sum_{L\ge2}\|p_L-p_{L/2}\|_2^2 .
$$

 For uniformly bounded sequences $p_L$ in supremum norm, with no prescribed value of this bound, there is an algebra solution

<a id="equation-division-with-truncated-targets-and-no-separation-estimate"></a>

$$
G\in A_v^m,\qquad FG=h,\qquad
      \|G\|_2\le C_B(\|h\|_2+\|U\|_2+S).
\tag{27.4.29}
$$

 As usual the constant also uses the fixed parameters. The prescription is linear in the joint data $(h,(p_L))$ and independent of the individual law. The hypothesis on the high part uses membership in $D^{aL}A_v$, allowing any choice of frequencies inside that translated cone.

In particular let $0\le u<v$. Suppose a polynomial $h$ is supported in $\Lambda_u$ and $N\le k+l\le R N$, $N\ge1$, $R\ge1$ fixed. Then

<a id="equation-division-with-truncated-targets-and-no-separation-estimate-2"></a>

$$
\|G\|_2\le C_R\|h\|_2
\tag{27.4.30}
$$

 with dependence also on $v-u$. Indeed a frequency of total degree $n$ in this cone remains in $\Lambda_v$ after subtracting $(aL,aL)$ provided

$$
(v-u)n\ge (1+2v)aL .
$$

 Take $p_L=0$ as long as the displayed condition holds with $n=N$, then $p_L=h$ thereafter. At the latter indices its coordinate degrees are at most $(1+u)R(1+2v)aL/(v-u)$. Thus $\|U\|_2=S=\|h\|_2$ for this single step. The same estimate holds with an added constant if the constant and the band are orthogonal in the law, by solving for each part. This includes the weights of [Proposition 27.4.4](#proposition-positive-real-targets-on-representing-laws-recover-uniform-inversion) representing $A_u$ when $u>0$ and the doubling constants are bounded. No separation of the edge of $\Lambda_u$ from the measure frequencies was used.

For general polynomials in $\Lambda_u$ take a smooth cutoff in $n/L$ equal to one up to $(1+2v)a/(v-u)$ and zero above twice that threshold. These choices qualify for [(27.4.29)](#equation-division-with-truncated-targets-and-no-separation-estimate). In this application a bound on $\|U\|_2+S$ by $C\|h\|_2$ is still needed.

<a id="part-division-with-truncated-targets-and-no-removing-the-coarse-terms"></a>

#### (ii) Removing the coarse terms

For smooth analytic $F$ take the target-one construction of [Theorem 27.4.3(ii)](#part-common-weighted-inverses-in-a-larger-enlarged-cone)–[Theorem 27.4.3(iii)](#part-common-weighted-inverses-in-a-larger-exponential-bound). Write

$$
C_F=F^*/|F|^2,\quad d=\iota_F,\quad
     G_1=C_F-d\sum_L Q_L\in A_v^m,\qquad Q_L=A_L+C_L .
$$

 Here $C_L$ is the annular part away from the measure directions. The individual $Q_L$ have absolute coordinate degrees at most $aL$ for one fixed integer $a$ and summable supremum norms for these smooth data. Use

<a id="equation-division-with-truncated-targets-and-no-separation-removing-the-coarse-terms"></a>

$$
G=h C_F-d\sum_L Q_L p_L .
\tag{27.4.31}
$$

 The series converges uniformly for each such input. This solves the equation by $d^2=0$. It differs from $hG_1$ by the sum of $dQ_L(h-p_L)$. Each is in $A_v^m$, since $D^{aL}Q_L$ is analytic and $h-p_L$ has the indicated delay. This proves the output support without a projection on a weighted space.

We recall the positive quantities from the proof of [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims). Up to a constant define $b_L=K_{L,b}*e_L$ with $K_{L,b}(x)=L^2(1+L\,\mathrm{dist}(x,1))^{-b}$, $b$ sufficiently large in terms of doubling, $e_L\ge0$ as in [Theorem 27.4.3(iii)](#part-common-weighted-inverses-in-a-larger-exponential-bound). Thus

<a id="equation-division-with-truncated-targets-and-no-separation-removing-the-coarse-terms-2"></a>

$$
|A_L|+|C_L|^2\le C b_L,\quad b_L\le C,\quad
      \sum_{L\ge1/r}\int_{B(x,r)} b_L\,d\omega
                                     \le C\omega(B(x,r)).
\tag{27.4.32}
$$

 The last bound uses the argument for [(15.5.42)](fourier-support-and-analytic-square-functions.md#equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate-3) directly on the majorants $K_{L,b}*e_L$, since [(15.5.7)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate-2) holds for $e_L$ by [Criterion 16.2.1(iii)](mixed-products-in-arbitrary-length.md#part-a-scalar-reduction-in-every-length-two-local-estimates). Radii larger than one use the global estimate. The kernel definition also gives $b_L(x)\le C b_L(y)$ for $\mathrm{dist}(x,y)\le C_0/L$ with any fixed $C_0$. This local comparison needs no lower bound on the energies.

<a id="part-division-with-truncated-targets-and-no-two-consequences-of"></a>

#### (iii) Two consequences of [(27.4.32)](#equation-division-with-truncated-targets-and-no-separation-removing-the-coarse-terms-2)

For a sequence $v_L$ put $\mathcal V(x)=\sup_{L,y:\,\mathrm{dist}(x,y)\le 4/L}|v_L(y)|$. In the applications we use continuous functions. Then

<a id="equation-division-with-truncated-targets-and-no-separation-two-consequences-of"></a>

$$
\sum_L\int b_L |v_L|^2d\omega
                                      \le C\|\mathcal V\|_2^2.
\tag{27.4.33}
$$

 At each threshold the balls of radius $1/L$ centered at points exceeding it are contained in the corresponding level set of $\mathcal V$. Take disjoint balls in decreasing dyadic radius order, maximal at each radius among those remaining. Every original ball meets a selected one of at least half its radius. Apply [(27.4.32)](#equation-division-with-truncated-targets-and-no-separation-removing-the-coarse-terms-2) on fivefold expanded selected balls and use doubling and disjointness. Integrate in the threshold. The same argument works when $v_L(x)$ is the average of $|g|$ on a dyadic cube at scale $1/L$ containing $x$. In that case a fixed enlargement of the cube is in a level set of the centered maximal function $M_\omega g$ at a constant multiple of the threshold by doubling. Thus the right side is at most $C\|g\|_2^2$ by the maximal estimate of [Lemma 15.5.1(iv)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate).

If $v_L$ has coordinate degrees at most $C_0 L$, the right side of [(27.4.33)](#equation-division-with-truncated-targets-and-no-separation-two-consequences-of) is bounded by $C\|\sup_L|v_L|\|_2^2$. Here are details of the pointwise step. Take $d_1>\log_2 D_0+1$, fix $x,L$, and choose $y$ maximizing $|v_L(y)|/(1+L\,\mathrm{dist}(x,y))^{d_1}$ with maximum $P$. Smooth reproduction at scale $L$ and differentiation give

$$
|\nabla v_L(z)|\le C L P(1+L\,\mathrm{dist}(x,z))^{d_1}
$$

 by integrating the rapid kernel against the defining growth bound. Thus on the ball of radius $c/L$ about $y$, for fixed small $c>0$, $|v_L|\ge |v_L(y)|/2$. Its relative mass in the ball about $x$ of radius $\mathrm{dist}(x,y)+c/L$ is at least $c'(1+L\,\mathrm{dist}(x,y))^{-\log_2 D_0}$ by doubling. Hence $P\le C M_\omega(\sup_J |v_J|)(x)$, giving the assertion.

Let $v_L^*(x)$ be the supremum of $|v_L|$ on the dyadic cube of $x$ at scale $1/L$, taking side lengths between $1/(2L)$ and $1/L$. We will also use

$$
\left\|\sum_L b_L |v_L|\right\|_2
                     \le C\left(\sum_L\int b_L(v_L^*)^2d\omega\right)^{1/2}.
$$

 To prove this, integrate against $|g|$ on each cube, use the local comparison of $b_L$, replace $|g|$ by its cube average and apply Cauchy–Schwarz followed by [(27.4.33)](#equation-division-with-truncated-targets-and-no-separation-two-consequences-of) for those averages. For band-limited $v_L$ as above, the right side with local suprema is bounded by $C\|\sup_L|v_L|\|_2$ by the same maximal argument with a larger fixed aperture. The assertion for sums and all subsequent estimates may first be used on finite lists.

<a id="part-division-with-truncated-targets-and-no-summation"></a>

#### (iv) Summation

For the $A_L p_L$ use the last estimate of [Proposition 27.4.5(iii)](#part-division-with-truncated-targets-and-no-two-consequences-of), at cost $C\|U\|_2$. For the $C_L p_L$, fix a dyadic $b_0$ so large in terms of $B$, the annuli and the angular separation in [Theorem 27.4.3(iii)](#part-common-weighted-inverses-in-a-larger-exponential-bound) that multiplication by $p_{L/b_0}$ still leaves the annulus separated from the measure directions and from zero. Take $p_J=0$ at $J<1$. The terms $C_L p_{L/b_0}$ with sufficiently distant scales are orthogonal under $\omega$, since their frequency differences miss the measure spectrum. Therefore

$$
\left\|\sum_L C_L p_{L/b_0}\right\|_2^2
           \le C\sum_L\int b_L |p_{L/b_0}|^2d\omega
           \le C\|U\|_2^2 .
$$

It remains to sum the terms $C_L r_L$ with $r_L=p_L-p_{L/b_0}$. Their square sum $\sum_L\|r_L\|_2^2$ is at most $(\log_2 b_0)^2 S^2$ by telescoping. For the first norm against $|g|$ use cubes as in [Proposition 27.4.5(iii)](#part-division-with-truncated-targets-and-no-two-consequences-of). The product is bounded on each cube by $C\sqrt{b_L}\,r_L^*$. Thus the sum of integrals is at most

$$
C\left(\sum_L\|r_L^*\|_2^2\right)^{1/2}
   \left(\sum_L\int b_L (\operatorname{avg}_{L}|g|)^2d\omega\right)^{1/2}
                     \le C S\|g\|_2 .
$$

 Use the band-limited maximal estimate on each $r_L$ alone, and [(27.4.33)](#equation-division-with-truncated-targets-and-no-separation-two-consequences-of) for the cube averages. This proves [(27.4.29)](#equation-division-with-truncated-targets-and-no-separation-estimate) for smooth data. General $F$ uses the single dilation and algebra correction in [Theorem 27.4.3(iii)](#part-common-weighted-inverses-in-a-larger-exponential-bound), preserving the indicated linearity and bounds.

<a id="part-division-with-truncated-targets-and-no-arbitrary-targets-separated-from-the-measure-frequencies"></a>

#### (v) Arbitrary targets separated from the measure frequencies

Suppose instead that $0\le u<v\le1$, $u<t\le1$, and $\omega$ represents $A_t$, still with full support and doubling at most $D_0$. There is a common linear solution for **all** polynomial targets $h\in A_u$ in $A_v^m$ with norm at most $C\|h\|_2$, with dependence on $u,v,t$ allowed. No maximal function hypothesis is needed.

Choose integers $p>q>0$ with $u<s=q/(p-q)<\min(v,t)$. Lift by $\pi(X,Y)=(X^p Y^q,X^q Y^p)$, whose exponent matrix $M$ has diagonal $p$ and off-diagonal $q$. The lifted parent remains in $A$ and gapped, since the map takes the closed bidisk to itself. A frequency $(k,l)$ of total degree $n$ transforms to

$$
(p-q)(k+sn,l+sn)
$$

 of total degree $(p+q)n$. Thus lifted $h$ is analytic. The uniform lift of $\omega$ to the fibers is full-support doubling by the proof in [Theorem 27.4.3(iv)](#part-common-weighted-inverses-in-a-larger-pullback-of-the-laws-and-exact-return), with inverse matrix norm $1/(p-q)$ and forward norm $p+q$. Nonzero lifted measure frequencies are in the image by $M$ of the complement of both $\pm\Lambda_t$. This image has a strict mixed margin since $s<t$, by compactness of the excluded directions after taking their closure on the unit circle. Choose $0<\eta\le1$ with $s+\eta(p+q)/(p-q)\le v$. Apply [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims) in $A_\eta$ to the lifted parent and target, then average over kernel translations and descend as in [Theorem 27.4.3](#theorem-common-weighted-inverses-in-a-larger-cone-and-on-inner). Every descended frequency obeys the $A_v$ inequalities by the displayed transformation. This proves the claim by Jensen.

In [(27.4.22)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data) with $0<u<v$, the law need only represent $A_u$. The two cones then touch, and the selection $u<s<t$ is unavailable. The proof of [(27.4.29)](#equation-division-with-truncated-targets-and-no-separation-estimate) avoids requiring that selection, at the price of the two estimates on the input sequence. Neither a uniform estimate for all such targets under only doubling nor a bound independent of the doubling constant has been established here.

<a id="proposition-positive-real-targets-defeat-both-truncation-bounds-under-doubling"></a>

### Proposition 27.4.6. Positive real targets defeat both truncation bounds under doubling

This tests the input estimates suggested after [(27.4.29)](#equation-division-with-truncated-targets-and-no-separation-estimate) for the pairs of [(27.4.22)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data). There is an obstruction for **every** admissible choice of the truncated polynomials. The example is compatible with very cheap approximate division.

<a id="part-positive-real-targets-defeat-both-truncation-statement"></a>

#### (i) Statement

Fix $0<u<v\le1$, an integer $a\ge1$ and $B\ge1$. There are strictly positive trigonometric polynomial probability densities $\omega$ representing the origin of $A_u$, with uniformly bounded doubling constant, and polynomials $h\in A_u$ of mean one and strictly positive real part, with

<a id="equation-positive-real-targets-defeat-both-truncation-bounds-statement"></a>

$$
\|h-1\|_{2,\omega}\longrightarrow0.
\tag{27.4.34}
$$

 For **every** choice of $p_L$ on the dyadic integers $L\ge1$ with absolute coordinate degrees at most $BL$ and $h-p_L\in D^{aL}A_v,\ D=zw$, both

<a id="equation-positive-real-targets-defeat-both-truncation-bounds-statement-2"></a>

$$
\|\sup_L|p_L|\|_{2,\omega},\qquad
       \left(\sum_{L\ge2}\|p_L-p_{L/2}\|_{2,\omega}^2\right)^{1/2}
                           \longrightarrow\infty .
\tag{27.4.35}
$$

 For all sufficiently large fixed $B$ the class of choices is nonempty by [Proposition 27.4.5(i)](#part-division-with-truncated-targets-and-no-estimate). No uniform bound on the suprema of the individual $p_L$ is used. In particular making $B$ large at fixed parameters does not fix the estimates.

<a id="part-positive-real-targets-defeat-both-truncation-a-disk-polynomial-with-slow-hyperbolic-variation"></a>

#### (ii) A disk polynomial with slow hyperbolic variation

For any integer $n_0$ and any $\epsilon>0$ there is a polynomial $b$ starting in degree at least $n_0$, with $b(0)=0,\ \|b\|_\infty<1$,

<a id="equation-positive-real-targets-defeat-both-truncation-bounds-a-disk-polynomial-with-slow-hyperbolic"></a>

$$
\int_{\mathbb T}(1-|b|^2)\,dm<\epsilon,\qquad
       \sup_{\mathbb D}\frac{(1-|z|^2)|b'(z)|}{1-|b(z)|^2}
                                      \le 1/2 .
\tag{27.4.36}
$$

 Here $m$ is normalized Haar measure. Start with the zero polynomial. Given a strict disk polynomial $P$ satisfying the derivative bound strictly, use on the circle

$$
Q=P+\theta z^n(1-|P|^2),\qquad \theta=1/32 .
$$

 Choose $n>2\deg P+n_0+1$, as large as needed. This is an analytic polynomial with the indicated initial gap. The strict disk condition follows on the boundary from $t+\theta(1-t^2)<1$ for $0\le t<1$.

The derivative bound remains strict for all sufficiently large $n$. Indeed on compact subdisks $Q\to P$ with derivatives. Along any sequence $n\to\infty,\ z\to\zeta\in\mathbb T$, put $W=1-|P(\zeta)|^2>0$. The Laurent polynomial $1-P(z)\overline{P(1/\overline z)}$ tends to $W$ with bounded derivative near the circle. The denominator $1-|Q(z)|^2$ has lower limit at least $(1-2\theta-\theta^2)W$. In the numerator only the derivative of $z^n$ can contribute to the upper limit, which is at most $2\theta W$ since $n(1-r^2)r^{n-1}\le2$. This suffices by compactness. Finally the increment is orthogonal to $P$ in Haar second norm. The defect $d_P=\int(1-|P|^2)\,dm$ therefore decreases by $\theta^2\int(1-|P|^2)^2dm\ge\theta^2d_P^2$. Finitely many steps give [(27.4.36)](#equation-positive-real-targets-defeat-both-truncation-bounds-a-disk-polynomial-with-slow-hyperbolic).

<a id="part-positive-real-targets-defeat-both-truncation-uniformly-doubling-laws"></a>

#### (iii) Uniformly doubling laws

Let $P_c$ denote the Poisson probability with pole $c\in\mathbb D$, and put

$$
d\tau(z,w)=dm(z)\,dP_{b(z)}(w).
$$

 This is a continuous strictly positive density representing the origin of $A$, by analytic composition and $b(0)=0$. Both marginals are Haar. Also

<a id="equation-positive-real-targets-defeat-both-truncation-bounds-uniformly-doubling-laws"></a>

$$
\int |w-b(z)|^2d\tau<\epsilon,\qquad
     \int z^k w^l\,d\tau=0\quad
       (|k|<n_0,\ (k,l)\ne(0,0)).
\tag{27.4.37}
$$

 For $l>0$ the conditional average is $b^l$, and for $l<0$ it is its conjugate with exponent $-l$.

We verify doubling in the maximum angular metric with an absolute constant. For arcs $I,J$ of radius $0<r\le1/2$ centered at $x,y$, set $c_r=(1-r)x$. Then

<a id="equation-positive-real-targets-defeat-both-truncation-bounds-uniformly-doubling-laws-2"></a>

$$
\tau(I\times J)\asymp r\,P_{b(c_r)}(J).
\tag{27.4.38}
$$

 Indeed averaging $P_{b(z)}(J)$ against the input Poisson law with pole $c_r$ gives $P_{b(c_r)}(J)$, by harmonicity under holomorphic composition. Its density is at least $c/r$ on $I$. For the reverse bound average first at $c_{tr}$, with $0<t<1$. Off $I$ the input kernel there is at most $Ct$ times the one at $c_r$, by the kernel formula. On $I$ it is at most $2/(tr)$. For each boundary point the log of the output Poisson density has differential bounded by $2|d\xi|/(1-|\xi|^2)$ in the pole. Integrating on the image of the radial segment and using [(27.4.36)](#equation-positive-real-targets-defeat-both-truncation-bounds-a-disk-polynomial-with-slow-hyperbolic) gives

$$
P_{b(c_{tr})}(J)\ \ge\
  \left(\frac{t(2-r)}{2-tr}\right)^{1/2}P_{b(c_r)}(J).
$$

 Take a fixed $t$ so small that this factor exceeds $2Ct$. This proves [(27.4.38)](#equation-positive-real-targets-defeat-both-truncation-bounds-uniformly-doubling-laws-2).

For radii $r,2r\le1/2$, the output kernels at the two poles are pointwise comparable by the same segment estimate. Also $1-|b(c_r)|\ge r$ by Schwarz's lemma, so the kernel at that pole varies by a bounded factor on the doubled arc about $y$ by the triangle inequality. This gives doubling. At radii at least $1/4$, [(27.4.38)](#equation-positive-real-targets-defeat-both-truncation-bounds-uniformly-doubling-laws-2) at $1/4$ gives a uniform lower mass. Any convolution by a probability on the torus preserves this doubling constant, the moment zeros and the marginals. Product Fejér convolution gives a strictly positive trigonometric polynomial density and can be arbitrarily close weakly to $\tau$.

<a id="part-positive-real-targets-defeat-both-truncation-the-target"></a>

#### (iv) The target

Use an integer parameter $s\ge4$. Put $N=s^2,\ r=1-1/s$ and

$$
p(t)=r\frac{1+r}{2(1+r^N)}(1-t)\sum_{j=0}^{N-1}(rt)^j,\quad
   f(Z,w)=w^N p(Z/w).
$$

 Then $p(1)=0,\ \|p\|_\infty\le r$, since $|1-t|/|1-rt|\le 2/(1+r)$ on the circle. Also $p(0)\ge1-C/s$. The homogeneous polynomial $f$ has norm at most $r$ on the bidisk. Define

$$
K(Z,w)=1+2\sum_{j=1}^{s}(1-j/(s+1)) f(Z,w)^j .
$$

 Its real part is strictly positive, by the harmonic extension of the one-variable Fejér kernel evaluated at $f$. We have $K(w,w)=1$, while $K(0,w)$ has coefficients

$$
d_j=2(1-j/(s+1))p(0)^j\ge c>0
                 \quad\text{at }w^{jN},\quad 1\le j\le s/2,
$$

 with an absolute lower bound for all sufficiently large $s$.

Choose $n_0>100(B+1)sN$. For fixed $s$ take $b$ as in [(27.4.36)](#equation-positive-real-targets-defeat-both-truncation-bounds-a-disk-polynomial-with-slow-hyperbolic) with defect sufficiently small that $h_0=K(b(z),w)$ satisfies $\|h_0-1\|_{2,\tau}<1/s$. This follows from [(27.4.37)](#equation-positive-real-targets-defeat-both-truncation-bounds-uniformly-doubling-laws) and the polynomial difference bound in the first argument on the closed bidisk. Choose the Fejér convolution $\tau'$ so close that $\|h_0-1\|_{2,\tau'}<2/s$. The polynomial $h_0$ is analytic with constant term one, positive real part, and the coefficients at $w^{jN}$ are exactly $d_j$.

<a id="part-positive-real-targets-defeat-both-truncation-covering-and-the-two-lower-bounds"></a>

#### (v) Covering and the two lower bounds

Choose integers $p_*>q_*>0$, put $P=p_*-q_*$, $\alpha=q_*/P\le u$, and use the torus covering $\pi$ with symmetric exponent matrix

$$
M=\begin{pmatrix}p_*&-q_*\\-q_*&p_*\end{pmatrix}.
$$

 Set $h=h_0\circ\pi$, and let $\omega$ be the uniform fiber lift of $\tau'$, of density the pullback of its density. A frequency $(k,l)$ of total degree $n$ maps to $P(k+\alpha(k-l),l+\alpha(l-k))$, of total degree $Pn$. Equivalently, its coordinates are $(p_*+q_*)(k,l)-q_*n(1,1)$. Hence $h\in A_u$. At $\alpha=u$, each strictly mixed frequency maps strictly outside both $\pm\Lambda_u$. Since $\tau'$ has finite spectrum, choose the rational $\alpha$ sufficiently close to $u$ from below to preserve this strict exclusion on all its nonzero frequencies. This proves the representing condition and gives [(27.4.34)](#equation-positive-real-targets-defeat-both-truncation-bounds-statement).

Doubling remains uniform even for increasing $P$. The forward norm in the maximum metric on the covering spaces is at most $3P$, and the inverse norm at most $1/P$. For $r<c/P$ use the single-sheet ball estimate in [Theorem 27.4.3(iv)](#part-common-weighted-inverses-in-a-larger-pullback-of-the-laws-and-exact-return), with sufficiently small absolute $c$. At $r=c/(2P)$ this also gives a mass lower bound $c'/P^2$ since the degree is between $P^2$ and $3P^2$. The preimages of a half-open fundamental square, translated on the sheets, partition the torus into cells of diameter at most $2\pi/P$, each of both Haar mass and lifted mass equal to the reciprocal degree. Thus a ball of radius $r$ has mass at most the Haar mass at radius $r+2\pi/P$, and at least the Haar mass at radius $r-2\pi/P$ when positive. Together these bounds give uniform doubling at all remaining radii.

Write $\chi_j=w^{jN}\circ\pi$, an orthonormal system in $\omega$. For every trigonometric polynomial $T$ of absolute coordinate degrees $<P n_0$ we have

<a id="equation-positive-real-targets-defeat-both-truncation-bounds-covering-and-the-two-lower-bounds"></a>

$$
\langle T,\chi_j\rangle_\omega
                      =\widehat T(M(0,jN)).
\tag{27.4.39}
$$

 Indeed averaging on fibers first retains only frequencies $M(k,l)$. These have $|k|<n_0$ by the inverse norm bound. Now use [(27.4.37)](#equation-positive-real-targets-defeat-both-truncation-bounds-uniformly-doubling-laws) for $\tau'$.

For dyadic $L$ with $sNP\le L<2sNP$, the total degree $PjN$ is below $2aL$ for $j\le s/2$. The delayed remainder forces $\widehat p_L(M(0,jN))=d_j$. Equation [(27.4.39)](#equation-positive-real-targets-defeat-both-truncation-bounds-covering-and-the-two-lower-bounds) applies, proving $\|p_L\|_2\ge c\sqrt s$. For each such $j$ separately take a lower dyadic index $L_j^-$ in $[PjN/(4B),PjN/(2B))$ and an upper one $L_j^+$ in $[PjN,2PjN)$, for $s$ large. At the lower one the coefficient is zero by the degree constraint since $p_* jN\ge PjN$. At the upper one it is $d_j$. Formula [(27.4.39)](#equation-positive-real-targets-defeat-both-truncation-bounds-covering-and-the-two-lower-bounds) holds throughout. There are at most $C_B$ dyadic steps in each interval. Cauchy–Schwarz along the interval followed by Bessel at each step gives

$$
\sum_{L\ge2}\|p_L-p_{L/2}\|_2^2
    \ge \sum_{j\le s/2}\sum_{L_j^-<L\le L_j^+}
              |\langle p_L-p_{L/2},\chi_j\rangle_\omega|^2
    \ge C_B^{-1}\sum_{j\le s/2}|d_j|^2 .
$$

 This proves [(27.4.35)](#equation-positive-real-targets-defeat-both-truncation-bounds-statement-2).

<a id="part-positive-real-targets-defeat-both-truncation-scope"></a>

#### (vi) Scope

For any allowed fixed-gap parent, [(27.4.18)](#equation-common-weighted-inverses-in-a-larger-cone-claims) supplies a uniformly bounded second norm solution for the constant one in $A_v$ on all these laws. That column approximates $h$ with error tending to zero by [(27.4.34)](#equation-positive-real-targets-defeat-both-truncation-bounds-statement). Thus the obstruction concerns bounds demanded on intermediate polynomials. In particular this family cannot by itself witness a near-zero ratio in [(27.4.22)](#equation-positive-real-targets-on-representing-laws-recover-a-quantitative-test-on-polynomial-data). The unresolved task is to control division while allowing weighted errors or a change of the target representative before estimating its intermediate scales.

<a id="section-moving-centers-and-ordered-completion"></a>

## 27.5. Moving centers and ordered completion

Moving product measures detect symbols missed by a fixed center. The ordered completion in [Theorem 27.5.5](#theorem-a-carleson-completion-and-a-moving-center-bound) extends in [Proposition 27.5.6](#proposition-coupled-dyadic-blocks-and-common-moments) to a monomial class with arbitrarily many reversals. Applying it to a pair requires a representation of its symbol modulo the algebra. The rotation estimate in [Proposition 27.5.7](#proposition-loss-of-the-gap-in-rotation-averages) explains why averaging cannot be assumed to retain the gap.

<a id="proposition-a-localized-symbol-against-analytic-observations"></a>

### Proposition 27.5.1. A localized symbol against analytic observations

An attempted deduction from the exact square cost at a wandering law to the full cost in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation) would need care even for pairs. We test a proposed functional inequality for the whole symbol space. It fails even with two extra controls. No symbol in the example is claimed to come from a parent.

<a id="part-a-localized-symbol-against-analytic-observations-a-sufficient-decomposition-that-fails"></a>

#### (i) A sufficient decomposition that fails

On the torus let $Z,W$ denote continuous functions analytic in the named coordinate. Let $\mathcal P_z$ be all probability laws annihilating $z A$, and use $C_z A_w=W$. Suppose a complex measure $\nu$ annihilates the bidisk algebra $A$ and its absolute first marginal is at most Haar. Then disintegration against Haar defines analytic contractive observations of the type in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation) for pairs. More precisely $k_z(g)=\int g(w)d\nu_z(w)$ has only **strictly positive** powers in $z$ for every disk algebra $g$, and norm at most one almost everywhere. All the examples below are continuous observations on every fixed input.

Here is the proposed estimate for continuous $R\in W$:

<a id="equation-a-localized-symbol-against-analytic-observations-a-sufficient-decomposition-that-fails"></a>

$$
\left|\int R\,d\nu\right|\ \le C
    \left(\operatorname{dist}(R,Z)+
            \sup_{\rho\in\mathcal P_z}\|R\|_{2,\rho}\right).
\tag{27.5.1}
$$

 For example it would follow from a decomposition of the action of $\nu$ on $W$ as a measure annihilating $Z$ with bounded variation plus a measure of bounded second-norm density against some $\rho\in\mathcal P_z$. The convex hull of the latter class needs no extra cost, by mixing the laws and Cauchy–Schwarz. A bound of type [(27.5.1)](#equation-a-localized-symbol-against-analytic-observations-a-sufficient-decomposition-that-fails) would apply to a pair symbol $R=G_w\wedge J$, where $J$ is a common exact algebra inverse for all the square costs in [(3.1.3)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-3), and $G_w,G_z$ are bounded disk inverses continuous in the other parameter. Indeed $R-G_z\wedge J=G_w\wedge G_z$ by collinearity of kernel columns. The sign here uses the order of the factors displayed.

<a id="part-a-localized-symbol-against-analytic-observations-explicit-failure"></a>

#### (ii) Explicit failure

Fix $1/2<r<1$, let $L=\log(1/(1-r))\ge1$, and take integers $N\ge L^2,\ K\ge 2N+2$. Put

<a id="equation-a-localized-symbol-against-analytic-observations-explicit-failure"></a>

$$
q=zw,\quad a_N(q)=\frac1N\sum_{d=0}^{N-1}q^d,\quad
 H_N=N|a_N|^2,\qquad
 R=a_N(q)\sum_{j\ge1}\frac{r^j}{j}(\bar z w)^{Kj}.
\tag{27.5.2}
$$

 The sum is $-\log(1-r(\bar z w)^K)$, of modulus at most $L$ by absolute summation. Replacing that sum by its conjugate gives a function in $Z$ within $\pi$, by the argument bound on the right half-plane. Also $|R|^2\le H_N(q)$, a nonnegative real trigonometric polynomial of constant term one and remaining terms in $zA+\overline{zA}$. In particular the supremum in [(27.5.1)](#equation-a-localized-symbol-against-analytic-observations-a-sufficient-decomposition-that-fails) is at most one. The same holds for $\mathcal P_w$ and $\mathcal P_{zw}$.

At each $z$, let $\lambda_\pm$ be the uniform laws on $w^K=\pm z^K$, respectively. Use

<a id="equation-a-localized-symbol-against-analytic-observations-explicit-failure-2"></a>

$$
d\nu=dm(z)\,H_N(q)\,(d\lambda_+-d\lambda_-)/2.
\tag{27.5.3}
$$

 The variation has first marginal Haar since each average of $H_N$ is one. It also has second marginal Haar by symmetry. For $b\ge0$, in the integral of $w^b$ against $\nu_z$ only terms $q^d$ of $H_N$ with $b+d$ an odd multiple of $K$ can survive. This multiple is positive as $d\ge1-N$. The resulting power of $z$ is $b+2d\ge K+1-N>0$. This proves annihilation and the analytic observation assertion by polynomial approximation. The same holds with variables exchanged. Yet

<a id="equation-a-localized-symbol-against-analytic-observations-explicit-failure-3"></a>

$$
\int R\,d\nu
             =\frac{N+1}{2N}\,
                   \frac{L+\log(1+r)}2\ \ge\ L/4 .
\tag{27.5.4}
$$

 In fact the sum in [(27.5.2)](#equation-a-localized-symbol-against-analytic-observations-explicit-failure) is $L$ and $-\log(1+r)$ on the two grids. Averaging $a_N H_N$ on either gives its constant term since its degree in absolute value is below $K$, and that term is $N^{-1}\sum_{d=0}^{N-1}(1-d/N)$. This proves [(27.5.4)](#equation-a-localized-symbol-against-analytic-observations-explicit-failure-3), contradicting [(27.5.1)](#equation-a-localized-symbol-against-analytic-observations-a-sufficient-decomposition-that-fails) with any fixed constant, also with all three law classes on its right.

<a id="part-a-localized-symbol-against-analytic-observations-why-the-extra-test-still-matters"></a>

#### (iii) Why the extra test still matters

The nonnegative kernel in [(27.5.3)](#equation-a-localized-symbol-against-analytic-observations-explicit-failure-2) is an essential localization. The variation is concentrated at $zw=1$; each of the three law classes gives uniform $zw$. In fact the common mass with any of them is $O(N^{-1/2})$, by cutting at angular distance $N^{-1/2}$ from one and integrating $H_N\le C/(N|\arg q|^2)$ off that arc. Under the unweighted average of the two grids $q$ has Haar distribution.

One moving disk center detects the example, **even after analytic subtraction**. Increase $K$ to $4N+4$ or larger. Put

$$
d\eta(\lambda)=d\delta_1(\lambda)-
                      (2H_{2N}(\lambda)-H_N(\lambda))dm(\lambda).
$$

 Its variation is at most four and it kills $\lambda^j$ for $|j|\le N$. Its moments at $|j|\ge2N$ equal one. Use the signed law $\nu'$ on $w=z\lambda$ given by $H_N(z)dm(z)d\eta(\lambda)$. It annihilates $A$. For $z^i w^j,\ i,j\ge0$, low $j$ are killed by $\eta$, high $j$ by the $z$-degree. On the other hand

<a id="equation-a-localized-symbol-against-analytic-observations-why-the-extra-test-still-matters"></a>

$$
\int R\,d\nu'=\frac L N\sum_{0\le d<N}
                           (1-2d/N)_+\ \ge L/4 .
\tag{27.5.5}
$$

 Here $\lambda^{Kj+d}$ in [(27.5.2)](#equation-a-localized-symbol-against-analytic-observations-explicit-failure) always has moment one. The law $\rho$ given by $dm(z)d|\eta|(\lambda)/\|\eta\|$ on $w=z\lambda$ belongs to $\mathcal P_z$. With $b=1-1/N$ one has $H_N(z)\le C P_b(z)$ by the estimates $N$ and $C/(N|\arg z|^2)$. Thus

$$
\inf_{A_0\in A}\|R-A_0\|_{L^2(P_b(z)\rho)}\ge cL .
$$

 Use [(27.5.5)](#equation-a-localized-symbol-against-analytic-observations-why-the-extra-test-still-matters) on the difference and Cauchy–Schwarz. Equivalently pull back $R$ by the first-coordinate disk involution taking zero to $b$ and use the corresponding pullback of $P_b\rho$. It belongs to $\mathcal P_z$ since the curves now have first coordinate the identity and second coordinate $\lambda$ times that disk involution. A useful remaining test is an inequality allowing all centers and a separate analytic subtraction at each, and checking exactly where the parent structure enters.

<a id="proposition-a-disk-completion-on-oppositely-ordered-circles"></a>

### Proposition 27.5.2. A disk completion on oppositely ordered circles

The fixed-center failure in [Proposition 27.5.1](#proposition-a-localized-symbol-against-analytic-observations) suggests testing

<a id="equation-a-disk-completion-on-oppositely-ordered-circles"></a>

$$
d_b(R)=\inf_{a\in A}\ \sup_{\rho\perp zA}
       \|R-a\|_{L^2(P_b(z)\rho)},\qquad
 d(R)=\sup_{b\in\mathbb D} d_b(R),\qquad
          \operatorname{dist}(R,A)\ \stackrel{?}{\le}\ C d(R).
\tag{27.5.6}
$$

 Here $R\in C(\mathbb T_z,A(\mathbb D_w))$, $A$ is the bidisk algebra, and the laws are probabilities. The easy direction has constant one in reverse. At a fixed center one may interchange the infimum and supremum by convex separation of the continuous square majorants on the compact convex law set, or minimax. The center is shared in that interchange. For pairs the bound sought in [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles) would combine with a uniform exact square inversion estimate on the slice laws to give the full result. Indeed, for $R=G_w\wedge J$ of [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation), changing the algebra inverse $J$ changes $R$ by an algebra function. Apply the square estimate to the row after the first-coordinate disk automorphism. The pullback of $P_b\rho$ to the new coordinate belongs to the zero-center class, since $P_b\beta_b$ is analytic and vanishes at zero on that circle in the original coordinate, with $\beta_b(z)=(z-b)/(1-\bar b z)$. This is only an implication.

We prove a dimension-independent bound on an ordered class, with [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles) even at zero for an important subclass. We give the optimal distance on the linear characters. Neither a square inversion theorem nor the general inequality in [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles) is assumed.

<a id="part-a-disk-completion-on-oppositely-ordered-the-class-and-the-result"></a>

#### (i) The class and the result

Use $n$ independent $z$-circles with positive sign determined by the **last** nonzero index, and $n$ independent $w$-circles with positive sign determined by the **first** nonzero index. This is [Proposition 21.1.1](local-cells-and-extension-metrics.md#proposition-exact-inverse-cost-on-two-ordered-towers-of-disks) with the second list reversed. Let $\mathcal A$ require both indices nonnegative. Suppose

$$
R=\sum_{j=1}^n u_j(z_j,w_j),\qquad
      u_j\in C(\mathbb T^2),\qquad
      \operatorname{spec}u_j\subset\{(-k,l): k,l\ge1\}.
$$

 Set $D=\max_j\|u_j\|_\infty,\ s_j^2=\sup_w\int |u_j(z,w)|^2dm(z)$, with normalized Haar $m$. Then

<a id="equation-a-disk-completion-on-oppositely-ordered-circles-the-class-and-the-result"></a>

$$
\boxed{\quad
    \sum_j s_j^2\ \le\ \operatorname{dist}(R,\mathcal A)^2\
                  \le\ 64D^2+128\sum_j s_j^2 .\quad}
\tag{27.5.7}
$$

 Exactly the same limiting distance occurs on the actual bidisk for fixed $n,u_j$ and

$$
R_N(z,w)=\sum_j u_j(z^{N^{j-1}},w^{N^{n-j}}),\qquad N\to\infty.
$$

 Also $\liminf_N d_0(R_N)^2\ge\sum s_j^2$. If $u_j=\phi_j(\bar z w)$ with $\phi_j$ in the disk algebra vanishing at zero, then $d_0(R_N)\ge D/2$ for every $N>1$. In particular $\lim_N\operatorname{dist}(R_N,A)\le\sqrt{384}\liminf_N d_0(R_N)$ in this subclass with the same constant for all lengths and degrees. For general $u_j$ we retain $D$ on the right.

<a id="part-a-disk-completion-on-oppositely-ordered-the-analytic-correction"></a>

#### (ii) The analytic correction

It suffices to prove the upper bound for polynomials, by product Fejér approximation. Assume $D>0$. Use

$$
M_0=8D,\qquad M_j^2=M_{j-1}^2+128s_j^2 .
$$

 We construct $g_j$ in the first $j$ pairs of variables, of norm at most $M_j$, with strictly positive first nonzero $w$-index on every frequency, and $g_j-\sum_{i\le j}u_i\in\mathcal A$. Begin with $g_0=0$. Write $M=M_j,\ y=u_j/M$. In the new variable $z_j$ take the polynomial $V$ analytic there with real part on the circle

$$
64\left(|y|^2+\frac{s_j^2}{M^2}
                         -\int |y|^2dm(z_j)\right)
$$

 and real value at zero. It is obtained by doubling the positive coefficients and retaining the mean. Thus $V(0,w_j)=64s_j^2/M^2$, independent of $w_j$. No analyticity in $w_j$ is needed for this step. Put

<a id="equation-a-disk-completion-on-oppositely-ordered-circles-the-analytic-correction"></a>

$$
c=(1+V)^{-1},\qquad c_0=c(0,w_j),\qquad
 x=g_{j-1}/(M c_0),\qquad
                 g_j=M\left(y+\frac{cx}{1+\bar y x}\right).
\tag{27.5.8}
$$

 Here $|x|\le1$, since $(1+v)^{-2}\ge1-2v$ for $v=64s_j^2/M^2$. For each pair of new boundary values the rational map in parentheses sends the disk to the closed disk. Indeed $|y|\le1/8$ and

$$
\Delta=1-|c|^2\ge 32|y|^2,\qquad |1-c|^2\le\Delta .
$$

 For the first use $|c|\le(1+64|y|^2)^{-1}$ and $64|y|^2\le1$. For the second use $\Re V\ge0$. On $|x|=1$ the difference of the squared numerator and denominator is

$$
\big|c+|y|^2\big|^2-1+2\Re\{\bar y x(c+|y|^2-1)\}
       \le -\Delta+2|y|\sqrt\Delta+5|y|^2\le0 .
$$

 The maximum principle proves the assertion.

In [(27.5.8)](#equation-a-disk-completion-on-oppositely-ordered-circles-the-analytic-correction) the term after $M y$ has mean $g_{j-1}$ in the new $z_j$, since $\bar y$ has strictly positive powers there. After removing this mean all its terms are positive in the last $z$-index and positive in the first $w$-index. Indeed expand the geometric series. Each term contains a positive power of $g_{j-1}$, which pays for arbitrary powers of $w_j$. Products of strictly positive indices in the earlier $w$-order remain strictly positive, in the sense of addition of indices. Analyticity of $c$ in $z_j$ and its constant mean give the required first sign. These support assertions follow by uniform convergence and Fejér approximation. The assertion for $M y=u_j$ about $w$ is immediate. This proves the induction and the upper bound.

<a id="part-a-disk-completion-on-oppositely-ordered-return-to-the-bidisk-and-the-two-lower-tests"></a>

#### (iii) Return to the bidisk and the two lower tests

For the ordered lower bound fix all $w_j$ independently at maximizers. Haar in all $z_j$ makes the summands mutually orthogonal and orthogonal to the algebra. For the limiting distance, the upper limit follows by polynomial approximation of an algebra correction, since every finite set of allowed indices keeps both signs on substitution for all large $N$. For the lower limit smooth a bounded sequence of bidisk corrections by the product of Fejér kernels in [(21.1.3)](local-cells-and-extension-metrics.md#equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the-2), reversing the second list. For degrees $L\to\infty$ with $4(L+1)<N$, this is a positive contraction into $\mathcal A$. The absence of nontrivial relations in either list gives mass one. The sign follows by integrating each monomial, and the mean squared chordal errors in the individual phases are $2/(L+1)$ as in [(21.1.4)](local-cells-and-extension-metrics.md#equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the-3). Therefore the smoothed $R_N$ converge uniformly to $R$ by uniform continuity. Applying the contraction to the differences proves the lower limit.

For $d_0$, one can use just $dm(z)\delta_w$. For polynomial summands the negative $z$-frequencies from different terms are disjoint for large $N$. Every algebra correction has only nonnegative frequencies there. The lists $(w^{N^{n-j}})_j$ come arbitrarily close to a list of independent maximizers as $N\to\infty$. Their Haar distributions tend weakly to product Haar by testing each Laurent monomial. Uniform approximation gives the same lower limit for continuous inputs.

For the subclass and an index $j$, use the Haar law on the coset $w^{N^{n-j}}=\lambda z^{N^{j-1}}$ for arbitrary $|\lambda|=1$, including every component with equal weight. This is a probability representing $(0,0)$. Indeed Haar on the kernel has nonzero moments only at multiples of $(-N^{j-1},N^{n-j})$, by averaging over the $w$ roots at each $z$. None of the other directions is parallel for $N>1$. Hence $\int R_N=\phi_j(\lambda)$, whereas the mean of the common subtraction is always its value at the origin. Since $\phi_j(0)=0$, the uniform error from any constant is at least half the norm. This gives the second lower test.

<a id="part-a-disk-completion-on-oppositely-ordered-exact-answer-for-the-linear-characters"></a>

#### (iv) Exact answer for the linear characters

If $u_j=d_j\bar z_j w_j$, define

$$
L_0=0,\qquad L_j=\frac{L_{j-1}+\sqrt{L_{j-1}^2+4|d_j|^2}}2 .
$$

 Then

<a id="equation-a-disk-completion-on-oppositely-ordered-circles-exact-answer-for-the-linear-characters"></a>

$$
\operatorname{dist}(R,\mathcal A)=L_n .
\tag{27.5.9}
$$

 Average over the simultaneous rotations of each pair. This fixes $R$ and leaves only functions of $t_j=\bar z_j w_j$. The allowed nonconstant corrections have **first positive and last negative** index in $t$. The average of any bounded corrected sum over the last $n-j$ variables has the form, in $t_j$, of $d_j t_j$ plus nonpositive powers. Dividing by $t_j$ gives an analytic disk function in $\bar t_j$ with value $d_j$ at zero and derivative the previous average. If the current norm is $B>0$, Schwarz–Pick bounds the previous norm by $B-|d_j|^2/B$. Thus the current norm is at least $L_j$ by induction. Zero norms cause no problem since in that case both the coefficient and the preceding average vanish.

For equality start at zero. Skip a zero coefficient. At the first nonzero coefficient set $g_j=d_jt_j$. At all subsequent nonzero coefficients take

$$
g_j=L_j t_j
          \frac{d_j/L_j+\bar t_j\,g_{j-1}/L_{j-1}}
               {1+(\bar d_j/L_j)\bar t_j\,g_{j-1}/L_{j-1}} .
$$

 The Möbius map gives the norm bound. Its constant term in $t_j$ is $g_{j-1}$ by the defining recursion. Every negative term carries a strictly positive first index from the past, as in [Proposition 27.5.2(ii)](#part-a-disk-completion-on-oppositely-ordered-the-analytic-correction), so this attains the upper bound. In particular $\sum |d_j|^2\le L_n^2\le2\sum |d_j|^2$. This follows from $L_j-L_{j-1}=|d_j|^2/L_j$ when $L_j>0$.

<a id="part-a-disk-completion-on-oppositely-ordered-remaining-issue"></a>

#### (v) Remaining issue

A special feature of [(27.5.8)](#equation-a-disk-completion-on-oppositely-ordered-circles-the-analytic-correction) is that the conjugate of the new summand has strictly positive $z_j$-frequencies. Another is that its damping coefficient can use all the new $w_j$-frequencies. These properties are not automatic for a decomposition of the actual pair symbol in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation). A related question concerns the effect of coupled terms such as $t_i t_j$ and the size of a positive-frequency correction needed when only the local distances are bounded.

<a id="lemma-finite-rectangles-and-a-varying-bound-for-the-correction"></a>

### Lemma 27.5.3. Finite rectangles and a varying bound for the correction

This removes the limiting substitution of [Proposition 27.5.2](#proposition-a-disk-completion-on-oppositely-ordered-circles) for a class of finite rectangles. The budget can depend on position, with prescribed Fourier supports. We also check a loss of the estimate on general symbols.

<a id="part-finite-rectangles-and-a-varying-bound-hypotheses-and-estimate"></a>

#### (i) Hypotheses and estimate

Let $u_j$ be scalar Laurent polynomials on the bidisk boundary, $1\le j\le n$, with support in

$$
[-P_j,-R_j]\times[D_j,S_j],\qquad 1\le R_j\le P_j,\quad
    1\le D_j\le S_j,\qquad
       R_j\ge2P_{j-1},\quad D_{j-1}\ge3 S_j\quad(j\ge2).
$$

 Let $F_a=|\sum_{l<a,\ l\ge0} t^l|^2/a$ for positive integral $a$, and set

$$
J_a=2F_{2a}-F_a,\qquad K_a=(2F_{2a}+F_a)/3.
$$

 The first reproduces all frequencies of magnitude at most $a$, has absolute value bounded by $3K_a$, and the latter is a probability kernel of degree $2a-1$. In particular, pointwise, $|f|^2\le9 K_a*|f|^2$ for polynomials of degree at most $a$ in that variable. Write

$$
E_j=3K_{P_{j-1}}^z*K_{S_j}^w*|u_j|^2\quad(j\ge2),
        \qquad D=\max_j\|u_j\|_\infty .
$$

 The superscripts specify separate circle convolutions.

Suppose there are real trigonometric polynomials $b_j$, $0\le b_j\le B$ on the torus, such that for $2\le j\le n$,

<a id="equation-finite-rectangles-and-a-varying-bound-for-hypotheses-and-estimate"></a>

$$
b_{j-1}-b_j\ge E_j,\qquad
       \deg_z b_j\le R_j-2P_{j-1},\qquad
       \deg_w b_j\le D_{j-1}-S_j.
\tag{27.5.10}
$$

 There is no degree restriction on $b_1$. Then for the ordinary bidisk algebra,

<a id="equation-finite-rectangles-and-a-varying-bound-for-hypotheses-and-estimate-2"></a>

$$
\boxed{\quad \operatorname{dist}\left(\sum_j u_j,A\right)
                     \le 64\sqrt{D^2+B}.\quad}
\tag{27.5.11}
$$

 For example $B=\sum_{j\ge2}\|E_j\|_\infty$ works by constant remaining sums. There is a stronger choice using both directions of summation. If $R_j\ge4P_{j-1}$, take nonnegative polynomials $U_j(z),V_j(w)$ such that $E_j\le U_j+V_j$ and their degrees are at most $2P_{j-1},2S_j$, respectively. Then

<a id="equation-finite-rectangles-and-a-varying-bound-for-hypotheses-and-estimate-3"></a>

$$
B=\Big\|\sum_{j\ge2}U_j\Big\|_\infty+
           \Big\|\sum_{j\ge2}V_j\Big\|_\infty
\tag{27.5.12}
$$

 works. Use $b_j=\|\sum U_i\|_\infty-\sum_{2\le i\le j}U_i+\sum_{i>j}V_i$. The first degree bound follows from the increasing $P_i$, and the second from the decreasing $S_i$ and $D_{j-1}\ge3S_j$.

<a id="part-finite-rectangles-and-a-varying-bound-analytic-damping-with-restricted-frequencies"></a>

#### (ii) Analytic damping with restricted frequencies

Assume $D>0$, set $M=\sqrt{3072(D^2+B)}$, $L=192$, and let

$$
p_j=3/4+4L b_j/M^2,\qquad m_j=M/\sqrt{p_j}.
$$

 Then $3/4\le p_j\le1$. We construct continuous $g_j$ with $g_j-\sum_{i\le j}u_i\in A$, with frequencies in $[-P_j,\infty)\times[D_j,\infty)$, and $|g_j|\le m_j$ pointwise. Start with $g_1=u_1$. At step $j\ge2$ write $P=P_{j-1}, Q=D_{j-1}, S=S_j, u=u_j$. Take the unique polynomial $V$ analytic in $z$, with zero mean there, having real part

$$
\Re V=\frac{L}{M^2}\big(|u|^2-J_P^z*|u|^2\big).
$$

 It has only $z$-frequencies greater than $P$. Put $a=(1+V)^{-1}$ and

$$
c=K_S^w*a .
$$

 Indeed $1+\Re V\ge1-3LD^2/M^2\ge3/4$, also in the $z$-disk. Thus $c-1$ has $z$-frequencies greater than $P$ by analytic inversion at zero, and the $w$-frequencies of $c$ are bounded in magnitude by $2S-1$. Also $|c|\le2$.

Here is the pointwise estimate, retaining a penalty for the phase. Write $t=L|u|^2/M^2\le1/16$, $e=3K_P^z*t$, so $\Re V\ge t-e$. Then

<a id="equation-finite-rectangles-and-a-varying-bound-for-analytic-damping-with-restricted-frequencies"></a>

$$
\begin{aligned}
 |a|^2+\tfrac12|1-a|^2
     &=1-\frac{2\Re V+|V|^2/2}{|1+V|^2}
       \le 1-t+4e,\\
 |c|^2+\tfrac12|1-c|^2
     &\le 1-\frac{L |u|^2}{9M^2}+\frac{4L E_j}{M^2}.
 \end{aligned}
\tag{27.5.13}
$$

 For the first line use $t|1+V|^2\le2t(1+|V|^2)$, and $|1+V|\ge3/4$. For the second use Jensen, then reproduction in $w$ as above. The positive smoothing takes place **after** inversion.

<a id="part-finite-rectangles-and-a-varying-bound-the-step-and-both-frequency-checks"></a>

#### (iii) The step and both frequency checks

Define

<a id="equation-finite-rectangles-and-a-varying-bound-for-the-step-and-both-frequency-checks"></a>

$$
g_j=u+\frac{c\,g_{j-1}}
                       {1+\bar u\,g_{j-1}p_j/M^2}.
\tag{27.5.14}
$$

 Pointwise put $x=g_{j-1}/m_j,\ y=u/m_j,\ \rho=m_{j-1}/m_j$, so $|x|\le\rho$, $1/2\le\rho^2=p_j/p_{j-1}\le1$, $|y|\le1/50$. The expression for $g_j/m_j$ is $y+cx/(1+\bar y x)$. On $|x|=\rho$ the squared numerator minus squared denominator is bounded above by

$$
\rho^2\big(|c|^2+\tfrac12|1-c|^2\big)-1+10|y|^2 .
$$

 Indeed expand as in [Proposition 27.5.2](#proposition-a-disk-completion-on-oppositely-ordered-circles) with $|x|$ possibly below one, bound the linear error $2|x||y||1-c|$ by $|x|^2|1-c|^2/2+2|y|^2$, and use $|c|\le2$. This quantity is nonpositive by [(27.5.13)](#equation-finite-rectangles-and-a-varying-bound-for-analytic-damping-with-restricted-frequencies), since

$$
1-\rho^2\ge p_{j-1}-p_j\ge4LE_j/M^2,\qquad
          \rho^2 L/9\ge L/18>10,\qquad |y|\le |u|/M .
$$

 Use the maximum principle in $x$ at each point to prove $|g_j|\le m_j$.

For the correction, $c g_{j-1}$ has first frequencies at least $-P$ and second frequencies at least $Q-(2S-1)\ge D_j$. The part $(c-1)g_{j-1}$ is in $A$. The denominator increment $\bar u g_{j-1}p_j/M^2$ has first frequencies at least $R_j-P-(R_j-2P)=P$, and second frequencies at least $Q-S-(Q-S)=0$. Its uniform norm is at most $1/50$. Expand its reciprocal by the geometric series. Every nonconstant term times $c g_{j-1}$ is now in $A$ and retains second frequencies at least $D_j$. Hence $g_j-u-g_{j-1}\in A$, and both support conditions propagate. Since $m_n\le2 M/\sqrt3=64\sqrt{D^2+B}$, the assertion follows.

<a id="part-finite-rectangles-and-a-varying-bound-two-tests-on-actual-frequencies"></a>

#### (iv) Two tests on actual frequencies

For $u_j=\phi_j(\bar z^{h_j}w^{k_j})$, take nonzero polynomials $\phi_j$ of degree $l_j$ vanishing at zero, $h_j\ge2l_{j-1}h_{j-1}$, $k_{j-1}\ge3 l_j k_j$. Use the full rectangles with $P_j=l_j h_j,\ R_j=h_j,\ D_j=k_j,\ S_j=l_j k_j$. The averaging in $z$ defining $E_j$ leaves only the constant of $|\phi_j|^2$ as its other frequencies have magnitude at least $2P_{j-1}$. Thus $E_j=3\|\phi_j\|_2^2$. Product Haar and the root cosets of [Proposition 27.5.2(iii)](#part-a-disk-completion-on-oppositely-ordered-return-to-the-bidisk-and-the-two-lower-tests) give

<a id="equation-finite-rectangles-and-a-varying-bound-for-two-tests-on-actual-frequencies"></a>

$$
\operatorname{dist}(R,A)\le64\sqrt{7}\,d_0(R),\qquad
                   R=\sum_j u_j .
\tag{27.5.15}
$$

 Indeed the directions are distinct, so the product Haar lower bound is the square root of the sum of squared norms, and the common subtraction on the cosets gives $D\le2d_0(R)$.

On the other hand the budget [(27.5.10)](#equation-finite-rectangles-and-a-varying-bound-for-hypotheses-and-estimate) itself cannot be necessary even up to constants. Take $h_j=8^j,\ k_j=4^{n-j}$,

$$
a_h(z)=h^{-1}\sum_{l=0}^{h-1}z^l,\qquad
        u_j=\bar z^{h_j}\overline{a_{h_j}(z)}\,w^{k_j}.
$$

 Here $P_j=2h_j,\ R_j=h_j,\ D_j=S_j=k_j$ are valid. Subtract the sum of $z^{h_j} a_{h_j}(z)w^{k_j}$. The $j$-th difference is bounded by $C\min(h_j|\arg z|,1/(h_j|\arg z|))$, with value zero at $z=1$. This follows by summing the differences of conjugate characters or the finite geometric sums. Thus the full distance is bounded by an absolute constant. Yet $E_j(1,w)\ge c>0$ independently of $j,n,w$. Integrate where $|\arg z|\le1/(2h_j)$, so $|a_{h_j}|\ge1/2$ and $K_{P_{j-1}}\ge c P_{j-1}$ by the same cosine bound, and note $P_{j-1}=h_j/4$. Consequently $b_1(1,w)\ge c(n-1)$.

The last example shows a cost of requiring a monotone bound at each point. A possible extension is to allow its increase in a region paid for by an analytic damping factor of mean one at an earlier step. This requires controlling the new low frequencies and the size of the denominator in [(27.5.14)](#equation-finite-rectangles-and-a-varying-bound-for-the-step-and-both-frequency-checks). The estimates here do not cover general [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles) or arbitrary corona symbols.

<a id="proposition-square-estimates-for-smoothed-remaining-energies"></a>

### Proposition 27.5.4. Square estimates for smoothed remaining energies

We replace the pointwise sum of [Lemma 27.5.3](#lemma-finite-rectangles-and-a-varying-bound-for-the-correction) by a Carleson condition in one variable. This section proves a scalar estimate used in the new completion. All constants below are absolute and independent of the number and separation of the scales.

<a id="part-square-estimates-for-smoothed-remaining-energies-the-estimate"></a>

#### (i) The estimate

Use integers $1\le P_1,\ P_{j+1}\ge 6P_j$, through $P_n$, $n\ge2$, and the probability kernels $K_a$ and real kernels $J_a$ in [Lemma 27.5.3(i)](#part-finite-rectangles-and-a-varying-bound-hypotheses-and-estimate). For nonnegative functions $H=(H_2,\ldots,H_n)$ on the circle put

$$
\|H\|_{\mathcal C}
 =\max_{j\ge2}\|H_j\|_\infty+
    \sup_{\substack{2\le k\le n,\ I\ \mathrm{arc}\\
                         |I|\ge 1/P_{k-1}}}
       \frac1{|I|}\int_I\sum_{j\ge k} H_j\,dm .
$$

 Use normalized lengths and include the full circle. For signed or complex entries take absolute values first in this norm. Set

$$
\begin{aligned}
  T_j&=\sum_{i>j}H_i,\qquad S_j f=J_{2P_j}*f,\qquad
  A_j=S_j T_j\quad(1\le j\le n),\\
  d_j&=A_j-A_{j-1},\qquad B_j=K_{P_{j-1}},\\
  O_j(z)&=\int B_j(z\bar t)|A_{j-1}(t)-A_{j-1}(z)|^2\,dm(t),\\
  Q_j(H)&=d_j^2+B_j*(d_j^2+H_j^2)+O_j\qquad(2\le j\le n).
 \end{aligned}
$$

 In particular $A_n=0$, and the $A_j$ can have either sign. We claim

<a id="equation-square-estimates-for-smoothed-remaining-energies-the-estimate"></a>

$$
\boxed{\qquad \sup_j\|A_j\|_\infty\le C\|H\|_{\mathcal C},
      \qquad \|Q(H)\|_{\mathcal C}\le C\|H\|_{\mathcal C}^2 .\qquad}
\tag{27.5.16}
$$

 The low frequency identity used with this estimate is

<a id="equation-square-estimates-for-smoothed-remaining-energies-the-estimate-2"></a>

$$
J_{P_{j-1}}*(d_j+H_j)=0.
\tag{27.5.17}
$$

 Indeed both smoothings in the difference preserve the coefficients through $2P_{j-1}$.

<a id="part-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted-input"></a>

#### (ii) A global estimate on any restricted input

Write $\eta=\|H\|_{\mathcal C}$. For a kernel of order $a$ used above its absolute value is bounded by $Ca/(1+a^2\theta^2)$, with $\theta$ distance from one in turns. This follows from the finite geometric sum defining the Fejér kernel. At any length $r\ge1/P_j$, the integral of $T_j$ on an arc of that length is at most $\eta r$. Use doubled arcs to prove the first estimate of [(27.5.16)](#equation-square-estimates-for-smoothed-remaining-energies-the-estimate), also with $T_j$ replaced by any $0\le f\le T_j$ in the smoothing. The part at distances at least $r\ge1/P_j$ is bounded by $C\eta/(P_jr)$. For smaller $r$ the full bound suffices.

Fix a starting index $k\ge2$, and write $M=\int T_{k-1}dm$. We have

<a id="equation-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted"></a>

$$
\|A_{k-1}\|_2^2+\sum_{j\ge k}\|d_j\|_2^2
                       \le C\eta M .
\tag{27.5.18}
$$

 The first term uses the uniform bound and $\|J_a\|_1\le3$. Write $d_j=(S_j-S_{j-1})T_j-S_{j-1}H_j$. The inner product of $S_{j-1}T_j$ with $(S_j-S_{j-1})T_j$ is nonnegative by Parseval. Indeed the multipliers of $S_i$ are nonnegative, flat up to $2P_i$, then linear down to zero at $4P_i$, so they increase with $i$. Since $A_{j-1}=S_{j-1}T_j+S_{j-1}H_j$, we get

$$
\int A_{j-1}d_j\,dm\ge -C\eta\int H_j\,dm .
$$

 Each error uses the first-norm bound of $S_{j-1}H_j$ and the preceding uniform bounds. Sum the identity $A_j^2-A_{j-1}^2=2A_{j-1}d_j+d_j^2$ using $A_n=0$. This proves [(27.5.18)](#equation-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted).

Also

<a id="equation-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted-2"></a>

$$
\sum_{j\ge k}\int O_j\,dm\le C\eta M .
\tag{27.5.19}
$$

 In fact the square root of $\int O_j$ is the seminorm of $A_{j-1}$ given by the multiplier with square $2(1-\widehat K_{P_{j-1}}(h))$ at integer $h$. This square is at most $C\min(1,|h|/P_{j-1})$ from the tent coefficients. Decompose $A_{j-1}=A_{k-1}+\sum_{k\le i<j} d_i$. The first summand has degree below $4P_{k-1}$ and the others have degrees below $4P_i$. By the triangle inequality each contribution is bounded by its second norm times $C\sqrt{P_i/P_{j-1}}$, counting the first at $i=k-1$. The resulting geometric convolution is bounded on square sums by the sum of its coefficients, by the triangle inequality on shifted lists. Use [(27.5.18)](#equation-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted). We have proved

<a id="equation-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted-3"></a>

$$
\sum_{j\ge k}\int Q_j(H)\,dm\le C\eta M
\tag{27.5.20}
$$

 since $B_j$ is a probability kernel and $H_j^2\le\eta H_j$. All these estimates apply to input restricted to any measurable set, with the same upper bound $\eta$ and the restricted mass.

<a id="part-square-estimates-for-smoothed-remaining-energies-localization"></a>

#### (iii) Localization

The uniform part of the second estimate of [(27.5.16)](#equation-square-estimates-for-smoothed-remaining-energies-the-estimate) follows at once from the first. Fix $k,I$ in the definition and $r=|I|$. Split every $H_i$ according to $3I$ and its complement, with dilations capped at the circle. The sum of the squared quantities on the two inputs, multiplied by two, dominates $Q_j(H)$. For the near part use [(27.5.20)](#equation-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted-3) with $M\le3r\eta$.

For the far part suppose $3I$ is proper. At each point of $2I$, and $l\ge k-1$, its $A_l$ has magnitude at most $C\eta/(P_lr)$, by the kernel tail bound. The $d_j$ on $2I$ have the same estimate with $P_{j-1}$, and $H_j$ vanishes there. For $z\in I$, integrate in the definitions of $O_j$ and of the smoothed squares first on $2I$, then outside. The latter kernel mass is at most $C/(P_{j-1}r)$, and all squared inputs are at most $C\eta^2$. Thus the far contribution at $z$ is at most $C\eta^2/(P_{j-1}r)$. Sum geometrically since $P_{k-1}r\ge1$. This proves [(27.5.16)](#equation-square-estimates-for-smoothed-remaining-energies-the-estimate).

<a id="part-square-estimates-for-smoothed-remaining-energies-an-absorption-step"></a>

#### (iv) An absorption step

For any fixed $L\ge1$ and sufficiently small $\sigma>0$ depending only on $L$ and the constants in [(27.5.16)](#equation-square-estimates-for-smoothed-remaining-energies-the-estimate), every nonnegative continuous input $U$ with $\|U\|_{\mathcal C}\le\sigma$ admits a nonnegative continuous $H$ with

<a id="equation-square-estimates-for-smoothed-remaining-energies-an-absorption-step"></a>

$$
H=L(U+Q(H)),\qquad \|H\|_{\mathcal C}\le 2L\sigma .
\tag{27.5.21}
$$

 Indeed $Q(H)$ is a nonnegative trigonometric polynomial list of bounded degrees for the given scales. In $O_j$ expand the square into $B_j*A_{j-1}^2-2A_{j-1}(B_j*A_{j-1})+A_{j-1}^2$. Degrees at most $8P_n$ suffice for the entire list. Take the compact convex set of nonnegative real polynomial lists of these degrees and norm at most $L\sigma$. The map $Y\mapsto LQ(LU+Y)$ is continuous there and maps into the set if $C(2L\sigma)^2\le\sigma$. Use the finite-dimensional Brouwer fixed point theorem and put $H=LU+Y$. No compactness assertion in a space of unbounded dimensions is needed.

One possibility is to use the variation $d_j$ in a damping function, while restricting the denominator of the correction to the previous polynomial $A_{j-1}$. Inserting $A_j$ directly in that denominator would generally violate the frequency requirement in [Lemma 27.5.3](#lemma-finite-rectangles-and-a-varying-bound-for-the-correction).

<a id="theorem-a-carleson-completion-and-a-moving-center-bound"></a>

### Theorem 27.5.5. A Carleson completion and a moving-center bound

We allow the squared energies in [Lemma 27.5.3](#lemma-finite-rectangles-and-a-varying-bound-for-the-correction) to accumulate on exceptional arcs. The sufficient condition is now a Carleson bound in $z$. As a consequence one obtains [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles) for separated $z$-bands with decreasing or repeated $w$-powers, using just product laws at moving centers.

<a id="part-a-carleson-completion-and-a-moving-two-estimates"></a>

#### (i) Two estimates

Use scalar Laurent polynomials $u_j$ on the torus with frequencies in

$$
[-P_j,-R_j]\times[D_j,S_j],\qquad
   1\le R_j\le P_j,\quad 0\le D_j\le S_j,\qquad
           R_j\ge 6P_{j-1},\quad S_j\le D_{j-1}\quad(j\ge2).
$$

 Let $R=\sum_{j=1}^n u_j$, $U_j(z)=\sup_{|w|=1}|u_j(z,w)|^2$. With the norm of [Proposition 27.5.4](#proposition-square-estimates-for-smoothed-remaining-energies) and a zero term for the empty list,

<a id="equation-a-carleson-completion-and-a-moving-center-two-estimates"></a>

$$
\boxed{\quad \operatorname{dist}(R,A)^2
       \le C\left(\|u_1\|_\infty^2+
                     \|(U_j)_{j\ge2}\|_{\mathcal C}\right).\quad}
\tag{27.5.22}
$$

 Here $A$ is the bidisk algebra. In particular take

$$
u_j=\overline{f_j(z)}w^{q_j},\quad q_1\ge q_2\ge\cdots\ge q_n\ge0,
 \qquad \operatorname{spec} f_j\subset [R_j,P_j],\quad P_j\le B R_j .
$$

 We obtain

<a id="equation-a-carleson-completion-and-a-moving-center-two-estimates-2"></a>

$$
\boxed{\quad \operatorname{dist}(R,A)
  \le C_B \sup_{b\in\mathbb D}
       \inf_{a\in A}\|R-a\|_{L^2(P_b(z)dm(z)dm(w))}
  \le C_B\,d(R) .\quad}
\tag{27.5.23}
$$

 Constants do not depend on any $q_j$, the number of terms, or the gaps between scales. The full expression in the middle before the factor $C_B$ is also bounded above by the uniform distance. For [(27.5.22)](#equation-a-carleson-completion-and-a-moving-center-two-estimates) the $w$-rectangles can have arbitrary widths. We use no lower comparison of the cost there with $d$ on arbitrary rectangles.

<a id="part-a-carleson-completion-and-a-moving-the-choice-of-damping-factor"></a>

#### (ii) The choice of damping factor

Prove [(27.5.22)](#equation-a-carleson-completion-and-a-moving-center-two-estimates) by scaling. It suffices to show distance at most one if the right side inside the parentheses is at most a sufficiently small absolute $\sigma>0$. Take $n\ge2$, since a single term needs no construction. Use [(27.5.21)](#equation-square-estimates-for-smoothed-remaining-energies-an-absorption-step) for $(U_j)_{j\ge2}$, with a fixed large $L$ to be specified by absolute inequalities, and then $\sigma$ sufficiently small. Write $H,A_j,d_j,B_j,Q_j$ as there and set

$$
p_j=1+2A_j,\qquad m_j=p_j^{-1/2}.
$$

 In particular $|p_j-1|\le C L\sigma$ by [(27.5.16)](#equation-square-estimates-for-smoothed-remaining-energies-the-estimate), $\deg p_j<4P_j$ in $z$, and $p_n=1$. We can assume $|p_j-1|\le1/10$. At step $j\ge2$ write $P=P_{j-1}$ and put

$$
f=(d_j+H_j)/p_{j-1},\qquad s=J_P*f,\qquad v=f-s .
$$

 There are no frequencies of magnitude at most $P$ in $v$. Crucially,

<a id="equation-a-carleson-completion-and-a-moving-center-the-choice-of-damping-factor"></a>

$$
|s|\le C Q_j(H) .
\tag{27.5.24}
$$

 Indeed, by [(27.5.17)](#equation-square-estimates-for-smoothed-remaining-energies-the-estimate-2) we can replace $1/p_{j-1}(t)$ inside the convolution at $z$ by $1/p_{j-1}(t)-1/p_{j-1}(z)$. Bound the difference by $C|A_{j-1}(t)-A_{j-1}(z)|$, use $|J_P|\le3 B_j$, and twice the product is bounded by the sum of the squares. This proves [(27.5.24)](#equation-a-carleson-completion-and-a-moving-center-the-choice-of-damping-factor) including when the oscillation term vanishes.

Initially use polynomial $U_j$ in the construction. General continuous nonnegative $U_j$ admit uniform approximations from above by nonnegative trigonometric polynomials. Since the list is finite for each instance, decrease the initial smallness allowance by a factor two and use these majorants with total norm at most $\sigma$. Then $H_j$ are polynomials by [(27.5.21)](#equation-square-estimates-for-smoothed-remaining-energies-an-absorption-step). The function $f$ is rational on the circle with no pole there, so $v$ has absolutely summable Fourier coefficients. Double its positive coefficients to make $V$ in the disk algebra with $\Re V=v$, supported above $P$. We have $|v|\le C L\sigma$ from the direct definition. Thus $c=1/(1+V)$ belongs to the disk algebra, $\|c\|\le2$, and $c-1$ is supported above $P$. No uniform upper bound for the imaginary part of $V$ is used.

For these choices the following pointwise estimate holds with an absolute constant $C_1$:

<a id="equation-a-carleson-completion-and-a-moving-center-the-choice-of-damping-factor-2"></a>

$$
|c|^2+\tfrac12|1-c|^2
        \le \frac{p_{j-1}}{p_j}-H_j+C_1 Q_j(H).
\tag{27.5.25}
$$

 To check it, for $|v|\le1/10$,

$$
\frac{1+|V|^2/2}{1+2v+|V|^2}
   \le\frac{1+v^2/2}{(1+v)^2}
   \le 1-2v+C v^2 .
$$

 The left fraction decreases with $(\Im V)^2$, and the last inequality follows by multiplication by $(1+v)^2$. Substitute the value of $v$, using $v^2\le C(d_j^2+H_j^2+s^2)$. The errors other than $C H_j^2$ are at most $C Q_j$ by [(27.5.24)](#equation-a-carleson-completion-and-a-moving-center-the-choice-of-damping-factor), the uniform bound on $s$, and the definition of $Q_j$. The term $C H_j^2$ is absorbed in $2H_j/p_{j-1}$ leaving $H_j$, by smallness of $\sigma$ after $L$ is fixed. Finally $1-2d_j/p_{j-1}\le p_{j-1}/p_j$ by the tangent bound for the reciprocal at one. This proves [(27.5.25)](#equation-a-carleson-completion-and-a-moving-center-the-choice-of-damping-factor-2).

<a id="part-a-carleson-completion-and-a-moving-the-completion"></a>

#### (iii) The completion

Keep $g_1=u_1$ and use

<a id="equation-a-carleson-completion-and-a-moving-center-the-completion"></a>

$$
g_j=u_j+\frac{c\,g_{j-1}}
                              {1+\overline{u_j}g_{j-1}p_{j-1}} .
\tag{27.5.26}
$$

 We prove $|g_j|\le m_j$. The first step is immediate from smallness. Put $x=g_{j-1}/m_{j-1},\ y=u_j/m_{j-1}$, and $r=p_{j-1}/p_j$. Then $|x|\le1,\ |y|\le1/10,\ 1/2<r<2$. The normalized output $g_j/m_{j-1}$ is $y+cx/(1+\bar y x)$. On $|x|=1$, the squared numerator minus $r$ times the squared denominator is

$$
\big|c+|y|^2\big|^2-r+(1-r)|y|^2
                     +2\Re\{\bar y x(c+|y|^2-r)\}.
$$

 It is bounded above by

$$
|c|^2+\tfrac12|1-c|^2-r+C_2(|u_j|^2+d_j^2).
$$

 Use $2|y||1-c|\le2|y|^2+|1-c|^2/2$ and $|1-r|\le C|d_j|$, with the uniform bounds on $c,p_{j-1}$. This is at most $-H_j+(C_1+C_2)Q_j+C_2 U_j$. Choose $L>1+C_1+C_2$ and then the smallness above. The constants came from estimates on fixed neighborhoods of one and zero, independently of $L$. By [(27.5.21)](#equation-square-estimates-for-smoothed-remaining-energies-an-absorption-step) the expression is nonpositive. The maximum principle in $x$ proves the induction.

The increment $\overline{u_j}g_{j-1}p_{j-1}$ has uniform norm below one. Given that $g_{j-1}$ is supported in $[-P,\infty)\times[D_{j-1},\infty)$, the increment is supported in

$$
[R_j-P-4P,\infty)\times[D_{j-1}-S_j,\infty)
                      \ \subset\ [P,\infty)\times[0,\infty).
$$

 The term $(c-1)g_{j-1}$ belongs to $A$, and every positive power of the increment times $c g_{j-1}$ belongs to $A$. Moreover all these terms have second frequencies at least $D_j$. Expanding the denominator proves $g_j-u_j-g_{j-1}\in A$ and the asserted support with $P_j,D_j$. This explains the use of $p_{j-1}$ in [(27.5.26)](#equation-a-carleson-completion-and-a-moving-center-the-completion). Since $m_n=1$, [(27.5.22)](#equation-a-carleson-completion-and-a-moving-center-two-estimates) follows by homogeneity, including zero inputs.

<a id="part-a-carleson-completion-and-a-moving-detecting-the-carleson-condition"></a>

#### (iv) Detecting the Carleson condition

For [(27.5.23)](#equation-a-carleson-completion-and-a-moving-center-two-estimates-2) let $d_*$ denote the displayed product test without the factor $C_B$. For each $q$ put $F_q=\sum_{q_j=q}f_j$. Orthogonal projection in $w$ gives exactly

$$
d_*^2=\sup_{b\in\mathbb D}\sum_q
                 \int |F_q(z)-F_q(b)|^2 P_b(z)\,dm(z).
$$

 In fact $\overline{F_q(z)-F_q(b)}$ is orthogonal to analytic functions in $L^2(P_bdm)$, by evaluation of analytic products, and the constants can be subtracted simultaneously with their corresponding $w$-powers.

Let $I$ be an arc of length $\ell\ge1/P_{k-1}$, $k\ge2$, and center $\zeta$. Use $a=\max(1,\lfloor1/\ell\rfloor)$ and $b=(1-1/a)\zeta$. Then $F_a^{\rm ker}(z\bar\zeta)$, meaning the Fejér kernel $F_a$ of [Lemma 27.5.3](#lemma-finite-rectangles-and-a-varying-bound-for-the-correction), is at most $C P_b(z)$, and at least $c/\ell$ on $I$. These follow from the geometric sum upper bound and the sine lower bound for distance at most $1/(2a)$, including $a=1$. This weight of degree $a-1<P_{k-1}$ makes all the bands indexed by $j\ge k$ mutually orthogonal, and orthogonal to every lower band and constant. Indeed the intervening distances are at least $5P_{k-1}$. Thus

<a id="equation-a-carleson-completion-and-a-moving-center-detecting-the-carleson-condition"></a>

$$
\frac1{|I|}\int_I\sum_{j\ge k}|f_j|^2dm
                          \le C d_*^2 .
\tag{27.5.27}
$$

 This use of positivity does not require separating the equal $q_j$'s by data in the other coordinate.

For the uniform bound on any individual $f_j$ take instead $a=\max(1,\lfloor R_j/2\rfloor)$ and let $\zeta$ be a maximizer of its modulus. The same orthogonality separates this band from every other and from constants, since $a-1<R_j-P_{j-1}$ with $P_0=0$. By the circle Bernstein inequality the modulus stays at least half the maximum on an arc about $\zeta$ of length $c/P_j$, on which the centered kernel is at least $c'a$. Thus $\|f_j\|_\infty^2\le C(P_j/a)d_*^2\le C'B d_*^2$. Together with [(27.5.27)](#equation-a-carleson-completion-and-a-moving-center-detecting-the-carleson-condition) and [(27.5.22)](#equation-a-carleson-completion-and-a-moving-center-two-estimates) this proves [(27.5.23)](#equation-a-carleson-completion-and-a-moving-center-two-estimates-2).

The family at the end of [Lemma 27.5.3](#lemma-finite-rectangles-and-a-varying-bound-for-the-correction) has a bounded distance despite unbounded pointwise energy. It meets the ratio condition in [(27.5.23)](#equation-a-carleson-completion-and-a-moving-center-two-estimates-2) after splitting into the two parities of $j$, and its Carleson condition also follows directly by bounding the integral of $|a_{h_j}|^2$ by $1/h_j$ and summing a geometric tail. Thus the change of budget matters. For a general $w$-band it is the squared supremum over $w$ inside the local integral in [(27.5.22)](#equation-a-carleson-completion-and-a-moving-center-two-estimates) which is not yet controlled by [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles). Also the frequency ordering itself is a restriction. One can ask whether the product-law bound extends to arbitrary assignments of a single $w$-power per separated $z$-band.

<a id="part-a-carleson-completion-and-a-moving-ordering-check-and-stopping-point"></a>

#### (v) Ordering check and stopping point

The product-law question at the end of [Theorem 27.5.5(iv)](#part-a-carleson-completion-and-a-moving-detecting-the-carleson-condition) has a negative answer already for increasing powers. Set $h_j=8^j$ and $R=\sum_{j\le n}\bar z^{h_j}w^{h_j}$. The product quantity $d_*^2$ is $\sup_b\sum_j(1-|b|^{2h_j})=n$ by the formula of [Theorem 27.5.5(iv)](#part-a-carleson-completion-and-a-moving-detecting-the-carleson-condition), which needs no ordering for this identity. But the graph law $w=z$ with Haar $z$, and product Haar, both represent the origin. The integrals of $R$ are $n$ and zero respectively. Thus the common-subtraction $d_0$ of [Proposition 27.5.2](#proposition-a-disk-completion-on-oppositely-ordered-circles), and also the uniform distance, are at least $n/2$. This rules out dropping the monotonicity in [(27.5.23)](#equation-a-carleson-completion-and-a-moving-center-two-estimates-2) while keeping its middle product test. It does not contradict the question with all the laws in [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles).

The support calculation in [Theorem 27.5.5(iii)](#part-a-carleson-completion-and-a-moving-the-completion) permits $q_{j-1}=q_j$, including zero. The direct check above fails exactly in the opposite direction of the second-frequency inequality for the denominator. Neither [(27.5.22)](#equation-a-carleson-completion-and-a-moving-center-two-estimates) nor [(27.5.23)](#equation-a-carleson-completion-and-a-moving-center-two-estimates-2) establishes a uniform bound for the actual inverse symbols. For coupled blocks the order of the powers matters. The monomial class of [Proposition 27.5.6](#proposition-coupled-dyadic-blocks-and-common-moments) permits arbitrarily many reversals. General inverse symbols require additional control.

<a id="proposition-coupled-dyadic-blocks-and-common-moments"></a>

### Proposition 27.5.6. Coupled dyadic blocks and common moments

This extends the ordered completion in [Theorem 27.5.5](#theorem-a-carleson-completion-and-a-moving-center-bound). For the monomial class below, arbitrarily many reversals are allowed. The laws also give a uniform cost estimate for actual pairs subject to a condition on the symbol modulo the algebra. No general decomposition of pair symbols is assumed.

<a id="part-coupled-dyadic-blocks-and-common-moments-setting-and-the-cost-of-splitting"></a>

#### (i) Setting and the cost of splitting

Use $A=A(\mathbb D^2)$, normalized Haar measures $m,m_2$, and the tests $d_*,d_0,d$ in [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles) and [Theorem 27.5.5](#theorem-a-carleson-completion-and-a-moving-center-bound). For $d_0$ one analytic subtraction applies to all probabilities annihilating $zA$. At a fixed $b$ minimax on the squared norms is legitimate. The probability class is weak-star compact convex, the integral against $P_b(z)\rho$ continuous affine there, and the integrand continuous convex as a function of the algebra subtraction in uniform norm. Equivalently a strict lower bound on the infimum of the supremum gives a separating positive functional on the continuous functions on the law set, by separating the convex upper set of costs from the strict constant sublevel. Normalize it and use its barycenter. This does not interchange the center with the infimum.

First let

$$
R=\sum_{j=1}^n \overline{f_j(z)}w^{q_j},\qquad
 \operatorname{spec}f_j\subset[R_j,P_j],\quad
 1\le R_j\le P_j\le B R_j,\quad R_j\ge6P_{j-1}\ (j>1).
$$

 All powers are nonnegative integers. Assign a positive power $q$ to bin $l$ for $2^l\le q<2^{l+1}$, and zero to a separate lowest bin. We claim

<a id="equation-coupled-dyadic-blocks-and-common-moments-setting-and-the-cost-of-splitting"></a>

$$
\boxed{\quad \text{weakly decreasing bins}\quad\Longrightarrow\quad
            \operatorname{dist}(R,A)\le C\sqrt B\,d_*(R) .\quad}
\tag{27.5.28}
$$

 There is no order inside a bin. In particular this allows arbitrarily many increases, even within one bin.

For an arbitrary partition into $L$ weakly decreasing lists of bins, the triangle bound is $C\sqrt B L\,d_*(R)$. Indeed the Fejér tests of [Theorem 27.5.5(iv)](#part-a-carleson-completion-and-a-moving-detecting-the-carleson-condition) for the **whole** $R$ bound the maximum squared norm of the individual terms by $CB d_*^2$ and every tail average in [(27.5.27)](#equation-a-carleson-completion-and-a-moving-center-detecting-the-carleson-condition) by $C d_*^2$. They use disjoint first frequencies even if several powers agree. In a subsequence starting a tail at index $j$ the preceding $P$ is no larger than $P_{j-1}$, so the allowed arcs are a subset of those already tested. In the monomial case $f_j=\bar a_j z^{h_j}$, $h_{j+1}\ge6h_j>0$, the bound improves to

$$
C\sum_{\text{lists }I}\Big(\sum_{j\in I}|a_j|^2\Big)^{1/2}
           \le C\sqrt L\,d_*(R).
$$

 Here $d_*^2=\sum |a_j|^2$ when the powers are distinct. For repeated powers one only needs $\sum |a_j|^2\le d_*^2$, by testing at zero. The square root loss in the product test is sharp in order by $q_j=h_j=8^j,\ a_j=1$. Product Haar and the graph $w=z$ represent zero and give integrals $0,n$, hence $d_0\ge n/2$.

For general $f_j$, the sum of separate distances can really cost a factor $L$. Take $L$ distinct centers with disjoint small arcs, $q_j=8^j$, and $f_j=z^{h_j}h_j^{-1}\sum_{k<h_j,\ k\ge0}(z\bar\zeta_j)^k$ at the respective centers. Choose $h_j$ successively so $h_{j+1}\ge12h_j$ and $|f_j|\le 1/L$ outside its arc by the geometric sum. The norm of the sum is at most two, while each single distance is bounded below by an absolute constant by the individual Bernstein test of [Theorem 27.5.5](#theorem-a-carleson-completion-and-a-moving-center-bound) with $B=2$. This concerns separate summation only.

<a id="part-coupled-dyadic-blocks-and-common-moments-passing-a-correction-through-a-whole-bin"></a>

#### (ii) Passing a correction through a whole bin

For a weakly decreasing bin list split positive bins by their residues modulo four. Treat zero powers as one more list as in [Theorem 27.5.5](#theorem-a-carleson-completion-and-a-moving-center-bound). Within a residue list successive distinct bin sizes $Q=2^l$ decrease by at least a factor sixteen. Fix one such list. Write $F_Q(t)=|\sum_{k=0}^{Q-1}t^k|^2/Q$ for the Fejér kernel. For a bin choose $H=3Q/2$ if $Q\ge2$ and $H=1$ for $Q=1$. For $Q\le q<2Q$, the numbers

$$
\alpha_q=\widehat F_Q(q-H)
                       =1-|q-H|/Q
$$

 lie in $[1/2,1]$.

Precompensate each term $u_j=\overline{f_j}w^{q_j}$ by $1/\alpha_{q_j}$. The energy increases by at most four. Run the small-data construction of [Theorem 27.5.5(ii)](#part-a-carleson-completion-and-a-moving-the-choice-of-damping-factor)–[Theorem 27.5.5(iii)](#part-a-carleson-completion-and-a-moving-the-completion) with these energies on the entire residue list. Use its $z$-only majorants, $p_j,m_j,c_j$ simultaneously for all the following rotations. Recall why this is possible. In [(27.5.18)](#equation-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted) follows by the increasing nonnegative multipliers in the telescoping square. For [(27.5.19)](#equation-square-estimates-for-smoothed-remaining-energies-a-global-estimate-on-any-restricted-2) the oscillation seminorm on degree below $4P_i$ costs $C(P_i/P_{j-1})^{1/2}$ at $j>i$, summable by separation. Splitting at $3I$ leaves a far contribution $C\eta^2/(P_{j-1}|I|)$, $\eta$ the input Carleson norm. The quadratic bound gives [(27.5.21)](#equation-square-estimates-for-smoothed-remaining-energies-an-absorption-step) by Brouwer on the nonnegative polynomial remainder of degree at most $8P_n$. In [(27.5.24)](#equation-a-carleson-completion-and-a-moving-center-the-choice-of-damping-factor) the low coefficient vanishes before division by $p_{j-1}$. Subtraction of its reciprocal at the evaluation point charges the error to the oscillation square and smoothed squares. Thus [(27.5.25)](#equation-a-carleson-completion-and-a-moving-center-the-choice-of-damping-factor-2) and the disk inequality in [(27.5.26)](#equation-a-carleson-completion-and-a-moving-center-the-completion) use only the majorants of $\sup_w|u_j|^2/\alpha_{q_j}^2$ **inside** the local integrals.

At entrance to the bin let $g$ be the old corrected function, or zero at the outset. Assume its $w$-frequencies are at least $H$. For each $t\in\mathbb T$ start with $t^H g(z,w)$ and apply [(27.5.26)](#equation-a-carleson-completion-and-a-moving-center-the-completion) through this bin with inputs $t^{q_j}u_j/\alpha_{q_j}$, using the first-term convention of [Theorem 27.5.5](#theorem-a-carleson-completion-and-a-moving-center-bound) if the list starts here. Denote the output by $G_t$. Replace it at the exit by

<a id="equation-coupled-dyadic-blocks-and-common-moments-passing-a-correction-through-a-whole"></a>

$$
\int t^{-H}G_t F_Q(t)\,dm(t).
\tag{27.5.29}
$$

 The pointwise budget at exit is unchanged by this contractive operation. Inside the bin only the first-frequency check of [(27.5.26)](#equation-a-carleson-completion-and-a-moving-center-the-completion) is required. The denominator increment has first frequencies at least $R_j-5P_{j-1}\ge P_{j-1}$, and $c_j-1$ starts above $P_{j-1}$. Thus $G_t$ differs from its rotated initial value plus rotated inputs by a function analytic in $z$. Averaging restores exactly the initial value and each original term.

For the second frequency, every new input has $w$-index equal to its $t$-index. So does its conjugate. The rotated old value has $w$-index at least its $t$-index. The inequality is preserved under products, uniform limits and the geometric series for each denominator. The factors depending just on $z$ have both indices zero. Thus in $G_t$ every $w$-index is at least the corresponding $t$-index. After [(27.5.29)](#equation-coupled-dyadic-blocks-and-common-moments-passing-a-correction-through-a-whole) the retained indices are at least $H-Q+1\ge Q/2$, enough at entrance to the next bin. The correction is therefore analytic in both coordinates at every exit. This proves [(27.5.28)](#equation-coupled-dyadic-blocks-and-common-moments-setting-and-the-cost-of-splitting) by scaling back and summing the fixed number of lists. It also proves the separate-list bounds in [Proposition 27.5.6(i)](#part-coupled-dyadic-blocks-and-common-moments-setting-and-the-cost-of-splitting).

<a id="part-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means"></a>

#### (iii) Two laws with opposite means

Use monomials $t_j=\bar z^{h_j}w^{q_j}$, $h_1\ge1,\ h_{j+1}\ge6h_j$, $R=\sum a_j t_j$, $E^2=\sum|a_j|^2$. Choose **any subsequence** of indices having positive $q_j$. Partition it in its original order into runs $I$ with weakly decreasing bins inside each run and with every bin of a later run strictly higher than every bin of an earlier run. Put

$$
L_I^2=\sum_{j\in I}|a_j|^2,\qquad \Lambda=\sum_I L_I .
$$

 There are probabilities $\rho_\pm$ representing $(0,0)$ and a real $M$ such that

<a id="equation-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means"></a>

$$
\boxed{\quad \int R\,d\rho_\pm=\pm M,\qquad M\ge\Lambda/(16e),\qquad
       \int |R\mp M|^2\,d\rho_\pm\le 2 E^2 .\quad}
\tag{27.5.30}
$$

 In particular $d_0(R)\ge\Lambda/(16e)$ by the common subtraction. Taking the supremum over the choices is allowed. If the subsequence includes all positive powers, [Proposition 27.5.6(ii)](#part-coupled-dyadic-blocks-and-common-moments-passing-a-correction-through-a-whole-bin) on each run and the zero powers gives

<a id="equation-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means-2"></a>

$$
\operatorname{dist}(R,A)\le C(E+\Lambda)\le C' d_0(R).
\tag{27.5.31}
$$

 The constants are absolute. The upper estimate uses $E\le d_0(R)$ by product orthogonality. This compares all laws even when the number of runs and the number of changes within each run are both unbounded.

For the proof retain one residue class of bin indices modulo four such that the sum of the remaining run norms is at least $\Lambda/4$, possible by the triangle inequality. Delete terms of coefficient zero in that selection. In the construction below $L_I$ denotes the retained run norm, and $L_D$ the retained norm within its bin $D$. Omit empty bins and runs. Use the matrix

$$
U(x)=(1+|x|^2)^{-1/2}
             \begin{pmatrix}1&x\\-\bar x&1\end{pmatrix}.
$$

 In a bin take the upper right entry of $\prod_{j\in D} U(a_j t_j/L_D)$ in increasing index order. It is bounded by one. Its expansion consists of odd strings with alternating signs of the exponents, starting and ending with $+1$ on the $t_j$. Apply the contraction [(27.5.29)](#equation-coupled-dyadic-blocks-and-common-moments-passing-a-correction-through-a-whole) to this scalar polynomial evaluated at $(z,wt)$ in place of $G_t$, and call the result $B_D$. Its $w$-indices are in $[Q/2,5Q/2]$, and each singleton coefficient on $t_j$ is

$$
\alpha_{q_j}\frac{a_j}{L_D}
       \prod_{i\in D}(1+|a_i|^2/L_D^2)^{-1/2}.
$$

 The product is at least $e^{-1/2}$. Here and below one can treat the $t_j$ as formal independent phases until substitution. The averaging multiplies each string by the Fejér multiplier of its total $w$-index shifted by $H$.

In run order over its bins take the upper right entry $B_I$ of the product of the contractions

$$
\frac{1}{\sqrt{1+s_D^2}}
            \begin{pmatrix}1&s_D B_D\\-s_D\bar B_D&1\end{pmatrix},
                    \qquad s_D=L_D/L_I .
$$

 The fixed denominator here is essential. Each new string uses an odd alternating list of bins, starting and ending without conjugation. Its $w$-index has positive sign. More precisely if the first selected bin has size $Q$, the later contributions have absolute sum at most $5Q/(2\cdot15)$. Every string therefore has $w$-index between $Q/3$ and $3Q$. Its last selected $j$ has exponent $+1$ on $t_j$, hence the $z$-index is negative. The singleton coefficient on $t_j$ is $\beta_j a_j/L_I$, where $1/(2e)\le\beta_j\le1$, by the two products and $\sum s_D^2=1$.

Set

$$
d\rho_\pm=\prod_I(1\pm\Re B_I)\,dm_2 .
$$

 These densities are nonnegative. In any nonconstant term the last participating run decides both signs. Indeed all earlier participating first bin sizes sum to at most $Q/15$ for its first bin size $Q$, so their total contribution is at most $3Q/15<Q/3$. The last $z$-frequency dominates by the factor six. Thus all nonconstant frequencies have strictly opposite signs, proving the probability and representation assertions.

For the first two moments of $R$ under these densities one can integrate as if the $t_j$ were independent Haar phases before applying the densities. Every resulting exponent on an individual phase has magnitude at most three, and a nonzero such list has nonzero $z$-frequency since $\sum_{i<j}3h_i\le3h_j/5$. In this independent model the weighted runs are independent, with unselected terms retaining Haar measure. The mean in a retained run is $\pm\sum_{j\in I}\beta_j|a_j|^2/(2L_I)$, of magnitude at least $L_I/(4e)$, and the second moment is at most $2 L_I^2$ since its density is at most two. The variances add. This proves [(27.5.30)](#equation-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means) with the selection loss included.

<a id="part-coupled-dyadic-blocks-and-common-moments-actual-inverse-symbols"></a>

#### (iv) Actual inverse symbols

Fix a pair $F$ with $0<\delta\le|F|\le1$ on the whole closed bidisk. Take $G_w$ as in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation), analytic in $w$ and continuous in $z$, and $G_z$ with the roles exchanged, both exact disk inverses bounded by $K=K(2,\delta)$. Let $J$ be any exact algebra inverse. Suppose

$$
R_0=G_w\wedge J=R+A_0+e_0,\qquad A_0\in A,\qquad
                        \|e_0\|_\infty\le D
$$

 for the monomial sum of [Proposition 27.5.6(iii)](#part-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means) with **arbitrary** power order. Then for every allowed subsequence and runs,

<a id="equation-coupled-dyadic-blocks-and-common-moments-actual-inverse-symbols"></a>

$$
E\le K^2+D,\qquad
   \delta\Lambda/(16e)\le K+D+\sqrt2(K^2+D).
\tag{27.5.32}
$$

 In particular if all positive powers have the run structure of [(27.5.31)](#equation-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means-2), then $C_F\le K+D+C(E+\Lambda)$, a uniform bound at fixed $\delta,D$.

Indeed $R_0-G_z\wedge J=G_w\wedge G_z$ by collinearity in the kernel of a nonzero pair. Orthogonal projection on the strictly negative $z$-indices in product second norm proves the bound on $E$. Write $D_F=(-F_2,F_1)^{\mathsf T}$, so $D_F R_0=J-G_w$. The half-difference of the two laws annihilates the algebra, whence

$$
\left|\int D_F R\,d(\rho_+-\rho_-)/2\right|\le K+D .
$$

 By [(27.5.30)](#equation-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means) the vector being measured is within $\sqrt2 E$ of $M D_F(0,0)$, by Cauchy–Schwarz and representation of the same point. This proves [(27.5.32)](#equation-coupled-dyadic-blocks-and-common-moments-actual-inverse-symbols) also with unselected zero powers. The inverse bound follows from [(21.2.8)](local-cells-and-extension-metrics.md#equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition-2), directly by subtracting $D_F$ times an analytic approximant from $J$.

For comparison, [(31.2.18)](cyclic-jets-and-extremal-polynomials.md#equation-distance-tests-dominated-by-positive-graph-moment-a-weighted-distance-test-2) bounds any annihilator dominated by a representing probability by $K+\sqrt{1-\delta^2}\operatorname{dist}(R_0,A)$. This follows using $Y=F(x)^*$ at the represented point, since the mean square of $1-FY$ is at most $1-|F(x)|^2$. Multiplying that estimate by the constant in [(27.5.31)](#equation-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means-2) need not give absorption. The small variance in [(27.5.30)](#equation-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means) avoids that loss. A genuine general [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles) would still require control of $d(R_0)$. Uniform exact square division on all slice laws would suffice since $P_b(z)(z-b)/(1-\bar b z)=(1-|b|^2)z/(1-\bar b z)^2$ on the circle. Recenter the row, use the exact inverse for that law and pull it back. Changing $J$ changes $R_0$ by an algebra function by the same collinearity. Minimax at each fixed center gives the assertion. No approximate inverse is used in this deduction.

General interleaving of the bins may defeat the chosen partition into runs. No uniform estimate for arbitrary powers via [(27.5.31)](#equation-coupled-dyadic-blocks-and-common-moments-two-laws-with-opposite-means-2) follows. The variance argument used constant coefficients on monomials. At higher length the relevant distance is modulo $A_2+\iota_F X_3$, with the annihilation constraint [(21.2.7)](local-cells-and-extension-metrics.md#equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition). The bound on $E$ does not automatically pass through that quotient. For the effect of averaging in $z$ on the numerator $D_F R$, and the obstruction to retaining a fixed gap, see [Proposition 27.5.7](#proposition-loss-of-the-gap-in-rotation-averages).

<a id="proposition-loss-of-the-gap-in-rotation-averages"></a>

### Proposition 27.5.7. Loss of the gap in rotation averages

In the setting of [Proposition 27.5.6](#proposition-coupled-dyadic-blocks-and-common-moments) we quantify the averaging estimate for actual symbols, then disprove a proposed uniform division step even on rows with explicit bounded inverses.

<a id="part-loss-of-the-gap-in-rotation-averaging-a-numerator"></a>

#### (i) Averaging a numerator

Use the pair hypotheses and notation of [Proposition 27.5.6(iv)](#part-coupled-dyadic-blocks-and-common-moments-actual-inverse-symbols) with arbitrary monomial powers $q_j\ge0$, and $n$ terms. Write

$$
P_\pi f(z,w)=\int f(z\eta,w)\,d\pi(\eta)
$$

 for a circle probability. Suppose $\int\bar\eta^{h_j}d\pi=c$ for every $j$, and for all scalar coefficients

<a id="equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator"></a>

$$
\int\left|\sum_j b_j(\bar\eta^{h_j}-c)\right|^2 d\pi
                                      \le V\sum_j|b_j|^2.
\tag{27.5.33}
$$

 The complex number $c$ may depend on the law. We have

<a id="equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator-2"></a>

$$
\boxed{\quad
  \operatorname{dist}\big(c(P_\pi F)R,A^{1\times2}\big)
                     \le K+D+\sqrt V\,E,\qquad E\le K^2+D .\quad}
\tag{27.5.34}
$$

 Indeed $\operatorname{dist}(FR,A^{1\times2})\le K+D$ by rotating the two components in the determinant identity of [Proposition 27.5.6](#proposition-coupled-dyadic-blocks-and-common-moments). Averaging preserves the algebra and is contractive. By [(27.5.33)](#equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator) the difference between $P_\pi(FR)$ and $(P_\pi F)cR$ is bounded everywhere on the torus by $\sqrt V E$, using $|F|\le1$.

For $h_1\ge2,\ h_{j+1}\ge6h_j$, the laws

<a id="equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator-3"></a>

$$
d\pi=\prod_{j=1}^n (1+2\Re(c\eta^{h_j}))\,dm(\eta),
                     \qquad |c|\le 1/2,
\tag{27.5.35}
$$

 have these means, $V=1-|c|^2$ and $\int\eta\,d\pi=0$. All first and second moments in these characters agree with the independent phase calculation before substitution, since the largest frequency in a relation with coefficients of modulus at most three dominates all earlier ones. No signed sum with coefficients in $\{0,\pm1\}$ equals one. Averaging also in the argument of $c$ retains moments $|c|^2$ at differences $h_i-h_j$ for $i\ne j$.

<a id="part-loss-of-the-gap-in-rotation-a-simultaneous-obstruction"></a>

#### (ii) A simultaneous obstruction

A sufficient step in [(27.5.34)](#equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator-2) would be algebra columns inverting the collection of rows $c(P_\pi F)$ with a uniform sum of their supremum norms. Multiplying [(27.5.34)](#equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator-2) and adding would bound the distance of $R$. But even the common pointwise lower bound fails. For each $n$, with the same frequencies as in [(27.5.35)](#equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator-3), there is a pair $F$ depending only on $z$ with

<a id="equation-loss-of-the-gap-in-rotation-averages-a-simultaneous-obstruction"></a>

$$
\frac14\le|F|\le1,\qquad C_F\le4,\qquad
 \sup_{\pi}\ |c|\,|P_\pi F(1,w)|\le C(1+V)n^{-1/2}.
\tag{27.5.36}
$$

 The supremum uses all laws with the common means, variance bound [(27.5.33)](#equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator) at the indicated fixed $V$, and $\int\eta\,d\pi=0$, uniformly in $w$. In particular all [(27.5.35)](#equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator-3) enter for $V=1$.

Set $T(z)=n^{-1}\sum z^{h_j}$ and take the analytic polynomial $H$ with real part $n|T|^2$ on the circle and $H(0)=1$, by doubling the positive coefficients. Define

$$
B=H/(1+H),\quad b=B(0)=1/2,\qquad F=(1-B,zB).
$$

 The real part of $H$ is nonnegative on the closed disk, so $B$ belongs to the disk algebra and $|1-B|^2+|B|^2\le1$. A column inverse is

$$
G=\left(1+\frac{B}{1-b},\ \frac{B-b}{z(1-b)}\right)^{\mathsf T}.
$$

 The singularity at zero is removable. Multiplication gives exactly one. In fact $|B-1/2|\le1/2$, so $|B-b|\le1-b$ by $0\le b\le1/2$. The maximum principle bounds the second entry by one, and the first is bounded by three. This proves the uniform inverse and the gap on the full parent domain.

From [(27.5.33)](#equation-loss-of-the-gap-in-rotation-averages-averaging-a-numerator), $\int|T-\bar c|^2d\pi\le V/n$. For $s=|c|>0$ the event $|T|<s/2$ has probability at most $4V/(ns^2)$. Elsewhere

$$
|1-B|\le(1+ns^2/4)^{-1}.
$$

 Since $\int\eta\,d\pi=0$, both components of $P_\pi F(1,w)$ have magnitude at most $\int|1-B|d\pi$. For $s\le n^{-1/2}$ use contractivity, and otherwise multiply the bounds by $s$ to obtain [(27.5.36)](#equation-loss-of-the-gap-in-rotation-averages-a-simultaneous-obstruction).

Thus a representation of 1 by any finite number of these averaged rows, if feasible, costs at least $n^{1/2}/(C(1+V))$ in the proposed sum norm. At fixed nonzero $c$ the unscaled averages themselves tend to zero at this point. This tests only inversion of averaged rows. It leaves open methods allowing weights inside the rotation integral or using further relations of $R$ to $F$. The example supplies no large corona cost or failure of [(27.5.6)](#equation-a-disk-completion-on-oppositely-ordered-circles). For localization at the original cost in [Theorem 32.2.2](cycles-and-matchings.md#theorem-one-permutation-cycle-and-a-perfect-matching)–[Theorem 32.2.5](cycles-and-matchings.md#theorem-uniform-division-on-the-tree-and-local-lower-bounds-on), see the loss quantified in [Proposition 32.3.1](cycles-and-matchings.md#proposition-sharp-loss-in-localization-of-the-hardy-quadratic-form).

---

[Previous · Ordered weights and exponents](ordered-weights-and-exponents.md) | [Next · Finite tests and polynomial relations](finite-tests-and-polynomial-relations.md)
