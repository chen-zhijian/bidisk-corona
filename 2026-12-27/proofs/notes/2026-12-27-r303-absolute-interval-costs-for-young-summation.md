# R303. Absolute interval costs for Young summation

27 December 2026, endpoint. Working proof. The signed functional in [R301 (YV3)](2026-12-27-r301-selection-in-a-variation-algebra-and-the-lifting-obstruction.md) has a uniform bound in the Young range. We compute the optimal cost of representing that sum by holomorphic coefficients times interval changes, with absolute values taken before summation. The cost grows even if every interval is available and the coefficients can use both paths. This concerns universal formulas on finite-dimensional path balls. The lifting question on the bidisk remains open.

## 1. The estimate

Take \(1<p<2,\ 1<q<\infty\). Write \(d=(d_i)_{1\le i\le n}\) for increments, \(A_j=\sum_{i=1}^j d_i\), and \(h=(h_i)_{0\le i\le n}\) for values with \(h_0=0\). Use \(A_0=0\) and
\[
 [h]_q=\max_{\mathcal I}\left(\sum_{[l,r]\in\mathcal I}
                         |h_r-h_l|^q\right)^{1/q},\qquad
 V_p(d)=[A]_p
\]
over edge-disjoint nondegenerate intervals of integer vertices in \([0,n]\). These are norms on the two input spaces. Write \(e=[l,r]\), \(\partial e=\{l,r\}\) and \(\Delta_e h=h_r-h_l\). The sums over \(e\) below allow all \(0\le l<r\le n\).

On the product of the complex open balls \(V_p(d)<1,\ [h]_q<1\) ask for holomorphic functions \(c_e(d,h)\) satisfying
\[
     \sum_i d_i h_i=\sum_e c_e(d,h)\Delta_e h,\qquad
     \sum_e |c_e(d,h)\Delta_e h|\le C .                         \tag{AIY1}
\]
Let \(C_n(p,q)\) be the infimum of such constants. This is finite, for instance by using intervals \([0,i]\) with coefficients \(d_i\). The signed left side of (AIY1) is bounded independently of \(n\) for \(1/p+1/q>1\), by the deletion proof of (YV3) with \(H_i=h_i\). Including a value at zero normalizes the integrand. Subtracting a general initial value leaves one extra product, the value times \(A_n\).

**Claim.** For the range \(p\le q<p/(p-1)\) used in R301, as \(n\to\infty\),
\[
 C_n(p,q)\asymp_{p,q}
 \begin{cases}
    (\log n)^{1-1/q}, & q=p,\\[2mm]
    (\log n/\log\log n)^{1-1/q}, & p<q<p/(p-1).
 \end{cases}                                                     \tag{AIY2}
\]
The lower bound in the second line holds for every \(q>p\), and the first lower bound holds also for \(1<q<p\) with the displayed exponent \(1-1/q\). No sharpness assertion is made outside the stated Young range with \(p\le q\). All logarithms are natural unless a base is specified.

The diagonal case has the growth found for predetermined binary subdivisions in [R298 (TPV2)](2026-12-27-r298-variation-and-binary-trees-on-dyadic-frequency-bands.md). The present inputs vary independently. For \(q>p\), the upper bound uses increasing numbers of children per split. The proof of the lower bound uses a common cut for tests at many scales.

## 2. Linearization and a cut estimate

Extract the coefficient of \(st\) after substituting \((sd,th)\) in (AIY1). For inputs in the open balls one can integrate on \(|s|=|t|=1\). Taking absolute values after integration and using (AIY1) inside the integral gives
\[
  \sum_i d_i h_i=\sum_e b_e(d)\Delta_e h,\qquad
  \sum_e|b_e(d)\Delta_e h|\le C V_p(d)[h]_q,\qquad
  b_e(d)=\sum_{i=1}^n b_{e,i}d_i .                               \tag{AIY3}
\]
Indeed the coefficients are the first derivatives in \(d\) at \((0,0)\), since the interval change already contributes a factor of \(t\). The bound with the product of norms follows by homogeneity and passage to the radii of the open balls. The zero input cases are immediate. Conversely (AIY3) suffices for (AIY1). Thus the optimization may use linear coefficients independent of \(h\).

