# Entropy factorization of the unrestricted weights

26 December 2026. Endpoint and approximation. All statements
in Sections 1–4 are unconditional. Use normalized Haar measure
\(m_2\) on the two-torus and \(m_1\) on the circle, and the
notation of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
In particular \(A=A(\mathbb D^2)\), the parent has fixed
length and \(\delta\le |F|\le1\) on the entire closed bidisk,
and \(b_K(F,\lambda)\) is the second norm error for 1 with
column budget \(K\) in the same law.

Use the following two classes of strictly positive trigonometric
polynomial densities of mean one:
\[
 \mathscr P=\{p:p\,dm_2\in\mathcal P_z\},\qquad
 \mathscr Q=\{q:q=1+\Re(zG),\ G\text{ an analytic polynomial}\}.
\]
The nonconstant Fourier supports allowed in these classes are
complementary. For every pair the product \(pq\) still has
mean one. Equivalently, every translate of one factor has
integral one against every translate of the other.

## 1. Worst error at a fixed budget

For **every fixed** \(F\) and \(0<K<\infty\),
\[
       \boxed{\qquad
       \sup_{\lambda\ {\rm probability}} b_K(F,\lambda)
           =\sup_{p\in\mathscr P,\ q\in\mathscr Q}
                                     b_K(F,pq\,dm_2).
             \qquad}                                            \tag{EF1}
\]
All probabilities on the distinguished boundary occur on the
left. The same assertion holds with the point moment in place
of the slice moment and \(zG\) replaced by any analytic
polynomial with value zero at the origin. It holds also with
the product moment and \(zwG\) instead of \(zG\).
The right side needs no upper bound on either degree. The
suprema at a given budget, including the one over the parents,
can be tested on the curves in Theorem 1 with inherited
density \(pq\). One may demand that \(p,q,pq\) all satisfy
the degree and size envelopes of that theorem for any one
divergent envelope. Only \(p\) is required to have the chosen
moments.

It follows that uniform full corona division for this length
and gap is equivalent to **one** \(K<\infty\) with
\(\sup_{F,p,q} b_K(F,pq\,dm_2)<1\). Indeed for all probabilities
the same bound, with a little slack and a small penalty on the
quadratic cost, gives one pointwise estimate by finite-cover
convex minimax as in [Local budgets](2026-12-26-local-laurent-budgets-on-the-semigroup.md),
Section 2. The penalty bounds the column and the strict error
gives a uniform inverse. The converse follows by direct use
of a uniform inverse. In particular the additional factor
\(q\) measures one difference between (3) and full inversion.
Testing only \(q=1\) at all tolerances gives \(B_z=0\).

## 2. Approximating any positive density

Let \(d\lambda=a\,dm_2\), \(a\) strictly positive and
continuous, \(\int a=1\). Let \(V_j\) be the real parts
of polynomials in \(z A\) of degrees at most \(j\) in each
variable. Maximize
\[
                  L(q)=\int\log q\,d\lambda
                    \quad (q\ge0,\ q-1\in V_j).
\]
The feasible set is compact since the Fourier coefficients
are bounded by the mean one, and the objective is upper
semicontinuous by truncating the logarithm from below.
There is a unique maximizer \(q_j\), by strict concavity.
It is strictly positive. Indeed a zero would give
\(\int 1/q_j\,d\lambda=\infty\), since at the minimum
\(q_j\) is bounded above by a constant times the square of
the distance, and the real dimension is two. The right
derivative toward 1 is then positive infinite by Fatou
applied to the difference quotients, bounded below by
\(\log(1-t)/t\) for a fraction \(0<t<1/2\). The optimum
is finite since 1 is feasible. Stationarity gives
\[
     d\nu_j=d\lambda/q_j,\qquad
        \int v\,d\nu_j=0\quad(v\in V_j),\qquad \nu_j(\mathbb T^2)=1.
                                                               \tag{EF2}
\]
The mass follows by taking \(v=q_j-1\).
Write \(L_j=L(q_j)\); these values increase from at least
zero and are bounded by \(\int a\log a\,dm_2\) by Jensen
on \(q_j/a\). Let \(L_\infty\) be their limit. Any weak
cluster point \(\nu\) of \(\nu_j\) belongs to \(\mathcal P_z\)
by the moments. At every \(k\le j\), \(q_k\nu_j\) is a
probability and
\[
       \int\log\frac{d\lambda}{d(q_k\nu_j)}\,d\lambda=L_j-L_k .
\]
For two probability densities \(f,g\) the integral of
\((\sqrt f-\sqrt g)^2\) is bounded by \(\int f\log(f/g)\)
by \(-\log t\ge1-t\) on \(t=\sqrt{g/f}\). Hence their
full variation norm difference is at most twice the square
root of this entropy by Cauchy–Schwarz. Take the subsequence
limit at fixed \(k\), using lower semicontinuity of the
variation norm:
\[
              \|\lambda-q_k\nu\|_{\rm TV}
                          \le 2\sqrt{L_\infty-L_k}.              \tag{EF3}
\]
The **same** law \(\nu\) works for all \(k\). In particular
\(\nu\) dominates \(\lambda\) in the sense of absolute
continuity. Also \(q_k\) converges in \(L^1(\nu)\) to
\(d\lambda/d\nu\). This proves uniqueness of the absolutely
continuous part of any weak limit once this derivative is
identified by the common sequence \(q_k\) almost everywhere
for \(m_2\). No uniqueness of a possible singular remainder
is needed.

