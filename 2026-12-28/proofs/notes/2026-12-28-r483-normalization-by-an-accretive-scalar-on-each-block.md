# R483. Normalization by an accretive scalar on each block

28 December 2026. Endpoint. Conditional working proof. This gives the missing middle matrix of [R482 §4](2026-12-28-r482-matrix-inverses-with-separated-large-directions.md) when the scales are supplied separately on fixed input blocks. The final form can mix the blocks arbitrarily, subject to the quantitative inverse bound below. The transfer restriction (MD3) is then unnecessary, even for the two-by-two example of R482 §5.

## 1. A rectangular normalization

Use the parents, all singular tests, \(C_L\) and (MD1) of R482. Say that an accretive scalar has the normality hypothesis if all moving disk algebra Schur functions of its Cayley parameter have normal action on all these tests. For a list require this for every moving selection. The following assertion is simultaneous over an arbitrary growing finite list of blocks.

In block \(i\), let \(v_i\) and \(u_{ij}\) be analytic scalars in the bidisk algebra with strictly positive real part on the closed bidisk. No uniform lower or upper bounds on their real parts or moduli are imposed. Suppose they have the normality hypothesis. Take numerical matrices \(B_i:D_i\to\mathbb C^{J_i}\), also without any uniform bound, and write
\[
     b_i=\operatorname{diag}_j(\sqrt{u_{ij}}),\quad G_i=b_i B_i,\qquad
       G_i^*G_i\le C\,(\Re v_i) I_{D_i}                           \tag{BN1}
\]
on the torus, with one finite \(C\). Use principal roots. The comparison holds throughout by subharmonicity. Let
\[
          T=\bigoplus_i T_i,\qquad T_i=G_i/\sqrt{v_i}.
\]
Then \(T,T^{\mathsf T}\) satisfy (MD1). More precisely, for
\[
           T_i'=b_i\bar B_i/\sqrt{v_i},\qquad
           C=C_T,\quad E=(C_{(T')^{\mathsf T}})^*
\]
(where the letter \(C\) for the operator is local), there is an output operator \(D\) such that
\[
                   E=D C,\qquad C=D^* E,                        \tag{BN2}
\]
and \(D,D^*\) are approximable by analytic scalar diagonal actions to arbitrary fixed operator norm accuracy uniformly in all tests. Thus the actions of \(T'\) and \(T\) supply joint adjoint approximations after a diagonal change. For one input dimension and real \(B_i\), these give the actual column lift (SBL1) of [R479](2026-12-28-r479-lifting-a-column-of-square-roots-at-the-sector-boundary.md) after scaling. For complex numerical coefficients use the conjugated coefficients in that lift. No equality of the numerical sizes of different blocks is needed.

The boundedness of \(T\) alone is weaker than (BN1). For example \(u=1,\ v=\epsilon+i,\ B=1\) works for the boundedness and violates the required uniform real-part estimate. We also do not assume that \(u_{ij}/v_i\) has positive real part.

## 2. Comparison on one spectral annulus of the denominator

First keep all given blocks but consider inputs \(x\) supported in a fixed spectral annulus of their respective denominators. On the input and output spaces use the normal diagonal actions of the Cayley parameters of the \(v_i\), with their indicated multiplicities. Write \(\sigma\) for the associated half-plane spectral variable, as in R479 §2. We distinguish the two spaces by context. Both \(C\) and \(E\) intertwine the spectral calculi. For \(C\) use adjoint multiplication and normal intertwining, for \(E\) use the other orientation and take adjoints. The same holds for bounded scalar diagonal approximants on the outputs which commute with the denominator list. We assume
\[
            x=\mathbf1_{\{\eta\le|\sigma|\le1/\eta\}} x,
                       \qquad 0<\eta<1 .
\]

Suppress \(i\) in componentwise formulas and put \(a_t=(1+tv)^{-1}\), \(r_t(v)=\sqrt v/(1+t v)\). For \(t>0\) fixed take
\[
            C_t=C_{a_t G}= C\, r_t(\sigma),\qquad
            E_t=(C_{a_t (b\bar B)^{\mathsf T}})^*
                                  = E\,\overline{r_t(\sigma)} .
\]
Direct sums are understood. The symbols \(r_t\) are continuous in the closed Cayley disk and analytic inside. On these inputs \(C_t x,E_t x\) tend strongly to \(C\sqrt\sigma\,x,E\overline{\sqrt\sigma}\,x\).

For the physical comparison let \(\nu_x\) be the weak ultralimit on the closed right half-plane compactified by infinity of the pushforwards by the \(v_i\) of \(|x_i|^2\mu\), summed over blocks. Since the relevant real functions are invariant under complex conjugation,
\[
 \int_{s\ne\infty}\frac{\Re s}{|1+t s|^2}\,d\nu_x(s)
 \le\int\Re\frac{s}{1+t s}\,d\nu_x(s)
 =\left\langle x,\Re\frac{\sigma}{1+t\sigma}x\right\rangle
 \le \eta^{-1}\|x\|^2 .                                        \tag{BN3}
\]
The integrand on the left extends by zero at infinity, the middle one by \(1/t\). Hence \(\int_{s\ne\infty}\Re s\,d\nu_x\le\eta^{-1}\|x\|^2\), and
\[
 \lim_{t\downarrow0}\int_{s\ne\infty}
             \Re s\,|a_t(s)-\bar a_t(s)|^2\,d\nu_x(s)=0          \tag{BN4}
\]
by dominated convergence. There is no use of a uniform sector bound for \(v\).

Now apply the comparison proof (SBL3)–(SBL9) of R479, as adapted in R480 §3. For clarity, the scale functions of that proof use the \(u_{ij}\) alone. Write \(V_0,W_0,U\) for its analysis maps and spectral unitary. All their bounds, and the two diagonal approximation assertions for \(Q=(V_0^*V_0)^{-1}W_0^* U V_0\), are independent of any bound on the \(u_{ij}\), since the scale ranges are chosen separately at each finite index. In the pairing (SBL5) with \(C_t,E_t\), the factors replacing the input in component \(ij\) are \(\bar a_t(\bar B_i x_i)_j\) and \(a_t(\bar B_i x_i)_j\). The first has physical squared norm summed with weights \(|u_{ij}|\) bounded in the limit by \(C_{\rm cmp}\eta^{-1}\|x\|^2\), where \(C_{\rm cmp}\) is the constant of (BN1). This uses the conjugate of (BN1) and (BN3). The proof of (SBL7) concerns the test vector alone. Thus the first, imaginary-part term is bounded by \(C_{\eta,\eta'}\|x\|\|y\|/\sqrt L\) with output annulus parameter \(\eta'\) and tent width \(L\). The difference of the two input factors costs at most \(C_L\|y\|\) times the square root of the integral in (BN4), using the bound for \(\sum_n e^{2n}|f_L(e^{-2n}u)|^2\) in R480 §3. Take \(t\downarrow0\) before sending \(L\to\infty\) and then \(\eta'\downarrow0\). The comparison gives
\[
 \begin{split}
     E\,\overline{\sqrt\sigma}\,x &=Q\, C\sqrt\sigma\,x,\\
     C\sqrt\sigma\,x &=Q^* E\,\overline{\sqrt\sigma}\,x .
 \end{split}
\]
By spectral intertwining and bounded division on the input annulus this says
\[
        E x=Q P C x,\qquad C x=P^* Q^* E x,\qquad
                  P=\sqrt\sigma/\overline{\sqrt\sigma}         \tag{BN5}
\]
on the output, with any unit value assigned at zero and infinity. The diagonal \(Q\) commutes with the spectral calculus of \(\sigma\), by its analytic approximations and normal intertwining.

## 3. Recovery of all denominators

To cover escaping scales we must apply §2 to a new list **before** taking the limit. Copy each block \(i\) over sufficiently many integers \(k\). Use \(e^{-2k}v_i\) and \(e^{-2k}u_{ij}\), with the same \(B_i\). This preserves (BN1), both normalized matrices and the normality hypotheses. Write \(\widehat C,\widehat E\) for the new actions and \(Q,P,\sigma\) for the new comparison operators. Take the analysis maps \(L_0,L\) from the old input and output to the respective enlarged spaces given by the column adjoint orientation on
\[
               l(e^{-2k}v_i),\qquad l(r)=r^2/(1+r)^4 .
\]
Use (SBL2) on the denominator scale list. Thus \(R=L^* L\) is uniformly bounded above and below by positive constants. Both \(R,R^{-1}\) have analytic scalar diagonal approximants, and \(L^*\) can be approximated by analytic row actions. The same facts hold on the input. Both \(L,L_0\) have arbitrarily small tails outside the fixed spectral annuli as the annuli increase, by the factorization in (SBL2). There is no claim about tails outside fixed ranges of **numerical** \(k\).

We have
\[
       L C=\widehat C L_0,\qquad L E=\widehat E L_0 .
\]
The first identity is analytic multiplication. For the second take adjoints and use the same approximations to \(L^*,L_0^*\) by rows of scalar analytic actions repeated identically on the two multiplicities. Such common choices follow from the sign averaging argument of R479 §2 and (UAL6) of R339, since the only data for the rows are the denominator lists. For each approximation the required intertwining for the transpose is ordinary multiplication.

Apply (BN5) to \(L_0 x\) by annular truncation. It gives
\[
                 L E=Q P L C,\qquad L C=P^*Q^* L E .
\]
In \(L^* Q P L\) and its adjoint one can cut off \(P\) continuously near zero and infinity, at arbitrarily small cost by the tail bounds. Approximate that continuous function by polynomials in the normal Cayley diagonal and its adjoint, and use (UAL6). With the row approximations just proved, \(L^* Q P L\) and its adjoint therefore have analytic scalar diagonal approximants on the old output, uniformly in all tests. They commute with \(R^{-1}\) by diagonal approximation. This proves (BN2) with
\[
                         D=R^{-1} L^* Q P L .
\]
The original \(C\) intertwines the scalar actions and \(E\) intertwines their adjoints. Since \(D,D^*\) intertwine both, (BN2) proves the rest, including the transposed assertion by applying the result to \(\bar B_i\). For a single input column, if \(D'\) is a diagonal approximant, the two orientations of \(\operatorname{diag}(d'_j) T\) approach \(E\) and the adjoint of \(C_{T'}\) when \(T'=T\). Use (UAL1) exactly as after (SBL9) to obtain (SBL1). For complex coefficients of one column, apply this first to their moduli and then use the diagonal of numerical phases and its conjugate.

## 4. Coupled inverse

Let \(G=\bigoplus_i G_i,\ \widetilde G=\bigoplus_i b_i\bar B_i,\ \Lambda=\bigoplus_i\sqrt{v_i} I_{D_i}\), and \(M\) be any uniformly bounded square analytic matrix satisfying (MD1). Suppose
\[
          V=\widetilde G^{\mathsf T} M G,\qquad
          \Re V\ge c\,\Lambda^*\Lambda                           \tag{BN6}
\]
on the closed bidisk, with fixed \(c>0\). It is enough to impose the latter on the torus by scalar subharmonicity. Then **without (MD3)**
\[
              G V^{-1}\widetilde G^{\mathsf T}
                                      \quad\text{satisfies (MD1)}. \tag{BN7}
\]
If \(|v_i|\ge c'>0\) uniformly on the closed bidisk, the three matrices in (MD4) do too.

Indeed \(W=\Lambda^{-1} V\Lambda^{-1}=(T')^{\mathsf T} M T\) has (MD1). For a vector \(y\) set \(x=\Lambda^{-1}y\). Then
\[
    c\|y\|^2\le\Re\langle x,Vx\rangle
       \le\|\Lambda^*x\|\,\|Wy\|=\|y\|\,\|Wy\|.
\]
Thus \(W^{-1}\) is uniformly bounded analytic, and its action, the inverse of \(C_W\), also has (MD1). The desired middle matrix equals \(T W^{-1}(T')^{\mathsf T}\). This direct normalization avoids a perturbation series. Under the extra lower bound, \(\Lambda^{-1}\) satisfies (MD1) as well. To see this one may replace \(v_i^{-1/2}\) by \((v_i+\epsilon)^{-1/2}\) with uniform \(O_{c'}(\epsilon)\) error. For fixed \(\epsilon>0\) use bounded disk substitutions and (UAL6). This proves all three remaining assertions.

For an example take disjoint groups of rows with \(B_i\) a single numerical column, and \(v_i=\sum_j |(B_i)_j|^2 u_{ij}\) with \(\Re v_i\ge c\sum_j |(B_i)_j|^2|u_{ij}|\). Their normality hypothesis follows from (CNS1). This is a diagonal starting form even when the column sizes and their scales vary independently. One can now use arbitrary \(M\) satisfying (MD1) and (BN6). The same conclusion holds for higher-dimensional blocks with scalar reference \(v_i\) in (BN1), with no assumption on commutation of the coefficient matrices within those blocks. In R482 §5 use two one-dimensional groups with \(u_1=v_1=1,\ u_2=v_2=R^2\), thus recovering all factors despite failure of (MD3).

The numerator estimate in §2 used \(\Re v\), not a bound by \(|v|\) only. For a positive harmonic test at a fixed finite point, even the usual half-plane boundary Poisson law has infinite first absolute moment in the imaginary direction. Explicitly at 1 the boundary law on \(i\mathbb R\) has density \(1/(\pi(1+y^2))\). Its integral of \(|y|\) through height \(R\) is \(\log(1+R^2)/\pi\). This obstructs replacing the moment argument by absolute integrability inferred from harmonic tests. It is not a counterexample to (BN2) under weaker assumptions. A next question is whether one can use analytic powers of the numerator and denominator jointly to suppress this logarithm. A second issue is the availability of fixed input blocks when \(G^*G\) has large rotating eigenspaces. No arbitrary parent gap or full corona result has been established.
