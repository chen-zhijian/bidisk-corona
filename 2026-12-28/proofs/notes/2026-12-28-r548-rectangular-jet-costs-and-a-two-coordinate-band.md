# R548. Rectangular jet costs and a two-coordinate band

28 December 2026. Endpoint. We extend R547 to simultaneous cuts in the two coordinates. A commutator with **one** of the cutoffs resolves a support problem in the doubly high term. A short transfer controls the two residuals without invoking bounded splitting of arbitrary mixed spectra. For a pair, the function defining all the bands again comes from any one inverse.

## 1. Rectangular data and a correction of the residual

Use the bidisk algebra \(A\), fixed \(m,\delta\), and rows satisfying \(\delta\le |F|\le1\) on the closed bidisk. Take integers \(0\le a<b\le\infty,\ 0\le c<e\le\infty\), and write
\[
 N=\inf\{\|Y\|_\infty:z^a w^c=FY+z^b U+w^e V\}.
\]
Omit infinite-endpoint terms everywhere. All inputs are analytic algebra functions. Use the following test on a torus probability \(\mu\), with \(h>0,\ \kappa\ge1\):
\[
 \left|\int T\,d\mu\right|\le h\int(|Y|+\kappa|U|+\kappa|V|)\,d\mu
 \quad\text{if }z^a w^c T=FY+z^b U+w^e V.                    \tag{RB1}
\]
No bound of \(|U|+|V|\) by \(1+|Y|\) is available on such representations of \(T=1\).

We use instead the following linear construction for fixed \(F,b,e\):
\[
 E\in z^b A+w^e A
   \quad\Longrightarrow\quad
 E=FL+z^b U+w^e V,\qquad
          \|L\|+\|U\|+\|V\|\le C\|E\| .                       \tag{RB2}
\]
The constant is uniform. For two finite endpoints, let \(S_t^z,S_t^w\) be the smooth multipliers of R547 §2. Then \(S^z_{b/2} E\in w^e A\) since the multiplier vanishes on indices \(\ge b\). The difference belongs to \(z^r A\) with \(r=\lceil b/2\rceil\). Both are bounded by \(C\|E\|\). For \(r<b\) use \(z^r=FL_0+z^b U_0\) with bounded costs, by P01 (11) or R353 (EOC1) at bounded ratio. If \(s<1\) one can use uniform inversion. At \(r=b\) no transfer is needed. Multiply by the actual quotient of the difference by \(z^r\). For an infinite endpoint the remaining residual already has a single factor, or is zero. This proves (RB2). The allowance of the column \(L\) matters in view of the mixed splitting problem in R526.

Thus in computing \(N\) we can find a representation with all three norms bounded by \(C(1+N)\), by applying (RB2) to \(z^a w^c-FY\) at unit slack and adding the correction to \(Y\). In particular (RB1) implies \(1\le Ch\kappa(1+N)\).

## 2. Pair symbols and the claim

