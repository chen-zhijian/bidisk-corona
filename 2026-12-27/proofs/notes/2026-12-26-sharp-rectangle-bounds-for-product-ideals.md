# Sharp rectangle bounds and projections for product ideals

26 December 2026. Approximation and endpoint. The estimates of
Sections 1 and 2 do not require any upper bound on \(S_z\).
Write \(A=A(\mathbb D^2)\), use normalized circle measure \(m\),
and work in \(H=\overline A^{L^2(\nu)}\) for an arbitrary torus
probability \(\nu\). For analytic inner \(D\in A\) write \(M_D\)
for its isometry on \(H\), \(K_D=H\ominus D H\), and
\(\mathcal P_D\) for the probabilities annihilating \(DA\).
The inner product is linear in its first variable.

## 1. A domination with constant one

If \(D=\prod_{i=1}^n D_i\) is a nonempty finite product of
algebra inner functions and \(\nu\in\mathcal P_D\), there exist
\(\sigma_i\in\mathcal P_{D_i}\) for the nonzero summands below
such that
\[
             \boxed{\quad \nu\ \le\ \sum_i\sigma_i .\quad}       \tag{SRB1}
\]
This is domination. The sum is not asserted to be a probability.
No factor greater than one is needed in front of the sum.

Indeed \(1\in K_D\), and iterating \(K_{UV}=K_U\oplus U K_V\)
gives
\[
     1=\sum_i \left(\prod_{j<i}D_j\right)x_i,\qquad
     x_i\in K_{D_i},\quad a_i=\|x_i\|_2^2,\quad \sum a_i=1.
\]
For \(a_i>0\) the probability \(d\sigma_i=|x_i|^2d\nu/a_i\)
annihilates \(D_i A\), by pairing \(D_i h x_i\) against \(x_i\).
Apply pointwise Cauchy–Schwarz with weights \(a_i\). For every
nonnegative measurable \(W\) the stronger inequality is
\[
  \left(\int W\,d\nu\right)^{1/2}
       \le \sum_{a_i>0}\sqrt{a_i}
                         \left(\int W\,d\sigma_i\right)^{1/2}.
\]
The proof works verbatim for a vector in \(K_D\) of norm one
and its squared-modulus law. In fact for products of general
proper closed ideals \(I_i\) in place of the inner factors one
can take the successive orthogonal differences for the closures
of \((I_1\cdots I_j)H\). Each difference vector multiplied
by \(I_j\) is in the next subspace, which is all that is needed.

For \(b,c\in\mathbb D\), take \(D=U V\) with
\(U=\beta_b(z), V=\beta_c(w), \beta_b(z)=(z-b)/(1-\bar b z)\).
Each \(\mathcal P_U\) law has first marginal \(P_b\,dm\)
by testing analytic monomials and their conjugates. Similarly
for \(V\). For all Borel sets \(L,M\) of the circle,
\[
 \boxed{\quad \nu(L\times M)\le p+q,\qquad
        p=\int_L P_b\,dm,\quad q=\int_M P_c\,dm .\quad}          \tag{SRB2}
\]
More generally \(\nu\) is dominated by the sum of two slice
laws in (SRB1). It splits into two positive measures with
respective marginals bounded by \(P_b\,dm\) and \(P_c\,dm\),
by taking the density of \(\nu\) against their sum. This last
splitting need not preserve either analytic moment condition.

For sharpness take \(b=c=0\) and push \((1+\cos t)dm(t)\)
onto \((e^{it},e^{it})\). All monomials divisible by \(zw\)
integrate to zero. For \(L=M\) the arc \(|t|\le r\), the ratio
in (SRB2) is \((r+\sin r)/(2r)\to1\). This law cannot be
written as a convex mixture of two corresponding slice laws.
Both summands with nonzero mass would have to be diagonal, and
a diagonal probability with either marginal Haar is unique.

## 2. A relative all-center inequality for dual tests

