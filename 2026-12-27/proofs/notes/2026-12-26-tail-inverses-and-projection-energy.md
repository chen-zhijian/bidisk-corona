# Tail inverses and projection energy for scalar rotations

26 December 2026. Working proof. This removes the product bound
in [the matrix estimate](2026-12-26-separated-analytic-matrix-rotations.md)
for scalar rotations. A common lower bound for the individual
diagonal entries suffices together with the gap on the final
row. For sufficiently delayed polynomial rotations only the final
gap is needed. No sharp endpoint assumption is used.

## 1. Hypotheses and conclusion

Use the bidisk algebra \(A\) on the torus. Let \(M_0=1\) and
\(M_j\) be products of one scalar disk algebra inner in \(z\)
and one in \(w\), including monomials. Suppose
\(M_j\bar M_{j-1}^2\in A\). Take \(a_j,B_j\in A\) with
\[
 |a_j|^2+|B_j|^2=1\ \text{on the torus},\qquad
 |a_j|\ge\kappa>0\ \text{on the closed bidisk}.                  \tag{TE1}
\]
Use these four support conditions on the torus
\[
  M_j\bar M_{j-1}\bar a_j,\quad M_j\bar B_j,\quad
        \bar M_{j-1}^2 B_j,\quad
        \bar M_{j-1}^2 B_j\bar a_j\ \in A.                       \tag{TE2}
\]
With an arbitrary constant unitary starting matrix, form
\[
   \binom{F_j}{W_j}=
      \begin{pmatrix} a_j & B_j\\-\bar B_j&\bar a_j \end{pmatrix}
                 \binom{F_{j-1}}{W_{j-1}}.
\]
Here \(F_j\) is a two-entry row. If \(|F_N|\ge\delta>0\)
on the closed bidisk, then
\[
     F_N G=1,\qquad \|G\|_\infty\le C(\delta,\kappa) .           \tag{TE3}
\]
The bound is independent of \(N\), the inner functions and
the degrees. In particular there is no assumption on the
minimum of \(\prod a_j\) as \(N\) varies.

As in (MR6), the rows \(F_j,W_j^*,M_jF_j^*,M_j W_j\)
are analytic. The first three conditions in (TE2) suffice for
this and for the following initial algebra inverse. With
\(T_j=\prod_{i>j}a_i\), \(G_0=F_0^*,D_0=0\), set
\[
 \begin{split}
  G_j &= a_j^{-1}G_{j-1}
                - F_{j-1}^* a_j^{-2}B_j D_{j-1},\\
  D_j &= a_j^{-2}D_{j-1}-\bar B_j/a_j .
 \end{split}
\]
Then \(M_jD_j,G_j\) are analytic and \(F_jG_j=1\),
\(W_jG_j=D_j\). Thus
\[
 D_N=-\sum_{j=1}^N \bar B_j a_j^{-1}T_j^{-2},\qquad
 \|G_N+W_N^* h\|_\infty^2=1+\|D_N+h\|_\infty^2
                   \quad (h\in A).                              \tag{TE4}
\]
The task is to control the distance of \(D_N\) from \(A\).

## 2. Bounded representatives for every tail

We have \(F_N-T_j F_j\in M_j A^{1\times2}\), by expanding the
recursion and using \(B_i W_{i-1}\in M_{i-1} A^{1\times2}\).
The quotient norm is at most two by its torus norm.
Consequently
\[
              |T_j|\ge\delta/2\quad\text{on }|M_j|<\delta/4 .
\]
There is \(U_j\in A\) with \(\|U_j\|_\infty\le K(\delta)\)
such that \(1-U_jT_j\in M_j A\). Indeed write \(M_j=u(z)v(w)\).
Use [the local disk patch (A2)](2026-12-26-auxiliary-disk.md)
on \(1/T_j\) first for \(|u|<\delta/4\) and separately for
\(|v|<\delta/4\), on the whole other disk. Obtain inverses
modulo \(u,v\) with a common bound. Their residuals multiply
to one residual divisible by \(uv\). This also works for a
constant factor. The patch gives algebra columns by dilation
and correction with a bounded factor of two.

In particular
\[
      R_j=a_j^{-1}T_j U_j^2\equiv T_{j-1}^{-1}\pmod{M_j A},
       \qquad
      \sum_j |B_j R_j|^2\le K^4/\kappa^2
                        \quad\text{on }\mathbb T^2,             \tag{TE5}
\]
since \(|B_j|^2|T_j|^2=|T_j|^2-|T_{j-1}|^2\).
These are representatives for the inverse tails *including*
factor \(j\). Their norm on the full torus is used with
precisely this extra weight.