For fixed \(k\) smooth \(\nu\) by a product Fejér kernel and
add a vanishing Haar mixture to get \(p\in\mathscr P\).
The smoothed measures \(q_k p\,dm_2\) have limiting distance
from \(\lambda\) at most the right side of (EF3). Indeed
multiplying by fixed \(q_k\) commutes with smoothing up to
\(o(1)\) in variation by uniform continuity, convolution
contracts variation, and smoothing \(\lambda\) converges in
variation. Thus we have sequences \(p_k\in\mathscr P\),
\(q_k\in\mathscr Q\) with
\[
                      p_k q_k\longrightarrow a
                             \quad\text{in }L^1(m_2).            \tag{EF4}
\]
The argument with the two other moment ideals in Section 1
is identical since their polynomials are dense and have
mean zero. A convergence rate independent of \(a\) has not
been proved.

## 3. The fixed-budget passage

For arbitrary probability \(\lambda\) one first reduces to
strictly positive continuous densities by the rotation
argument in the proof of Theorem 1. Rotating the competitors
back, averaging, and using uniform continuity of the fixed
row gives \(b_K(F,\lambda)\le b_K(F,\lambda_{\rm smooth})+o(1)\).
We give the next step separately since variation convergence
of the weights alone need not bound the competing columns in
a common Hardy space.

Fix \(0<\eta<1\) and use the approximants of (EF4). Take
\[
        b_k=((1-\eta)p_k+\eta)((1-\eta)q_k+\eta).
\]
These are products of the required form,
\(b_k\ge\eta^2,\ b_k\ge(1-\eta)^2p_kq_k\).
If the right side of (EF1) is \(B\), take columns \(G_k\)
of quadratic budget \(K\) and error at most \(B+1/k\) for
these laws. They are bounded in ordinary \(H^2(m_2)^m\)
by \(K/\eta\); take a weakly convergent subsequence with
limit \(G\) in this space. Set \(r_k=\min(a,p_kq_k)\).
Multiplication by \(\sqrt{r_k}\) converges strongly on
\(L^2(m_2)\) to multiplication by \(\sqrt a\) by (EF4)
and boundedness by \(\sqrt{\|a\|_\infty}\), first testing
on bounded functions. Therefore weak lower semicontinuity
of norms gives
\[
          \|G\|_\lambda\le K/(1-\eta),\qquad
                       \|1-FG\|_\lambda\le B/(1-\eta).
\]
Indeed apply the strong convergence to the **test** vectors
in the dual pairings with the bounded weakly convergent
columns and residuals. Use \((1-\eta)G\), whose error
is at most \(B+\eta\). Polynomials are dense here since
\(a\) is bounded above and below, with a final rescaling
for the budget if needed. Send \(\eta\downarrow0\).
This proves (EF1), including its fixed-budget order of
quantifiers. For the curve assertion apply Theorem 1 to
each fixed polynomial product, using its transfer proof
without a moment assumption. All three envelope requirements
then hold eventually.

