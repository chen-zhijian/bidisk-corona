# Arbitrarily many roots over porous doubling directions

26 December 2026. Working extension of (P21). Use the hypotheses of
[Porous directions](2026-12-26-porous-directions.md) on the parent
\(F,\delta,m\), the support \(E\), the constants \(a,D_0\), the law
\(\nu\) of \(v\), the angle \(u\) conditionally Poisson at
\((1-\eta)v\) (equal to \(v\) when \(\eta=0\)), and the inner
function \(\varphi\). Let \(z\) be independent Haar, \(d\ge1\)
an arbitrary integer and conditionally choose \(w\) uniformly among
the roots
\[
                 y=w^d=\varphi(z)u .
\]
For the resulting probability \(\mu\),
\[
         \boxed{ b_{C_\varepsilon}(F,\mu)\le\varepsilon,\qquad
          C_\varepsilon=C(\delta,m,a,D_0,\varepsilon). }          \tag{BR1}
\]
There is no dependence on \(d\). The conditional \(w^k\)-moments
vanish unless \(d\mid k\), in which case they are constants times
\(\varphi^{k/d}\), so \(\mu\in\mathcal P_z\). We use (11) of the
moving-fibers supplement **only at bounded ratios of positive powers**,
with a uniform bound for its scalar remainder. Other inputs are
[Porous labels](2026-12-26-porous-labels.md), (Z4) of
[Inner weighted slots](2026-12-26-inner-weighted-slots.md),
[Branched variation, (B2)–(B3)](2026-12-26-branched-variation.md)
and the analytic right inverse in [021, Theorem A] of the
December 24 collection. All measures here include the indicated
hidden variables when convenient.

If \(\varphi\) is constant then for positive widths the weight
depends only on \(w\), and product division after an outer multiplier
gives the assertion. At zero width the support in \(w\) omits an
arc for each individual \(d\), giving density of angular polynomials
and hence bounded disk inverses in the closure. From now on
\(\varphi\) is nonconstant.

## 1. Fixed coordinates on the roots

Cut the angular circle at the middle of a gap of \(E\) of length
bounded below in terms of \(a\). Use that determination of argument
for \(u^\lambda\), \(0\le\lambda\le1\), with the corresponding inverse
powers. With independent uniform choice of the root \(\xi\) of
\(\xi^d=\varphi(z)\), write
\[
            w=\xi u^{1/d},\qquad R(b)=F(z,\xi b^{1/d}).
\]
The variables \(v,u\) are independent of \(z,\xi\). In the basis
\(\xi^r,\ 0\le r<d\), coefficient functions \(h_r(z)\) have
squared norm \(\sum_r\|h_r\|^2\), and products use exactly the carry
\(\xi^{r+s}=\varphi\,\xi^{r+s-d}\) when \(r+s\ge d\). We say a
function starts in slot \(n\), possibly negative, if its coefficients
belong to \(\varphi^n H^2_z\). In these spaces take orthogonal slots
\(\varphi^n K_\varphi,\ K_\varphi=H^2_z\ominus\varphi H^2_z\), with
\(P_{<T}\) the projection below \(T\). This decomposition is exhaustive
on each space since \(\bigcap_{n\ge0}\varphi^n H^2=0\), as is seen by
point evaluations. The product of two functions starting in slots
\(n,j\) starts in \(n+j\) when at least one has bounded analytic
coefficients after the indicated power is removed. The carry only
increases the starting slot.

The physical space \(\mathcal H=\overline{\mathcal A}^{L^2(\mu)}\)
requires in residue \(r\) and slot \(n\ge0\) the angular dependence
\[
             u^{r/d} \operatorname{span}(1,u,\ldots,u^n),          \tag{BR2}
\]
with \(K_\varphi\) coefficients, independent of \(v\). Indeed the
generators \(w^{dj+r}f(z)\) supply exactly these components for
\(f\in H^2_z\), and these conditions are closed. Physicality is
preserved by slot projection. Multiplication by \(y^M\) shifts
slots up \(M\) and multiplies angular coefficients by \(u^M\).

