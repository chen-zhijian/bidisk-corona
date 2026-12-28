# R337. Normality for all disk substitutions from normalized parameters

27 December 2026, endpoint. Working proof. We remove the change of vector in [R334](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md) for the normality conclusion. This includes noninner parameters. The decisive estimate is a comparison of synthesis with the adjoints of analytic rows. The part of a packet left on arcs much longer than its own depth is small by a vector packing estimate. Separation is needed only between two **spectral regions**, with bounded clusters of nearby centers allowed.

## 1. Abstract statement

For each test take \(H^2(W)\) on the circle, with arbitrary Hilbert coefficient space, and a bounded analytic operator \(C(t):V\to W\), of norm at most one. The spaces, symbols and all finite lists may vary with the tests. Write \(T_A=M_A^*\) for adjoints of analytic multipliers and \(T_a\) for the scalar action, componentwise on columns as needed. In a free ultraproduct over the positive integers put
\[
             K=\ker (T_C)_{\mathcal U}.
\]
All errors below tend to zero along this ultrafilter unless another limit is specified. The space is invariant under all bounded moving scalar analytic adjoints. For every moving finite index list, take the analogous space \(K^{[j]}\) using the square sum, with the same \(C\) on each copy. These are ultraproducts of the sums, without any restriction on growth of the number of terms. Write
\[
   \beta_b(t)=(t-b)/(1-\bar b t),\quad
      S=\operatorname{diag}(T_{\beta_{b_j}})|_{K^{[j]}} .
\]
Assume \(S\) is normal for every moving choice of centers and list. Then
\[
       \boxed{\quad T_a|_K\text{ is normal for every moving
                 disk algebra contraction }a.\quad}              \tag{NS1}
\]
In particular its adjoint commutes with all bounded operators commuting with the action. The conclusion also holds in the indexed spaces with separate choices of \(a_j\), as explained in §8. The only use of the analytic constraint \(C\) is to describe the space by an adjoint kernel so that smallness survives synthesis and the remaining space admits derivative localization. No gap or row rank is assumed in the abstract statement.

For the bidisk, use the parent class, regular measures, singular space and notation of R334. For any moving nonconstant disk-valued \(p\in A\), if all normalized adjoints \(T_{\beta_b(p)}\) act normally on the singular space for moving \(b\), then so do **all** \(T_{a(p)}\). In particular under \(s\le1\) this holds for the scalar contractive words in the example of R334 §1 without the inner requirement. No assertion is made that every bounded bidisk function satisfies the hypothesis.

## 2. The part with no detectable interior spectrum

Use lists with **unweighted** packing
\[
       \sum_{b_j\in S(I)}u_j\le D |I|,
              \qquad u_j=1-|b_j|^2,                             \tag{NS2}
\]
for all arcs with normalized lengths, including the whole disk, counting multiplicity. Here \(S(I)\) has angular base \(I\) and depth \(|I|\). Constants may depend on fixed \(D\). For bounded disk algebra rows \(l=(l_j)\) with the supremum Euclidean norm use the maps
\[
       X_l:K\to K^{[j]},\qquad x\longmapsto(T_{l_j}x)_j .
\]
Let \(K_0\) consist of inputs for which every such \(X_l x\) is on \(|S|=1\), for every moving packed list with any fixed bound. It is closed and invariant under scalar adjoints. It is also invariant in the corresponding sense under a whole contracting disk row \(a\) of arbitrary length. Indeed for the output array, a new row \(l\) acting on that whole array gives the same stack as first \(X_l\) and then the row \(a\) on each entry. This last operator intertwines the two normal diagonal actions, including their spectral projections. For this statement use the same definition on auxiliary amplifications, a single common list on each auxiliary space. Throughout the proof normal intertwining is applied in the ultraproduct, never as an assertion of normality on finite tests (clarifying the alternative wording in R334 §2).

We claim (NS1) on \(K_0\). Here are the precise adaptations to R334 §§3–5.

