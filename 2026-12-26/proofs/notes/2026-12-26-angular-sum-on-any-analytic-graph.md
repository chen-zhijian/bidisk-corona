# Summing all scales on an arbitrary analytic graph

26 December 2026. Approximation and endpoint. The decomposition
in Section 1 and the positive masks in Section 2 are unconditional.
The main theorem in Section 3 assumes \(S_z(m,\delta)\le1\).
It keeps the original bidisk gap and row length. Let
\(A=A(\mathbb D^2)\), and let \(a\) run over the entire
disk algebra unit ball with **no** restrictions on degree,
number of zeros, inner factors or size of derivatives. Put
\[
       t=a(z),\qquad I_a=\overline{(w-t)A},\qquad
       \mathcal P_a=\{\nu\text{ a torus probability}:
                           \int (w-t)A\,d\nu=0\}.
\]
The bar is uniform closure. The ideal consists exactly of the
algebra functions vanishing on \(w=t\). Indeed subtract the
trace from each polynomial approximant. We prove a common
quadratic approximation by **one algebra column** solving the
graph equation and controlled in the uniform norm. The proof
applies to all measures in \(\mathcal P_a\) at once.

## 1. An angular decomposition with a delay on one side only

For \(\|H\|_\infty\le1\) write
\(D=H(z,w)-H(z,t)\). First suppose \(H\) is polynomial in
\(w\) with arbitrary disk algebra coefficients in \(z\).
There is a finite decomposition
\[
 \begin{split}
        D&=D_0+\sum_{n=2,4,8,\ldots} D_n,\qquad
        D_n\in I_a\cap w^n A,\qquad D_0\in I_a,\\
        |D_0|&\le C d,\qquad
        |D_n|\le C\min\{n d,(n d)^{-1}\},
        \quad d=|w-t|,\quad |z|=|w|=1 .                       \tag{AS1}
 \end{split}
\]
Use zero for the minimum when \(d=0\). All constants are
absolute. In particular \(\sum_{n\ge0}|D_n|\) on the torus
has a common bound, regardless of the number of scales.

Use the de la Vallée Poussin means \(V_M\) in \(w\) with
multipliers \(2(1-|j|/(2M))_+-(1-|j|/M)_+\).
They have norm at most three, preserve through \(M\), and
vanish at \(2M\) and above. Write
\[
       H=V_8 H+\sum_{n=1,2,4,\ldots} P_n,\qquad
          P_n=(V_{16n}-V_{8n})H .
\]
Each block has norm at most six and \(w\)-degrees strictly
between \(8n\) and \(32n\). Suppress \(z\) in arguments.
Set
\[
  B_1(v)=1,\qquad B_n(v)=n^{-1}\sum_{j=n}^{2n-1}v^j
      \quad(n=2,4,\ldots),\qquad
  \phi_n=B_n-B_{2n},\qquad L_n=H-V_{16n}H .
\]
The omission of the powers below \(n\) in the long averages
is important. For each \(n\) consider
\[
 \begin{split}
    R_n &= B_n(t/w) P_n(w)-B_n(w/t)P_n(t),\\
    J_n &= \phi_n(t/w)L_n(w)-\phi_n(w/t)L_n(t) .                \tag{AS2}
 \end{split}
\]
All formulas are expanded after canceling negative exponents,
including at \(t=0\). The \(t/w\) terms have a factor \(w^n\)
because \(P_n\) starts above \(8n\), \(L_n\) above \(16n\)
and the mask degrees are less than \(4n\). The \(w/t\)
terms also have the factor \(w^n\) for \(n\ge2\) by the
chosen starting exponents. The same large gaps in degree
allow all negative powers of \(t\) to cancel. Each difference
in (AS2) vanishes on the graph, also at \(w=t=0\).

Put \(D_n=R_n+J_n\) for \(n\ge2\), and take for \(D_0\)
the trace difference of \(V_8 H\) plus \(R_1+J_1\).
For a block \(P_m\), the sum of the masks \(\phi_n\) for
\(n<m\) is \(1-B_m\), and \(L_n=\sum_{m>n}P_m\).
This proves the identity in (AS1).

Here are details for the bounds when \(t\) need not be
unimodular. Fix \(z\) and denote by \(P\) either \(P_n\)
or \(L_n\). It is divisible by \(w^{8n}\), with the quotient
bounded by six. Hence the \(w/t\) terms are bounded even
for \(|t|<1\), using \(|P(t)|\le6|t|^{8n}\) and
\(\deg B_{2n}<4n\). For \(n\ge2\), the geometric sum formula
gives bounds \(C/(n d)\) for every term on the torus, using
\(|1-t/w|=d,\ |1-w/t|=d/|t|\), with the extra powers of
\(t\) absorbing possible growth. The bounds at \(t=0\)
follow by continuity.

