# R539. Outer functions and an ambient bound for reweighted laws

28 December 2026. Endpoint. Working proof. First, an estimate at \(S_z\le1\) for means of the **squared error**, with the budget in the uniform norm. Second, an unconditional estimate for **conditional means** with uniform budget. They have different conclusions. The common device is to insert a completely arbitrary cost measure and normalize in its projected variable before using a disk estimate.

## 1. Uniform budget from extra measures

Write \(A=A(\mathbb D^2)\), \(m\) for the row length, \(dm_1\) for circle Haar probability and assume \(0<\delta\le |F|\le1\) throughout the closed bidisk. Write \(p\in A\) for a nonconstant inner function and \(\mathcal P_p\) for torus probabilities annihilating \(pA\). Their \(p\)-marginal is Haar and their disintegrations will be denoted by \(\rho_t\).

For any nonnegative convex error \(R(G)\) on algebra columns, if for every torus probability \(\lambda\)
\[
        \inf_G \left(R(G)/u^2+\int |G|^2\,d\lambda/v^2\right)
                    \le1,\qquad u,v>0,                         \tag{OB1}
\]
the same holds with \(\|G\|_\infty^2\) replacing the integral, by minimax. Indeed separate the convex upward hull of the continuous real functions \(R(G)/u^2+|G|^2/v^2\) from functions strictly below \(1+\epsilon\) if necessary. The separating functional is positive and can be normalized to be a probability. We can therefore use slack throughout, e.g. bounds \(u/2,v/2\) for the separate norms before the minimax give \(u,v\) after it.

For (OB1) with error continuous under second norm convergence for one fixed law \(\nu\) with absolutely continuous \(p\)-marginal, it suffices to charge the part \(\lambda_a\) of \(\lambda\) over the absolutely continuous part of \(p_*\lambda\). To see this, multiply a given algebra column by contractive disk algebra factors in \(p\) which tend to 1 in second mean for both \(\nu,\lambda_a\) and tend to zero in second mean for \(\lambda-\lambda_a\). Take compact subsets of a Haar null set carrying all but \(o(1)\) of the singular marginal. Choose smooth \(0\le f_j\le1\) equal to 1 on the corresponding compact sets and of integrals at most \(j^{-2}\). The exponentials of \(-j\) times the analytic Herglotz integral of \(f_j\) are such factors. At zero they tend to 1, so they tend to 1 in Haar second norm and hence in the two absolutely continuous marginal norms by boundedness. All constants for this approximation may depend on the given column.

## 2. The estimate with a slice hypothesis

Take \(p=z,w\) or \(zw\), assume (WD1) of R538 for \(0<e\le1/8,\ K\ge1\), and let \(\nu\) be a torus probability satisfying
\[
           d\nu\le D f(p)\,d\rho,\qquad
           \rho\in\mathcal P_p,\quad f\ge0,\quad
           \int f\,dm_1=1,\quad D\ge1.                         \tag{OB2}
\]
There are constants \(C,c>0\), depending at most on \(m,\delta\), such that for each \(0<\eta<1\) there is \(G\in A^m\) with
\[
 \boxed{\quad
 \|1-FG\|_{2,\nu}\le C\big(D^{1/4}\exp(-c/e)+\eta\big),\qquad
             \|G\|_\infty\le CK/\eta .
 \quad}                                                         \tag{OB3}
\]
In particular at \(S_z\le1\) the error tends uniformly to zero at increasing finite ambient budgets for fixed \(D\). There is no boundedness or regularity requirement on \(f\). For any \(L\) probabilities \(\rho_i\in\mathcal P_p\) and nonnegative functions \(f_i\) of total integral one, the laws \(\sum_i f_i(p)\rho_i\) qualify with \(D=L\), reference \(L^{-1}\sum_i\rho_i\) and \(f=\sum f_i\). This includes reweighting just one law and adding a fixed number of other base laws. In particular \(3\nu_0/4+\sigma/4\), with \(\nu_0\in\mathcal P_z\) and \(\sigma\) as in (OB2) for \(p=z\), qualifies with constant at most \(2D\). For fixed \(D\) such mixtures cannot saturate R428 (RHM8) at \(s=1\), even if the bases vary with the parent.