For \(\eta>0\), the norm is the ordinary weighted Hardy norm with
density \(W_\eta(w^d\bar\varphi)\). In particular for any \(n\ge1\)
\[
  h\in\mathcal H,\quad P_{<4n}h=0
   \quad\Longrightarrow\quad
       F V=h,\qquad \|V\|_\mu\le C(1+(n\eta)^{-1})^2\|h\|_\mu .    \tag{BR3}
\]
In fact remove the unimodular \(u^{r/d}\) for each residue before the
angular split of (Z6), and restore it after the split. The norm is
the Hilbert sum over residues. Stripping \(\varphi^n\) on the low
portion or \(y^n\) on the high one is valid by (BR2). Apply (Z4)
with \(P=\varphi,\ Q=w^d\), which are bidisk inner functions.

## 2. Scalar division with one negative slot

At each \(v\) take a common-bound analytic matrix right inverse
\(Z(z,v)\) of \(F(z,S_d(\varphi(z)v))\), supplied by [021, Theorem A].
The cyclic shift sends \(e_r\) to \(e_{r+1}\), and the last vector to
\(\varphi v\,e_0\). The hypotheses hold since the parent gap is on
the bidisk and the nonconstant inner function takes values in the
open disk. As a function of \(v\) the row is norm continuous in
\(H^\infty_z\), by polynomial approximation and contractivity.
Local inversion of the product with a fixed right inverse, followed
by a finite Borel subdivision, gives a measurable choice at twice
the bound. Set
\[
       Y(z,\xi,v)=(\varphi(z)v)^{-1}
            (\mathcal T_d Z(z,v))(\xi v^{1/d}).
\]
Here \(\mathcal T_d\) acts in the \(w\) variable. By (B2)–(B3)
on boundary roots, using the analytic matrix identity almost
everywhere in \(z\),
\[
                   R(v)Y=1,\qquad |Y|\le K=K_{\delta,m}.          \tag{BR4}
\]
The coefficients start in slot \(-1\), with bounded analytic
coefficients after multiplication by \(\varphi\). This follows
by reducing powers in the polynomial scalarization by
\(\xi^d=\varphi\). In particular we do **not** use a commutation
claim for the matrix inverses. Boundary values on root fibers are
enough.

Fix any \(L=\sum_{r<d}\xi^r \ell_r(z)\) with \(\ell_r\in H^2_z\)
and \(\|L\|_2\le1\). We will prove that at any fixed tolerance
\(\beta>0\) there is a common \(M\ge2\) such that \(y^M L\) admits
a physical division **in low slots** with error \(\le\beta\) and common solution norm.
This target is initially an **ambient** vector, and need not belong
to \(\mathcal H\). This distinction matters for correcting high slots.

Use (P22) with the scalar row \(R(v)\) at fixed \(z,\xi\), with
\(Y_p=\mathbb E_pY,\ d_p=Y_p-Y_{p-1}\), and multiply the whole
identity by \(L\). Write
\[
  G=(Y-\iota_{R(v)}\mathcal B_\infty)L,\qquad
  e_p=\|d_p L\|_2,\qquad
  \mathcal B_b=\sum_{p=1}^bY_{p-1}\wedge d_p .
\]
Since \(L\) does not depend on \(v,u\), conditional orthogonality
gives \(\sum e_p^2\le K^2\), \(\|\mathcal B_\infty L\|\le K^2\)
and \(L^2\) convergence of the sums in (P22) with \(L\) inserted.
All terms start in slot \(-2\) or higher. In particular
\[
                    R(v)G=L,\qquad\|G\|\le K+K^2 .              \tag{BR5}
\]

For \(N\ge1\) the estimates (P23) remain valid in the form
\[
 \begin{split}
    \|P_{<N}(H_p(R(v)) L)\|&\le C_K N\,2^{-p} e_p,\qquad p\ge2,\\
    \|P_{<N}((R(u)-R(v))U)\|&\le C\sqrt{N\eta}\|U\| .
 \end{split}                                                     \tag{BR6}
\]
In the first line the projection acts on the whole product. In the
second, \(U\) is independent of \(u\) given \(v,z,\xi\) and starts
in slot at least \(-2\). Indeed replace \(F\) by a smooth polynomial
cutoff in \(w\) retaining powers through \(d(N+2)\), of degree at
most \(2d(N+2)\). Its omitted part starts in slot at least \(N+2\).
Bernstein followed by the \(d\)-th root gives a bound
\(C\min(1,N\operatorname{dist}(u,v))\) for the resulting difference,
since the angular cut stays uniformly far from \(v\in E\), also
when comparing two points of \(E\). Apply the proof of (P23) with
\(d_p L\) and the uniform bounds for \(Y\). This proves (BR6).
For a retained initial part of (P22), replacing \(R(v)\) by \(R(u)\)
has projected cost \(C_K\sqrt{N\eta}\) by (BR6) and the right side
of (P22). The same estimate holds for the projected error
\(L-R(u)G\).