At a cut \(1\le j\le n\) use \(h_v=\mathbf1_{\{v\ge j\}}\), of variation one. Then
\[
              \sum_{e=[l,r]:\,l<j\le r}|b_e(d)|\le C V_p(d).     \tag{AIY4}
\]
For any set \(I\) of \(m\) distinct increment indices we have
\[
       \sum_{e=[l,r]:\,l<j\le r}\max_{i\in I}|b_{e,i}|
                         \le C D_p m^{1/p},
       \qquad D_p=\frac{2}{1-2^{1/2-1/p}},                       \tag{AIY5}
\]
interpreting an empty maximum as zero.

To prove (AIY5) put independent equiprobable signs at the indices in \(I\), and zeros elsewhere. Conditioning on all signs except one and using the triangle inequality gives \(\mathbb E|b_e(d)|\ge |b_{e,i}|\) for each \(i\in I\). We check \(\mathbb E V_p(d)\le D_p m^{1/p}\). Compress the zero increments and then pad by zeros to a power of two \(N<2m\) for \(m\ge1\). These operations preserve variation since repeated vertices can be inserted or deleted. For any disjoint test family decompose each consecutive set of increments into maximal dyadic subblocks. There are at most two blocks of each length in one interval, since a maximal block has its sibling outside or only partly inside the interval. By Minkowski over the lengths, the variation is at most
\[
   2^{1-1/p}\sum_{k=0}^{\log_2 N}
       \left(\sum_{B\ {\rm dyadic},\ |B|=2^k}
                          \left|\sum_{i\in B} d_i\right|^p\right)^{1/p}.
\]
At each length the blocks used are disjoint and the bound on the right is independent of the family. Each block sum has second moment at most \(2^k\). Taking expectations by Jensen gives at most \(2^{1-1/p}N^{1/p}\sum_{k\ge0}2^{k(1/2-1/p)}\). This proves the stated bound, and averaging (AIY4) proves (AIY5).

## 3. Nested intervals and the lower bound

Fix an integer \(B\ge16\) divisible by 16 and \(k\ge1\) with \(B^{k-1}\le n/8\). Put \(R_s=B^s\) for \(0\le s<k\), and \(J=\{i:n/4\le i\le 3n/4\}\) among the increment indices. We use \(|J|\ge n/3\) for \(n\ge8\). For \(i\in J\) and each interval \(e\), let \(m_{e,i}\) count the radii \(R_s\) such that exactly one endpoint of \(e\) has distance at most \(R_s\) from \(i\).

For the unit increment \(d=\mathbf e_i\), use the identity in (AIY3) with \(h_v=\mathbf1_{\{|v-i|\le R_s\}}\). Here \(h_0=0\) and \(h_i=1\). Taking absolute values and adding over \(s\) gives
\[
                     k\le\sum_e m_{e,i}|b_{e,i}| .               \tag{AIY6}
\]

**The cost of counting each separating interval once.** Give independent equiprobable signs to the \(k\) regions of vertices
\[
 |v-i|\le R_0,\qquad R_{s-1}<|v-i|\le R_s\quad(1\le s<k)
\]
and use zero outside. This \(h\) has at most \(2k\) changes between consecutive vertices, each interval change has modulus at most two, and thus \([h]_q\le2(2k)^{1/q}\). If \(m_{e,i}\ge1\), the endpoint values either come from different signs or consist of a sign and zero. In either case \(\mathbb E|\Delta_e h|=1\). Averaging (AIY3) at \(d=\mathbf e_i\) gives
\[
               \sum_{e:\,m_{e,i}\ge1}|b_{e,i}|
                                      \le2C(2k)^{1/q}.           \tag{AIY7}
\]

**The excess from repeated counts.** We prove
\[
  \frac1{|J|}\sum_{i\in J}\sum_e(m_{e,i}-1)_+ |b_{e,i}|
                 \le96 C D_p\, B^{1/p-1} k^{1/p}.                \tag{AIY8}
\]
For each \(i,e\) the separating radii are consecutive. Thus the excess counts the choices of \(0\le s<k-1\) for which one endpoint \(u\) is within \(R_s\) of \(i\) and the other endpoint \(v\) has \(|v-i|>B R_s\). The near endpoint \(u\) is unique for each such choice.