Here are the details of (OB3). For the cost measure in §1 put
\[
        \ell\,dm_1=p_*\lambda_a,\qquad
        \tau=\nu+\eta^2\lambda_a,\qquad
        |a|^2=1+f+\ell
\]
where \(a\) is scalar outer in \(H^2\), so that \(\|a\|_2\le\sqrt3\), \(1/a\in H^\infty\) is contractive. With \(\mathcal H=\overline A^{L^2(\tau)}\) the map \(J:H^2\to\mathcal H,\ Jv=(v/a)(p)\) is a contractive shift intertwiner and \(Ja=1\). For polynomials the formula follows by bounded radial approximation of \(1/a\) with absolutely continuous marginal, then use contraction. For all \(|v|\le1\) in the disk algebra,
\[
 |Jv|^2 \nu\le D\rho,\qquad
          p_*(|Jv|^2\eta^2\lambda_a)\le\eta^2 dm_1 .             \tag{OB4}
\]
The two parts together have pushforward at most Haar. The extra measure has become small in **every** Poisson average.

We record the minor change to R538 for a nonpure space. Put \(\mathcal U=\bigcap_{n\ge1}p^n\mathcal H\), invariant for the algebra and reducing for \(p\) on the ambient \(L^2(\tau)\). Write \(\mathcal S=\mathcal H\ominus\mathcal U\) and subscript \(s\) for pure compression. For \(x\in\mathcal H,\ h=M_F^*x\),
\[
           \|x_u\|\le C\|h\|,\qquad
           \|(M_F)_s^*x_s\|\le(1+C)\|h\|.                      \tag{OB5}
\]
For \(p=z\) the restriction to \(\mathcal U\) permits multiplication by continuous functions of \(z\) and by disk algebra functions of \(w\). Take uniform disk inverses at fixed boundary \(z\), valid up to small pairing error nearby. Use a finite partition of unity in \(z\), then correct by a geometric series. This gives a bounded right inverse on \(\mathcal U\). The case \(p=w\) is symmetric. For \(p=zw\) both isometries are onto there since their product is, giving even the pointwise adjoint lower bound. This proves the first assertion by projecting \(h\), and the second follows by subtraction. Compression to \(\mathcal S\) is multiplicative and all symbols used in R538 exist there. In particular \(J_s\) intertwines. For \(y\in\mathcal H\) we have \(p_*(|y_s|^2\tau)\le p_*(|y|^2\tau)\) since the projection off \(\mathcal U\) commutes with the spectral projections of \(p\).

We improve the small factor in (WD5). For each \(b\) take the original \(q=q_b\) of (WD1) and put
\[
 S(x)=\frac{\exp((x-1/2)/e)}{1+\exp((x-1/2)/e)},\qquad
 Q=\frac{S(q)-S(0)}{S(1)-S(0)} .
\]
Then \(Q\in\beta_b(p)A,\ \|Q\|\le C,\ 1-Q=F\widetilde G_b,\ \|\widetilde G_b\|\le CK\). On \(|\Im x|\le e\) the exponential has positive real part and the divided difference at 1 is bounded, by a derivative bound on \(\Re x\ge3/4\) and the denominator elsewhere. All compositions are in the algebra by ordinary holomorphic calculus, as in R494 §2. By the original moments,
\[
            \int P_b(p)|Q|^4\,d\rho\le C\exp(-c_0/e).
\]
Indeed \(\int P_b(p)q^k d\rho=0\) for positive \(k\) by cancellation of one Blaschke factor against the Poisson kernel, leaving a function of \(p\) in \(pA\) times an algebra function. Now use (WD4) on \(\Re q>1/4\) and the exponential bound on \(Q\) elsewhere.

