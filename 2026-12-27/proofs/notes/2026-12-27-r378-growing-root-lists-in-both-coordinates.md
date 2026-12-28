# R378. Growing root lists in both coordinates with unrelated orders

27 December 2026. Endpoint. Working proof using [R174](2026-12-26-sharp-delayed-division-on-root-graphs.md), [R366](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md) and [R375](2026-12-27-r375-a-logarithmic-power-budget-on-growing-unions-of-graphs.md). Two points matter. We use weighted polynomial degrees in the angular approximation. Before taking the product in the two coordinates we bound the sum of absolute values of the remaining pieces by a **constant**, even though the columns constructed so far cost a power of a logarithm.

## 1. Estimate

Let \(F\in A^{1\times m},\ A=A(\mathbb D^2),\ \delta\le |F|\le1\) on the closed bidisk, with Euclidean norms. Put \(s=S_z=S_w\). Assume \(s\ge1\), since for \(s<1\) we can take a uniform inverse. Let \(B_1=s\), \(B_2=1\) at \(s=1\) and \(B_2=s^2/\sqrt{1+t_0^2}<s^2\) at \(s>1\), with precisely the constant in R366 (DAG2). Fix
\[
        \epsilon>0,\qquad \gamma>1-(2/\pi)\arcsin(1/s).
\]
Use \(p=1\) or \(2\) distinct coordinate axes \(x\), writing \(y\) for the other coordinate relative to each \(x\). Take arbitrary integers \(h_x,\ell_x\ge0,\ b_x\ge1,\ a_{xi}\ge1\), and disk algebra contractions \(t_{xi}(y)\). Write
\[
 P=\prod_x x^{h_x},\quad
 g=\prod_x\left[x^{\ell_x}\prod_{i=1}^{b_x}
                (x^{a_{xi}}-t_{xi}(y))\right],\quad
 b=\sum_x b_x,\qquad T=\max_x\frac{\ell_x+\max_i a_{xi}}{1+h_x}.
\]
There are algebra functions satisfying
\[
 \boxed{\begin{split}
 P(1-Q)&=FG,\qquad Q\in gA,\qquad \|Q\|_\infty\le B_p+\epsilon,\\
 \|G\|_\infty&\le C_{\epsilon,\gamma}
   \left\{[1+\log(1+T)]^\gamma+[\log(2b)]^{1+\gamma}\right\}.
 \end{split}}                                                    \tag{BRL1}
\]
Constants also depend on \(m,\delta\). An axis carrying only an additional delay can be included by adjoining one zero graph of order one. One can multiply the target and column by any further algebra contraction. Divisibility includes all repetitions, opposite descriptions of the same curve and contacts with the boundary. No norm bound on \(Q/g\) is claimed.

At fixed \(b\), if the starting power on each axis is at least a fixed positive fraction of the largest order there and the added delay is at most a fixed multiple of that starting power, the budget is independent of the orders **and their ratios**. For \(P=1\) it pays a logarithmic power of the largest order or delay, in addition to the term for the count.

## 2. Rescaling the angular polynomials

Temporarily fix \(x\) and suppress it from subscripts. Take the smallest dyadic \(D\ge\max(2,h,\ell,\max_i a_i)\), the smallest dyadic \(D_i\ge a_i\), and \(c_i=D/D_i\). Then \(D/2<c_i a_i\le D\). On the torus set
\[
   v_i=t_i(y)/x^{a_i},\quad d_i=c_i|1-v_i|,\qquad d=\min_i d_i.
\]
Throughout the proof scales \(n,k,l\) run through \(1,2,4,\ldots\). Use (QUG3) and (QUG5) of R375 with these distances, \(b_x\) variables, and the degree of \(v^j\) defined to be \(\sum_i j_i/c_i\). They hold with the same bounds, with \(b\) in place of \(b_x\) on upper bounds. In particular the polynomials \(\Theta_n,\Omega_{i,n}\) have weighted degrees at most \(Mn,n\), respectively, where \(M\ge2\) is bounded by a polynomial in \(2b\) for prescribed slack \(\xi\). Take an integer \(M\) common to the axes. Here are the verification details.