## 4. Exact splitting on a semigroup curve

Take \(N\ge2,\ \Gamma=\langle N,N+1\rangle,\ C=N+\Gamma\);
write \(z=t^N,\ w=t^{N+1}\). The slice constraint on a
circle density is that its Fourier coefficients on \(C\)
vanish. The largest positive integer outside \(C\) is
\(N^2-1\), since the smallest member of \(\Gamma\) in
residue \(j\) modulo \(N\) is \(j(N+1)\) for \(0\le j<N\).
Hence even a general circle probability with this moment
condition has a trigonometric polynomial density.

For **any** strictly positive continuous circle density
\(a\) of mean one there is a unique splitting
\[
        a=pq,\qquad \widehat p|_C=0,\qquad
        {\rm supp}\,\widehat q\subseteq\{0\}\cup C\cup(-C),
                    \qquad \int p=\int q=1                     \tag{EF5}
\]
into strictly positive continuous factors. Maximize
\(\int a\log p\,dm_1\) over nonnegative normalized \(p\)
with the slice moments. These are polynomials of degree
at most \(N^2-1\). The argument of Section 2 in real
dimension one gives a unique strictly positive maximizer.
Stationarity in the **complementary** frequencies and
in direction \(p-1\) gives the requirements on \(q=a/p\).
Conversely these conditions give stationarity and the
maximum by concavity. If \(a\) itself satisfies the slice
moments the splitting is \(p=a,\ q=1\). Thus (EF5) alone
adds no estimate to (3).

For polynomial \(a\), \(q\) is analytic in an annulus
around the circle, so its Fourier series is absolutely
summable. Put
\[
       H=1+2\sum_{j>0}\widehat q(j)t^j,\qquad
       u=(H-1)/(H+1).
\]
Then \(\Re H=q\) on the boundary, \(\|u\|_\infty<1\), and
\(u\in z A_\Gamma\). Indeed \(H-1\in z A_\Gamma\), and
\((1+H)^{-1}\) is in \(A_\Gamma\) by expanding in powers
of \(1-c(1+H)\) with a sufficiently small positive \(c\).
On the bidisk the same formulas apply for \(q\in\mathscr Q\),
with \(H=1+zG,\ u\in zA\). In both settings
\[
 q=\frac{1-|u|^2}{|1-u|^2},\qquad
 \int P_{u}(\xi)\,p\,dm=1\quad(\xi\in\mathbb T),\qquad
 P_u(\xi)=\frac{1-|u|^2}{|\xi-u|^2},                            \tag{EF6}
\]
by integrating the positive powers of \(u\) against the
slice law. Here \(m\) is the corresponding Haar measure.
If \(T\) is multiplication by \(u\) on the analytic
closure in \(L^2(p\,dm)\) and \(\Delta=(I-T^*T)^{1/2}\), then
\[
        \|g\|_{pq}=\|\Delta(I-T)^{-1}g\|_p .
\]
This follows by squaring, also componentwise for columns.
There is no assertion of uniform boundedness of the
resolvent as the weights vary. A curve \(u\) need not
have a contractive lift to the bidisk.

## 5. Two necessary scale bounds on the second factor

Now let \(\mu=pq\,dm\) be as in (EF6), on the torus or the
curve. More generally use the ideal \(z^r A\) or \(z^r A_\Gamma\)
for any integer \(r\ge1\). Use \(\nu=p\,dm\) annihilating
that ideal, and \(u\) a contraction of norm strictly less
than one in the same ideal, with \(q=P_u(1)\).
Let \(\rho\) be the supremum of \(|\int FG\,d\mu|\) over
analytic columns of uniform norm at most one in the
corresponding algebra. Thus the curve tests here include
**all semigroup columns** of that norm. In particular the
condition \(\rho\to0\) holds if \(K\to\infty\) and
\(b_K(F,\mu)\to1\), by testing phased small scalar multiples
of the unit columns and using \(\|F\|_\infty\le1\).

