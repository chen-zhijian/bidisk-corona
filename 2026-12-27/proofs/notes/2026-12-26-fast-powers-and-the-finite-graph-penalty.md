# Fast powers and the finite graph penalty

26 December 2026. In the setting of
[the ideal penalty theorem](2026-12-26-penalties-for-general-ideals.md),
we calculate the limit at a fixed parent and fixed penalty for
a graph whose large monomial grows in both coordinates. For
the original one-sided graph the calculation supplies a lower
bound. All powers here are taken **after** fixing the parent.
No compactness uniform over parents is used.

## 1. Statement

Fix an algebra row \(F\) with \(\delta\le |F|\le1\) on the
closed bidisk, \(A=A(\mathbb D^2), X=\mathbb T^2\),
\(t>0,\ 0<\eta<1\). Write \(I\ne0\) for a proper rotation
invariant closed ideal, for example \(wA\). It contains a
monomial, by Fourier projection. For
\(\Theta_j=z^{h_j} w^{k_j}\) with \(h_j\to+\infty\)
and integral \(k_j\), assume \(\Theta_j I\subset A\)
on \(X\). In particular \(k_j=-1\) is allowed for \(I=wA\).
Set
\[
  I_j=(\Theta_j-\eta)I,\qquad
  C_j(t)=\inf_{1-FY\in I_j}\|\,|1-FY|^2+t|Y|^2\,\|_\infty .
\]
These are closed ideals since \(|\Theta_j-\eta|\ge1-\eta\)
on \(X\). They are proper for all large \(j\). In fact write
\(k_j^-=(-k_j)_+\); all elements are divisible by
\(z^{h_j}w^{(k_j)_+}-\eta w^{k_j^-}\) since \(I\subset w^{k_j^-}A\).
The latter inclusion follows from the Fourier support.
Evaluate at \(w=1,\ z=\eta^{1/h_j}\).

On \(X\) put \(\kappa=t/|F|^2\), \(\kappa_*=\max_X\kappa\).
For \(D>\kappa_*\) define
\[
 \begin{split}
  \omega_D&=\eta^{-2}+(\eta^{-2}-1)
                         \frac{\kappa D}{D-\kappa},\\
  C_I(t;\omega)&=\inf_{1-FY\in I}
                 \|\,\omega|1-FY|^2+t|Y|^2\,\|_\infty,\\
  D_*&=\inf\{D>\kappa_*: C_I(t;\omega_D)< D\}.
 \end{split}                                                    \tag{FGP1}
\]
The weights decrease in \(D\); the set is nonempty by an
individual algebra inverse of \(F\). Then
\[
 \boxed{\qquad
    \liminf_j C_j(t)\ge D_*,
     \qquad \lim_j C_j(t)=D_*\quad\text{if }k_j\to+\infty .
       \qquad}                                                  \tag{FGP2}
\]
In the one-sided case \(I=wA,\ k_j=-1\), the residual
constraint is precisely the ideal \((z^{h_j}-\eta w)A\).
If both powers grow and \(I=wA\), the constraint is
\(w(z^{h_j}w^{k_j}-\eta)A\).

## 2. A pointwise disk calculation

Freeze \(x\in X,\ f=F(x),\ \kappa=t/|f|^2\).
Consider disk algebra columns \(Y(u)\) with fixed \(Y(0)=Y_0\)
and \(fY(\eta)=1\). Put \(r=1-fY\) and decompose
\[
           Y=(1-r)f^*/|f|^2+U,\qquad fU=0 .
\]
For any \(D>\kappa\), the upper bound
\[
      |r|^2+t|Y|^2=|r|^2+\kappa|1-r|^2+t|U|^2\le D
                                 \quad (|u|\le1)
\]
is possible exactly when
\[
                 \omega_D|1-fY_0|^2+t|Y_0|^2\le D .             \tag{FGP3}
\]
To verify this put \(A_0=\sqrt{(1+\kappa)D-\kappa}\) and
\[
    B=D-\kappa+\kappa r,\qquad
    y=A_0r/B,\qquad v=\sqrt{t(D-\kappa)}\,U/B .
\]
The identity
\[
 |B|^2-A_0^2|r|^2-t(D-\kappa)|U|^2
   =(D-\kappa)(D-|r|^2-\kappa|1-r|^2-t|U|^2)
\]
shows \(B\ne0\) on the specified ellipsoid and gives the
unit ball condition \(|y|^2+|v|^2\le1,\ fv=0\). The inverse is
\[
       r=\frac{(D-\kappa)y}{A_0-\kappa y},\qquad
       U=\frac{A_0\sqrt{(D-\kappa)/t}\,v}{A_0-\kappa y};
\]
here \(A_0>\kappa\). The interpolation requirement is
\(y(\eta)=0\). Divide \(y\) by \(B_\eta(u)=(\eta-u)/(1-\eta u)\).
The pair \((y/B_\eta,v)\) is in the closed unit ball on the
boundary and hence inside. At zero this requires
\(|y(0)|^2/\eta^2+|v(0)|^2\le1\), equivalent to (FGP3) by the
identity and \(A_0^2/(D-\kappa)=1+\kappa D/(D-\kappa)\).
It suffices to set \(y(u)=y(0)B_\eta(u)/\eta,\ v(u)=v(0)\)
and transform back. In particular the choices depend continuously
on all boundary parameters satisfying (FGP3) at \(D>\kappa_*\).