Let \(\delta\le|F|\le1\) on the closed bidisk and assume
\((F-E)\mu\perp A^m\) with \(|E|\le\epsilon\) almost everywhere
for a probability \(\mu\), as in (STH1) of
[Simultaneous tilts](2026-12-26-simultaneous-tilts-and-hankel-bands.md).
Take \(u\ge0\) continuous with \(Du\in A,\ \int u\,d\mu>0\)
and **change the working probability** to
\(\nu=u\mu/\int u\,d\mu\). Put
\[
      h=M_D^*1,\qquad x=1-Dh,\qquad t=\|h\|_2^2 .
\]
Then \(x\in K_D,\ \|x\|_2^2=1-t\), and
\[
 \begin{split}
 \|M_F^*h\|&\le\epsilon,\qquad
     \left|\int |h|^2 F Y\,d\nu\right|
                         \le\epsilon\int |h|\,|Y|\,d\nu,\\
 \sqrt t&\le \|1-FY\|_{2,\nu}+\epsilon\|Y\|_{2,\nu}
                                  \qquad (Y\in H^m).             \tag{SRB3}
 \end{split}
\]
In the first line the weighted integral is initially for algebra
columns. Indeed \(\langle FY,h\rangle=\int DFY\,d\nu
=\int DEY\,d\nu\), and one can also replace \(Y\) by \(hY\)
for algebra columns. For the last line use
\[
 t=\int Dh\,d\nu
   =\int D h(1-FY)\,d\nu+\int D h E Y\,d\nu
\]
by approximation of both factors in second norm, and divide
by \(\sqrt t\) if positive. The identity uses \(h\), with
no conjugate, in the last display.

In particular take \(D=UV,\ u=P_b P_c\) as above, allowed
since \(\beta_b P_b=(1-|b|^2)z/(1-\bar b z)^2\). On
\(R=L\times M\) with \(p,q\) as in (SRB2),
\[
 \begin{split}
  \int_R|1-Dh|^2\,d\nu&\le (1-t)(p+q),\\
  \sqrt{\nu(R)}&\le
       \sqrt{(1-t)(p+q)}+\|\mathbf1_R h\|_2
       \le\sqrt{(1-t)(p+q)}+\sqrt t,\\
  b_K(F,\nu)&\ge\sqrt t-\epsilon K .                            \tag{SRB4}
 \end{split}
\]
Use (SRB1) on \(x/\|x\|\) when \(t<1\). The normalizer
\(\int P_b P_c\,d\mu\) may be arbitrarily small. In particular
if \(p+q\to0\) yet normalized mass tends to one, the **same**
changed probability is a test with \(b_K\to1\) at every fixed
budget when \(\epsilon\to0\). The probability in this conclusion
has not been shown to have the slice moments in (3).

There is also a quantitative inexact-moment version of (SRB2).
If \(\tau\) is any probability with
\(\sup_{\|g\|_\infty\le1}|\int Dg\,d\tau|\le e\) on the
algebra, (OL1) in
[Overlap](2026-12-26-overlap-with-positive-moment-laws.md)
gives \(\tau(R)\le p+q+O(\sqrt e)\) by a change in variation.
With a bound \(e\) on the same functional for the analytic
second norm unit ball one can use the sharper direct bound
\(\sqrt{\tau(R)}\le\sqrt{p+q}+e\).

## 3. Identification of the large projection at the non-strict endpoint

Assume \(S_z\le1\) at the given class. In (SRB3) with
\(D=UV\), choose the near-real algebra filter \(Q\in D A\)
with \(1-Q=FG,\ \|G\|_\infty\le K_\eta\) and
\({\rm dist}(Q,[0,1])\le\eta\) from Section 2 of
[Simultaneous tilts](2026-12-26-simultaneous-tilts-and-hankel-bands.md).
Then, simultaneously under all allowed tilts for this \(D\),
\[
 \|D h-Q\|_{2,\nu}\le 2\eta+\epsilon K_\eta,\qquad
 \|Dh-\mathbf1_B\|_{2,\nu}^2\le C(\eta+\epsilon K_\eta),
                 \quad B=\{\Re Q>1/2\}.                         \tag{SRB5}
\]
For the first claim project \(1-Q\) onto \(D H\). Replace
\(Q\) by \(\bar Q\) at cost \(2\eta\) and pair with \(Dg\)
using \(Du\in A\) and (STH1). The second follows from (STH4)
and boundedness for small errors. In particular
\[
 \sqrt{\nu(R\cap B^c)}
       \le \sqrt{(1-t)(p+q)}+C\sqrt{\eta+\epsilon K_\eta}.
                                                                    \tag{SRB6}
\]
This is a uniform bound on the **joint** low part, allowing
arbitrary \(b,c\) and arbitrary Borel side sets. It does not
require the two individual factors of \(Q\) to be close to
indicators in this tilted law. Combining (SRB3) and (SRB5)
also gives
\[
 \sqrt t-\epsilon K\le b_K(F,\nu)
             \le\sqrt t+2\eta+\epsilon K_\eta
                         \quad(K\ge K_\eta).                    \tag{SRB7}
\]
The two errors can be made small in the order of first
choosing \(\eta\), next a fixed budget, then small dual
error. The high part can still have
large mass. The estimate alone does not resolve (3) or prove
the strict endpoint.