Let \(R\) denote the symbol of \(Q\) on the pure compression and \(V\) that of \(J_s\). For test columns here it suffices to take scalar disk algebra \(v\) of bound one. The conditional squared norm \(\|R V v\|^2\) is bounded by the density of \(p_*(|QJv|^2\tau)\) by the pure compression observation. Its contribution from \(\lambda_a\) is at most \(C\eta^2\) pointwise by (OB4), and the square of the contribution from \(\nu\) is bounded by the density of \(p_*(|Q|^4|Jv|^2\nu)\). Therefore
\[
  (\mathbb E_b\|R V v\|^4)^{1/4}
               \le C\big(D^{1/4}\exp(-c/e)+\eta\big)=:\xi .
\]
Use R538 (WD6)–(WD7) and its dyadic comparison, with this bound, \(CK\) for the lifted column and (OB5). Adding the unitary contribution yields
\[
 |\langle 1,x\rangle|
        \le\sqrt3\|J^*x\|\le C\big(\xi\|x\|+K\|M_F^*x\|\big).
\]
By Hilbert ball separation this is precisely the estimate for approximating 1 by \(FG\) with second norm error \(C\xi\) and column second norm \(CK\) in \(\tau\). Approximate in the algebra with slack. This bounds the error in \(\nu\) and the column in \(\lambda_a\) with the latter budget enlarged by \(1/\eta\). Apply §1 to get (OB3).

## 3. A conditional mean with no slice hypothesis

Take any nonconstant algebra inner \(p\), \(\rho\in\mathcal P_p\), satisfying R461 §1 with bounds uniform in the family under consideration. More explicitly we require a column \(J_0\in A^m,\ \|J_0\|\le C_0,\ \int FJ_0\,d\rho=1,\ C_0\ge1\), and R107 (UL1) for \(|b|\ge1/(4C_0)\), i.e. a uniformly bounded solution of \(FG+\beta_b(p)H=1\) for those levels. These hold for \(p=z,w\) with the corresponding slice probabilities. They also hold for \(p=z^a w^b,\ a\ge1,\ b\ge0,\ \rho\in\mathcal P_z\), by R087 and R461. Write \(C_\rho Y(t)=\int Y\,d\rho_t\).

For every \(f\ge0\) of Haar integral one and \(\epsilon>0\) there is a column \(G\in A^m\) with
\[
 \boxed{\quad
      \|1-C_\rho(FG)\|_{L^2(fdm_1)}<\epsilon,\qquad
                        \|G\|_\infty\le C .
 \quad}                                                         \tag{OB6}
\]
Here \(C\) depends just on \(C_0\) and the level bounds. There is **no loss as \(\epsilon\) decreases**. We do not assume \(s\le1\).

