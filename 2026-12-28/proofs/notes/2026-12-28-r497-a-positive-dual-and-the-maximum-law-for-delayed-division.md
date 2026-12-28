# R497. A positive dual and the maximum law for delayed division

28 December 2026. Endpoint. We compute the leading combination rule at the non-strict endpoint, keeping a **fixed bound on the residual**. The parent and both ends of every interval are arbitrary. A split point may depend on the parent. This is an asymptotic at large actual cost. It is not an iteration with zero loss at every finite step.

## 1. A positive norming law at a fixed residual budget

Fix \(m,\delta\), with \(\delta\le |F|\le1\) on the whole closed bidisk. For integers \(0\le a<b\) let
\[
   D_{a,b}(B)=\inf\{\|J\|_\infty:\ z^a=FJ+z^b U,\quad
                      \|U\|_\infty\le B\}\quad(0<B<\infty).
\]
All data are in the algebra. Also allow \(b=\infty\) by dropping \(U\) altogether, giving \(D_{a,\infty}=L(z^a)\) of R495. Write \(N_{a,b}\) for the infimum where \(U\) is unrestricted when \(b\) is finite. These numbers are finite by individual inversion and \(\ge1\) by the coefficient of degree \(a\) in the first coordinate. They decrease under passing to a subinterval. Multiply through by a power to advance the left end, and absorb an extra power into the residual to retract the right end.

Put \(D=D_{a,b}(B)\). There is a torus probability \(\mu\) with
\[
 \boxed{\quad\left|\int H\,d\mu\right|
 \le\int\max\{|J|/D,|U|/B\}\,d\mu
                     \quad\text{whenever }z^a H=FJ+z^b U.\quad} \tag{PD1}
\]
Conversely (PD1) gives the corresponding lower bound with allowance for strict slack in the residual, as explained below. For \(b=\infty\) omit the second terms in the equality and maximum. There is also a law as in (PD1) for \(D=N_{a,b}\) with \(|U|/B\) replaced by zero.

For the proof at finite \(B,b\), consider the continuous pairs \((J,U)\) with norm \(\sup\max(|J|/D,|U|/B)\). The infimum of this norm for the prescribed solution with \(H=1\) is one. Indeed a smaller value contradicts the definition of \(D\), and the defining sequence gives the other inequality. As in R495 §1 take a norm-one linear functional equal to one on these solutions and annihilating the space of analytic pairs with zero output. Write it as integration against a dual unit field with variation probability \(\mu\), so on a pair its integrand \(f\) is bounded by the pointwise maximum above. For a minimizing sequence of pairs with \(H=1\), the integrands \(f_l\) satisfy
\[
       \int |f_l-1|^2\,d\mu\le \|f_l\|_\infty^2-1\to0.
\]
Subtract such a pair multiplied by \(H\) from the given pair. This proves (PD1). For the unrestricted residual use just the norm of \(J\), annihilating the algebra columns with output in \(z^b A\). The same argument gives the assertion. In particular for finite \(b\), the latter law annihilates \(z^{b-a}A\) exactly. For \(a=0\) this yields
\[
       N_{0,b}=\max_{\mu\perp z^b A} 1/d(\mu),\qquad
       d(\mu)=\sup_{\int |Y|d\mu\le1}\left|\int FY\,d\mu\right|.   \tag{PD2}
\]
The upper test \(1/d(\mu)\le N_{0,b}\) follows by integrating any jet solution on such a probability. At fixed positive \(B\), if (PD1) holds at some proposed \(D>0\), a solution with \(\|J\|<D,\ \|U\|\le B\) can be mixed in a sufficiently small positive proportion with an exact lift of \(z^a\) with zero residual, making both inequalities strict. This proves the converse. We have not used any assumption about attainment of the column infimum.

Two useful immediate consequences for the law in (PD1) are
\[
               d(\mu)\le 1/D,\qquad
               \alpha_1^\mu(b-a)\le 1/B                         \tag{PD3}
\]
with the second only at finite \(b\). Here \(\alpha_p^\mu(n)\) denotes the supremum of \(|\int H\,d\mu|\) over \(H\in z^n A\) with \(\|H\|_{p,\mu}\le1\). Use \(J=z^aY,\ U=0\) for the first estimate and \(J=0\) for the second. In the unrestricted case read \(1/B=0\). In all cases one can use \(U=0\) to get the full shifted relative test of R495 (ITC2), with \(D\) in place of the inner lift cost.

## 2. Independence of the fixed bound above one

Assume \(S_z\le1\). A direct consequence of R494 §2 is the following implication, uniform in the integer \(n\ge1\). For every fixed \(r<1\),
\[
     d(\mu)\to0,\quad\alpha_1^\mu(n)\le r
             \quad\Longrightarrow\quad \alpha_\infty^\mu(n)\to0 .
                                                                  \tag{PD4}
\]
Indeed R438 (NRB3) at \(n,2n\) has a fixed budget at each interval tolerance. In (DF5–6) use merely the upper bound on \(\alpha_1\), let \(d(\mu)\to0\) first, then reduce the tolerance. Neither a lower bound on \(\alpha_1\) nor an extremizer is required.

