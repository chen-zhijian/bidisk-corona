# Uniform corona bounds for variation near finitely many moving graphs

26 December 2026. Research proof. Uses (V1), (V4) from
2026-12-26-frequency-variation.md and (W1) from
2026-12-26-moving-products.md, hence (11) in the live supplement.
The input from one-variable corona is only for rows of fixed length.
No hypothesis on \(B_z\), strictness or failure is made.

## 1. Statement

Write \(\mathcal A=A(\mathbb D^2)\). Let \(F\in\mathcal A^{1\times m}\)
satisfy \(\delta\le |F|\le1\) on the closed bidisk. Let \(q_h(w)\)
and \(p_l(w)\) be two finite lists of disk algebra functions bounded
by one, with total length at most \(b\). Lists can be empty and may
vary with the row. Put
\[
 d(z,w)=\min\big(\{1\}\cup\{|z-q_h(w)|\}_h
                         \cup\{|1-zp_l(w)|\}_l\big).
\]
Suppose that for a common \(A<\infty\),
\[
                 d(z,w)|\partial_z F(z,w)|\le A                 \tag{Q1}
\]
in the open bidisk. Then there is an exact inverse of norm at most
\(C(\delta,m,b,A)\) in the bidisk algebra. There is no graph
separation assumption and no degree bound on the functions of \(w\).

One may adjoin \(q_0=0\) to ensure a nonempty first list. This only
weakens (Q1), and does not change \(d\) on the torus. The estimates
below allow that extra list entry. On the torus \(z\mapsto d(z,w)\)
changes by at most the distance moved, also when comparing to points
inside the disk at the same \(w\). By limits in \(w\), (Q1) holds
for interior \(z\) and boundary \(w\). Consequently, on the torus
with \(d=d(z,w)>0\),
\[
 |F(z,w)-F(e^{-1/L}z,w)|\le C_A\min(1,1/(Ld)),\qquad L\ge1.      \tag{Q2}
\]
Integrate on the radial segment when \(Ld\ge2\), and otherwise
use the uniform bound. The same argument on straight chords yields
\(|F(z,w)-F(\zeta,w)|\le C_A\min(1,|z-\zeta|/d)\) on the circle,
using \(|z-\zeta|<d/2\) for the integration case.

## 2. Smooth partial rows

Take the rows \(P_i\) from (V4), \(i\ge0,\ P_{-1}=F(0,w)\).
For \(N_0=1,\ N_i=\max(1,\lfloor c\,2^{i-1}\rfloor)\) for \(i\ge1\)
with \(c=c_\delta\) as there, we have \(N_i\asymp_\delta 2^i\),
\(N_i\) nondecreasing, \(\deg_z P_i\le C_\delta N_i\), and
\[
       \Delta P_i=P_i-P_{i-1}\in z^{N_i}\mathcal A^{1\times m},
       \qquad F-P_{i-1}\in z^{N_i}\mathcal A^{1\times m}.
\]
The uniform bounds \(3\delta/4\le |P_i|\le 2\) hold on the bidisk.
On the torus (Q1) also gives
\[
 |F-P_i|\le C\min(1,1/(N_i d)),\qquad
 |\Delta P_i|\le C\min(1,1/(N_i d)).                             \tag{Q3}
\]
Indeed extend the cutoff in (V4) evenly to the line. This is smooth
since it is constant near zero. Its periodic convolution kernel is
bounded by \(C 2^i(1+2^i|\theta|)^{-3}\) for \(|\theta|\le\pi\),
by three discrete differences and the trivial bound. It has integral
one and absolute first moment \(\le C2^{-i}\). Apply the chord
estimate and then subtract. The first step uses boundedness and
\(N_0=1,\ d\le1\). At \(d=0\) only the constant bound in (Q3) is used.
Also \(P_i\to F\) uniformly for each individual row.

## 3. Coherent inverses on one graph and lifting their increments

Fix one \(q=q_h\). Put \(D_i(w)=P_i(q(w),w)\) for \(i\ge-1\)
and \(D(w)=F(q(w),w)\). Choose uniformly bounded disk algebra inverses
\(Y\) for \(D\) and \(Z_i\) for \(D_i\). The disk theorem supplies
these by dilation and a small residual correction. Set
\[
             Y_i=Y+Z_i(1-D_iY),\qquad i\ge-1.
\]
Then \(D_iY_i=1\) and the \(Y_i\) are uniformly bounded. Moreover
there exist disk algebra columns \(v_i\) with
\[
                Y_i-Y_{i-1}=q^{N_i}v_i,\qquad \|v_i\|_\infty\le C
                       \quad(i\ge0).                            \tag{Q4}
\]
Indeed both terms \(Y_i-Y,\ Y_{i-1}-Y\) have this factor, with
bounded quotients, since \(1-D_j Y=(D-D_j)Y\) and
\((F-P_j)/z^{N_i}\) has norm at most three for \(j=i-1,i\).
Use its pullback to the graph, even at zeros of \(q\).

