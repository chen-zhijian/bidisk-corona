# A uniform bound on lifted cusp transitions

26 December 2026. Approximation and endpoint. Use the boundary decomposition [036, Lemma 3](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex) and the dual argument of [Tilted variation](2026-12-26-tilted-variation.md). All constants below may depend on \(m,\delta\). The gap is always
\(\delta\le |F|\le1\) on the full closed bidisk for the row \(F\in\mathcal A^{1\times m}\), \(\mathcal A=A(\mathbb D^2)\). Write \(m_2\) for product Haar probability, \(m_1\) for circle Haar. Use \(\hat\mu(i,j)=\int z^{-i}w^{-j}d\mu\).

## 1. Laws and statements

Let \(a,b\) be coprime positive integers. Let \(u\) be a circle variable with a probability density \(D(u)\), a nonnegative trigonometric polynomial of degree \(g\) whose nonzero frequencies other than zero are in the gaps of \(\langle a,b\rangle\) and their negatives. Lift this law to the torus by uniform independent choices of roots
\[
                      z^n=u^a,\qquad w^l=u^b ,                   \tag{LC1}
\]
for arbitrary positive integers \(n,l\). Denote the probability by \(\mu\). Assume \(g/a\le C_0\). Then
\[
 \boxed{\quad FZ=1,\quad \|Z\|_{L^\infty(\mu)}\le C_{m,\delta,C_0},
       \qquad \int h Z\,d\mu=h(0,0)p(F(0,0))
                       \quad(h\in\mathcal A).\quad}              \tag{LC2}
\]
Here \(p(f)=f^*/|f|^2\). There is no dependence on \(n,l,a,b\) or the number of roots. In particular this applies to \((a,b,D)=(2,3,1-\Re u)\) and \((3,4,1-\Re u^5)\) of [Fractional means](2026-12-26-fractional-means.md). There is no bound on \(\|D\|_\infty\) assumed. Interchanging coordinates replaces \(g/a\) by \(g/b\).

There is an interior-point version. Fix \((x,y)\in\mathbb D^2\) and \(P=P_x(z)P_y(w)\) its product Poisson density. Choose a trigonometric polynomial \(0\le A<P\) on the torus, with \(P-A\) strictly positive. It can approximate \(P\) uniformly as closely as desired. Put
\[
                  \nu=A\mu+(P-A)m_2 .                           \tag{LC3}
\]
For \(n,l\) sufficiently large in terms of \(x,y,A\) with \(l\ge(b/a)\deg_w A\), (LC2) holds with \(\nu\) in place of \(\mu\) and \((x,y)\) in place of \(0\), with the **same uniform dependence**. Rotations of the lifted law are also allowed. The constraints on \(n,l\) here are lower bounds, with no comparison between them. At the origin one may take \(A=P=1\) with zero remainder and every \(n,l\). The conclusions are about measurable solutions and analytic moments, without an analytic solution asserted.

## 2. Two spectral facts

The nonconstant frequencies of \(\mu\) are strictly mixed, with both absolute indices at least \(n,l\), respectively. Indeed they are at \((nh,lk)\) with \(ah+bk\) in the support of \(\widehat D\). In particular \(\mu\) represents the origin. Choose \(n>8\deg_z A,\ l>8\deg_w A\) for (LC3). Then \(\nu-Pm_2=A(\mu-m_2)\) has only strictly mixed frequencies, still with both absolute indices larger than \(3n/4,3l/4\) respectively. Hence \(\nu\) represents \((x,y)\). For every analytic polynomial tensor \(R\),
\[
 \widehat{R\nu}(i,j)=\widehat{RPm_2}(i,j)
                  \qquad(i\le n/2,\ j\le0).                    \tag{LC4}
\]
Indeed convolution with the analytic quadrant cannot reach the indicated rectangle from either mixed region. This extends by uniform approximation. Rotations do not affect the supports.

For a second fact use the following sampling of the lifted law. Take \(t\) on the circle with density \(D(t^{nl})\), take independently \(\xi^n=\omega^l=1\) uniformly, and set
\[
            z=\xi t^{al},\qquad w=\omega t^{bn}.
\]
Conditional on \(u=t^{nl}\) this gives precisely (LC1). For a fixed pair of labels choose a bounded disk algebra solution \(Y(t)\) of \(F(\xi t^{al},\omega t^{bn})Y(t)=1\) by disk corona and dilation, with common norm at most \(K_{m,\delta}\). There are only finitely many labels. Such an auxiliary column inside an integral need not be a function of \(z,w\) alone. For the Haar remainder use a bounded solution \(Y=H_z\) analytic in \(z\), as in Section 3.