For \(n d\le1/8\) we have \(|t|\ge1-1/(8n)\). Each of the
averages evaluated at \(t/w\) or \(w/t\) differs from one
by at most \(C n d\), by telescoping each power. Thus both
terms with \(\phi_n\) are small, **without** differentiating
\(L_n\). For the two terms in \(R_n\) also use
\(|P_n(w)-P_n(t)|\le C n d\), by Bernstein's inequality
and integration on the segment. The bounded estimates suffice
between \(1/8\) and 1. The same argument for \(n=1\), with
the degree bound for \(V_8 H\), gives the estimate on \(D_0\).
This completes (AS1).

For an arbitrary \(H\in A\) take a Fejér approximation in
\(w\) at an order allowed to depend on \(H\) and the desired
accuracy. Its norm is at most one and the trace differences
approximate \(D\) uniformly. Thus (AS1) is available to
arbitrary uniform accuracy with unchanged constants.

## 2. A positive estimate from the graph moments

Suppose \(q_n\in w^n A\) for the positive dyadic indices
of (AS1), and \(q_0\in w A\) for the initial term. Assume
all the values of the \(q_n\) are at distance at most
\(\epsilon\) from \([0,1]\). Then uniformly,
\[
      \lim_{\epsilon\downarrow0}
        \ \sup_{\nu\in\mathcal P_a}
        \int\sum_{n\ge0}|D_n q_n|\,d\nu=0 .                    \tag{AS3}
\]
The limit is uniform also over \(a,H\), the number of terms
and all the permitted choices of \(q_n\). The sum in (AS3)
is **inside** the integral.

For a positive integer \(k\) use the analytic polynomial
\(\psi_k\) whose constant term is real and whose real part on
the circle is
\[
    f_k(e^{i\theta})=
      |k^{-1}\textstyle\sum_{j=0}^{k-1} e^{ij\theta}|^2
                      (1-\cos(k\theta)).
\]
It has degree at most \(2k-1\), \(\psi_k(1)=0\) by evenness,
and \(\Re\psi_k\ge0\) on the closed disk. For \(|v|\le1\)
write \(d=|1-v|\). We use
\[
 \begin{gathered}
 |\psi_k(v)|\le C\min\{k d,(k d)^{-1}\},\\
      \Re\psi_k(v)\ge c(\alpha)>0
          \quad\text{if }0<\alpha\le k d\le 1/4.               \tag{AS4}
 \end{gathered}
\]
Indeed the full Fourier coefficients are the tent
\(k^{-1}(1-|j|/k)_+\) minus the average of its two translates
by \(k,-k\). The analytic coefficients keep the constant
and double the positive ones. They have bounded absolute sum
and total variation \(O(1/k)\), including endpoint jumps to
zero. Summing the powers after subtracting the value at 1
or multiplying by \(1-v\) proves the upper bound.

For the lower bound the boundary formula is bounded below
by a positive constant depending on \(\alpha\) on
\(\alpha/4\le k|\theta|\le2\), by the sine formula.
Write \(v=r e^{i\gamma}\), \(-\pi\le\gamma\le\pi\).
If \(1-r\ge\alpha/(4k)\), the arc \(1\le k\theta\le2\)
has Poisson mass bounded below depending only on \(\alpha\),
since \(|v-1|\le1/(4k)\). Otherwise
\(3\alpha/4\le k|\gamma|\le\pi/4\) by the chord estimates.
Use the arc \(|\theta-\gamma|\le\alpha/(4k)\), which has
Poisson mass bounded below by an absolute constant, or
use the point itself for \(r=1\). This proves (AS4).

On the torus take \(v=t/w\), so \(d=|w-t|\).
For \(2k-1\le n\), or \(k=1,n=0\), we have
\[
            q_n\psi_k(t/w)\in (w-t)A,\qquad
                 \int q_n\psi_k(t/w)\,d\nu=0 .                  \tag{AS5}
\]
Indeed the negative powers are canceled by the available
\(w\)-power and \(\psi_k(1)=0\). Put \(q_n^+\) equal
pointwise to the nearest number in \([0,1]\). Consequently
\[
       \int q_n^+\Re\psi_k(t/w)\,d\nu
                    \le\epsilon\int|\psi_k(t/w)|\,d\nu.
\]