## 3. Physical approximation of the low slots

We give the changes to (P24) in detail. At a prescribed \(\beta>0\)
take \(T\ge4\) dyadic with \(T\eta\le\kappa\) for a sufficiently
small fixed \(\kappa\), and \(T=\infty\) if \(\eta=0\). We claim
there are common \(M\ge2,\kappa>0\) and \(V\in\mathcal H^m\) with
\[
        \|V\|\le K+K^2+1,\qquad
          \|P_{<T}(y^M L-F V)\|\le\beta .                      \tag{BR7}
\]
All constants still allow dependence on the accuracy and the fixed
parameters, and are independent of \(d,L\). We prove, with adjustable
small error, physical approximation of \(y^M P_{<T}G\).

Use the blocks \(2^t\le n<2^{t+1}\) and the extra block
\(-2\le n<1\). In (P22) times \(L\), keep the root and all
\(p<p_0\) on every block, and on block \(t\) also
\(p_0\le p\le t+q\), where \(q\) is large and \(p_0\ge q+4\).
By (BR6) the omitted tail costs \(C_K 2^{-q}\) on all blocks
together, using shifts in \(\ell^2_t\) as in (P24), and
\(C_K 2^{-p_0}\) on the extra block by Cauchy–Schwarz. Replace
\(R(v)\) by \(R(u)\) in the retained initial part on each block
at total cost \(C_K\sqrt{T\eta}\), again by (BR6). At \(T=\infty\)
this last expression means zero.

Each term now has the form of an array \(U(z,\xi,v)\) constant
on partition cells in \(v\), possibly multiplied or contracted
against \(F(z,w)\). At \(p\ge1\) these arrays are \(2d_p L\) and
the entries of \(d_p(Y_p+Y_{p-1})^{\mathsf T} L\) as in (P22),
so \(\|U\|_2\le C_K e_p\). The root has norm bounded by \(C_K\).
Write
\[
              U=\sum_{r=0}^{d-1}\xi^r U_r(z,I),\qquad v\in I .
\]
The coefficients start in slot at least \(-2\). For each \(z,I\),
their Hilbert norm over \(r\) and the fixed array indices is at most
\(C_K(\sum_r|\ell_r(z)|^2)^{1/2}\) by (BR4) and root averaging.
No supremum norm of the scalar polynomial \(L\) is required.

For the root and \(p<p_0\), approximate each of the functions
\(\mathbf1_I(v)v^{-r/d}\) on \(E\) by a polynomial in \(v^{-1}\)
using only powers \(v^{-k}\) for \(2\le k\le M\). The error is
uniform and arbitrarily small with \(M\) and a whole-circle
derivative bound independent of \(d,r\). In fact multiply the
target by \(v^2\) and use the last paragraph of Porous labels
with conjugate polynomials. For the fractional factors use the
compact family of exponents in \([0,1]\) and rotate the gap cut to
one fixed angle, absorbing the constant phases. The whole support
avoids a fixed neighborhood of the cut. Replace \(\xi^r\mathbf1_I(v)\)
by \(w^r\) times that polynomial at \(u\). The error for all residues
is bounded in Hilbert norm by the uniform polynomial error plus
\(C_{\rm early}\sqrt{\eta}\), times the coefficient norm and a
constant for the bounded number of cells. Here
\(\|u^{r/d}-v^{r/d}\|_{L^2(u\mid v)}\le C\sqrt\eta\) by the cut
separation. Estimate the early errors once over all slots. After
multiplication by \(y^M\), the resulting terms are physical:
\(y^M w^r u^{-k}=w^r y^{M-k}\varphi^k\), and the factor
\(\varphi^k\) cancels any two negative slots. This remains true
with the extra factor \(F\) and after projection, since the final
shift carries a slot projection into its translate.