## 3. The extra variable

Let \(\mathcal B\) consist of continuous \(Y(x,u)\) on
\(X\times\overline{\mathbb D}\), analytic in \(u\), with
\(Y(\cdot,0)\in A^m\). For now impose
\[
       1-FY(\cdot,0)\in I,\qquad FY(\cdot,\eta)=1 .              \tag{FGP4}
\]
The infimum of the uniform penalty in this class is exactly
\(D_*\). Indeed every value is at least \(\kappa_*\) by the
condition at \(\eta\). For any strictly greater upper bound
\(D>\kappa_*\) on the penalty, (FGP3) yields the low column
estimate, with strict slack by decreasing \(D\) a little
and using monotonicity of the weights. Conversely a feasible
low column in (FGP1) extends continuously by Section 2.
With (FGP4) write \(1-FY=(u-\eta)S\). The quotient is continuous
and analytic in \(u\), including at the removed zero by the
Cauchy formula. Its constant term is in \(I\).

## 4. A uniform averaging inequality at the fixed parent

For any \(j\) choose feasible algebra \(Y_j\), write
\(1-FY_j=(\Theta_j-\eta)S_j,\ S_j\in I\), and use near
minimizers with uniformly bounded penalties. Such a bound
exists by the fixed inverse \(J\) of \(F\). The functions
\(Y_j,S_j\) are uniformly bounded since \(t>0,\ \eta<1\).

Average functions \(g\) on \(X\) to three circles by
\[
  (T_j g)(x,u)=\int_X\Phi_n(x/x')\phi_n(u/\Theta_j(x'))
                                           g(x')\,dm_2(x'),