Fix \(0<\lambda<1<L\), and take a dyadic integer \(B\ge4L\).
For the indices \(n\ge B\) use \(k=n/B\). The absolute
values of these masks have bounded **pointwise sum** by
(AS4) and geometric summation. On
\(\lambda\le n d\le L\) the lower bound there applies
with \(\alpha=\lambda/B\). Thus the sum of the integrals
of \(q_n^+\) on the respective middle regions is
\(O_{\lambda,B}(\epsilon)\). Outside them the sum of
the pointwise bounds in (AS1) is \(O(\lambda+1/L)\).
For the finitely many remaining indices use
\(\psi_1(v)=1-v,\ \Re(1-v)\ge d^2/2\);
by Cauchy-Schwarz their contribution is \(O_B(\sqrt\epsilon)\).
Replacing \(q_n^+\) by \(|q_n|\) costs \(O(\epsilon)\)
in total by (AS1). First send \(\epsilon\) to zero and
then \(\lambda\) to zero and \(L\) to infinity. This proves
(AS3) without multiplying a small error by the number
of dyadic scales.

## 3. Common quadratic approximation and the uniform coefficient

Assume \(S_z\le1\). Use symmetry and (11), (16) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
For the parents \(\delta\le|F|\le1\), every \(\epsilon>0\)
permits all the choices in (AS3) with
\[
   1-q_0=F G_0,\qquad w^n(1-q_n)=F G_n,\qquad
          \sup_n\|G_n\|_\infty\le C_\epsilon .                  \tag{AS6}
\]
For \(n\ge2\) use (11) with \(D=2n\), and for the initial
term with \(n=0,D=1\). Compose the residual factor \(w^n H\)
(or \(w H\) initially) with the polynomial of (16) and
factor \(1-p(u)\) by \(1-u\). Choose the polynomial first
and then the slack in the power estimate. The constant is
independent of all exponents.

The following holds for every \(\tau>0\), with a common
budget \(K_\tau\) depending only on \(\tau,m,\delta\):
\[
 \boxed{\quad
 \begin{gathered}
   \forall F,a,\quad \exists J\in A^{m\times1},\quad
       \|J\|_\infty\le K_\tau,\quad F(z,t)J(z,t)=1,\\
   \sup_{\nu\in\mathcal P_a}\|1-FJ\|_{L^2(\nu)}\le\tau .
 \end{gathered}\quad}                                          \tag{AS7}
\]
In fact for **any** \(D\in I_a\) of uniform norm at most one
we can approximate \(D\) by \(F Y\in I_a\) in this common
quadratic norm with uniform budget on \(Y\). Indeed take
\(H=D\) in (AS1), using uniform approximation first if needed.
Set
\[
         Y=D_0 G_0+\sum_{n\ge2}(D_n/w^n)G_n .
\]
These are analytic terms, and on the torus
\(\|Y\|_\infty\le C C_\epsilon\) by (AS1), (AS6).
Moreover \(F Y=\sum D_n(1-q_n)\in I_a\).
The remaining sum \(\sum D_n q_n\) has uniform bound \(2C\)
for small \(\epsilon\), and arbitrarily small first norm in
every permitted law by (AS3). Hence its second norm is
arbitrarily small, uniformly, with the initial approximation
error added only once.

For (AS7) take a disk algebra inverse \(J_0(z)\) of \(F(z,t)\)
of norm bounded in terms of \(m,\delta\), using the disk
corona theorem and dilation. Apply the preceding assertion
to \(D=1-FJ_0\) after dividing by its common bound, then
add the rescaled correction to \(J_0\). This proves (AS7).

For the pairs \((F,I_a)\) with all analytic graphs, (GR3) of
[Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md)
therefore yields the uniform coefficient
\[
   \lim_{K\to\infty}\sup_{F,a}
       \inf_{\|J\|_\infty\le K,\ 1-FJ\in I_a}
                 \|1-FJ\|_\infty=S_z.                          \tag{AS8}
\]
If there is a uniform inverse this is zero. Under failure
the assumption implies \(S_z=1\). Then (AS7) gives vanishing
quadratic coefficient and (GR3) gives one in (AS8).
This includes \(w=z^h\) at all exponents, removing the
single-phase gap of (PG5) for that graph. No assumption
that \(z^h\) has a bounded lift is needed here.

The assertion is conditional on the non-strict endpoint.
It does not imply a residual strictly below one. The measure
must satisfy the graph moment relations for this proof of
the summed estimate. An arbitrary law in the test (19) is
not known to satisfy them.

## 4. Checks on the finite operations

Tested the coefficient formulas (AS1)–(AS2) for random scalar
polynomials of degrees 2, 17, 32, 33, 63, 127, 260 and 520 and
five values of \(|t|\) including 0, \(10^{-26}\), 0.4, 0.9999
and 1. In all 40 cases the coefficient reconstruction error in
Euclidean norm was below \(2\cdot10^{-15}\), and the norm of
the prohibited low coefficients and the error in the trace
at \(t\) were below the same tolerance. For the 13 dyadic
masks \(1\le k\le4096\), on a 5001-point circle grid and five
interior points their real parts were nonnegative within
\(10^{-10}\) and the maximal sum of absolute values was
less than 3.60. The estimates in the proof use no numerical
bound on the sums.
