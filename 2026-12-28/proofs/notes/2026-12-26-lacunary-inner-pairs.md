# Lacunary inner pairs beyond bounded products of matrix factors

26 December 2026. This note proves two statements together.

* There are algebra pairs with a fixed positive bidisk gap for
  which **no constant unit linear combination** can be uniformly
  approximated within \(1/10\) by a bounded number of bounded
  products as in [006, §51](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex).
  The number of monomial directions, their exponents, and the
  matrix dimensions are free, subject only to the bound on the
  total length. The combination itself may vary with the pair.
* These same pairs have algebra inverses of norm at most \(6\).
  We give a uniform inverse estimate for a more general class
  of iterated reflections, with no bound on the number of steps.

For background, the obstruction for products in the two separate
coordinates alone is suggested by Pisier's example of commuting
operators individually similar to contractions with product not
polynomially bounded, as recalled by [Badea and Mbekhta, Example 4.3,
p. 674](https://www.acta.hu/download.phtml?id=2862#page=12).
That example does not give the estimate below for freely chosen
monomial parameters. All the arguments here are direct.

## 1. An estimate for arbitrary monomial directions

Write \(p_j=(r_j,s_j)=(16^j,256^j)\), \(M_j=z^{r_j}w^{s_j}\)
for \(1\le j\le N\). For analytic polynomials \(h_j\) of
bidegrees at most \((r_j/16,s_j/16)\), with
\(\|h_j\|_\infty\le1\), put
\[
              \Lambda(q)=\sum_{j=1}^N [q h_j]_{p_j} .             \tag{LP1}
\]
Here \([\,\cdot\,]_p\) denotes the coefficient at \(p\).
The translates \(M_j\bar h_j\) have disjoint Fourier supports,
so \(|\Lambda(q)|\le\sqrt N\|q\|_{H^2}\).
For a scalar product of \(l\) analytic matrix contractions
\[
      q=u^* A_l(z^{a_l}w^{b_l})\cdots A_1(z^{a_1}w^{b_1}) v,
      \qquad \|u\|,\|v\|\le1,\quad a_k,b_k\ge0 ,
\]
with integer exponents and arbitrary finite Hilbert dimensions,
we claim
\[
                       |\Lambda(q)|\le3l .                       \tag{LP2}
\]
For constant products the left side vanishes. The same estimate
with the sum of absolute values follows by changing the phases
of the \(h_j\).

Here is the proof. Call an index \(j\) exceptional if some nonconstant
monomial used as a parameter has slope \(b_k/a_k\) in
\([s_j/(2r_j),2s_j/r_j]\). Axis slopes are understood as zero
and infinity. These intervals are disjoint, so at most \(l\)
indices are exceptional. Bound their terms separately by one.

Fix another \(j\). Let \(P_j\) project onto the low rectangle
\([0,r_j/4)\times[0,s_j/4)\) and \(Q_j\) onto its complement
in \([0,r_j]\times[0,s_j]\), in ordinary two-variable Hardy
space. They act componentwise. Write \(V_k=A_k\cdots A_1v\),
\(U_k=u^* A_l\cdots A_{k+1}\), with the indicated substitutions.
Each has Euclidean Hardy norm at most one. In computing
\([U_l V_l h_j]_{p_j}\), insert the first exit of the prefix
frequency from the low rectangle. This gives exactly
\[
 [q h_j]_{p_j}=\sum_{k=1}^l
       [ (Q_j U_k) (Q_j A_k P_j V_{k-1}) h_j ]_{p_j}.            \tag{LP3}
\]
Indeed all frequencies are nonnegative, so no path can reenter
after exit, and the leftover low prefix at \(l\) cannot reach
\(p_j\) after multiplying by \(h_j\). A contribution with low
suffix \(U_k\) would require the increment from \(A_k\) to
exceed \(r_j/2,s_j/2\) in both coordinates and to be at most
\(r_j,s_j\), respectively. This makes the slope exceptional.
Indices outside the full rectangle cannot contribute either.

By analyticity,
\[
 \|Q_j A_k P_j V_{k-1}\|_2
      \le \|Q_j V_k\|_2+\|Q_j V_{k-1}\|_2 .
\]
This uses \(Q_j A_k(I-P_j-Q_j)V_{k-1}=0\). The bound on \(h_j\)
and Cauchy-Schwarz on the torus estimate each coefficient in
(LP3) by the displayed right side times \(\|Q_j U_k\|_2\).
The \(Q_j\)'s have disjoint supports. Summing in \(j\) by
Cauchy-Schwarz therefore costs at most two per \(k\). This
proves (LP2). The use of analytic contractions is legitimate
also without boundary continuity, by the finite Taylor
coefficient identities and the Hardy bounds.

For sums of products the right side becomes \(3\mathcal L\)
where \(\mathcal L\) sums the lengths times the respective
products of all operator and endpoint vector norms, including
any outside scalar. In particular the estimate permits arbitrary
finite sums with that total bounded.

## 2. A Paley estimate on a chain

For this section use any scalar algebra inner functions \(M_j\),
with \(M_0=1\) and \(M_j\bar M_{j-1}^2\in A\), where \(A\)
denotes the bidisk algebra on its distinguished boundary. Then
\[
  {\rm dist}_{C(\mathbb T^2)}\left(\sum_j d_j\bar M_j,A\right)
                   \le 2\left(\sum_j |d_j|^2\right)^{1/2}.       \tag{LP4}
\]
For a measure \(\mu\perp A\) of total variation one take
\(\mathcal H=\overline A\) in \(L^2(|\mu|)\) and let
\(u=\overline{d\mu/d|\mu|}\), so \(u\perp\mathcal H\).
Write \(P_j\) for the projection onto
\(\bar M_j\mathcal H\), now an increasing sequence of spaces.
For the inner product linear in the first argument,
\[
 \int\bar M_j\,d\mu
    =\langle\bar M_j,(P_j-P_{j-1})u\rangle
             +\langle1,M_jP_{j-1}u\rangle .
\]
The first terms have square sum at most one. Each vector
\(M_jP_{j-1}u\) has norm at most one and belongs to
\(M_{j-1}\mathcal H\ominus M_j\mathcal H\). The inclusion
uses the square divisibility, and the orthogonality uses
\(\mathcal H\subset\bar M_{j-1}\mathcal H\) and \(u\perp\mathcal H\).
Thus the second terms have square sum at most one as well.
Duality proves (LP4). This argument applies on any compact
space with a unital uniform algebra and unimodular \(M_j\)
satisfying those divisibilities.

## 3. A uniform inverse for many reflections

Let \(F_0=(0,1)\), \(K=(-g,f)^t\) for \(F=(f,g)\).
Inductively form on the torus
\[
 F_j=a_j F_{j-1}+b_j M_j K_{j-1}^*,\qquad
        a_j>0,\quad a_j^2+|b_j|^2=1.                            \tag{LP5}
\]
These \(a_j,b_j\) are scalar constants, unrelated to the
exponents of Section 1. Then \(F_j\in A^{1\times2}\),
\(M_j F_j^*\in A^{2\times1}\) by induction, and \(|F_j|=1\)
on the torus by orthogonality. For \(A_N=\prod_{j=1}^N a_j\)
the inverse cost satisfies
\[
       \inf_{F_N G=1}\|G\|_\infty\le
                 (2 A_N^{-4}-1)^{1/2} .                         \tag{LP6}
\]

To check this, start with \(D_0=0\) and form
\[
   D_j=a_j^{-2}D_{j-1}-(\bar b_j/a_j)\bar M_j,\qquad
   C_j=F_j^*+D_j K_j .
\]
On the torus \(F_j C_j=1\), and direct expansion using
\(K_j=a_jK_{j-1}-b_j M_j F_{j-1}^*\) gives
\[
      C_j=a_j^{-1}C_{j-1}
             -b_j a_j^{-2} M_j D_{j-1} F_{j-1}^* .              \tag{LP7}
\]
Since \(M_{j-1}D_{j-1}\) and \(M_{j-1}F_{j-1}^*\) are analytic,
the square divisibility makes \(C_j\) analytic. The coefficient
list of \(D_N\) in the \(\bar M_j\)'s has squared norm
\[
  \sum_{j=1}^N |b_j|^2 a_j^{-2}\prod_{i>j}a_i^{-4}
       \le (A_N^{-4}-1)/2
\]
by \(2|b_j|^2 a_j^{-2}\le a_j^{-4}-1\) and telescoping.
Adding \(hK_N\) with \(h\in A\) to \(C_N\) gives squared
boundary norm \(1+|D_N+h|^2\). Apply (LP4) and take arbitrarily
small slack to prove (LP6). In particular
\(|F_N|\ge(2 A_N^{-4}-1)^{-1/2}\) on the entire closed bidisk.
For the monomials of Section 1, evaluation at the origin also
gives the necessary lower bound \(A_N^{-1}\) on inverse cost.

## 4. All scalar directions of the same pair

Take even \(N\ge2\), the monomials of Section 1,
\(a=(1-1/N)^{1/2}\), \(b=N^{-1/2}\) at every step in (LP5).
Then \(A_N^2=(1-1/N)^N\ge1/4\), so the inverse cost
is at most \(\sqrt{31}<6\). In particular \(\delta=1/6\)
works independently of \(N\).

For a unit constant column \(v\in\mathbb C^2\) let
\(q=F_N v\) and take \(h_j=v^*K_{j-1}\) for \(j>N/2\),
zero for the others. They meet the hypotheses of (LP1)
since \(F_{j-1}\) has bidegree at most \(p_{j-1}\) for
\(j>1\). Iterating (LP5), the high blocks have disjoint
supports in the rectangles from \(p_j-p_{j-1}\) to \(p_j\),
with \(p_0=(0,0)\). Thus
\[
       \Lambda(F_N v)=\sum_{j>N/2} b a^{N-j}
                               \|v^*K_{j-1}\|_2^2.              \tag{LP8}
\]
The functions \(f_i,g_i\) are orthogonal in Haar \(H^2\)
and have squared norms \(t_i,1-t_i\), respectively, where
\[
             t_i=\tfrac12\left(1-(1-2/N)^i\right).
\]
Indeed the new reflected frequencies are disjoint from the
old ones, so orthogonality propagates and
\(t_i=a^2 t_{i-1}+b^2(1-t_{i-1})\).
Consequently for each term of (LP8)
\(\|v^*K_{j-1}\|_2^2\ge t_{j-1}\ge(1-e^{-1})/2\),
and \(a^{N-j}\ge1/\sqrt2\). For every finite sum \(P\) of
the products in Section 1,
\[
   \|F_N v-P\|_{H^2}\ \ge\
      \frac{1-e^{-1}}{4\sqrt2}-\frac{3\mathcal L(P)}{\sqrt N} . \tag{LP9}
\]
The first constant exceeds \(1/10\). The lower bound is
uniform in \(v\), with the test chosen after \(v\).
It also applies to approximation in supremum norm. Hence even
extracting one scalar direction of the parent in this manner
cannot be the universal step in the product method.

For the entire scalar Schur ball the worst uniform distance
to any fixed budget \(\mathcal L(P)\le L\) is one. Indeed
use the functional in (LP8) for any one \(v\). Its norm on
the algebra grows at least as \(c\sqrt N\), whereas (LP2)
bounds its absolute value on that product budget by \(3L\).
Take near norming functions in the unit ball and divide by
the functional norm. The same reasoning works on the closed
unit ball of polynomials by density and rescaling.

The pairs themselves obey (3) with a single budget \(6\)
and zero residual, since their inverses restrict to the
semigroup algebra on every test curve. The obstruction
concerns one proposed route to the approximation theorem.
It does not provide a bad sequence for (3).