## 3. Two energy estimates with the same constant

Take any probability measure \(\sigma\) on the torus and a
closed subspace \(H\subset L^2(\sigma)\) invariant under \(A\).
Use the inner product linear in the first argument. Write
\(L_j=H\ominus M_jH\), with projection \(P_j\). For unit
\(x\in H\) put
\[
    x_j=P_j(T_j^{-1}x),\qquad
    v_j=a_j^{-1}x_j,\qquad h_j=v_j-x_{j-1}.
\]
Then \(v_j-R_j x\in M_j H\) by (TE5), and
\(h_j\in M_{j-1}H\) because both \(v_j\) and \(x_{j-1}\)
agree with \(T_{j-1}^{-1}x\) modulo \(M_{j-1}H\).
There is no assertion that \(h_j\in L_j\).
Let
\[
  u_j=\|h_j\|_2,\quad t_j=\|B_j v_j\|_2,\quad
  r_j=\|B_j R_j x\|_2,\quad \rho=\sqrt{1-\kappa^2}.
\]
By orthogonality of \(x_{j-1}\) and \(h_j\) and (TE1),
\[
  \|x_j\|_2^2-\|x_{j-1}\|_2^2=u_j^2-t_j^2,\qquad
                   \|u\|_{\ell^2}^2\le1+\|t\|_{\ell^2}^2.       \tag{TE6}
\]
Here \(x_0=0,\ x_N=P_Nx\).
The key term with \(x_{j-1}\) can use the bounded
representative. Indeed \(M_j\bar M_{j-1}|B_j|^2\in A\) by
\(|B_j|^2=1-|a_j|^2\) and (TE2). Thus
\[
 \begin{split}
 t_j^2
  &=\langle B_jR_j x,B_j x_{j-1}\rangle
                  +\langle B_j v_j,B_j h_j\rangle\\
  &\le r_j(t_j+\rho u_j)+\rho t_j u_j ,
 \end{split}
\]
where the last line bounds the real part. The first equality
uses \(|B_j|^2(v_j-R_jx)\in M_{j-1}H\).
If \(t_j>\rho u_j\), divide by \(t_j\). Together with the
other case this gives \(t_j\le\rho u_j+2r_j\). Consequently
\[
 \|t\|_{\ell^2}\le\frac{\rho+2K^2/\kappa}{1-\rho},\qquad
 \|u\|_{\ell^2}\le1+\|t\|_{\ell^2},\qquad
 \Big(\sum_j\|B_j x_{j-1}\|_2^2\Big)^{1/2}
                 \le\|t\|_{\ell^2}+\rho\|u\|_{\ell^2}.          \tag{TE7}
\]
This is the only absorption in the proof.

Apply the same argument in \(H^\perp\) with the conjugated
algebra and factors, since \(H^\perp\) is invariant under
\(\bar A\). For unit \(y\in H^\perp\) this gives the identical
bounds for
\[
    y_j=P_{\bar M_j H\ominus H}(\bar T_j^{-1}y),\qquad
    v'_j=\bar a_j^{-1} y_j,\qquad h'_j=v'_j-y_{j-1}.
\]
Indeed \(H^\perp\ominus\bar M_j H^\perp=\bar M_j H\ominus H\).
The norms weighted by \(|B_j|\) are the same for \(B_j\)
and its conjugate.

## 4. Pairing the two estimates