* For a packed list take the damped row there with unit weights. Equations (DP4)–(DP6) apply. For \(G\) in (DP7) use any disk row acting on the identity, or the constraint \(C\). For the disk row use normal intertwining on the indexed sum. For \(C\) the last low slot in (DP7) is small in summed squares because the inverse image in (DP3) is in \(K^{[j]}\), hence killed by the constraint. The proof of (DP3) uses the coisometry on the ambient shift. Thus (DP8) holds for unit coefficients on packed lists, for either choice of \(G\).
* This gives the weighted version needed for the cone maximal estimates. Indeed take a finite list with \(\sum\alpha_j u_j\delta_{b_j}\) of box constant \(D\) and nonnegative losses \(d_j\). Assign each point to a dyadic arc containing its argument with length \(u_j\le h_j<2u_j\) (use the whole circle when necessary). Then \(\sum_{I_j\subset I}\alpha_j h_j\le2D|I|\). Keep each point independently with probability \(\alpha_j/(2D)\) for \(D>0\). Given its retention, the expected sum of retained lengths inside its own arc is at most \(2h_j\). Delete it if this sum exceeds \(4h_j\). Its final probability is at least \(\alpha_j/(4D)\). Maximal surviving arcs in any dyadic arc give packing at most four, including repetitions in the cost. This implies (NS2) with an absolute constant, by covering the relevant dyadic arcs for a box by a fixed enlargement since \(h_j\le4(1-|b_j|)\). Hence the weighted loss \(\sum\alpha_j u_j d_j\) is bounded by \(4D\) times the largest unweighted packed loss. Apply this to the squared norms in (DP8), then use the cone selection of R334. Only one \(G\) per application is needed.
* Now (DP9) holds for disk rows. In (DP10) take \(G\) a disk row or \(C\). For \(C\), the second input \(T_Cx=o(1)\) has small full Green energy including its constant. The calculation (L3)–(L5) of [R003](2026-12-26-scalar-localization.md) uses just the multiplier \(G\), the maximal comparison, and packed bounds on both inputs. It applies equally to \(C:V\to W\), by Hilbert norms in the pairings. Thus \(V_\theta x\in K\); the two row calculation of R334 §5 then gives \(V_\theta x\in K_0\). This proves (NS1) on \(K_0\) exactly as there.

It remains to construct a reducing subspace whose orthogonal complement is contained in \(K_0\).

## 3. Synthesis for a packed list and a fixed spectral radius

