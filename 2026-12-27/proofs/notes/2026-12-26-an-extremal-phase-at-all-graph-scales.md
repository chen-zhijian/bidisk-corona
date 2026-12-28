# An extremal phase at all graph scales

26 December 2026. Approximation. This note treats **\(s=S_z>1\)**.
Put \(r=1/s,\ d_0=\sqrt{1-r^2}\). Use the parent gap
\(\delta\le |F|\le1\) on the closed bidisk and \(A=A(\mathbb D^2)\).
Let \(x\) be an extremal sequence of unit vectors in
\(\mathcal H=\overline{A}^{L^2(\sigma)}\), with
\[
     \alpha(0)\to0,\qquad \|U^*x\|\to r,\qquad
         U=M_z,\qquad \alpha(k)=\|M_F^* U^k x\| .
\]
The torus law \(\sigma\), row and all data may move. Put
\(u=(I-UU^*)x,\ \mu=|x|^2\sigma,\ \nu=|u|^2\sigma/\|u\|^2\).
As in [Extremal targets, (ET1)](2026-12-26-extremal-targets.md)
there is a Schur function \(H\in zA\) satisfying
\[
      H x=(x-u)/r+o_{L^2(\sigma)}(1),\qquad
        \int(1-|H|^2)d\mu=o(1),\qquad
         \nu=d_0^{-2}|1-rH|^2\mu+o_{\rm TV}(1).
                                                               \tag{EA1}
\]
In particular the last two laws have comparable bounded
density factors up to \(o(1)\) in variation. The phase \(H\)
can be chosen independently of the graphs and scales.

## 1. The scale of a moving group of graphs

Take a positive integer \(D\) with \(\alpha(D)\to0\).
This includes \(D=1\) by (12) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Any bounded enlargement is permitted by (12). For fixed
\(b\ge1\), take arbitrary \(1\le d_i\le D\) and any disk
algebra contractions \(t_i=t_i(w)\). Let \(a_i\) be the
largest dyadic integer \(\le D/d_i\). On the torus let
\[
       v_i=t_i(w)/z^{d_i},\qquad
       d=\min(1,\min_i a_i|1-v_i|),\qquad
       h(t)=\min(t,1/t),\quad h(0)=0 .
\]
Thus \(nD\) when \(nd\) is of order one is comparable to
\(\max(D,\max_i d_i/|1-v_i|)\). Indices \(n\) below are
dyadic starting at 1.