Given any analytic test row \(\alpha\), put \(R=\alpha\wedge F\). With these auxiliary choices form a row measure \(\sigma\) on the torus by pushforward with density \((\alpha Y)F-\alpha\) on the two pieces of (LC3). Then
\[
 \sigma\wedge F=-R\nu,\qquad \|\sigma\|_{\rm TV}
               \le K_{m,\delta}\int|R|\,d\nu=K_{m,\delta} L .
                                                                    \tag{LC5}
\]
Indeed the density on a test column \(v\) is \(R(Y,v)\). Its part on \(A\mu\) has no frequencies
\[
               i< -C_1 n,\qquad j\le0,                         \tag{LC6}
\]
where one can take \(C_1=2+C_0\) under \(l\ge(b/a)\deg_w A\). Indeed every nonzero coefficient from this piece satisfies
\[
          al\,i+bn\,j\ge -gnl-al\deg_z A-bn\deg_w A
\]
by analyticity in \(t\). For \(A=1\) there is no such issue. For (LC3) we will use \(l\ge (b/a)\deg_w A\) in addition to the degree restrictions above.

## 3. An auxiliary Hardy inverse centered at \(x\)

It suffices first to take \(F,\alpha\) polynomial. Use [036, Lemma 3] to take bounded columns \(H_z,H_w\), analytic in the indicated coordinate, and a bounded bivector \(B\) with
\[
        F H_z=F H_w=1,\qquad H_w-H_z=\iota_F B,\qquad
                \hat B(i,j)=0\quad(i<0,\ j<0).
\]
All three bounds are uniform. Put
\[
  T_0=P^z_{<0}B,\qquad T=T_0-\int P_x T_0\,dm_1(z),\qquad
                   H=H_w-\iota_F T .                            \tag{LC7}
\]
The projection is the orthogonal one in the first circle variable. Then \(T\) is analytic in \(w\), \(B-T\) is analytic in \(z\), and \(H=H_z+\iota_F(B-T)\) belongs to ordinary product \(H^2\) with \(F H=1\). The individual bound
\[
      \|T\|_{L^\infty_w L^2_z}+\|H\|_{L^\infty_w L^2_z}
                         \le C(1+\|P_x\|_2)
\]
suffices for tails. Importantly, \(|H(x,y)|\le C\) uniformly. To see this integrate (LC7) against \(P\). In the term with \(T\) subtract \(F(x,w)\) from \(F(z,w)\) by the centering. The function \(P_x(z)(F(z,w)-F(x,w))\) has only strictly positive first frequencies by the Poisson formula applied to \(z^k(F(z,w)-F(x,w))\), \(k\ge0\). The pairing with \(T\) therefore equals its pairing with \(B\), bounded by \(2\|B\|_\infty\) up to the fixed exterior norm constant.

Let \(H_s=H(sz,sw)\). Then \(F H_s\to1\) uniformly as \(s\uparrow1\). Indeed the \(L^\infty_w L^2_z\) estimate gives \(\|H_s\|_\infty=O_x((1-s)^{-1/2})\) by Poisson smoothing. Use \(\|F-F(s\cdot,s\cdot)\|_\infty=O_F(1-s)\) at this fixed polynomial row.

## 4. A cutoff applied before the wedge product

Let \(\chi\) be a fixed smooth compactly supported multiplier on the line equal to one on \([-C_1,1]\). Apply \(\chi(i/n)\) in \(z\) to \(\sigma\) to get \(b_1\,dm_2\). This is an individually bounded density since the \(w\) marginals are bounded and we convolve in \(z\) with a trigonometric polynomial. Its first norm is \(\le C_{C_1} L\) by (LC5) and uniform integrability of the scaled smooth kernels, which follows by two summations by parts. The first frequencies of \(b_1\) are bounded below by \(-C_2 n\) for fixed \(C_2\) depending only on \(C_1\).

Define \(E_1\) to be the part, at first indices \(i<-C_1 n\), of \((1-\chi(i/n))\) applied to the Haar remainder of \(\sigma\). It is zero if that remainder is absent. Otherwise
\[
        \|E_1\|_{L^1_w L^2_z}\le o_{x,y,A}(1)\,L               \tag{LC8}
\]
as \(n\to\infty\), uniformly over \(F,\alpha\). Indeed write the remainder as \(Q(z,w)(P-A)\) with \(Q=(\alpha H_z)F-\alpha\) analytic in \(z\), \(|Q|\le C|R|\). At each \(w\) and \(i<-\deg_z A\) its coefficient is bounded by
\[
               C P_y(w)|x|^{|i|}(1-|x|)^{-1}
                                   \|R(\cdot,w)\|_{L^1_z}
\]
by convolution with the Poisson coefficients. Sum the squares and use \(\int |R|dm_2\le L/\min(P-A)\). Thus \(n\) can be chosen so large that the right side of (LC8) times \(1+\|P_x\|_2\) is at most \(L\). This choice is made before the row or test.

By (LC6) the remaining part of \(\sigma-b_1m_2-E_1m_2\) has no indices \(i\le n,\ j\le0\). It pairs to zero with every \(H_s\) and still has this spectral exclusion after taking the wedge with \(F\). Hence
\[
 \lim_{s\uparrow1}\int \sigma H_s
             =\int b_1 H\,dm_2 + O(L),                          \tag{LC9}
\]
by Hardy convergence and (LC8). Here and below \(O(L)\) has uniform constant. By definition of \(\sigma\), uniform convergence of \(F H_s\) and the representing law, the left side is the auxiliary integral of \(\alpha Y\) minus \(\alpha(x,y)H(x,y)\).