Suppose \(z^D=FV_D\) at cost \(A_D=\|V_D\|_\infty\),
\(D\ge1\). On the curve one can take \(D=N-1\) with a
common bound, by disk division on the parametrization
and the conductor \(N(N-1)\). On the torus such a bound
is also available at some sufficiently large \(D\) depending
on the parent, by [Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md),
Section 1. Then for \(0\le n<D,\ T\ge16\) one has
\[
 \boxed{\quad
     \mu\{|H|\ge T\}
       \le C\,\frac{\lceil n/r\rceil}{T}
       + C\rho\left[A_D+
             (1+\log(1+D/(n+1)))^\gamma\right] .\quad}         \tag{EF7}
\]
Here \(H=(1+u)/(1-u)\), the constants are independent of the
two factors, and \(\gamma\) is as in (11). This upper estimate
is unconditional. If \(s\le1\) any fixed positive exponent
is allowed with its own constant.

Indeed (11) followed by the lift at \(D\) gives a lift
of \(z^n\) with norm bounded by a constant times the bracket.
Restriction is legitimate when the last lift is on the
curve. In the polynomial
\[
 \Phi_L(u)=1/L+(2/L)\sum_{1\le j<L}(1-j/L)u^j,\qquad
                         L=\lfloor T/8\rfloor,
\]
the terms of indices \(j<\lceil n/r\rceil\) have total norm
at most \(2\lceil n/r\rceil/L\). The remaining terms are
\(z^n\) times a contraction, by boundary division and the
nonnegative coefficients of sum one. The real part of
\(\Phi_L\) is nonnegative by the squared Dirichlet sum on
the circle and is at least \(1/2\) on the event in (EF7),
using \(|1-u|\le2/T\) and \(|1-u^j|\le j|1-u|\).
Integrate. This proves the estimate, including \(n=0\).

Assume \(\rho\to0,\ \rho A_D\to0\). For \(D/r\to\infty\),
\[
                 r\,|H|/D\longrightarrow0
                      \quad\text{in }\mu\text{-probability}.    \tag{EF8a}
\]
Use \(T=\epsilon D/r,\ n=\lfloor\eta D\rfloor\)
for fixed \(\epsilon,\eta>0,\ \eta<1\), and send \(\eta\)
to zero after the sequence limit. More generally one can
take \(T=D/(rR)\to\infty\) for any \(R\ge1\) satisfying
\(\rho(1+\log(1+R))^\gamma\to0\), using
\(n=\lfloor\eta D/R\rfloor\) and the same limit order.

The opposite bound uses **\(s\le1\)**. In addition to
\(\rho\to0\) suppose
\(\rho(1+\log(1+r))^\gamma\to0\), with any one admissible
exponent at this endpoint. Then
\[
                  q\longrightarrow\infty
                     \quad\text{in }\mu\text{-probability}.     \tag{EF8b}
\]
Use (11) with \(n=0,D=r\), then the polynomial (16), to get
\(Q\in z^r A\) at distance \(o(1)\) from \([0,1]\)
with \(1-Q=FJ,\ \rho\|J\|_\infty=o(1)\).
For each fixed accuracy, polynomial division only multiplies
the lift bound by a fixed constant, so decrease the accuracy
slowly. Thus \(\int|1-Q|\,d\mu=o(1)\), whereas
\(\int |Q|\,d\nu=o(1)\) by the moments. Their common mass
\(\int\min(1,q)\,d\nu\) tends to zero and bounds
\(\mu\{q\le M\}/M\) for every fixed \(M\ge1\).

In particular the exact splitting on the curves of an
unrestricted failure sequence at equality has
\(1\ll q\le|H|\ll N\) in the stated probability sense, with
the improvement by \(R\) above. Such a window need not be
empty. The escape is measured in \(\mu\), not Haar mass.

Numerical check for (EF5)–(EF6), separate from the proof.
For \(N=2,3,5,8,11\) used normalized positive densities
\(0.4+|P|^2/(2N^2)\) before normalization, with independent
complex Gaussian coefficients of degree \(N^2+3\) (NumPy
generator seed 179). Maximized on the missing real cosine
and sine modes by Newton steps with backtracking, on 8192
equally spaced nodes. The largest error among the mean of
\(q\), its missing Fourier coefficients, those of \(u\)
at the same positive indices, \(\Re H-q\), and the integral
in (EF6) at 120 phases was below \(2.1\cdot10^{-14}\).
Finite sampling provides no uniform estimate as \(N\) grows.