Take Schur functions \(p_n\) satisfying, for a common
\(r'\to r\), integers \(K\to\infty\) and a fixed \(C_0\),
\[
    p_n\in z^{KnD}A,\qquad z^{l_n}(r'-p_n)=FG_n,\qquad
    0\le l_n\le C_0 nD,\qquad
                \alpha(D)\sup_n\|G_n\|_\infty\to0.              \tag{EA2}
\]
We can use \(l_n=nD\) by (11), taking \(r'=1/(s+\epsilon)\),
with slack decreasing and \(K\) increasing sufficiently slowly.
There is no common upper bound on the graph orders. Then
\[
 \boxed{\quad
      \mu\{d=0\}+\int\sum_n h(nd)|p_n-H|^2\,d\mu=o(1).
      \quad}                                                   \tag{EA3}
\]
The same holds under \(\nu\) by (EA1). In particular a
possibly very small distance selects the same phase in
physical space. It is important here that the delay factor
can grow in (EA2).

For **any** fixed \(M\) and finite array \(g_n\) satisfying
\(z^{MnD}g_n\in A,\ |g_n|\le h(nd)\), set \(g=\sum_n g_n\).
With \(P\) the projection in \(L^2(\sigma)\) onto \(\mathcal H\),
we have uniformly
\[
 \boxed{\quad
   y=P(\bar g x),\qquad
       \|M_F^* y\|+\|(M_H^*-rI)y\|=o(1).
      \quad}                                                   \tag{EA4}
\]
For fixed \(j\ge1\),
\[
   \int g H^j d\mu=r^j\int g\,d\mu+o(1),\qquad
                         \int g H^j d\nu=o(1).                  \tag{EA5}
\]
These are statements about the original spaces and laws.
No shift invariance of \(\sigma\) or purity assumption is used.

## 2. Geometric averaging of complex masks

Write \(\Phi_k\) as in [Graph unions](2026-12-26-sharp-cost-on-unions-of-graphs.md).
Put \(Z_n=\prod_i(1-\Phi_{a_i n}(v_i))\), \(Z_{1/2}=0\),
\(\theta_n=Z_n-Z_{n/2}\). The argument of (RG5) in
[Root graphs](2026-12-26-sharp-delayed-division-on-root-graphs.md)
with \(J=1\) gives
\[
   \sum_n\theta_n=\mathbf1_{d>0},\quad
       |\theta_n|\le C_b h(nd),\qquad z^{bnD}\theta_n\in A.
                                                               \tag{EA6}
\]
The first estimate follows by bounding the factor attaining
the minimum when \(nd\le1\), and expanding a product difference
with \(|\Phi_k(v)|\le C/(k|1-v|)\) otherwise. The cap at
one permits a constant bound at \(n=1\). The \(\theta_n\)
need not have positive real part.

Here is a useful refinement of the averaging in (SGR2).
Fix \(0<t<(\log 2)/2\). For \(i\in\mathbb Z\) use
\[
       R_i=\tanh(t/2)e^{-t|i|},\qquad
       W_i=\sum_{k\ge0}R_{i-k}\theta_{2^k}.
\]
In each array fold all indices \(i\le0\) into \(i=0\) after
the indicated convolution. On \(d>0\) let \(m\ge0\) be
the least integer with \(2^m d\ge1\). Put \(\beta_i=R_{i-m}\)
with the same folding. Thus
\[
      \sum_{i\ge0} W_i=\sum_{i\ge0}\beta_i=1,\qquad
      |W_i-\beta_i|\le C_b t\beta_i,\qquad
      \beta_i\ge c t h(2^i d).                                 \tag{EA7}
\]
Indeed before folding, \(|R_{i-k}/R_{i-m}-1|\le
t|k-m|e^{t|k-m|}\) and \(|\theta_{2^k}|\le C_b 2^{-|k-m|}\).
Sum their product, and then fold. Define both arrays as zero
at \(d=0\). In particular the total absolute sum is at most
\(1+C_b t^2\) for \(t\) small by Taylor expansion at 1 and
the exact sum. More useful will be the relative error itself.

For fixed integer \(J\ge1\), first set \(R_{i-k}=0\)
when \(|i-k|>J\), then convolve and fold to get \(W_i^J\).
No renormalization is needed. Pointwise
\[
   \sum_{i\ge0}|W_i^J-W_i|\le C_b e^{-tJ},\quad
      |W_i^J|\le C_{b,J}h(2^i d),\qquad z^{b2^J 2^i D} W_i^J\in A .
                                                               \tag{EA8}
\]
The folded first term uses only \(k\le J\).
All estimates so far are deterministic on the torus.

## 3. The extremal pairing

Set \(Q^J=\sum_{i\ge0}W_i^J p_{2^i}\). For fixed \(t,J\)
the partial sums are in \(zA\) eventually along the tests
by (EA2), (EA8). They have a common absolute bound on the
torus, and pointwise convergence suffices. We claim
\[
       \limsup\left|\int (r'-Q^J)\,d\mu\right|
                                   \le C_b e^{-tJ}.             \tag{EA9}
\]
Here and below constants also allow fixed row parameters.
We give details because the lift bounds in (EA2) can grow.

Use (RG2)–(RG4) with coordinates exchanged. For any prescribed
uniform error write
\[
           z^D\simeq F X+\sum_n B_n,\qquad
           |B_n|\le C_b h(nd),\quad B_n\in z^{s_n}A,
              \quad s_1=D,\ s_n=nD/2\ (n\ge2).
\]
Indeed use (11) at \(D,2D+\sum_i d_i\), insert (RG3)
and group the angular blocks with \(k\le a_i\) at \(n=1\),
\(k=a_i n\) otherwise. The only size requirement in this
grouping is \(D/2<a_i d_i\le D\). All bounds including that
of \(X\) are common, and the sum is finite at each test.

Multiply by \(r'-Q^J\) and pair the result times \(x\) with
\(U^D x\). The left pairing is the integral in (EA9).
The term with \(FX\) costs \(O(\alpha(D))\) using partial
sums and then dominated convergence. In the remaining finite
sum one may replace \(B_n\) by \(B_n p'_n\) with
\(p'_n\in z^{K'nD}A,\ \|p'_n\|_\infty\le s+1\), and
\(z^{s_n}(1-p'_n)=F L_n\) of common column bound by (11)
for any fixed integer \(K'\). The cost tends to zero for
fixed \(K'\) since \(\sum |B_n|\le C_b\) and the difference
is \(F\) times \(\sum (B_n/z^{s_n}) L_n\), still multiplied
by \(r'-Q^J\).

At \(d=0\) all \(B_n\) vanish. Elsewhere replace \(r'-Q^J\)
by \(\sum_i W_i^J(r'-p_{2^i})\) at cost \(O_b(e^{-tJ})\)
by (EA8). Fix a large dyadic \(L\), then choose
\(K'>(C_0+b2^J)L\). Terms \(2^i\le Ln\) in the double sum
are \(F\) times the analytic columns
\[
           B_n(p'_n/z^{l_{2^i}}) W_i^J G_{2^i}.
\]
Their total norm is at most \(C_b\sup_n\|G_n\|_\infty\)
by absolute summation. Thus the pairing tends to zero by
(EA2), without multiplying this growing bound by a phase
approximation error. The other terms are bounded in absolute
sum by \(C_{b,J}(1+\log L)/L\) by (EA8) and the dyadic
product estimate of (SGR5). Let the test index tend to
infinity before \(L\to\infty\), and take arbitrarily small
uniform error in the finite sum. This proves (EA9).

Since \(Q^J x\perp u\), (EA1) gives
\(\int Q^J\bar H\,d\mu=r^{-1}\int Q^J\,d\mu+o(1)\).
Use (EA8), (EA9) and let \(J\to\infty\) **after** the
test limit, at fixed \(t\). This proves
\[
           \int\sum_{i\ge0} W_i p_{2^i}\bar H\,d\mu=1+o(1).
\]
No analytic assertion about the sum with untruncated \(W_i\)
is required. Write
\[
           E=\int\sum_i\beta_i |p_{2^i}-H|^2\,d\mu.
\]
By (EA7), replacing \(W_i\) by \(\beta_i\) costs at most
\(C_b t\sqrt E\) in this last integral with \(p_{2^i}\bar H\):
subtract \(H\) from each \(p_{2^i}\) in the difference
using the equal sums. Taking real parts and using
\(1-\Re(p\bar H)\ge |p-H|^2/2\) yields
\[
              \mu\{d=0\}+E/2\le C_b t\sqrt E+o(1).
\]
Thus \(\limsup E\le C_b t^2\) and the weighted sum in (EA3)
has upper limit at most \(C_b t\). Let \(t\downarrow0\).
This gives (EA3) including the graph mass. A bound only
linear in \(t\) for \(E\) would not justify this step.

## 4. The adjoint assertion

For any admissible array set \(V=\sum_n g_n p_n\).
For all sufficiently late tests it is in \(zA\) and
\(\|V\|_\infty\le C\). By (EA3), Cauchy–Schwarz and the
bounded pointwise weight sum,
\[
        \|V-gH\|_{L^2(\mu)}=o(1),\qquad
                 \|V\bar H-g\|_{L^2(\mu)}=o(1).
\]
For every unit \(f\in\mathcal H\),
\[
   \langle f,y\rangle=\langle gf,x\rangle
       =\langle Vf,Hx\rangle+o(1)
       =r^{-1}\langle Vf,x\rangle+o(1)
       =r^{-1}\langle Hf,y\rangle+o(1).
\]
Use (EA1) and \(Vf\perp u\). In the same calculation with
\(f=Ff_0\), \(\|f_0\|\le1\), the third pairing is
\(O(\alpha(0))\) by analyticity and the bound on \(V\).
All errors are uniform in these vectors. This proves (EA4).
Iterate the identity on \(f=x,Hx,\ldots\) for the first
formula of (EA5). For the second use
\(\langle g H^j u,u\rangle=\langle V H^{j-1}u,u\rangle+o(1)\)
by (EA1) and the comparison of laws. The right pairing
vanishes since \(V\in zA\).

The hypothesis \(\alpha(D)\to0\) still restricts the starting
scale. Finer **local** scales \(nD\) used here do not require
\(\alpha(nD)\to0\). This does not establish either endpoint.

## 5. Check on the deterministic mask estimate

A numerical check used three factors with \(a_i=1\) on a
permuted grid of circle, radial and interior points, keeping
\(d>10^{-15}\). The scale index ranged from 0 through 83.
The final output index included the geometric upper tail of
the truncated input. For \(t=0.3,0.15,0.075,0.0375,0.01875\)
the largest values of \((\sum_i|W_i|-1)/t^2\) on this grid
were about \(1.69,2.08,2.31,2.46,2.54\). The proof of
(EA7) does not use the computation.