Fix **one** cut \(j\in\{1,\ldots,n\}\). For every \(0\le s<k-1\) and each orientation \(\sigma\in\{-1,1\}\) consider centers \(i\in J\) such that
\[
                 B R_s/4\le \sigma(j-i)< B R_s/2 .
\]
Keep the centers of one uniformly random residue class modulo \(4R_s\) for each choice of \(s,\sigma\). Let \(I_j\) be the union of all kept centers. The ranges of distances are disjoint over the scales. Each range on one side contains at most \(B/16\) kept centers because its length is \(B R_s/4\) and \(16\) divides \(B\). Thus \(|I_j|\le Bk\).

In this test count an excess occurrence \((i,e,s)\) if \(i\) was kept at \(s\) with \(\sigma\) the sign of \(v-i\). Then \(j\) lies strictly between \(u\) and \(v\), so \(e\) crosses the cut \(j\) in (AIY5). For each fixed \(e\), **at most two occurrences** are counted. Indeed for a given near endpoint \(u\),
\[
          (B/4-1)R_s\le |j-u|\le (B/2+1)R_s .
\]
These ranges are disjoint over the scales because \(B\ge16\). The orientation is the sign of \(j-u\). The centers kept for this scale and orientation have spacing at least \(4R_s\), and at most one is within \(R_s\) of \(u\). This gives the assertion by using both endpoints of \(e\).

Consequently the sum of \(|b_{e,i}|\) over occurrences counted at \(j\) is at most \(2 C D_p(Bk)^{1/p}\) by (AIY5). Conversely fix any excess occurrence. In the direction from \(i\) toward \(v\) there are exactly \(B R_s/4\) integer cuts with the prescribed distances, all in \(\{1,\ldots,n\}\) because they lie strictly between the endpoints. At each the probability of keeping \(i\) is \(1/(4R_s)\). Its expected multiplicity in the sum over all cuts is therefore \(B/16\). Taking expectations and adding over \(j\) proves
\[
    \frac B{16}\sum_{i\in J}\sum_e(m_{e,i}-1)_+ |b_{e,i}|
                                      \le 2n C D_p(Bk)^{1/p}.
\]
This proves (AIY8). All sums and expectations are finite.

Average (AIY6) over \(J\) and use (AIY7)–(AIY8) to get
\[
               k\le C\left(2(2k)^{1/q}
                        +96 D_p B^{1/p-1} k^{1/p}\right).         \tag{AIY9}
\]
If \(q\le p\), take \(B=16\) and \(k=1+\lfloor\log_B(n/8)\rfloor\). The right side is at most a constant times \(C k^{1/q}\), proving the first lower bound. If \(q>p\), set
\[
       \tau=\frac{1/p-1/q}{1-1/p}>0,\qquad
       B=16\lceil(\log n)^\tau\rceil,\qquad
       k=1+\lfloor\log_B(n/8)\rfloor .
\]
For large \(n\), \(k\asymp_{p,q}\log n/\log\log n\) and \(B^{1-1/p}\ge k^{1/p-1/q}\), since \(k\le\log n\). This proves the second lower bound. Only (AIY3) was needed for this argument.

## 4. Matching upper bound when \(p\le q<p/(p-1)\)

Put \(\alpha=1/p+1/q\in(1,2)\). Use an ordered subdivision with at most \(B\ge2\) children at every split and depth \(D=\lceil\log_B n\rceil\) for \(n\ge2\). Such a tree is obtained by padding to \(B^D\) leaves, then deleting the padding and suppressing unary nodes. At an interval \(I=[l,r]\) write \(d(I)=A_r-A_l\) and \(r(I)=r\). At its children \(I_a\),
\[
    \sum_a d(I_a) h_{r(I_a)}-d(I)h_r
                    =\sum_a d(I_a)(h_{r(I_a)}-h_r).              \tag{AIY10}
\]
Summing this formula gives (AIY3) with the initial term \(d([0,n])h_n\), an interval change since \(h_0=0\), and the right sides of (AIY10). A zero length interval is omitted. When several terms use the same interval in \(h\), add their coefficients. These are linear in \(d\). We bound the absolute sum before combining.

Normalize \(V_p(d)=[h]_q=1\), the other cases following by scaling or vanishing. At each node \(I\) let
\[
    t=[A|_I]_p^p+[h|_I]_q^q,\qquad
    t_a=[A|_{I_a}]_p^p+[h|_{I_a}]_q^q,\qquad
    u=t-\max_a t_a.
\]
The sum of the \(t_a\) is at most \(t\) by disjointness. Choose a maximizing child \(I_*\) only to estimate (AIY10). Its term is at most \(t^{1/p}u^{1/q}\). Indeed the \(q\)-th power of the \(h\) change from its right endpoint to \(r\) can be added to the two variation costs of that child and the total is at most \(t\). The other terms together cost at most
\(B^{1-1/p}u^{1/p}t^{1/q}\)
by Hölder on their \(d\) changes. This choice affects no coefficient in the formula.