For \(N\ge1,\ a=\lceil N/2\rceil\), put
\[
       K_N(z,q)=\frac1{N-a+1}\sum_{l=a}^N z^l q^{N-l}.
\]
It is bounded by one, has value \(q^N\) at \(z=q\), and satisfies
\[
 |K_N(z,q)|\le\min(1,4/(N|z-q|)),\qquad
 |K_N(z,q)-q^N|\le N|z-q|
 \quad (|z|,|q|\le1).
\]
Multiply by \(z-q\) for the first estimate and telescope the powers
for the second. Define
\[
  G_{-1}^h=Y_{-1},\qquad
  G_i^h=Y_{-1}+\sum_{j=0}^i K_{N_j}(z,q(w))v_j(w).
\]
These columns have degree \(O_\delta(N_i)\) in \(z\) and satisfy
\(G_i^h(q(w),w)=Y_i(w)\). They are bounded independently of \(i\)
on the **entire** bidisk. For \(u=|z-q(w)|\), replace \(K_{N_j}\)
by \(q^{N_j}\) on the initial segment \(N_j u\le1\).
The error is bounded by \(C\sum_{N_j u\le1}N_j u\le C'\), and the
replaced terms telescope by (Q4) with \(Y_{-1}\) to a single bounded
column. The remainder costs at most
\(C\sum_{N_j u>1}(N_j u)^{-1}\le C'\). If \(u=0\) use (Q4) alone.
The dyadic comparisons include the bounded number of initial repeated
scales. Thus
\[
 \|\Delta G_i^h(z,w)\|\le C\min(1,1/(N_i d)),\qquad
                \Delta G_i^h\in z^{\lceil N_i/2\rceil}\mathcal A^m
                                                                    \tag{Q5}
\]
on the torus for the estimate. The lift of the *differences*, with
a common terminal inverse in (Q4), is essential to this construction.

## 4. Simultaneous zeros and the final residual

Write
\[
 R_i^h=1-P_i G_i^h,\qquad R_i=\prod_h R_i^h,\qquad
                 1-R_i=P_i U_i .
\]
Here \(U_i=\sum_h G_i^h\prod_{h'<h}R_i^{h'}\) in any fixed
ordering. All these functions are uniformly bounded, and
\(R_{-1}=0\). Each \(R_i\) vanishes on every graph, without a
division by the distance between two graphs. In particular
\[
 |R_i(z,w)|\le C N_i |z-q_h(w)|
\]
for every \(h\) by the degree bound and Bernstein's inequality in
\(z\), also on the chord ending at the graph. Moreover
\(\Delta R_i\) is divisible by \(z^{\lceil N_i/2\rceil}\) and
\(|\Delta R_i|\le C\min(1,1/(N_i d))\) by (Q3), (Q5).

For the second list put
\[
 \psi_N(t)=t^N/(1+N(1-t)),\qquad
 B_i=\prod_l(1-\psi_{N_i}(zp_l(w))),\qquad S_i=B_i R_i\quad(i\ge0),
 \qquad S_{-1}=0 .
\]
An empty product is one. Since \(|\psi_N|\le\min(1,1/(N|1-t|))\)
and \(|1-\psi_N|\le2N|1-t|\), the bounded functions \(S_i\) satisfy
\[
 \begin{split}
 a_i&=S_i-S_{i-1}\in z^{n_i}\mathcal A,\qquad
                n_i=\max(1,\lfloor N_i/4\rfloor),\\
 |a_i|&\le C\min(N_i d,1/(N_i d))\quad\text{on }\mathbb T^2 .
                                                                    \tag{Q6}
 \end{split}
\]
At \(d=0\) the bound means zero. For the first bound, the increments
of \(R_i\) have the stated divisibility and \(B_i-B_{i-1}\) is
divisible by \(z^{N_{i-1}}\), where \(N_{i-1}\ge n_i\).
Use \(R_{-1}=0\) separately at \(i=0\).
For the estimate near a graph, use the smallness of \(R_i\) for
the first list or \(B_i\) for the second, and also for the preceding
step. Away from all graphs use the bound on \(\Delta R_i\) and
\(|1-B_j|\le C/(N_j d)\) for \(j=i-1,i\). This proves (Q6).

To conclude, \(\sum_{i\ge0}|a_i|\le C\) pointwise. By (Q2), (Q6)
and \(n_i\asymp_\delta N_i\),
\[
  \sup_{\mathbb T^2}\sum_{i\ge0}|a_i|
            |F(z,w)-F(e^{-1/(k n_i)}z,w)|
                \le C\,\frac{1+\log k}{k},\qquad k\ge2.          \tag{Q7}
\]
Split at \(N_i d=1/k,1\), summing geometric tails and at most
\(C_\delta(1+\log k)\) middle terms of size \(O(1/k)\).
Take a **finite** terminal \(J\). The identity
\[
       1=P_J U_J+\sum_{i=0}^J a_i+T_J,\qquad
                       T_J=(1-B_J)R_J\in z^{N_J}\mathcal A       \tag{Q8}
\]
holds with \(\|T_J\|_\infty\le C\).
Choose \(k\) common to all rows so that (W1) for \(p=1\)
and (Q7) gives total error below \(1/8\) in dividing the finite sum.
The terminal factor contributes at most
\(C\|F-F(e^{-1/(kN_J)}z,w)\|_\infty\) to the error by (W1), and
replacing \(P_J U_J\) by \(F U_J\) costs \(\le C\|P_J-F\|_\infty\).
Choose \(J\) sufficiently large for this particular row to make
both of these below \(1/8\). The column norm is bounded independently
of \(J\) by (W1), (Q6) and the bound for \(U_J\). Division by the
resulting pairing gives the asserted exact inverse.

The graph argument uses finitely many bounded disk inverses per level
and a product over the graph list. Its constants have not been shown
uniform in the number of graphs. General data need not satisfy (Q1).
This does not settle the general endpoint or the bidisk problem.