For \(p\ge p_0\) first replace \(\xi^r\mathbf1_I(v)\) by
\(w^r b_I^{-r/d}\mathbf1_I(v)\) for an arbitrary representative
\(b_I\in I\). This costs
\[
                  C_K(2^{-p}+\sqrt\eta)e_p
\]
for that level by the root basis and the conditional Poisson bound.
This change is independent of the retained block, including for terms
multiplied by \(F\), so its cost is incurred just once per level.
Summed up to \(p\le \log_2 T+q\), this costs at most
\(C_K(2^{-p_0}+\sqrt{\eta(\log_2 T+q+1)})\), with the second
summand zero in the infinite case.

Now on a retained pair \(t,p\), put \(l=t-p+q\),
\(J=2^{t-3}\). Use (P20) with \(c=2^{-q-3}\) so the degree is at
most \(J\), taking \(p_0\) large enough. The polynomials there may
be required to have no powers of degrees 0 or 1. Indeed in the
contradiction proof of (P18) the chosen fixed bump is supported
a positive distance from frequency zero, hence its periodizations
eventually have no such powers. Composition with \(T_n\) having
zero constant term preserves this property.

Use positive labels for standalone arrays and for arrays against
the smooth cutoff of \(F\) retaining powers through \(dJ\), of
degree at most \(2dJ\). Use the conjugate labels against the
remaining part of \(F\), divisible by \(w^{dJ}\). Project to the
block after multiplication. The positive terms have angular powers,
apart from the phase in (BR2), from 0 to at most \(3J+1\le2^t\)
including the carry. For negative labels write a product of
\(w^r\) with a power from the remainder as \(w^s y^j\) with
\(0\le s<d,\ j\ge J\). Then \(w^s y^j u^{-k}=
w^s y^{j-k}\varphi^k\), \(2\le k\le J\). This gives physicality
even with the original two negative slots. One can first approximate
the remainder by polynomials preserving divisibility. Thus the
projected approximants are physical, also after the last \(y^M\).

The (P20) error estimate applies to the coefficient arrays in the
Hilbert sum over \(r\), since the factors \(w^r\) induce a unitary
basis at fixed \(z,v,u\) before the bounded row multiplication.
Its first term costs \(C_K\tau(1+l)^{-2}e_p\) and its second costs
\(C(1+l)^A\sqrt{\eta 2^p}\), by the pointwise coefficient estimate.
The block summation of (P24) gives total cost
\(C_K\tau+C_{K,q,\tau,a,D_0}\sqrt{T\eta}\).

Choose \(q\) large, then \(\tau\) small, next \(p_0\) large,
then the early accuracy and \(M\), finally \(\kappa\) small.
These choices give the desired distance estimate. In the infinite
case use the square-summable block errors and (BR5). For (BR7)
also use (BR6) for \(L-R(u)G\) below \(T\). The high part of \(G\)
does not affect this projection after multiplication by \(y^M F\).
Choose all errors with slack. This proves (BR7).

## 4. Paying for all the missing powers