For \(\Psi=t^\alpha-\sum_a t_a^\alpha\) and \(t>0\),
\[
   \Psi\ge t^\alpha\big(1-(1-u/t)^{\alpha-1}\big)
                            \ge(\alpha-1)u\,t^{\alpha-1}
\]
by the largest child bound and concavity. At \(t=0\) all terms vanish. For either \(v=p\) or \(v=q\), this gives
\[
  u^{1/v}t^{\alpha-1/v}
      \le(\alpha-1)^{-1/v}\Psi^{1/v}
                                      (t^\alpha)^{1-1/v}.
\]
Over all splits, the sum of \(\Psi\) telescopes to at most \(2^\alpha\). At any depth the intervals are disjoint, giving \(\sum t\le2\), hence \(\sum t^\alpha\le2^\alpha\) there. Hölder over the splits now bounds the cost in (AIY3) by
\[
  1+2^\alpha\left((\alpha-1)^{-1/q}D^{1-1/q}
          +(\alpha-1)^{-1/p}B^{1-1/p}D^{1-1/p}\right).           \tag{AIY11}
\]
For \(q=p\) choose \(B=2\). For \(q>p\) use \(\tau\) from §3 and
\(B=\max(2,\lceil(\log n/\log\log n)^\tau\rceil)\)
for large \(n\). Both \(D\) and \(B^{1/\tau}\) are comparable to \(\log n/\log\log n\), with constants depending on \(p,q\). The two exponents balance since
\((1+\tau)(1-1/p)=1-1/q\).
This proves the upper bounds of (AIY2).

## 5. Checks and scope

* As a check on the multiplicity in (AIY8), take \(n=2048, B=16, k=3, i=1024\) and \(e=[1024,1300]\). All three radii separate the endpoints. The two excess occurrences give respectively four and 64 allowed cuts, with retention probabilities \(1/4\) and \(1/64\), so both have expected multiplicity one. Both orientations can indeed occur at one cut. With the same radii, take \(j=1024,\ e=[884,1164],\ s=1\). For centers \(900,1148\), each near endpoint is at distance 16 and each far endpoint at distance \(264>256\). Both cut distances are \(124\in[64,128)\), so the two orientations can keep their respective centers simultaneously.
* At \(p=1\), the coefficients on \([0,i]\) given by \(d_i\) have cost at most one. At \(q=1\), the coefficients on \([j-1,j]\) given by \(\sum_{i\ge j}d_i\) have cost at most one by summation by parts. These cases explain the positive exponent assumptions in the lower bounds.
* A probability on finitely many formulas chosen independently of the input cannot improve the lower bound for expected absolute cost. Averaging their coefficients gives another holomorphic formula whose absolute cost is at most the expectation. All the intervals in the lower bound were available without a predetermined tree.
* The obstruction applies if one tries to prove the boundedness step of [R301 §§1–2](2026-12-27-r301-selection-in-a-variation-algebra-and-the-lifting-obstruction.md) by a universal formula (AIY1) and then to treat each interval separately. The signed Young bound itself remains valid. The path space here has growing complex dimension. Choosing holomorphic coefficients separately for specific functions on the bidisk is a different question. Also, the divided differences used in the actual telescope have a prescribed dependence on the increments, whereas \(h,d\) vary independently in (AIY1).

**First unproved step for the application.** For the \(z\)-frequency windows of [R296 §4](2026-12-27-r296-selecting-a-frequency-prefix-by-a-binary-subdivision.md), one still needs a full indexed character with the constraints of R301 §3, or another way to carry out the prefix selection and freezing. A specific next test is to handle only \(H_i=H_N(A_{i-1}/\beta,A_i/\beta)\) of R301 §2. Under failure of (BT2) these divided differences tend to zero in the full indexed quotient. One would need to deduce that \(\chi(\sum_i a_i H_i)\to0\) there using their special dependence on the prefixes and the bidisk hypotheses. The linear telescope would then give a contradiction for \(\beta\ne0\). The proof above supplies neither that implication nor a counterexample on bidisks. No claim about unrestricted division or strictness follows.
