# Correcting the exterior recurrence in the kernel of the final row

26 December 2026. Working proof. The selection and its pointwise
norm control are those of
[033, §§3–5](../../output/pdf/bidisk-corona-2026-12-24/notes/033-successive-frequency-blocks.tex).
Here we allow successive frequency rectangles to overlap in both
coordinates and bound an accumulated term modulo the algebra.
This step removes the upper growth requirement in (AV2) when
individual steps have a bounded delayed inverse. In particular
it applies to a correction of an ungapped chain whose original
rectangles have arbitrarily small positive relative separation.
The proof works also on one weighted space at a time.

## 1. The criterion

Use the chain \(F=F_n,\ F_t=F_{t-1}+D_t\) in (AV1) of
[the averaging note](2026-12-26-averaging-frequency-boundaries.md)
with constant \(F_0\), polynomial rows of length \(m\) and
\(\delta\le |F_t|\le b\) on the closed bidisk. Use componentwise
order and arithmetic on pairs of exponents, and write
\(Z^S=z^{S_1}w^{S_2}\). Assume
\[
 \begin{gathered}
 S_t=(U_t,V_t)\text{ nondecreasing},\quad
 S_t\ge C^{-1}\lambda^{t-s}S_s\quad(0\le s<t\le n),\\
 {\rm supp}\,\widehat D_t\subset [P_t,S_t],\qquad
 c_0 S_{t-1}\le P_t\le S_t
   \quad(1\le t\le n),                                        \tag{EK1}
 \end{gathered}
\]
where all pairs have positive integer coordinates, \(\lambda>1\),
\(0<c_0\le1,\ C\ge1\). There is **no upper growth condition**.
Suppose for every fixed \(0<\tau<1\) we have algebra columns
\[
          F_t Y_t= Z^{\lfloor\tau P_t\rfloor},\qquad
                       \|Y_t\|_\infty\le B_\tau.               \tag{EK2}
\]
Only one fixed sufficiently small \(\tau\) will be needed,
independent of \(n\). By (V1) this hypothesis holds in particular
if one ratio of the coordinates of \(S_t\) to those of \(P_t\)
is bounded, with the coordinate allowed to change. Indeed for
\(u=\lfloor\tau (P_t)_1\rfloor\ge1\) the degree in \(z\) is at
most a constant times \(u\), and one multiplies the solution
by the required power of \(w\). When \(u=0\), the degree is
bounded. Solve for \(z\) by (V1) and use an inverse of \(F_t(0,w)\)
in the disk algebra to reduce \(z\) to one as in [033, §2].

Let \((\sigma,H)\) be a probability and a closed \(A\)-invariant
subspace of \(L^2(\sigma)\) as in (AV3). Assume the two estimates
\[
  \sum_t\|D_t P_E(Z^{S_t})x\|_2^2\le L\|x\|_2^2,\qquad
          x\in E,\quad E=H,\overline{H^\perp}.                 \tag{EK3}
\]
Then multiplication by \(F\) has a linear right inverse on
\(H\) of norm at most a constant depending only on the displayed
fixed bounds. If all laws with analytic closures are so covered
with uniform constants, there is a uniform algebra inverse.
For a single chain the latter conclusion follows also with
\(\sup_{\mathbb T^2}\sum_t |D_t|^2\le L\) instead of (EK3).

## 2. Grouping a fixed number of steps