\]
with product and single Fejér kernels of degrees
\(n=n_j\to\infty,\ n<h_j\). This is a probability
average for each \((x,u)\), because every nonzero frequency
in the last kernel has first-coordinate index of modulus at
least \(h_j\), too large for \(\Phi_n\). Likewise its
marginals on the differences of the first coordinate or the
last coordinate concentrate at 1 uniformly, as does that of
the second. More explicitly the integral of each of
\[
    |x_1-x'_1|^2,\quad |x_2-x'_2|^2,\quad |u-\Theta_j(x')|^2
\]
against this probability is \(2/(n+1)\) once \(n+1<h_j\);
choose such \(n\). This follows by expanding the three
first harmonics. The conclusion needs no growth assumption
on \(k_j\). Hence a fixed continuous \(F\) can be taken through
this average up to \(o(1)\) on uniformly bounded inputs.
The factor \(\Theta_j(x')\) can likewise be replaced by \(u\).

For algebra inputs \(T_jg\) is analytic in \(u\), since
the output index \((a,b,c)\) samples the coefficient of
\(g\) at \((a+h_jc,b+k_jc)\), impossible for \(c<0\).
The constant term is the product Fejér mean of \(g\),
so is in \(A\), and in \(I\) when \(g\in I\) by rotation
invariance. Set \(S=T_jS_j\) and
\[
       Y=T_jY_j+J\big(1-F T_jY_j-(u-\eta)S\big).
\]
The correction is \(o(1)\) in uniform norm by the preceding
estimates at this fixed parent. These columns satisfy (FGP4).
Jensen on the joint vector \((1-FY_j,\sqrt t\,Y_j)\)
bounds their penalty by the original one plus \(o(1)\).
This gives the lower bound in (FGP2), without interchanging
an infimum and a weak limit.

## 5. The recovery sequence

When \(k_j\to+\infty\), approximate any \(Y,S\) from Section 3
uniformly by polynomials in \(u\) with continuous coefficients,
keeping their exact constant terms. Approximate each positive
power coefficient by a trigonometric polynomial on \(X\).
For any fixed such approximation, substitute \(u=\Theta_j\).
For all sufficiently large \(j\) every positive power term
then belongs to \(A\), and even to \(I\), since the two
exponents exceed both exponents of a fixed monomial in \(I\).
The constant term of \(S\) is already in \(I\). Thus the
approximants give algebra columns \(Y'_j\) and \(S'_j\in I\).
Correct by
\[
             J\big(1-FY'_j-(\Theta_j-\eta)S'_j\big)
\]
in the column. For fixed \(J\) the extra penalty tends to
zero with the uniform approximation error. This proves
the upper bound in (FGP2). The low coefficient constraint
was essential. When \(k_j=-1\) the positive powers also
carry a constraint in \(w\), and this recovery argument does
not apply to unrestricted positive-power coefficients.

## 6. A useful quantitative lower bound

Since \(\kappa\ge t\), we have
\(\omega_D\ge A=\eta^{-2}(1+t(1-\eta^2))\).
Writing \(C_I(t)=C_I(t;1)\), (FGP2) implies
\[
   \liminf_j C_j(t)\ge A\, C_I(t/A).                            \tag{FGP5}
\]
In particular in the one-sided case, for the supremum over
parents of fixed gap and length and arbitrary large powers,
failure implies a lower bound at least
\(\eta^{-2}(1+t(1-\eta^2))S_z^2\), using \(S_w=S_z\).
The order of operations is legitimate because the supremum
over exponents dominates the limit inferior at each fixed
parent. If \(|F|=1\) on \(X\), the exact test (FGP1) uses a
constant \(\omega_D\) and reduces to
\(\omega_D C_I(t/\omega_D)<D\).
There is no deduction of uniform approximation from this
lower bound alone.

## 7. The one-sided lower bound can be strict

Take \(F=(1,B_c(w))/\sqrt2,\ c=1/2\), with
\(B_c(w)=(c-w)/(1-cw)\). This is a closed-bidisk parent
of gap \(1/\sqrt2\), with boundary norm one. Let \(I=wA\),
\(\eta^2=9/10,\ t=10\). For every \(h\ge1\) the one-sided
constraint \(1-FY\in(z^h-\eta w)A\) implies \(FY=1\)
at \(w=c,\ z=(\eta c)^{1/h}\). Thus \(|Y|\ge\sqrt2\)
there and \(C_j(10)\ge20\) by the maximum principle.
The constant column \((\sqrt2,0)^t\) attains 20 exactly.

On the other hand the low constant column
\(Y_0=F(0)^*/|F(0)|^2\) has squared norm \(8/5\) and
\[
       R_0=\frac{c(c-B_c(w))}{1+c^2}\in wA,\qquad
                                   \|R_0\|_\infty=3/5 .
\]
At \(D=18\), \(\kappa=10\) and \(\omega_D=65/18\).
Therefore \(t|Y_0|^2+\omega_D|R_0|^2\le16+13/10<18\).
By continuity \(D_*<18\). In particular the two-sided
limit in (FGP2) is strictly less than the one-sided value,
even with a fixed gap, a fixed length and an inner boundary row.

## 8. The case with no initial ideal constraint

The calculation also allows \(I=A\) when \(k_j\ge0\).
The ideals \(I_j\) are still proper, and the proof used
no properness of the initial ideal. Write \(M\) for the
infimum uniform inverse norm of \(F\). Then
\[
              C_A(s;1)=\frac{s M^2}{1+sM^2}\qquad(s>0).        \tag{FGP6}
\]
Indeed use a scaled near inverse for the upper bound,
with scaling \(1/(1+sM^2)\). For the lower bound use (PGI3)
with the zero ideal at a minimizing constant vector (the
cost for the zero ideal at parameter 1 is \(M^2\)).
At that probability \(|\int FY|\le\|Y\|_2/M\), so
\(\int |1-FY|^2\ge(1-\|Y\|_2/M)_+^2\). Minimize the sum
with \(s\|Y\|_2^2\) to get the stated lower bound.

In particular if the boundary norm of \(F\) equals one
everywhere, the two-sided limit \(D_*\) with \(I=A\) is the
infimum over \(D>t\) satisfying
\[
                   \frac{1}{t M^2}+\frac{1}{\omega_D}>
                                                   \frac1D .   \tag{FGP7}
\]
For a sequence of such parents with \(M\to\infty\)
the corresponding limits \(D_*\) tend to
\[
      D_\infty(t,\eta)=
         \frac{1+t+\sqrt{(1+t)^2-4\eta^2 t}}{2\eta^2}.          \tag{FGP8}
\]
Indeed \(\omega_D\) decreases from infinity as \(D\downarrow t\)
is approached from above, in the sense that its derivative in
\(D\) is negative and its right limit at \(t\) is infinite.
The equation \(D=\omega_D\) has unique root above \(t\),
given by (FGP8). For each fixed \(D\) strictly between \(t\)
and this root, (FGP7) eventually fails. Every \(D\) above
the root satisfies it. This verifies the iterated limit,
first the two powers at each parent, then the inverse cost.
The statement is conditional on the indicated sequence
and does not assert existence of such parents.