For fixed \(1<B_0<B_1<\infty\), uniformly over all intervals,
\[
       \boxed{\quad
          D_{a,b}(B_0)\to\infty
              \quad\Longrightarrow\quad
              D_{a,b}(B_1)/D_{a,b}(B_0)\to1 .\quad}             \tag{PD5}
\]
Take the law at \(B_0\). If the right end is finite, (PD3–4) give \(\alpha_\infty^\mu(b-a)=o(1)\). Any solution at \(B_1\) gives \(FJ=z^a(1-z^{b-a}U)\). Applying (PD1) with **zero** second input gives
\[
         \|J\|/D_{a,b}(B_0)\ge
                 \left|1-\int z^{b-a}U\,d\mu\right|\ge 1-o(1).
\]
Together with monotonicity this proves (PD5). No assertion at \(B_0=1\) or at \(B_1=\infty\) is involved.

## 3. The interval maximum

For every fixed \(1<B<\infty\), if \(S_z\le1\) then, along **any** sequence with \(a<c<b\le\infty\) and \(D=D_{a,b}(B)\to\infty\),
\[
  \boxed{\quad D=(1+o(1))
          \max\{D_{a,c}(B),D_{c,b}(B)\}.\quad}                 \tag{PD6}
\]
Both child costs are at most \(D\) before taking limits.

Let \(\mu\) be as in (PD1) and pass to a subsequence where \(\alpha=\alpha_1^\mu(c-a)\) has a limit. If it is below one, use (PD4) with \(n=c-a\) and apply the zero second input test exactly as in §2 to a solution at the **left** child. We get \(D_{a,c}(B)\ge(1-o(1))D\).

Otherwise \(\alpha\to1\). Fix \(1<B'<B\). For any \(z^c=FJ+z^b U,\ \|U\|\le B'\) and \(H\in z^{c-a} A\), multiply both inputs by \(H/z^{c-a}\). Their output is \(z^a H\). Crucially, the new inputs have their pointwise norms multiplied by \(|H|\) on the torus. Thus
\[
      \alpha\le\max\left\{ D_{c,b}(B')/D,\ B'/B\right\}.          \tag{PD7}
\]
When \(b=\infty\) drop the second term. It follows that \(D_{c,b}(B')\ge(1-o(1))D\), so (PD5) applies on the right child and proves (PD6). The subsequence argument proves uniformity. Using \(B'=B\) directly would give no useful estimate from (PD7).

Here is a second check on the large-\(\alpha\) branch. Take a probability \(\tau\) from first-mean extremizers as in (DF2), now at \(c-a\) on \(\mu\). For any \(z^c V=FJ+z^b U\), multiply by \(H_l/z^{c-a}\) and use (PD1). Then
\[
      \alpha\left|\int V\,d\tau\right|
             \le\int\max\{|J|/D,|U|/B\}\,d\tau .                 \tag{PD8}
\]
All tests on the right are continuous at a fixed parent. The new law gives the same lower bound at \((\alpha D,\alpha B)\) for the right child by the converse in §1. For \(\alpha B>1\) bounded away from one, (PD4) on this law also allows the right residual bound to be increased to any fixed constant, with only \(o(D)\) loss. With a free second input this calculation instead gives \(N_{c,b}\ge\alpha N_{a,b}\) and exact annihilation of \(z^{b-c}A\).

## 4. Scope and tests

For \(b=\infty,\ a=0\), the same theorem applies to the original inverse cost \(M\). At every \(c\) with \(L(z^c)\le(1-\eta)M\), for \(\eta>0\) fixed and \(M\to\infty\), one must have \(D_{0,c}(B)=(1+o(1))M\) at every fixed \(B>1\). In particular this conclusion uses no loss depending on a chosen short-interval lift. Conversely if \(D_{0,c}(B)\le(1-\eta)M\), the cost of \(z^c\) is asymptotic to \(M\).

The proof uses only ratios in a single coordinate for (PD4). More generally a chain of inner targets \(A_0,A_1,A_2\) works when successive ratios are algebra inner and (PD4) holds for each ratio used, including \(A_2/A_0\). Replace the powers and the two divisions by these actual factors. In particular use R495 §2 for fixed products of moving powers of automorphisms in either axis. No cancellation of a delay from an arbitrary column is required.

At any fixed number of subintervals (PD6) gives the full maximum asymptotically, by induction. This does not suffice to bound the cost on arbitrary intervals. For example the abstract increasing interval function \(1+\log(1+\log(1+\ell))\) of length \(\ell\) is unbounded and satisfies the same asymptotic maximum rule, even though it stays bounded on length-one intervals. This example tests only the inference from the rule. A promising next question is to control the residual budget at **unrestricted** jet optima. Another is to examine whether the mixed integral of R347 sees the full cost of an adaptively selected interval.
