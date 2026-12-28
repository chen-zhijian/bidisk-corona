# Localization at the distance to a graph, on the actual singular laws

26 December 2026. Endpoint and approximation. Assume \(S_z(m,\delta)\le1\).
Use the algebra \(A=A(\mathbb D^2)\), parent rows with
\(\delta\le |F|\le1\) on the closed bidisk and torus probabilities
\(\mu\) satisfying
\[
       \rho=D_F(\mu)=
           \sup_{\|G\|_\infty\le1,\ G\in A^m}
                       \left|\int FG\,d\mu\right|\longrightarrow0.
                                                               \tag{DL1}
\]
All rows, laws and graphs can move along the sequence.
This includes the laws of singular tests and (19). There is
**no moment hypothesis** on \(\mu\).

Take \(u=t(z)/w\) or \(u=wp(z)\) with any disk algebra contraction
\(t\) or \(p\), and put \(d=|1-u|\). In this note all positive
indices \(n,m,k\) used for scales run through the powers of two
starting at one. Write \(h(v)=\min(v,1/v)\) for \(v>0,\ h(0)=0\).

## 1. Claim

Suppose an array of algebra functions \(q_n\) satisfies
\[
  q_n\in w^{2n}A,\qquad w^{r_n}(1-q_n)=FJ_n,\quad
  0\le r_n\le C_*n,\quad
  {\rm dist}(q_n,[0,1])\le\epsilon,\quad
  \epsilon+\rho\sup_n\|J_n\|_\infty\to0 .                       \tag{DL2}
\]
Here \(C_*<\infty\) is fixed and the powers are integers.
We may choose such arrays with \(r_n=n\) and **any** fixed
larger multiple in the first condition, by (11) and (16)
of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
For each accuracy use the polynomial first and then (11)
with sufficiently small slack and the required fixed ratio,
factoring \(1-P(v)\) by \(1-v\). Its finite bound is uniform
in \(n\), so decrease the accuracy slowly as \(\rho\to0\).

We prove
\[
       \boxed{\quad \mu(d=0)+
             \int\sum_{n} h(nd)|1-q_n|\,d\mu\to0 .\quad}         \tag{DL3}
\]
In particular for every fixed \(M\) and any finite array of
columns \(H_n\) on the torus with
\(w^{Mn}H_n\in A^m,\ |H_n|\le h(nd)\), we have
\[
       \boxed{\quad
          \sup_{(H_n)}\sum_n\left|\int F H_n\,d\mu\right|
                            \longrightarrow0 .\quad}           \tag{DL4}
\]
Take \(M\) a nonnegative integer. The cost of negative powers
of \(w\) can vary from point to point through **all scales**.
To get (DL4) choose \(q_n\) with the larger delay if needed.
After inserting the \(q_n\), sum with arbitrary unimodular
coefficients, using \(\sum h(nd)\le C\) and (DL1).
The insertion error is bounded by (DL3).

## 2. The positive partition and its saturation

Let \(\Phi_k\) be the analytic polynomial with real constant
term and real part
\(|k^{-1}\sum_{j=0}^{k-1}v^j|^2\) on the unit circle.
Thus \(\Phi_1=1\). Write \(\theta_k=\Phi_k-\Phi_{2k}\).
On the circle its real part is
\(\frac12|k^{-1}\sum_{j=0}^{k-1}v^j|^2(1-\Re v^k)\).
Hence \(\theta_k=\psi_k/2\) in (AS4) of
[Angular sum](2026-12-26-angular-sum-on-any-analytic-graph.md).
On the closed disk we have
\[
 \begin{gathered}
    \Re\theta_k\ge0,\qquad |\theta_k(u)|\le C h(kd),\qquad
    \Re\theta_k(u)\ge c_\alpha>0
                      \quad(\alpha\le kd\le1/4),\\
           \sum_k\theta_k(u)=\mathbf1_{d>0},\qquad
           \sum_k|\theta_k(u)|\le C.                            \tag{DL5}
 \end{gathered}
\]
Indeed \(|\Phi_k(v)|\le C/(k|1-v|)\) by taking differences
of the tent coefficients, and \(\Phi_k(1)=1\).
Also \(\deg\theta_k\le2k-1\) and
\(\Re\theta_1(u)=(1-\Re u)/2\ge d^2/4\).

Fix any dyadic \(B\ge1\), and form
\[
                         Q=\sum_k\theta_k(u)q_{Bk}.
\]
Each partial sum is analytic since the negative powers in
\(u=t/w\) are canceled, and the sums are uniformly bounded
by (DL5). The pointwise sum suffices. Its real part is bounded
above by \(1+O(\epsilon)\), by replacing each \(q\) by its
nearest point \(q^+\) on \([0,1]\). The main assertion is
\[
                             \int(1-Q)\,d\mu=o(1).              \tag{DL6}
\]
This is an assertion about the integral of the complex sum.
It will imply the needed absolute estimates by positivity.