We first obtain, for arbitrary
\(h=\sum_{r<d} w^r \ell_r(z)\), \(\sum_r\|\ell_r\|_2^2\le1\),
\[
    \forall\gamma>0\quad\exists N\ge2,\ C_\gamma<\infty:
    \quad \|y^N h-F V\|_\mu\le\gamma,\qquad
             V\in\mathcal H^m,\quad\|V\|_\mu\le C_\gamma .       \tag{BR8}
\]
The same \(N,C_\gamma\) work for all these targets, all \(d\),
all widths and all the other varying data. To pass from \(L\)
to \(h\), approximate \(v^{r/d}\) on \(E\) by
\(\sum_{k=0}^J c_{kr}v^{-k}\) uniformly to accuracy \(<\gamma/8\)
with common \(J\) and \(|c_{kr}|\le C_\gamma'\). This follows
by polynomial approximation on the arc avoiding the cut and
compactness in \(r/d\), as in Section 3. Thus
\[
          h=\sum_{k=0}^J u^{-k} L_k+\text{error},\qquad
          L_k=\sum_{r<d}\xi^r c_{kr}\ell_r(z),
\]
where \(\|L_k\|\le C_\gamma'\) and the error has norm
\(\le\gamma/8+C_\gamma''\sqrt\eta\) by the conditional Poisson
bound and root orthogonality. Take (BR7) for the normalized \(L_k\)
with \(\beta\) small compared with
\(\gamma/((J+1)(1+C_\gamma'))\). Multiply each resulting equation
by \(y^{J-k}\varphi^k\), restore the norms and add. These multipliers
preserve norm and do not lower slots. The target is the low part
of \(y^{M+J}h\) up to the stated approximation error. After further
decreasing \(\kappa\), the residual below \(T\) has norm \(<\gamma/2\).

Set \(N=M+J\). For \(0<\eta\le\kappa/8\), take \(T\) the largest
dyadic integer \(\le\kappa/\eta\). Now the entire residual from
the **physical** target \(y^N h\) and the summed physical column
is physical, with uniformly bounded norm. Its part in slots
\(\ge T\) is physical too. Solve for this part by (BR3) with
\(n=T/4\) and \(n\eta>\kappa/8\). At zero width take \(T=\infty\)
and no high correction. For \(\eta>\kappa/8\) ordinary product
division suffices since the weight is bounded above and below
in terms of \(\kappa\). This proves (BR8).

By (11) in \(w\) at powers \(d,dN\),
\[
           y=F X+y^N H,\qquad
        \|H\|_\infty\le s+1,\qquad
        \|X\|_\infty\le C(1+\log(1+N))^{\gamma_0}
\]
where the exponent \(\gamma_0\) denotes the fixed exponent of (11).
The bound has no \(d\) dependence. Therefore we can approximate \(y h\)
at any fixed accuracy with a uniform norm by \(X h+H V\).
In particular
\[
 \sup_{\sum\|\ell_r\|^2\le1}
  \inf_{\substack{V\in\mathcal H^m\\ \|V\|\le K_\lambda}}
       \left\|y\sum_{r<d}w^r\ell_r(z)-F V\right\|_\mu
                     \le\lambda\quad(\lambda>0).                \tag{BR9}
\]
Using (11) at \(0,dN\) instead would not give the required budget.

To remove this last \(y\), take the first column of the analytic
right inverse in [021, Theorem A] at \(S_d(0)\). It provides a
physical column \(B(z,w)\) of degree \(<d\) in \(w\) with
\[
        1-FB\in w^d H^\infty,\qquad
        \sup_z\left(\sum_{r<d}|B_r(z)|^2\right)^{1/2}\le K .
\]
The individual scalar sup norms may grow with \(d\). Let \(P\) be
a smooth \(w\) cutoff of \(F\) retaining powers through \(d\), of
degree \(\le2d\) and norm bounded by an absolute constant. Write
\(F=P+y A\) with \(A\) an algebra row of uniformly bounded norm.
Then
\[
      1=F B + y(C_0+y C_1-A B),\qquad
                  C_0+y C_1=(1-P B)/y .                        \tag{BR10}
\]
The \(C_j\) have degree \(<d\) and coefficient \(\ell^2\) norms
uniformly bounded in \(z\), by the degree bound and the ordinary
\(H^2_w\) norm of \(1-P B\) at each \(z\). Each component of \(B\)
also satisfies this bound. Apply (BR9) after normalization to
\(y C_0,\ y C_1\) and the \(m\) terms \(y B_i\). The external scalar
multipliers \(1,y,-A_i\) are uniformly bounded, analytic and preserve
\(\mathcal H\). The main column \(B\) has norm \(\le K\) by
averaging over the roots. Thus (BR10) gives any requested error
with one common budget in \(\mathcal H^m\). Taking half the target
tolerance first and approximating in the algebra proves (BR1).

For polynomial densities obeying the comparison and derivative
conditions of [Concentrated weights, (C2)](2026-12-26-concentrated-weights.md),
the estimate transfers to (3) without any degree bound on the
parent row. The theorem still requires an angular law of the stated
form. It gives no conclusion about unrestricted \(B_z\) or about
strictness at equality.