Fix the cost measure of §1. Form \(\kappa=\rho+\lambda'\) where \(\lambda'\) is a probability with Haar \(p\)-image such that \(\lambda_a=\ell(p)\lambda'\). Use the conditional probabilities for \(\lambda_a\) where \(\ell>0\), those for \(\rho\) otherwise. On \(X=\overline A^{L^2(\kappa)}\) the contraction
\[
        B:X^m\longrightarrow H^2,\qquad Y\longmapsto C_\rho(FY)
\]
intertwines \(p\) and the disk shift. Its range is analytic by the moments and density. It kills the unitary part by purity of the target, so it has a contractive analytic row symbol \(L\) on the pure shift \(H^2(W^m)\) in \(X^m\). At zero \(\|L(0)\|\ge1/(\sqrt2 C_0)\) by testing \(J_0\), and \(\|L(t)-L(0)\|\le |t|/(1-|t|)\). Thus the lower bound is uniform up to \(1/(4C_0)\). At any larger \(|t|<1\) use the column \(G_t\) from (UL1). Then \(B G_t\) has value 1 at \(t\). The pure compression of \(G_t\) has bounded \(H^\infty(W^m)\) norm, at most \(\sqrt2\|G_t\|_\infty\) by the pushforward comparison before (OB5). Consequently \(L(t)\) has a uniform lower bound over the disk.

The Hilbert row disk corona theorem as used in R087 gives a pure column \(Y\) with
\[
               C_\rho(FY)=1,\qquad
                  p_*(|Y|^2\kappa)\le C^2 dm_1 .               \tag{OB7}
\]
Here the *same* equation for \(\rho\) is obtained while bounding the second norm on the arbitrary extra law. In particular \(Y\) has bounded second norm in \(\lambda_a\). By the outer truncation proof of R461 §2 applied to \(\kappa/2\) and weight \(1+f+\ell\), it is approximable by algebra columns in that weighted norm. Explicitly multiply approximants by outer factors of modulus \(\min(1,2C/d_j)\), where \(d_j\) is their conditional second norm in the probability \(\kappa/2\). The factors tend to 1 in Haar second mean, the new conditional norms are bounded, and truncating the weight gives convergence. Radial dilation of each factor recovers the algebra. Conditional Jensen now gives arbitrarily small error in (OB6) and bounded cost on \(\lambda_a\) simultaneously. In §1 use \(\nu=f(p)\rho\), which controls this conditional error by Jensen. This proves (OB6).

## 4. Null sets and continuous disintegrations

We give the extension needed to pass to the supremum over levels. For a compact Haar null set \(E\subset\mathbb T\), the set \(N=\{p\in E\}\) on the torus admits algebra columns of bound \(C_{m,\delta}\) with arbitrarily small **uniform** pairing error on \(N\). Indeed \(E\) is a disk algebra peak set. For clarity, sum analytic Herglotz integrals of smooth functions between zero and one equal to one near \(E\), supported on shrinking neighborhoods with summable lengths. The sum \(H\) converges locally uniformly off \(E\) on the closed disk by the kernel estimate, and \(\Re H\to+\infty\) uniformly approaching \(E\) by any finite initial sum. Then \(H/(1+H)\), extended by 1, peaks there. In particular \(1/t\) on \(E\) is an algebra restriction, by subtracting the value at zero of this peak, dividing by \(t\) and normalizing.

If the finite Blaschke products \(p(\zeta,\cdot)\) on boundary slices have positive degree, \(\sup_{|z|\le1}|p(z,0)|<1\), and
\[
           \bar w=\frac{(p(z,w)-p(z,0))/w}{p(z,w)-p(z,0)}
                 \quad\text{on }N .
\]
Thus \(\bar w\) belongs to the uniform closure of the restricted algebra by the geometric series using \(1/p\) there. The degrees are constant by continuity of the winding number. In the zero case \(p\) is independent of \(w\), so use \(\bar z\) by exchanging coordinates. With all continuous functions of the available circle variable, the same disk inverse and partition argument as for (OB5) gives a uniformly bounded solution in the restricted closure. Approximate it there, then multiply by a sufficiently large power of the peak composed with \(p\). By continuity, its norm on the entire torus can thereby be made at most its norm on \(N\) plus any positive slack.

Hence (OB3) also allows the addition of an arbitrary part with singular \(p\)-marginal in a convex mixture, increasing the uniform budget by a fixed factor. For (OB6) one may use an arbitrary singular marginal component with any conditional probabilities supported on the corresponding levels. Indeed on a compact null set carrying all but arbitrarily little singular mass take the column just constructed. Combine it with the column for the absolutely continuous part using a large peak power and its complement. On the compact set the new column is the first column, off that set it tends boundedly to the second. The discarded singular mass is charged at the available uniform bound. If one of the two parts is absent the same argument needs only the other column.

In particular suppose the conditional probabilities \(\rho_t\) are weakly continuous on the circle. Their supports are on \(p=t\) everywhere by continuity. In (OB6) we can then use **one column solving**
\[
                C_\rho(FG)(t)=1\quad(t\in\mathbb T),\qquad
                    \|G\|_\infty\le C' .                       \tag{OB8}
\]
In fact the squared conditional mean errors are continuous and convex in the column. Applying the separation argument of §1 to them on the fixed uniform ball, with arbitrary probabilities on the circle, gives uniform approximation with error below \(1/2\). Since \(C_\rho(FG)\) is continuous with no negative frequencies, divide \(G\) by this disk function evaluated at \(p\). The same separation for (OB3) with \(D=1\) gives one column with the stated bound up to slack for the supremum over \(t\) of the conditional second norm of the residual. There is no final scalar correction in this latter statement.

## 5. What is missing

The unconditional (OB8) controls an average, which can be one even in the presence of large conditional variance. For (OB3) a fixed envelope in (OB2) need not exist. For example the law with \(z\) Haar and \(w=\bar z\) is singular to every \(\rho\in\mathcal P_z\) since \(zw\) has Haar marginal there. This example itself is easy by division on a boundary level. Neither the use of arbitrary \(\lambda\) in (OB1) nor fixing the test probability in (OB6) supplies an estimate for arbitrary conditional probabilities in the error. The full relaxed test at \(1/4\) remains open.