Fix (NS2) and \(0<r<1\). Use \(E=\mathbf1_{\{|S|\le r\}}K^{[j]}\), meaning the range of that projection. On each copy the Wold basis for multiplication by \(\beta_j=\beta_{b_j}\) is \(k_j\beta_j^n\), \(k_j(t)=\sqrt{u_j}/(1-\bar b_j t)\), \(n\ge0\). Write \(d_{j,n}(v)\) for the coefficients of a stack \(v\). In particular \(d_{j,0}(v)=\sqrt{u_j}v_j(b_j)\). For \(v\in E\),
\[
      \|(d_{j,n}(v))_j\|\le r^n\|v\|
\]
in the ultraproduct, by shifting \(n\) times. There is an ambient bound
\[
  \left\|\sum_j k_j\beta_j^n e_j\right\|_{H^2(W)}
         \le C_D(n+1)^3\left(\sum_j\|e_j\|^2\right)^{1/2}.      \tag{NS3}
\]
Here \(e_j\) are arbitrary vectors, not necessarily orthogonal. To see it by duality take the \(n\)-th Taylor coefficient of
\[
 \frac{\sqrt{u_j}}{1+\bar b_j s}
             f\left(\frac{b_j+s}{1+\bar b_j s}\right).
\]
This is the \(j\)-th transformed Hardy function by the basis formula. On \(|s|=1-1/(n+2)\) the squared prefactor equals \((1-|b'_j|^2)/(1-|s|^2)\) for the transformed point. The new depths are comparable to the old within \(C(n+2)\), and \(|b'_j-b_j|\le (n+2)u_j\). Thus the points in a new box come from a box enlarged by \(C(n+2)^2\), with new mass at most \(C(n+2)\) times the old. Apply scalar Carleson embedding componentwise, and then Cauchy on this radius. This proves even a smaller polynomial power. These arguments also apply to Hilbert-valued boundary functions by approximation.

Define a bounded map
\[
           J_r v=\sum_{n\ge0}\left(\sum_j k_j\beta_j^n
                                      d_{j,n}(v)\right)_{\mathcal U}
                   : E\to H^2(W)_{\mathcal U}.                 \tag{NS4}
\]
The outer series is in the ultraproduct and converges in operator norm. We never synthesize arbitrary representatives by summing their uncontrolled tails. For a common analytic contraction \(A\) between coefficient spaces, in the \(j\)-th basis its symbol has coefficients \(A_{j,k}\) from \(A((b_j+s)/(1+\bar b_j s))\). The \(n\)-th coefficient of \(T_A v_j\) is \(\sum_{k\ge0}A_{j,k}^*d_{j,n+k}(v)\). Truncating the input above degree \(L\) costs at most the norm of the tail, bounded in the ultraproduct by \(r^{L+1}\|v\|\). Thus this formula holds there. The double series after synthesis is absolutely convergent in norm by (NS3) and \(\sum_{n,k}(n+1)^3r^{n+k}<\infty\). Applying \(T_A\) directly to the finite summands of (NS4) gives the same series. In particular \(T_C J_r=0\), so \(J_r\) lands in \(K\).

Each diagonal scalar action \(D_a=\operatorname{diag}(T_{a_j})\) for disk contractions reduces to \(E\), since it commutes with \(S\) and hence its spectral projections. Its restriction there is normal. In fact if \(c_{j,k}\) are the coefficients of \(a_j((b_j+s)/(1+\bar b_j s))\), then
\[
                 D_a|_E=\sum_{k\ge0}\operatorname{diag}
                         (\bar c_{j,k}) S^k|_E .                \tag{NS5}
\]
For fixed truncation order \(L\), the remainder factors through \(S^{L+1}\) with norm cost at most \(L+2\) by division on the circle. The diagonal constants and \(S\) generate a commuting normal algebra. For common \(a\), we have proved
\[
                    T_a J_r=J_r D_a|_E.                          \tag{NS6}
\]

## 4. Far correlations of packet coefficients

Let \(v\in E,\ \|v\|\le1\) and fix \(r<r'<1\). We will use a restriction of its representatives to good indices. Put \(a_j=\|v_j\|\). Omit zero components. For any sufficiently large fixed \(B\), we can discard components of total squared norm at most \(C_{r,r'}B^{-2}\) in the limit so that each remaining \(w_j=v_j/a_j\) satisfies
\[
       \max_j\|T_C w_j\|=o(1),\qquad
       \|T_{\beta_j}^n w_j\|\le B(r')^n\quad(0\le n\le N),
                     \qquad N\to\infty .                        \tag{NS7}
\]
Indeed discard large relative constraint errors at a slowly decreasing threshold. For each fixed \(N\), the second discard costs at most \(B^{-2}\sum_{n=0}^N(r/r')^{2n}\) in the limit. Increase \(N\) diagonally. The good and discarded stacks both lie in \(E\) by the commuting diagonal projections. Every individual moving selection of good \(w_j\) has spectrum supported on \(|T_{\beta_j}|\le r'\) in \(K\), by (NS7) and normality. The same is true on the indexed space for **every** reweighting of the good \(w_j\) by coefficients of square sum at most one.

Choose \(r'<s<1\), then \(r_0<1\) large enough that \(\rho(b_i,b_j)\ge r_0\) implies \(|\beta_i(t)|>s\) throughout \(|\beta_j(t)|\le r'\), where \(\rho\) is pseudohyperbolic distance. For each fixed \(n\), put \(e_j=d_{j,n}(w)\) on the good indices, zero elsewhere. We claim
\[
       \sup_i\sum_{\rho(b_i,b_j)\ge r_0}
         \frac{u_i u_j}{|1-\bar b_i b_j|^2}
                           |e_i^* e_j|^2=o(1).                   \tag{NS8}
\]
This is a row estimate, before summing against any scalar weights.

First take a moving good \(i\). Let \(x_j=T_{\beta_j}^n w_j\) and allow one further \(T_{\beta_j}\) on either side of each pairing separately. For arbitrary scalar reweightings \(c_j\) of square sum at most one supported on the good far indices, \(y=(c_j x_j)_j\) belongs to the indexed radius \(r'\) space. Its synthesis \(J_{r'}y\) is on \(|T_{\beta_i}|\ge s\) in \(K\). Indeed \(D_{\beta_i}\) on that far part is normal by (NS5) and its modulus is at least \(s\). One can see the lower bound directly by the joint continuous functional calculus: each finite Taylor truncation at \(|z|\le r'\) has modulus at least \(s-(r')^{L+1}/(1-r')\) at every far index, and the same inequality holds on the joint spectrum by the diagonal constant algebra and compactness of the coefficient tuples. Then use (NS6) and normal intertwining between the two spaces. This synthesis is therefore orthogonal to \(x_i\), including after the optional further shift.

The pairing of \(x_i\) with the synthesized **finite** Taylor truncation of the inputs through degree \(L\) tends to zero as \(L\to\infty\), in the ultraproduct, uniformly over the weights. This alone would not justify an untruncated sum of the individual pairings at finite tests. We give the required truncation argument below.

For arbitrary Hardy vectors \(x_i,y_j\) denote \(Z_i=T_{\beta_i}\), \(Z_j=T_{\beta_j}\) on the full spaces. With \(D_i x=\sqrt{u_i}x(b_i)\) one has the identity
\[
 \sqrt{u_i u_j}\,(D_i x_i)^*D_j y_j
 =\langle (I+b_i Z_i)x_i,(I+b_j Z_j)y_j\rangle
   -\langle (Z_i+\bar b_i)x_i,(Z_j+\bar b_j)y_j\rangle ,          \tag{NS9}
\]
where the first argument is conjugated. Indeed for \(T=T_t\),
\(I+b_i Z_i=u_i(I-b_iT)^{-1}\) and \(T(I+b_i Z_i)=Z_i+\bar b_i I\); subtracting shifted pairings retains the ordinary constant coefficient. Use \(y_j\) equal to the truncation of \(x_j\) through \(L\) in its own basis. Then \(Z_j y_j\) is the truncation of \(Z_j x_j\) through \(L-1\). Also \(D_j y_j=e_j\) exactly. Expand the right side and divide by \(1-\bar b_i b_j\). All four coefficients are bounded by one, since \(|b_i-b_j|\le |1-\bar b_i b_j|\). For each term absorb its coefficients into \(c_j\); the summed pairing vanishes in the successive limits just proved. The left side is independent of \(L\). Taking any moving unit weights, in particular the norming weights for the row, proves (NS8). There is no accumulation of a high-degree tail from the number of centers.

## 5. Averaging on longer arcs

Use \(R\ge2\), initially fixed. For \(R u_j\le1\) let \(I_j\) be the dyadic arc at the argument of \(b_j\) of length \(R u_j\le h_j<2R u_j\). Use a smooth nonnegative bump \(q_j\) of integral one compactly supported in \(I_j\), obtained from a fixed template. Put
\[
            Q_j(t)=\int\frac{q_j(\xi)}{1-\bar\xi t}\,dm(\xi).
\]
For the other indices put \(Q_j=0\). We will use the following consequence of (NS8), with \(e_j\) as there:
\[
       \lim_{R\to\infty}\lim_{\mathcal U}
      \sup_{\sum|c_j|^2\le1}
            \left\|\sum_j c_j\sqrt{u_j}Q_j e_j\right\|=0.        \tag{NS10}
\]
Here are details of the vector embedding underlying this estimate, also developed in [R336 (GME4)–(GME5)](2026-12-27-r336-gram-bounds-for-packed-vector-kernels.md). Let \(B_I=\sum_{I_j=I}u_j e_j e_j^*\). Its trace packing is bounded by \(D\), and its operator packing constant \(\alpha=\sup_A\|\sum_{I\subset A}B_I\|/|A|\) over dyadic arcs satisfies
\[
              \alpha\le C_{D,r_0} (R^{-1}+R\lambda)^{1/2},
\]
where \(\lambda\) is the left side of (NS8). Indeed on \(A\) form \(W_A=\sum_{I_j\subset A}(u_j/h_j)\mathbf1_{I_j}e_j e_j^*\). In \(\int_A\operatorname{tr} W_A^2\) consider \(u_j\le u_i\) with intersecting arcs. The term is at most \(C u_j |e_i^*e_j|^2/R\). Each \(i\) has \(O_{D,r_0}(1)\) near neighbors by (NS2) and depth comparability inside a fixed pseudohyperbolic disk. Their cost, including the diagonal, is at most \(C_{D,r_0}u_i/R\). On the far indices \(|1-\bar b_i b_j|\le C R u_i\), so their cost is at most \(C R u_i\lambda\) by (NS8). Sum over \(i\) and use Cauchy–Schwarz on \(A\).

For ordinary means \(f_I\) of Hilbert-valued boundary data, stop from \(J\) at the first descendant means differing from \(f_J\) by more than \(\eta\|f_J\|\), starting at the root. Orthogonality of stopped martingale differences gives \(\sum_{J\ {\rm stop}}|J|\|f_J\|^2\le C\eta^{-2}\|f\|_2^2\) for \(0<\eta\le1\), since each new norm is at most \((1+\eta^{-1})\) times the jump. In each group use the stopped constant with operator packing, and the errors with trace packing. The latter errors are at most \(\eta\inf_I M\|f\|\) by inclusion in the stopped arc, using the dyadic maximal operator. Thus
\[
       \sum_I f_I^* B_I f_I\le
                 C(\alpha\eta^{-2}+D\eta^2)\|f\|_2^2 .
\]
The bump means give the same estimate up to \(C\alpha\|f\|_2^2\) and an absolute factor. Indeed \(\sum_I |I|\|\int q_I f-f_I\|^2\le C\|f\|_2^2\) for the chosen template, where integration uses Haar measure. Expand each difference using the martingale differences of \(f\) on \(I\). At relative level \(k\) cancellation and the bump derivative give a bound \(C2^{-k}|I|^{-1/2}\|\Delta_{\operatorname{lev}(I)+k} f\|_{L^2(I)}\). Sum squares over \(I\) then norms over \(k\). Use \(\|B_I\|\le\alpha|I|\). Duality with analytic \(f\), first letting \(\lambda\to0\), then \(R\to\infty\), then \(\eta\downarrow0\), proves (NS10).

## 6. Adjoint approximation of synthesis

We prove that there are bounded analytic rows \(l=l(R,\tau)\), with bounds allowed to depend on the two parameters, such that for every \(v\in E\),
\[
 \begin{split}
    &\lim_{R\to\infty}\limsup_{\tau\downarrow0}
                       \|X_l^*v-J_r v\|=0,\\
    &\lim_{R\to\infty}\limsup_{\tau\downarrow0}
                       \|D_l|_E-I_E\|=0 .                       \tag{NS11}
 \end{split}
\]
Here \(X_l^*\) is the adjoint **between the singular spaces**, and \(D_l\) uses the same symbols on the diagonal. Norms in this display are already in the ultraproduct. Define
\[
       \psi_j(t)=1-(1-\bar b_j t)Q_j(t),\qquad
                      l_j(t)=\psi_j(t)h_j^\tau(t),
\]
where \(h_j^\tau\) are the analytic dampers (DP4) of R334 for unit weights, ordered by increasing \(u_j\). The superscript denotes the parameter, not a power. Below \(h_j\) without superscript still denotes arc length. With \(a_j^0(t)=u_j/(1-\bar b_j t)\) we have
\[
        |\psi_j|\le C,\qquad |\psi_j|\le C R |a_j^0|,\qquad
                 \|l\|_\infty\le C R/\sqrt{\tau}.               \tag{NS12}
\]
In fact \(\|Q_j\|_\infty\le C/h_j\) by two integrations by parts on its Fourier coefficients. Away from \(I_j\) by at least a fixed large multiple of \(h_j\), subtract the two kernels in \(\psi_j\), using \(|\xi-b_j|\le C h_j\) on the bump, giving \(C h_j/|1-\bar b_j t|\) on the circle. Near the arc use the uniform estimate. When \(Q_j=0\) use \(R u_j>1\). Now (DP4) yields (NS12). On \(|\beta_j(t)|\le r\), \(|1-\psi_j(t)|\le C_r/R\), and \(|1-h_j^\tau(t)|\le C_{D,r}\sqrt\tau\) by (DP4) and Poisson comparison. Formula (NS5) and its joint spectrum argument prove the second line of (NS11).

For the first line, \(X_l^*v\) is the projection on \(K\) of the ambient sum of the \(M_{l_j}v_j\). At fixed \(R,\tau\), truncation through degree \(L\) in the individual bases costs at most \(\|l\|_\infty r^{L+1}\|v\|\) in the ultraproduct. Hence we can treat each coefficient in (NS4), then sum any bounds obtained for the resulting series. We detail three errors.

1. Removing \(h_j^\tau\) at degree \(n\) costs at most
\(C_D R\tau^{1/3}\|(d_{j,n}(v))_j\|\). Pair with any unit Hardy vector \(f\). Use
\[
       |\psi_j k_j|\le C R\sqrt{u_j}P_{b_j}
\]
on the circle, Hölder with \(E_{b_j}|1-h_j^\tau|^3\le C_D\tau\), then Carleson embedding of \((E_b\|f\|^{3/2})^{2/3}\) as in (DP5).
2. The new difference from the undamped synthesis is the sum with factors \(\sqrt{u_j}Q_j\beta_j^n\), up to a sign. Replacing \(\beta_j^n\) in the difference by \((-b_j)^n\) costs at most \(C_D n R^{-1/3}\|(d_{j,n}(v))_j\|\). Indeed \(|\beta_j+b_j|=|a_j^0|\) on the circle. Use
\[
        \sqrt{u_j}|Q_j a_j^0|
             =\sqrt{u_j}P_{b_j}|1-\psi_j|,\qquad
                     E_{b_j}|1-\psi_j|^3\le C/R .
\]
The last estimate follows by integrating
\(C\min(1,(|1-\bar b_j t|/h_j)^3)\) against \(P_{b_j}\) when \(Q_j\ne0\); for \(Q_j=0\) it is immediate. Apply the same Hölder bound.
3. The remaining sum with factors \(\sqrt{u_j}Q_j(-b_j)^n\) is bounded uniformly by \(C_D\|(d_{j,n}(v))_j\|\). The bump averages of \(\|f\|\) are bounded by \(C\inf_{I_j}M\|f\|\); use scalar trace packing. At each fixed \(n\) this term tends to zero as \(R\to\infty\). Indeed apply (NS7) to \(v\), first assuming \(\|v\|\le1\). The discarded part costs at most \(C_{D,r,r'}/B\) by the uniform bound. The good part has scalar weights \((-b_j)^n a_j\) times \(e_j=d_{j,n}(w)\), so (NS8) and (NS10) apply for each fixed \(B\). Finally let \(B\to\infty\).

All three bounds sum by \(\|d_{\cdot,n}(v)\|\le r^n\|v\|\). The last uses dominated convergence. First take \(\tau\downarrow0\) for fixed \(R\), then \(R\to\infty\). Since (NS4) is already in \(K\), projection does not increase the error. This proves (NS11).

## 7. Reduction on the entire space

For a common scalar \(a\) we have \(X_l T_a=D_a X_l\) between the singular spaces. Taking adjoints, restricting the source to \(E\) and using (NS11) on \(v\) and \((D_a|_E)^*v\) gives
\[
                 (T_a|_K)^*J_r=J_r(D_a|_E)^*.                  \tag{NS13}
\]
Together with (NS5)–(NS6), this proves that the closed span \(K_1\) of all the images of (NS4), over all packed lists and all fixed \(r<1\), reduces every \(T_a|_K\). The self-commutator kills that span by normality on each source space.

For \(x\perp K_1\), take any packed list, \(r\), row \(g\) on the list, and \(v\in E\). The component adjoints commute, so \(D_l X_g x=D_g X_l x\). By (NS11),
\[
  \langle v,X_g x\rangle
    =\lim\langle v,D_l X_g x\rangle
    =\lim\langle X_l^*(D_g|_E)^*v,x\rangle
    =\langle J_r(D_g|_E)^*v,x\rangle=0 ,
\]
where limits mean the successive norm approximations of (NS11). Consequently \(X_gx\) is supported on \(|S|=1\), proving \(K_1^\perp\subset K_0\). This complement reduces the restriction to \(K_0\) as well, since it reduces the action on \(K\) and is contained in the invariant subspace \(K_0\). Section 2 now proves normality there. This completes (NS1).

## 8. Uniformity on sums and the bidisk dilation

For clarity, normality for every single moving choice implies normality on the indexed sums used in this note. Here is the general argument. Let \(A\) vary in any indicated class of contractions preserving the singular space in the ultraproduct, also on sums. Write \(D=T_C\) for the constraint, and for each finite test use
\[
 b_\epsilon(A,v)=\sup_{\|y\|\le1,\ \|Dy\|\le\epsilon}
                                      |\langle v,Ay\rangle|.
\]
On singular unit representatives \(v\), \(\lim_{\epsilon\downarrow0}\lim_{\mathcal U} b_\epsilon(A,v)=\|(A|_K)^*v\|\). One inequality follows by testing singular vectors, the other by choosing approximate maximizers diagonally at decreasing tolerances. Thus by normality for every moving choice this limit equals \(\|Av\|\). For any \(\eta>0\), some fixed \(\epsilon,\kappa>0\) give
\(b_\epsilon(A,v)\le\|Av\|+\eta\) uniformly for all choices and unit \(v\) with \(\|Dv\|\le\kappa\) on an ultrafilter-large set. Otherwise diagonal choices with both thresholds tending to zero contradict the identity. For each fixed \(\epsilon,\eta>0\), the reverse inequality with \(-\eta\) holds for some \(\kappa>0\) in the same sense.

On the indexed space, to bound the adjoint pairing from above discard components where either input exceeds its relative threshold (use \(\epsilon\) for \(y\), \(\kappa\) for \(v\)). Each discarded input has negligible squared mass on its own bad set. Apply the upper inequality and Cauchy–Schwarz. For the lower bound use the reverse inequality on normalized \(v_j\) after discarding its bad set, and choose phase-aligned witnesses with weights proportional to \(\|A_j v_j\|\) on the retained set, normalized in square sum if nonzero. This gives pairing at least the retained output norm minus \(\eta\|v\|\) up to arbitrary slack, at total constraint error at most \(\epsilon\). Let the tolerances decrease. Thus the action and its adjoint have equal norms on each input, proving normality. Apply this first to the automorphisms, then after (NS1) to the disk algebra actions. The argument also covers moving multiplicities of identical copies.

For the bidisk take the physical space \(\mathcal H=\overline A^{L^2(\mu)}\) of R334, with individually bounded density and reciprocal. Attach a circle variable \(t\) with conditional law the Poisson measure at \(p(\zeta,\omega)\), using a point mass for a unimodular value. In this space take the closure \(\mathcal L\) of the polynomials in \(t\) with coefficients in \(A\). It contains \(\mathcal H\) isometrically. Projection to \(\mathcal H\) sends \(t^n f\) to \(p^n f\) by conditional expectation. This formula intertwines every original multiplier and sends multiplication by \(t\) to multiplication by \(p\) after projection. Thus all the corresponding adjoints preserve \(\mathcal H\), agreeing with the original actions there.

The isometry \(U=M_t\) is pure. On \(\mathcal H\) its adjoint powers tend strongly to zero since they act by \(\overline{p(z,w)}^n\) on the total family of weighted reproducing kernels at open points, by regularity and nonconstancy. Hence the same holds on \(U^k\mathcal H\) for fixed \(k\) and thus on \(\mathcal L\). Use its Wold identification with \(H^2(W)\). Every original multiplier commutes with \(U\) and has a bounded analytic operator symbol, by applying it to constants and testing adjoints on kernel vectors. The invariant subspace \(\mathcal L\ominus\mathcal H\) for \(U\) is the range of an isometric multiplier \(\Theta\), by applying the Wold decomposition to the restriction and using the intertwining inclusion. In particular \(\|T_\Theta x\|=\operatorname{dist}(x,\mathcal H)\). Use the constraint
\[
                   C=2^{-1/2}[\,A_F,\Theta\,].
\]
Its singular space is exactly the original singular space embedded in the ultraproduct, by projecting to \(\mathcal H\) and using the norm bound on \(A_F\). This is also true on sums. Scalar disk adjoints act there by \(T_{a(p)}\), first for polynomials then by uniform approximation. Now apply (NS1). If \(p\) is a constant on some tests the assertion follows there directly.

## 9. Scope

The example in R334 uses only the oscillation of each normalized parameter on coordinate trees and the physical comparison under \(s\le1\). No boundary unimodularity is used to establish that hypothesis. Thus the conclusion holds also for the families with this oscillation property, including the rational slices of [R282 §3](2026-12-27-r282-contracting-words-rational-slices-and-one-state-feedback.md) when the lower parameters are coordinates. Arbitrary products and further substitutions require checking the normalization at each stage. This does not give a single physical evaluation for all the new substitutions. A concrete next question is whether the normalized hypothesis propagates to contractive matrix words built out of parameters already satisfying (NS1), with ranks allowed to grow. Neither unrestricted uniform approximation nor strictness is proved.