Group consecutive steps in groups of \(J\), with only the last
possibly shorter. Number the groups by \(i=1,\ldots,N\).
Use \(k_i=\min(iJ,n),\ k_0=0\), and
\[
 f_i=F_{k_i},\quad \Delta_i=f_i-f_{i-1},\quad
       B_i=S_{k_i},\qquad
    A_i=\max(\mathbf1,\lfloor c_0 P_{k_{i-1}+1}\rfloor).
\]
These \(B_i\) are pairs of upper degrees, distinct from the
scalar cost \(B_\tau\) in (EK2). Every monomial of
\(\Delta_i\) has exponents at least \(A_i\), since all later
lower pairs in the group are at least \(c_0 S_{k_{i-1}+1}\).
Write \(B_0=S_0\), though \(f_0\) is constant. We have
\[
     A_i\ge c_* B_{i-1},\quad A_i\le B_i,\qquad
             c_*=c_0^2/2 .                                    \tag{EK4}
\]
Fix \(0<\alpha<c_*/1000\). Taking \(J\) sufficiently large
in terms of (EK1) and \(\alpha\) ensures that
\[
      B_{i-2}\le\alpha A_i\quad(i\ge2),\qquad
      B_{i-1}\le\alpha A_{i+1}\quad(i<N),                      \tag{EK5}
\]
since the intervening group is full. Increase \(J\) if needed
so \(B_i\ge4B_{i-1}\) for every nonfinal group.

There is a uniformly bounded torus column \(u_i\) solving
\(f_i u_i=1\) with pole at most \(\alpha A_i\). The pole
convention is that multiplication by
\(Z^{\lfloor\alpha A_i\rfloor}\) gives an algebra column.
To see this, take \(\tau\le\alpha c_0/2\) in (EK2) for the
first step of the group, and divide the column by the monomial.
At any later step \(t\) in the same group transport the column
by left multiplication by
\[
           I_m-Y_t(D_t/Z^{\lfloor\tau P_t\rfloor}).
\]
This is an algebra matrix of norm at most \(1+2b B_\tau\),
whose pairing on the left with \(F_t\) equals \(F_{t-1}\).
The product uses fewer than \(J\) factors. The cost can be
exponential in this fixed \(J\). It only enters the final
constant.

## 3. A bounded recurrence before making it analytic

We give the details to distinguish the part of [033] that
needs the old separation from the part that holds unchanged.
Write \(s_i=|f_i|^2,\ p_i=f_i^*/s_i,\ \gamma_i=e^{-c s_i}/s_i^2\)
on the torus with \(0<c<1/(2b^2)\). For a fixed \(0<r<1\)
sufficiently near one set
\[
            E_i=\sum_{a=1}^i r^{i-a}|\Delta_a|^2,
                    \qquad E_0=0 .
\]
There are
approximating trigonometric polynomials \(\widetilde p_i\)
and \(\widetilde\gamma_i\), with poles at most \(\alpha A_i\)
for \(i\ge1\) and exact initial constants, such that
\[
               |\widetilde p_i-p_i|+
               |\widetilde\gamma_i-\gamma_i|\le C\sqrt{E_i}.  \tag{EK6}
\]
Indeed approximate each function of the row by polynomials
in \(f,\bar f\) of degree \(O(l+1)\) in \(\bar f\), with
Lipschitz error \(O(\theta^l)\), \(0<\theta<1\), on the row
range. This follows by Taylor expansion of the scalar functions
of \(s\) at \(b^2\), on \([\delta^2,b^2]\), including one
derivative. Telescope the changes at \(a\le i\), using the
polynomial with \(l=i-a\) for \(l\) large, and omitting the
bounded number of recent changes. For \(i-a=l\ge1\),
\(B_a\le 2^{-(l-1)} B_{i-1}\) because all groups through
\(i-1\) are full. Thus for large enough \(l\) the pole
\(O(l+1)B_a\) fits \(\alpha A_i\) by (EK4). Sum the errors
by Cauchy-Schwarz with \(r>\theta^2\), enlarging the constant
for the omitted terms. Put
\[
          q_i=\widetilde p_i+(1-f_i\widetilde p_i)u_i,\quad
                         q_0=p_0 .
\]
Then \(f_iq_i=1,\ |q_i-p_i|\le C\sqrt{E_i}\), and the poles
of \(q_i\) are at most \(2\alpha A_i\).