Set \(\tau=b_1\wedge F\), of first norm at most \(C L\). The term with \(H_w\) in \(\int b_1 H\) costs \(O(L)\). The other term, up to sign, is \(\int \tau T\). The sign follows from \(b_1\iota_F B=-(b_1\wedge F)(B)\). We have
\[
  \widehat{\tau}(i,j)=-\widehat{RP}(i,j)-\widehat{E_1\wedge F}(i,j)
                               \quad(i\le n/2,\ j\le0),         \tag{LC10}
\]
by (LC4), (LC5) and the spectral exclusion. Applying the cutoff to \(\sigma\) before multiplying by \(F\) ensures both this identity and the lower support bound for \(\tau\).

## 5. Bounding the pairing

Let \(S\) have an even smooth first multiplier \(\theta(i/n)\), equal to one for \(|i|\le n/4\), zero for \(|i|\ge n/2\). In pairing \((1-S)\tau\) against \(T\) only strictly positive first frequencies of \((1-S)\tau\) occur. Their first norm is \(O(L)\). Indeed on \(i\ge-C_2 n\) the multiplier \(\mathbf 1_{i>0}(1-\theta(i/n))\) is the restriction of one minus a fixed smooth compactly supported multiplier at scale \(n\), extending the complementary cutoff to equal one through \([-C_2,0]\). For these strictly positive frequencies replace \(T\) by \(B\) without changing the pairing. This proves the high-frequency bound.

For \(S\tau\) use (LC10), since \(T\) is analytic in \(w\). The error term costs \(O(L)\) by (LC8) and contraction up to a fixed constant on the mixed norm. Put \(r(z)=R(z,y)\) and \(c=r(x)\). Integrating in \(w\) gives
\[
 \int S(RP) T\,dm_2
             =\int S(P_x r)(z)\,T(z,y)\,dm_1(z).
\]
On taking just \(j=0\) in (LC10) we see
\(\|S(P_x r)\|_1\le C L\), since \(S\tau\) and the error have that bound. Also \(|c|\le L\) by representation. Split \(P_x r=cP_x+P_x(r-c)\). The latter term has only strictly positive frequencies, so after \(S\) it pairs against \(B(z,y)\) in the sense of the Poisson average in the second variable, of uniform bound. Its first norm after \(S\) is \(O(L)\). For the \(c\) term the centering gives
\[
 \int S P_x\ T(\cdot,y)\,dm_1
          =\int (S-I)P_x\ T_0(\cdot,y)\,dm_1.
\]
This is bounded uniformly by choosing \(n\) large enough in terms of \(x\), since the second norm of the first factor tends to zero and the second factor has uniformly bounded second norm. For \(x=0\) the expression is zero at every \(n\). This proves \(\big|\int\tau T\big|\le C L\).

Finally \(|\alpha p(F)-\alpha Y|\le C |R|\) pointwise on the sampling space by the exterior product identity. At the center, \(|\alpha(x,y)(H(x,y)-p(F(x,y)))|\le C|c|\) by the bound for \(H(x,y)\). Equation (LC9) therefore gives
\[
   \left|\int \alpha p(F)d\nu-\alpha(x,y)p(F(x,y))\right|
                                \le C\int|\alpha\wedge F|d\nu.   \tag{LC11}
\]
Uniform approximation of \(\alpha,F\) with a fixed small slack in the gap and upper bound proves this for algebra rows. The dual argument of (TV2) gives (LC2). No boundary evaluation of an arbitrary Hardy function at the singular law has been used.

## 6. Consequences and scope

For fixed \(a,b,D\), a prescribed interior point, and any \(\eta>0\), choose \(A\) with \(\int(P-A)dm_2<\eta\) before taking large \(n,l\). Then the law of \((z^n,w^l)\) under (LC3) contains the cusp law of \((u^a,u^b)\) with mass \(\int A\,dm_2>1-\eta\). Indeed averaging \(A\) over the independent roots leaves exactly its constant coefficient. All constants in (LC2) were fixed before \(\eta\). On compact sets of starting points, a common continuous choice of \(A\) and common lower thresholds suffice, by uniform Poisson approximation, a fixed positive remainder and the geometric tails above.

Together with (TV2), this allows arbitrarily many high-power cusp transitions, at bounded cost in analytic moments. In (LC1) choosing \(n=l=1,\ a=N,\ b=N+1\) gives a direct moment estimate for semigroup parameter laws of degree \(g\le C_0 N\) representing zero. The upper bound on \(g/a\) need not hold with a fixed constant in (3) of the live supplement. Also (LC2) does not require membership of \(Z\) in the closure of analytic columns. Neither the unrestricted quadratic bound nor strictness follows at this stage.