Use (AS1) with an inverse on the graph as in (AS7) to write,
up to arbitrarily small uniform error,
\[
        1=FU+\sum_n D_n,\qquad
        \|U\|_\infty\le C,\quad |D_n|\le C h(nd),\quad
        D_n\in w^{s_n} A,\qquad s_1=0,\ s_n=n\ (n\ge2).
                                                               \tag{DL7}
\]
The sum is finite and the initial index in (AS1) is renamed 1.
For \(u=wp\) use \(1=(1-B_2(u))+\sum_{2\le n<L}
(B_n(u)-B_{2n}(u))+B_L(u)\) from [Relative radial approximation](2026-12-26-relative-radial-approximation.md).
Here \(B_n(v)=n^{-1}\sum_{n\le j<2n}v^j\) for \(n\ge2\).
The last term is \(w^L\) times a contraction. For all sufficiently
large dyadic \(L\), depending on the individual row,
\(w^L=FV_L\) with a common bound, as proved in Section 1 of
[Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md)
by polynomial approximation and the individual inverse.
Absorb the terminal term in \(FU\). Thus (DL7) also holds
for this orientation.

Fix a large dyadic \(A_0\) and choose an integer
\(K>C_* B A_0+3\). Take an auxiliary array \(p_n'\) with
\[
    p_n'\in w^{Kn}A,\quad w^{s_n}(1-p_n')=F L_n,\quad
    {\rm dist}(p_n',[0,1])\le\epsilon',\qquad
           \epsilon'+\rho\sup_n\|L_n\|_\infty=o(1).
\]
This follows as for (DL2), using exponents \(0,K\) at \(1\).
Multiplying (DL7) by \(1-Q\) and inserting these factors yields
\[
          \int(1-Q)\,d\mu
                =\int\sum_n D_n p_n'(1-Q)\,d\mu+o(1).           \tag{DL8}
\]
Indeed \(\sum_n(D_n/w^{s_n})L_n\) has norm at most
\(C\sup\|L_n\|_\infty\) by the pointwise sum in (DL7).
For products by \(Q\) first use bounded partial sums, then
dominated convergence separately at each test. Let the uniform
error in (DL7) tend to zero along the sequence.

At \(d=0\) every \(D_n\) vanishes. Elsewhere expand \(1-Q\)
as \(\sum_k\theta_k(u)(1-q_{Bk})\). The absolute contribution
in (DL8) from \(k/n\notin[1/A_0,A_0]\) is bounded by
\(C(1+\log A_0)/A_0\), uniformly. In fact for each fixed
dyadic ratio \(a\ge1\),
\(\sum_n h(nd)h(and)\le C(1+\log a)/a\) by splitting at
\(nd=1/a,1\), and use the same bound for \(1/a\).

## 3. Products at comparable scales

For each of the finitely many remaining ratios \(k/n\),
write \(V_n=p_n'(1-q_{Bk})\) where the indicated \(k\) exists.
This is within \(C(\epsilon+\epsilon')\) of \([0,1]\).
For every dyadic \(C_0\ge1\), at \(n\ge C_0\),
\[
   \theta_{n/C_0}(u)V_n
     =F\,\theta_{n/C_0}(u)\,(p_n'/w^{r_{Bk}})J_{Bk}.
\]
The column on the right is analytic because
\(r_{Bk}\le C_*B A_0 n,\ \deg\theta_{n/C_0}<2n\).
The pointwise sum of its norms is at most \(C\sup\|J_j\|_\infty\)
on the torus by (DL5). Thus (DL1), arbitrary phases and
replacement by the nearest real numbers give
\[
       \int\sum_{n\ge C_0}
            \Re\theta_{n/C_0}(u)\,|V_n|\,d\mu=o(1).             \tag{DL9}
\]
For each fixed small index we can also use \(\theta_1\)
by the same divisibility. Consequently
\(\int\sum_n h(nd)|V_n|\,d\mu=o(1)\).
Indeed discard \(nd<\lambda\) and \(nd>L\) at total pointwise
cost \(C(\lambda+1/L)\). On the middle choose dyadic
\(C_0\ge4L\) and apply (DL9) and (DL5) with
\(\alpha=\lambda/C_0\). For \(n<C_0\) use \(d^2/4\) and
Cauchy–Schwarz. Take the sequence limit before shrinking
\(\lambda\) and increasing \(L\).

This proves that each comparable ratio contributes \(o(1)\)
to (DL8). Take the sequence limit at fixed \(B,A_0,K\)
and then \(A_0\to\infty\); the left side is independent of
\(A_0,K\). This proves (DL6).

## 4. Recovering the whole mass

Take real parts in (DL6). By (DL5) we obtain
\[
     \mu(d=0)+\int\sum_k\Re\theta_k(u)(1-q_{Bk}^+)\,d\mu=o(1)
\]
for **each** fixed dyadic \(B\). The same is true with
\(|1-q_{Bk}|\) since \(\sum|\theta_k|\le C\).
As after (DL9), on \(\lambda\le nd\le L,\ n\ge B\)
use \(B\ge4L,\ k=n/B\). For any remaining fixed \(n\)
use \(B=n,\ k=1\), and then discard both tails.
This proves (DL3), hence (DL4).

The result controls near-real filters in **physical mass**
on the given laws. It does not yet produce a bounded column
on a general test with small error. The endpoint hypothesis
is essential to this proof of the filters, and no contradiction
to \(S_z=1\) under failure has been obtained.