* Use \(c_i(1-v_i)\) in place of \(1-v_i\) in the formulas for \(Z_n,g_i\). In \(T_R\) rotate variable \(i\) by \(e^{it/(c_i R)}\) with the same \(t\) for every variable. The cutoff on the weighted degree is exact by Fourier support, and only finitely many terms survive. Each scaled distance moves by at most \(|t|/R\). On the path parametrized by angle \(u\) with phases \(e^{iu/c_i}\), each scaled difference has speed at most one. Thus the small-distance and derivative estimates in (QUG4) still apply. Use the factors \(L_{P' n c_i}(v_i)\) for the integer truncation parameter \(P'\) in R375 §2. Their estimates use \(P'n d_i\), the same error summation works even when \(d>1\), and their combined weighted degree is at most \(C b P'n\log(20b)\).
* In the variation proof of (QUG5) use \(A_i=1+u c_i(1-e^{it/(u c_i)}v_i)\), \(u\ge1\). With the dot denoting \(u\,d/du\), the bounds become
\[
 |A_i|\asymp_t 1+u d_i,\qquad
 |\dot A_i|\le u d_i+t^2/(2u c_i),\qquad
 |\dot A_i-A_i|\le1+|t|.
\]
The comparison constants are polynomial in \(1+|t|\), by the same two triangle inequalities and \(\Re A_i\ge1\). The integrations over \(ud\le1\) and \(ud\ge1\) are unchanged. In particular with \(W_{i,n}\) the increments as in R375,
\[
 \sum_{i,n}|W_{i,n}|\le C\log(2b),\qquad
 \sum_{n>N}|W_{i,n}|\le C(Nd_i)^{-\beta}\quad(Nd_i\ge1),\qquad
 |\Omega_{i,n}|\le C\left(\frac{1+nd}{1+nd_i}\right)^\beta,
 \quad \beta=1/4 .                                               \tag{BRL2}
\]
Also \(\sum_i\Omega_{i,n}=1,\ \sum_i|\Omega_{i,n}|\le C\).
* After substitution the negative power of \(x\) in any monomial is at most \(D\) times its weighted degree. Factoring \(\prod_i(1-v_i)\) subtracts its full weighted degree, by additivity of degree for nonzero polynomials, so \(x^{DMn}\Theta_n\) is literally divisible by all the stated root factors on this axis.

## 3. A bounded remainder with a summable decomposition

Continue with one axis. Write \(\Lambda=[\log(2b)]^\gamma\). For any dyadic \(B\ge2\) polynomially large in \(2b\) at fixed \(\xi\), put \(M'=(M+3)B^2\), \(r_n=Dn/2\). We claim
\[
 x^{2D}=F V_x+A_x+E_x,\qquad
 A_x=\sum_{i,k} A_{ik},\qquad
 A_{ik}=D_{ik}p_k\Omega_{i,Bk},\qquad p_k\in x^{DM' k}A,           \tag{BRL3}
\]
where the sums are finite, and
\[
 \begin{split}
 \|V_x\|_\infty&\le C_{\xi,\gamma}\Lambda\log(2b),\qquad
 \|E_x\|_\infty\le \xi+C b\log(2b) B^{-\beta},\\
 \sum_{i,k}|A_{ik}|&\le C+C b\log(2b)B^{-\beta},\qquad
 \sum_{i,k:\,Bk d<1}|A_{ik}|\le C b B^{-\beta}.                 \tag{BRL4}
 \end{split}
\]
The last two bounds are on the torus. Constants in the column bound can depend on the polynomial upper bound for \(B\). All other \(C\)'s in (BRL4) are independent of this choice and of \(0<\xi<1\).

Use the one-axis transfer R353 (EOC1) as in R375 (QUG2), now with \(r_n=Dn/2\) even at \(n=1\). Take
\[
 x^{r_n}(1-q_n)=FG_n,\quad q_n\in x^{DMn}A,\qquad
 x^{r_k}(1-p_k)=FJ_k,\quad p_k\in x^{DM'k}A.
\]
Both scalar norms are at most \(s+1\), and the column norms are at most \(C_{\xi,\gamma}\Lambda\) by the ratios \(1+2M,1+2M'\). Take \(q_n=0\) eventually by the individual high-power argument in R375 §1. Use \(T_i=\sum_n W_{i,n}q_n+(1-q_1)/b_x\), analytic with sum one and absolute sum at most \(C\log(2b)\).

For each \(i\), [021, Theorem A](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex) and (RG2) give
\[
 x^{2D}=F U'_i+D'_i,\qquad
 D'_i=x^{2D-a_i}
      [H_i(y,x,t_i(y))-H_i(y,x,x^{a_i})]
\]
with uniform bounds on \(U'_i\) and on the full tridisk \(H_i\). Indeed the scalarization of the possibly noncommuting inverse in (RG2) gives the target \(x^{a_i}\), and we multiply both sides by \(x^{2D-a_i}\). For boundary constant parameters use an interior limit for the matrix inverse. For passage to the disk algebra dilate the matrix column then correct the pairing by matrix inversion, using uniform continuity of the row in the disk algebra.

Apply [R168 (AS1)](2026-12-26-angular-sum-on-any-analytic-graph.md) in the last argument of \(H_i\) and group as for (RG4), separately for each \(i\). More explicitly, approximate \(H_i\) by a polynomial in that argument, with norm at most the same bound by Fejér means. Combine the initial block and scales through \(c_i\) at \(k=1\), and use scale \(c_i k\) at \(k\ge2\). This approximates \(D'_i\) arbitrarily accurately by a finite sum of \(D_{ik}\in x^{r_k}A\) with
\[
  |D_{i1}|\le C\min(1,d_i),\qquad
  |D_{ik}|\le C\min(kd_i,(kd_i)^{-1})\quad(k\ge2),               \tag{BRL5}
\]
where all pieces vanish when \(d_i=0\). Indeed geometric summation gives the first bound, and the first group has the prefactor \(x^{2D-a_i}\). The later groups have at least \(a_i c_i k>r_k\) powers. For \(d_i>0\),
\[
     \sum_k |D_{ik}|\,[1+(k d_i)^{-\beta}]\le C
\]
by geometric summation, including \(d_i>1\).

Multiply the equations for \(x^{2D}\) by \(T_i\) and sum. Choose the approximation so that the total error after this multiplication is at most \(\xi\). Replace \(D_{ik}T_i\) by \(D_{ik}p_k T_i\), putting \(\sum_{i,k}(D_{ik}/x^{r_k})J_k T_i\) in the column. The absolute sum bound in \(k\), followed by the bound for \(T_i\), gives the stated cost. Next use
\[
 T_i-\Omega_{i,Bk}=(1-q_1)/b_x+
      \sum_{n\le Bk}W_{i,n}(q_n-1)+\sum_{n>Bk}W_{i,n}q_n .
\]
After multiplication by \(D_{ik}p_k\) the first two terms are \(F\) times the columns with respective factors \(G_1/(b_x x^{r_1})\) and \(-W_{i,n}G_n/x^{r_n}\). The delay supplies \(r_1\) and at least \(Dn+r_n\) powers when \(n\le Bk\). The cost bound follows by summing first in \(k\) using (BRL5), then using (BRL2). The omitted tail costs at most \(C b\log(2b)B^{-\beta}\) by (BRL2) and the weighted sum after (BRL5). This establishes (BRL3) and the first line of (BRL4).

For the absolute sum replace \(\Omega_{i,Bk}\) in the estimate by its pointwise limit \(\Omega_{i,\infty}\), which exists by (BRL2) and has \(\sum_i|\Omega_{i,\infty}|\le C\). The discarded differences cost at most the same tail bound just used. The limit term costs \(C\) by summing in \(k\) first. Finally \(Bk d<1\) implies \(|\Omega_{i,Bk}|\le C(1+Bk d_i)^{-\beta}\), giving the last estimate by (BRL5). This argument uses the limit only in inequalities on the torus.

## 4. One terminal lift for the product

Restore the axis subscripts, with the same choices of \(M,B\) for all axes. Put \(P_*=\prod_x x^{2D_x}\). Take \(B\) large enough polynomially that both errors and the exceptional sum in (BRL4) are \(O(\xi)\). Then
\[
 P_*=F V+\prod_x A_x+E,\qquad \|V\|_\infty\le C_{\xi,\gamma}\Lambda\log(2b),
                   \qquad\|E\|_\infty\le C\xi .                  \tag{BRL6}
\]
Use the difference of products with the preceding factors \(A_x\) and following factors \(x^{2D_x}\). The uniform bound for \(A_x\) prevents any further logarithmic loss.

For each multi-index \(l=(l_x)\) use R366 (DAG2) or its one-axis version to obtain
\[
 a_l(1-u_l)=F Y_l,\quad a_l=\prod_x x^{D_x l_x/2},\quad
 u_l\in\left(\prod_x x^{D_x M l_x+\ell_x}\right)A,\qquad
 \|u_l\|_\infty\le B_p+\xi,\quad
 \|Y_l\|_\infty\le C_{\xi,\gamma}\Lambda .
\]
The ratios of added to preceding exponents are at most \(2M+2\). We may take \(u_l=0\) when any \(l_x\) is sufficiently large for the individual data, by the high-power lift on that axis multiplied by the other power. Set
\[
     Q_0=\sum_l\left(\prod_x\Theta_{x,l_x}\right)u_l,\qquad R=1-Q_0 .
\]
This is a finite sum, \(Q_0\in gA,\ \|Q_0\|_\infty\le(1+\xi)^p(B_p+\xi)\).

Multiply (BRL6) by \(R\). In the expansion of \(R\prod_x A_x\), for each tuple of pieces \(A_{x,i_x k_x}\) replace \(R\) by
\[
       \sum_{\forall x:\ l_x\le B^2 k_x}
            \left(\prod_x\Theta_{x,l_x}\right)(1-u_l).           \tag{BRL7}
\]
The result is \(F\) times an algebra column. Indeed replace \(1-u_l\) by \(F Y_l/a_l\). Each \(p_{x,k_x}\) supplies enough powers for the denominator, the selector and the angular polynomial, since
\[
          M' k_x\ge l_x/2+Bk_x+M l_x .
\]
This works also when the other axis data depend analytically on \(x\). The norm cost is \(C_{\xi,\gamma}\Lambda\) by the absolute sums of (QUG3) and (BRL4).

On tuples with \(Bk_x d_x<1\) for some axis, both \(R\) and (BRL7) have bounded modulus. Here \(d_x\) denotes the minimum scaled distance on that axis. The sum of errors is \(O(\xi)\) by the last bound in (BRL4) on that axis and the full absolute sum on the other. This includes every contact \(d_x=0\). On the remaining tuples all \(d_x>0\), so the full series in (BRL7) sums to \(R\). Its omitted part is at most \(C_\xi(2b)^{C_\xi} B^{-\alpha}\) by the individual tail estimates of (QUG3), since \(B^2 k_x d_x\ge B\). Increase \(B\) polynomially first to make this at most \(\xi\). Using (BRL4) again gives
\[
      P_*R=F V_*+E_*,\qquad \|E_*\|_\infty\le C\xi,\qquad
             \|V_*\|_\infty\le C_{\xi,\gamma}\Lambda\log(2b).     \tag{BRL8}
\]
The constants in the error bound are independent of \(\xi\). All retained expressions are finite, and the error is in the algebra by subtraction.

## 5. Initial powers and exact correction

By R366 at slack one write
\[
       P=F X+P_* H,\qquad
       \|H\|_\infty\le B_p+1,\qquad
       \|X\|_\infty\le C_\gamma[1+\log(1+T)]^\gamma .
\]
Indeed \((2D_x-h_x)/(1+h_x)\le C(1+T)\). Hence \(P R=F V'+E'\) by (BRL8), with \(V'=XR+HV_*\) at the desired cost and \(\|E'\|_\infty\le C\xi\). One cannot cancel \(P\) in this error estimate. Instead write \(P=F Z+P^2 L\) with \(\|Z\|_\infty+\|L\|_\infty\le C\) by doubled powers, using a trivial identity for any zero exponent. As in R366 §2,
\[
 P(1-L E')=F[Z R+P L V']+P Q_0 .
\]
Divide by \(1-L E'\) in the algebra. The corrected \(Q=Q_0/(1-L E')\) retains all factors and has norm at most \((1+\xi)^p(B_p+\xi)/(1-C\xi)\). Choosing \(\xi\) sufficiently small first proves (BRL1).

As checks, at \(p=1\) this extends (RG1) in count and starting power. At \(p=2\) and \(s>1\) multiplying two final one-axis formulas would only give \(s^2\) with slack. The gain here uses exactly one joint terminal estimate. The all-zero family \(t_{xi}=0\) reduces to powers. The logarithm in the count can be improved in that case by direct power transfer. A uniform cost independent of all orders from \(P=1\) even for a single zero graph would imply uniform inversion by the normal family limit as the order goes to infinity. No such conclusion follows here.