Use column bivectors with
\(\iota_f(v\wedge w)=(fv)w-(fw)v\). Start \(W_0=0\).
For the step from \(f=f_{i-1}\) to \(g=f_i=f+\Delta\)
use \(q=q_{i-1},q'=q_i,W=W_{i-1}\), and set
\[
 \ell_i=1+c\Delta f^*,\qquad
 h_i=-M^{-2}\widetilde\gamma_{i-1}(\Delta\wedge f)W,\qquad
      W_i=(\ell_i+h_i)W+q'\wedge q,\qquad T_i=q_i+\iota_{f_i}W_i .
                                                                  \tag{EK7}
\]
Thus \(f_i T_i=1\). These are continuous boundary fields.
For sufficiently large fixed \(M\),
\[
                 \sup_i\big(\|W_i\|_\infty+
                              \|T_i\|_\infty\big)\le C .       \tag{EK8}
\]
For precision, here is the pointwise verification. Put
\(R_i=W_i+p_i\wedge q_i,\ m_i=M e^{c s_i/2},\ X_i=R_i/m_i\).
Use unprimed symbols at the old step and primes at the new,
\(d=|\Delta|,\ E=E_{i-1}\). Assume \(|X|\le1\), so
\(|W|\le C M,\ |h_i|\le C d/M\). Expanding gives
\[
 \begin{split}
 R'={}&(\ell_i+h_i)R+p'\wedge p
       +(p'-(\ell_i+h_i)p)\wedge(q-p)\\
     &+(q'-p')\wedge(p-p')+(q'-p')\wedge(q-p).
 \end{split}
\]
The last three terms cost \(O(d^2+E)\) by (EK6) and
\(E_i=rE+d^2\). With inner product linear in its first argument,
put \(A=\overline{\Delta\wedge f}/(s^2 m_{i-1})\) and
\(\beta=\ell_i e^{c(s-s')/2}\). Then
\[
 \begin{gathered}
   (p'\wedge p)/m_i=A+O(d^2/M),\qquad
   h_i=-\langle X,A\rangle+O((d^2+E)/M),\\
   X_i=\beta X+A-\langle X,A\rangle X+O((d^2+E)/M),\qquad
         |\beta|^2\le e^{-c d^2/2}\le 1-c_1 d^2 .
 \end{gathered}
\]
The first two estimates use \(p'\wedge p=\overline{\Delta\wedge f}/(s's)\),
\(|s'-s|\le 2b d\), (EK6), and
\(\gamma_{i-1}/M^2=1/(s^2 m_{i-1}^2)\).
The last one uses \(s'-s=2\Re(\Delta f^*)+d^2\).
Since \(\beta-1=O(d)\), writing \(U=1-|X|^2\) gives
\[
    1-|X_i|^2\ \ge\
       U+c_1 d^2(1-U)-C(dU+d^2+E)/M .
\]
Here the linear term in the real inner product of
\(A-\langle X,A\rangle X\) with \(X\) equals
\(U\Re\langle A,X\rangle\). Decrease \(c_1>0\) so
\(4b^2 c_1\le(1-r)/4\), then take \(M\) large. The last
lower bound is at least
\((1+r)U/2+(c_1/2)d^2-C E/M\).
For fixed sufficiently small \(\kappa>0\) with
\(\kappa\le c_1/2,\ \kappa E_i\le1/2\) for all \(i\), impose
\(C/M\le(1-r)\kappa/2\). The inequality \(U\ge\kappa E\)
then propagates, starting at \(X_0=0\). This proves (EK8).
No support assertion for \(\ell_i\) has been used.

## 4. Moving the nonanalytic term into the final kernel

The change from [033] is here. Define for \(i\ge2\)
\[
        N_i=c(\Delta_i\Delta_{i-1}^*)W_{i-1},\qquad N_1=0,
                      \qquad N_*=\sum_{i=1}^N N_i .
\]
We claim the exact identity modulo the algebra
\[
                  T_N-\iota_F N_*\in A^m .                     \tag{EK9}
\]
We spell out the pole bounds. Inductively
\[
          {\rm pole}(W_i)\le 2 B_{i-1}+4\alpha A_i .
\]
Before step \(i\ge2\) this gives, using (EK4)–(EK5),
\[
   {\rm pole}(W_{i-1})
        \le 2 B_{i-2}+4\alpha A_{i-1}
        \le (2\alpha+4\alpha/c_*)A_i\le A_i/100 .
\]
It also gives \({\rm pole}(W_{i-1})\le B_{i-1}\), since
\(B_{i-1}\ge4B_{i-2}\) and \(A_{i-1}\le B_{i-1}\).
The initial \(W_0\) is zero. In \(h_i\) the conjugate
approximant costs at most \(\alpha A_{i-1}\le\alpha A_i/c_*\)
and the old \(W\) costs at most \(A_i/100\). The positive
powers \(A_i\) thus make both \(h_i\) and \(h_i W\) analytic.
The pole of \(\ell_i W\) is at most \(2 B_{i-1}\), and the
pole of \(q'\wedge q\) is at most
\(2\alpha A_i+2\alpha B_{i-1}\). This proves the induction
by (EK7). Such inequalities with real right sides mean the
integer poles are bounded by their componentwise floors.

Contract (EK7) to get
\[
   T_i-T_{i-1}=-(\Delta_i q)q'+\iota_{\Delta_i}W+
               h_i\iota_{f_i}W+(\ell_i-1)\iota_{f_i}W .       \tag{EK10}
\]
Indeed \(f_i q=1+\Delta_i q\) and \(f_i q'=1\).
The first three terms are analytic by the bounds just proved,
including \(2\alpha(A_i+B_{i-1})\le A_i\) for the first.
For \(i\ge2\) replace \(f_{i-1}^*\) in \(\ell_i-1\) by
\(\Delta_{i-1}^*\) modulo analytic terms in (EK10). The
discarded \(f_{i-2}^*\) costs at most \(B_{i-2}\le\alpha A_i\),
within the powers of \(\Delta_i\) after the pole of \(W\).
Thus the only remaining term is \(\iota_{f_i}N_i\).
Now
\[
    {\rm pole}(N_i)\le 2 B_{i-1},\qquad
                            \iota_{F-f_i}N_i\in A^m .
\]
For \(i<N\) the tail has powers at least \(A_{i+1}\) by
(EK1) and the definition in Section 2, so use (EK5).
The final tail vanishes. Replace \(f_i\) by \(F\) in the
remaining term and telescope (EK10), proving (EK9).
No growth estimate for \(\|N_*\|_\infty\) has been assumed.

## 5. A bound for the kernel correction

For \(i\ge2\) set \(Q_i=Z^{2B_{i-1}}\). In either space \(E\)
of (EK3),
\[
  \sum_{i\ge2} \left(
     \|\Delta_i P_E(Q_i)x\|_2^2+
     \|\Delta_{i-1} P_E(Q_i)x\|_2^2\right)
                           \le C(1+L)\|x\|_2^2.                \tag{EK11}
\]
In fact every fine index in either group is within \(J\)
of \(k_{i-1}\). Apply (RP2) of
[the correction note](2026-12-26-repairing-partial-rows.md)
with exponent two, summing the finitely many offsets and using
Cauchy-Schwarz within a group. The proof of (RP2) uses only
lower growth and (EK3).

Let \(x\in H,\ y\in H^\perp\) be unit vectors. For each scalar
entry \(n_i\) of \(N_i\), the fact \(Q_i n_i\in A\) gives
\[
 |\langle n_i x,y\rangle|
 \le C\|\Delta_i P_H(Q_i)x\|_2
       \|\Delta_{i-1}P_{\overline{H^\perp}}(Q_i)\bar y\|_2 .
\]
Indeed the input in \(Q_i H\) is killed by the pairing, and
\(n_i H\subset\bar Q_i H\) eliminates the part of \(y\)
in \(\bar Q_i H^\perp\). Use (EK8) for \(W_{i-1}\).
Sum and apply (EK11). Denoting componentwise projection
onto \(H\) by \(\Pi\), this gives
\[
           \|(I-\Pi)(N_* x)\|_2\le C(1+L)\|x\|_2
                                 \qquad(x\in H).              \tag{EK12}
\]
For \(x\in H\), form the column
\[
       \mathcal R x=(T_N-\iota_F N_*)x+
                           \iota_F\Pi(N_* x)
                   =T_N x-\iota_F(I-\Pi)(N_* x).
\]
The first representation is in \(H^m\) by (EK9) and
invariance. The second has bounded norm by (EK8), (EK12).
Since \(F\iota_F=0\), \(F\mathcal R x=x\) exactly. This proves
the weighted assertion. If all probability tests are covered,
the minimax argument at the end of (AV12) supplies an algebra
inverse. For a fixed chain with a pointwise square bound, we
can simply use \(T_N-\iota_F N_*\) itself. In that case
\(\sum_i|\Delta_i|^2\le J L\) pointwise, so
\(\|N_*\|_\infty\le C J L\) by Cauchy-Schwarz and (EK8).

## 6. Consequence for rectangles with one bounded width per step

Suppose \(F=F_0+\sum_t D_t\) with \(F_0\) constant, parent
gap \(\delta\le |F|\le1\), and rectangles
\[
 \begin{gathered}
  {\rm supp}\,\widehat D_t\subset[p_t,U_t]\times[q_t,V_t],\\
  p_{t+1}\ge(1+\eta)U_t,\qquad q_{t+1}\ge(1+\eta)V_t,\qquad
             \min(U_t/p_t,V_t/q_t)\le A,                       \tag{EK13}
 \end{gathered}
\]
where \(\eta>0\) is arbitrary and fixed. Then there is an
algebra inverse with norm bounded only by \(m,\delta,\eta,A\).
In particular the smaller ratio may alternate without any
bound on the other ratio. Neither the stronger ratio condition
(SG2) nor the gap on the intermediate rows in [033, Theorem 2]
is required.

Here are the checks for applying the criterion. First use
the smooth one-coordinate extraction and (SG4) in
[the small-gap note](2026-12-26-small-relative-gaps.md).
These give uniformly bounded partial rows and (EK3) for all
laws and both spaces, without (SG2). The lower growth in
(EK1) holds using the initial pair \((p_1,q_1)\) and fixed
multiplicative slack. Apply (RP1)–(RP9) through the construction
of the added polynomial entries. Only (RP2)–(RP9) are used,
not the final invocation of the averaging theorem. None of
these steps uses upper growth. Write \(C_t\) for the added
entry at \(t\). At any index \(t<n\) where
\[
          p_{t+1}\ge R U_t\quad\text{or}\quad
          q_{t+1}\ge R V_t
\]
set \(C_t=0\) instead. For \(R\) a large constant in terms
of \(\eta,\delta\) the old partial row already has gap
\(\delta/2\) there by the dilation argument in (GR5) of
[the grouping note](2026-12-26-grouping-small-gaps.md).
This omission preserves the individual square bounds for
\(C_t,C_{t-1}\). Both endpoints have zero added entry.

For the corrected row \([F_t,C_t]\) take upper pairs
\(S_t=8(U_t,V_t)\) and the initial upper pair \(8(p_1,q_1)\).
For steps with \(C_{t-1}=0\) use lower pair \((p_t,q_t)\),
since \(C_t\) starts at \((U_t,V_t)\) whenever nonzero.
Otherwise use \((U_{t-1},V_{t-1})\), by (RP8).
These choices give (EK1) with \(c_0=1/8\). In the second case
both \(p_t/U_{t-1},q_t/V_{t-1}<R\). Thus in both cases at least
one coordinate of \(S_t\) is at most \(8RA\) times the
corresponding lower coordinate. This gives (EK2), while (RP7)
and (RP8) give (EK3) with the enlarged upper pairs. Apply
Sections 1–5 and drop the last entry of the final solution.

The countable version for \(H^\infty\) follows by radial
dilation and normal families as in (GR4). The uniform algebra
inverses on finite polynomial parents solve every semigroup
test exactly at the same budget by restriction. The result is
still a restriction on the parent support. In particular the
example (SC4) shows a difficulty in asserting (EK3) for smooth
cuts of a general row.