Use \(m=2,\ d=\iota_F\) and \(J,G,R=G\wedge J\) as in R547. Use also a second inverse \(G'\) with the coordinates transposed, continuous in \(w\) with first disk algebra entries, \(\|G'\|\le K\). Write \(R'=G'\wedge J\). On the torus,
\[
  dR=J-G,\qquad dR'=J-G',\qquad R-R'=G\wedge G',\qquad
                          \|R-R'\|\le K^2 .                   \tag{RB3}
\]
For the third identity expand \((G-J)\wedge(G'-J)=0\). In particular \(R\) has nonnegative \(w\) frequencies and \(R'\) nonnegative \(z\) frequencies. Set
\[
 \begin{gathered}
 S=S^z_{4b},\qquad T=S^w_{4e},\qquad
 Q=(S-S^z_{a/2})(T-S^w_{c/2})R,\qquad
 \mathcal A_0=z^{-a}w^{-c}A,\\
 D=\operatorname{dist}_{C(\mathbb T^2)}(Q,\mathcal A_0).
 \end{gathered}
\]
The conventions at zero and infinity in R547 apply. For finite ends \(Q\) only uses
\(a/2<|k|\le8b,\ c/2<l\le8e\) in indices \((k,l)\). We claim
\[
 \boxed{\quad N\le C+D,\qquad D\le C(1+N),\qquad
       \operatorname{dist}_{L^1(\mu)}(Q,\mathcal A_0)
               \ge h^{-1}-C(1+\kappa)\ \text{under (RB1)} .\quad} \tag{RB4}
\]
The constants depend only on the gap, the disk bounds and the fixed smooth cutoffs. In fact a jet arbitrarily close to the first upper bound has **both residuals bounded by a fixed constant**, as shown below.

## 3. High frequencies in both directions

We first prove
\[
               J-d ST R=X+z^b H+w^e I,\quad
          \|X\|\le C,\quad H,I\in A^2 .                        \tag{RB5}
\]
Here \(X\) is a continuous torus column. There is no bound required on \(H,I\). The one-coordinate statements of R547 (FD5), together with (RB3), already give
\[
  d(1-S)R\in z^b A^2+\mathcal B_C,\qquad
  d(1-T)R\in w^e A^2+\mathcal B_C ,
\]
where \(\mathcal B_C\) means a continuous column of norm at most \(C\). For the second statement apply (FD5) to \(R'\) and use \(\|R-R'\|\le K^2\) in passing to \(R\). For infinite ends the corresponding high terms vanish.

For finite \(b,e\) we need the doubly high term. Write
\[
 d(1-T)(1-S)R=(1-T)d(1-S)R+C_R,\qquad
            C_P=[d,1-T](1-S)P .                               \tag{RB6}
\]
The first term on the right belongs to \(z^b w^e A^2+\mathcal B_C\). In fact \(1-T\) maps \(z^b A^2\) into \(z^b w^e A^2\) and is bounded on continuous functions. The following three support facts apply to the commutator.

* \(C_R\) has \(w\) frequencies strictly above \(4e\). Both terms in (RB6) defining it have this property because \(R\) has nonnegative \(w\) frequencies and \(F\) is analytic.
* \(C_{R'}\) has \(z\) frequencies strictly above \(4b\), by the analogous support of \((1-S)R'\) in \(z\). Its \(w\) frequencies are at least \(-8e\), since \([d,1-T]=Td-dT\), and \(T\) is supported within \([-8e,8e]\).
* \(\|C_R-C_{R'}\|\le C\), by (RB3) and uniform boundedness of all operators in this difference.

Apply the smooth multiplier \(\psi(l/e)\) from R547 §3 in \(w\), equal to one on \([-8,1]\) and zero on \([2,\infty)\). It kills \(C_R\), hence its application to \(C_{R'}\) is bounded by \(C\). Subtracting this application from \(C_{R'}\) leaves an element of \(z^b w^e A^2\). Therefore \(C_R\in z^b w^e A^2+\mathcal B_C\). The support assertions for continuous functions follow by product Fejér approximation. Expanding \(1-ST=(1-S)+(1-T)-(1-S)(1-T)\) now proves (RB5), using \(J-dR=G\).

The commutator is used because the raw doubly high expression with \(R'\) can have arbitrarily negative \(w\) frequencies. A one-sided projection on all those frequencies has no uniform bound here.

## 4. From the symbol to the actual columns

Replacing \(ST R\) in (RB5) by \(Q\) introduces an element of \(\mathcal A_0\) and a bounded function before applying \(d\). Indeed \(S^z_{a/2}T R\) and \(S^z_{a/2}S^w_{c/2}R\) belong to \(\mathcal A_0\), since \(R\) is analytic in \(w\). In \(S S^w_{c/2}R\) replace \(R\) by \(R'\) with bounded error, obtaining a member of \(\mathcal A_0\). Thus
\[
                J=d(Q+V_0)+X_0+z^b H+w^e I,
              \quad V_0\in\mathcal A_0,\quad\|X_0\|\le C.
\]
For any \(V_1\in\mathcal A_0\) the column
\[
            Y=z^a w^c(X_0+d(Q-V_1))
\]
belongs to \(A^2\), by subtracting \(d(V_0+V_1)\) and the two analytic high terms from \(J\) before multiplying by \(z^a w^c\). Its residual satisfies
\[
 z^a w^c-FY=z^a w^c(1-FX_0)\in z^b A+w^e A,\qquad
                         \|z^a w^c-FY\|\le C.                  \tag{RB7}
\]
Here \(Fd=0\) on exterior degree two, so the norm bound is **independent of the comparison function**. Apply (RB2) to this residual. The corrected jet has both residual coefficients bounded by \(C\) and its column has pointwise norm at most \(C+|Q-V_1|\). This gives the first claim and the relative claim in (RB4) by taking the infimum, with (RB1) used before infimizing.

## 5. Reverse bound and tests

Use the three inputs from §1 of norm at most \(C(1+N)\). As in (FD6),
\[
  R=z^{-a} w^{-c} G\wedge Y+V_0+
                  z^{b-a} w^{-c}U R+z^{-a} w^{e-c}V R ,
                       \qquad V_0\in\mathcal A_0 .              \tag{RB8}
\]
Indeed the kernel column \(z^a w^c J-Y-J(z^b U+w^e V)\) equals \(d\) of its wedge on the left with \(J\). Wedge the resulting identity on the left with \(G\).

Apply \(ST\). The first term costs at most \(C(1+N)\) and the second stays in \(\mathcal A_0\). In the third term first apply \(S\), using the smooth split (FD7). The multiplier \(\chi(k/(4b))\sigma((k+a)/b)\) kills the replacement with \(R'\) since \(R'\) has nonnegative \(z\) frequencies. The error costs at most \(C\|U\|\) by (RB3). For the complementary multiplier keep \(R\) to retain \(w\) frequencies at least \(-c\). Its output belongs to \(\mathcal A_0\) since it also has first frequencies above \(-a\). Applying \(T\) preserves these estimates. For the fourth term replace \(R\) by \(R'\) throughout at cost \(C\|V\|\), then exchange the two coordinates and roles of \(R,R'\) in the preceding argument. Infinite-endpoint terms are absent as usual. This bounds the distance of \(ST R\) and hence of \(Q\), by the comparison in §4.

As checks, with \(c=0,\ e=\infty\) the rectangular result recovers the one-coordinate estimates with at most a bounded error from deleting the mean in \(w\). At \(a=c=0,\ b=e=\infty\) it recovers the unshifted distance in R504 since the remaining mean terms are analytic or bounded modulo the algebra. If \(b\le2(a+1)\) the first short transfer alone gives bounded \(N\) independent of the second side, so the corresponding band distances must be bounded too. These implications use neither a bound on a singular one-sided Fourier projection nor equality of the two residual costs.

The open question is whether many such rectangles can carry large distances on one row. The next test is to split (RB1) adaptively in the two directions while retaining all earlier constraints, and to compare the resulting lower bounds with energy estimates on the same scalar \(R-R'\).