For each \(j\) the term of the pairing in (TE4), without
the minus sign, is
\[
 \begin{split}
  \langle \bar B_j a_j^{-1} T_j^{-2} x,y\rangle
    &=\langle\bar B_j a_j^{-1} x_j,y_j\rangle
      =\langle\bar B_j a_j v_j, v'_j\rangle .                   \tag{TE8}
 \end{split}
\]
To verify the first equality, move one \(T_j^{-1}\) to the
second vector as \(\bar T_j^{-1}\). The first multiplier
\(\bar B_j a_j^{-1}\) takes \(M_jH\) into \(H\) and \(H\)
into \(\bar M_j H\). This permits exactly the two stated
projections. In the second equality \(y_j=\bar a_j v'_j\)
and the inner product is conjugate linear in \(y_j\).

The low-low term
\(\langle\bar B_j a_j x_{j-1},y_{j-1}\rangle\) vanishes since
\(y_{j-1}\in\bar M_{j-1}H\) and
\(B_j\bar a_j\bar M_{j-1}^2\in A\). The two remaining terms,
after first splitting off \(h'_j\) and then \(h_j\),
are bounded in absolute sum by
\[
      t_j\|h'_j\|_2+u_j\|B_j y_{j-1}\|_2 .
\]
Sum by (TE7) and Cauchy-Schwarz. This proves a uniform bound
on \(|\langle D_N x,y\rangle|\).

For any norm-one measure annihilating \(A\), take its variation
as \(\sigma\), the analytic closure for \(H\), \(x=1\), and
the conjugate polar density for \(y\). Duality on \(C(\mathbb T^2)\)
therefore bounds the distance in (TE4). This proves (TE3).

## 5. A formulation using only delay and the parent gap

Take nonnegative vector exponents \(l_0=(0,0),l_j,q_j\)
and \(M_j=(z,w)^{l_j}\), \(B_j=(z,w)^{q_j} b_j\).
Let \(a_j,b_j\) be analytic polynomials with degrees in
each coordinate bounded by the corresponding component of
\(d_j\), and \(|a_j|^2+|b_j|^2=1\) on the torus. Require
componentwise
\[
 q_j\ge 2 l_{j-1}+d_j,\qquad l_j\ge q_j+d_j .                   \tag{TE9}
\]
This gives (TE2) and the divisibility of the \(M_j\)'s.
For each \(j\), suppose that in at least one coordinate \(i\)
(which may change with \(j\))
\[
    p=q_{j,i}-l_{j-1,i}>0,\qquad
       4e\, d_{j,i}\log(4/\delta)\le\delta p .                  \tag{TE10}
\]
Then \(|F_N|\ge\delta\) on the closed bidisk implies (TE1)
with \(\kappa=\delta/4\), hence (TE3) with \(C=C(\delta)\).

In fact \(F_N-T_j a_j F_{j-1}\) is divisible by the \(p\)-th
power of that coordinate with quotient norm at most two, by
the same expansion as in Section 2. Thus \(|a_j|\ge\delta/2\)
through radius \((\delta/4)^{1/p}\) in that coordinate for
every value of the other variable. For a polynomial of degree
at most \(d\) bounded by one on the disk the derivative is at
most \(ed\) there. For \(d>0\) apply Cauchy at radius \(1/d\),
using the bound \(|p(z)|\le |z|^d\) outside the disk by reversal.
The distance from the indicated radius to one is at most
\(\log(4/\delta)/p\). This proves the assertion, including
degree zero.

## 6. A test with a vanishing product

The product hypothesis would be a genuine loss even for
(TE9)–(TE10). Here is an explicit inductive construction with
\(\delta=1/2\). Fix \(c=1/10\), \(t_j=z w^j\).
First choose the polynomial
\[
        b_j=c((1+t_j)/2)^{s_j}.
\]
As a function of \(t_j\), take the zero-free polynomial spectral
factor \(a_j\) of \(1-|b_j|^2\), positive at zero, of degree
at most \(s_j\). This follows by pairing reflected roots of the
positive Laurent polynomial and choosing the zeros outside the
disk. In particular \(\sqrt{1-c^2}\le|a_j|\le1\) on the
closed disk. As \(s_j\to\infty\) we have
\(\log |a_j|\to0\) uniformly on each compact subdisk. Indeed
the boundary logarithms are uniformly bounded and tend to
zero almost everywhere, so use Poisson integration.
At \((z,w)=(1,1)\) we have
\(|a_j|=\sqrt{1-c^2}\) for every \(j\).

At step \(j\) choose \(0<r<1\) so close to one that
\(|F_{j-1}|>0.98\) whenever both moduli are at least \(r\),
by boundary unitarity and continuity. On the rest of the
bidisk \(|t_j|\le r\). Choose \(s_j\) so large that
\(|a_j|\ge1-\epsilon_j\) there, with
\(\epsilon_j=2^{-j-6}\). Then choose both delays \(q_{j,i}\)
large enough for (TE9), (TE10) and
\(r^{q_{j,i}-l_{j-1,i}}\le\epsilon_j\), and set
\(l_j=q_j+d_j\) with \(d_j=(s_j,js_j)\).
On the latter region \(|B_j W_{j-1}|\le\epsilon_j\) since
\(M_{j-1}W_{j-1}\) is analytic of norm one. On the former
region this term has norm at most \(c\). Thus at each step
the minimum is at least the smaller of
\(0.98\sqrt{1-c^2}-c\) and the previous minimum minus
\(2\epsilon_j\). This proves the fixed gap. Nonetheless
\[
         \inf|\textstyle\prod_{j=1}^N a_j|
                     =(1-c^2)^{N/2}\longrightarrow0.
\]
The uniform bound uses the gap on the **actual final parent**.
It supplies a common zero-error budget for all restrictions
to the semigroup curves and all probability weights on them.
No reduction of general parents to this form has been proved.
