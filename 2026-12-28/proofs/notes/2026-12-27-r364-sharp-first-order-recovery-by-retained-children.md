# R364. Sharp first-order recovery by retained children

27 December 2026, endpoint. Unconditional working proof for the independent ordered interpolation problem. We improve [R362 (MCR1)](2026-12-27-r362-retaining-many-children-in-the-ordered-interpolation-test.md) by recovering the constant and linear terms together. The resulting slope bounds are sharp for a specified class of local recovery rules. For \(p=2\) that class even allows arbitrary higher Fourier modes in the recovery weight. We also give an obstruction allowing all Fourier modes for every \(1\le p\le2\) and a simultaneous-direction construction for all higher Taylor degrees. The unrestricted slope is still open.

## 1. Bounds and the local question

Use \(k\ge2\) leaves, \(s^j_i=1\) for \(i<j\) and \(-1\) otherwise, \(1\le i<k,\ 1\le j\le k\). As in R362 let \(A_{k,p}(r)\) be the supremum of \(\| (f_j(r s^j))_j\|_{\ell^p}\) over holomorphic vectors on \(\mathbb D^{k-1}\) bounded by one in \(\ell^p\), \(0<r<1\). It suffices to use scalars by applying norming functionals at the designated points. Put
\[
       \Lambda_p=\limsup_{r\downarrow0}\frac1r
            \limsup_{k\to\infty}\frac{\log A_{k,p}(r)}{\log k}.
\]
For \(1\le p\le2\) write \(q=p/(p-1)\), including \(q=\infty\) at \(p=1\). Define
\[
 \begin{split}
   D_p(h)&=\sup_{\|u\|_{H^q}\le1}|u'(0)+h u(0)|,\qquad
             \Psi_p(h)=D_p(h)^p-1,\qquad h\ge0,\\
   I_p(C)&=2\int_0^\infty
               \Psi_p(Cv/2)\frac{e^v}{(e^v-1)^2}\,dv,\qquad
                         I_p(C_p^*)=1 .
 \end{split}                                                     \tag{ACR1}
\]
The root is unique. We prove
\[
   \boxed{\quad\Lambda_p\le C_p^*\quad(1\le p\le2),\qquad
          C_1^*<1.601,\qquad C_2^*=\sqrt6/\pi .\quad}            \tag{ACR2}
\]
For every positive integer \(d\) with \(1\le p/d\le2\) we also have \(\Lambda_p\le C_{p/d}^*/d\) by applying the result to \(f_j^d\). The product construction gives the lower bound \(4/(\pi p)\) by [R353 (EOC5)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) and the disk change in [R354 §1](2026-12-27-r354-a-sharp-power-under-two-variable-restrictions-of-the-ordered-weights.md). The constants in (ACR2) are strictly larger than that lower bound.

Here is the local model in which the first-order constant is optimal. At a node of arity \(b\ge2\), give children positions \(1,\ldots,b\) and cuts the intervening half-integer positions. Use \(\operatorname{sgn}(0)=0\). A random rule retains some children \(E\) and chooses \(|g_c|\le1\) at all positions, with \(g_j=0\) at retained children. It also chooses functions \(W_j(\eta)\) of an independent uniform circle variable \(\eta\), zero at discarded children. Require \(\eta W_j(\eta)\) to be the boundary value of an \(H^q\) function. Thus only the constant and linear terms of a holomorphic function of \(\eta\) contribute to integration against \(W_j\). All choices before \(\eta\) may be dependent. The targets and cost are
\[
   \mathbb E W_j=1,\qquad
   \mathbb E[W_j\eta g_c]=r\operatorname{sgn}(j-c),\qquad
   N=\max_j\|W_j\|_{L^q},
                                                                  \tag{ACR3}
\]
with expectations and norms over all randomness. For every \(1\le p\le2\),
\[
                        N\ge1+C_p^* r\log b .                   \tag{ACR4}
\]
For \(p=2\) the Fourier restriction on \(W_j\) can be omitted in this lower bound. For all \(1\le p\le2\), omitting it still gives
\[
                N\ge 1+\frac{4\sqrt6}{\pi\sqrt{11p-6}}r\log b,
          \qquad \frac{4\sqrt6}{\pi\sqrt{11p-6}}>\frac4{\pi p}.
                                                                  \tag{ACR4a}
\]
Conversely for any \(C>C_p^*\) there is a finite \(K=K(C,p)\) such that, for every \(b\) and sufficiently small \(r>0\) depending on \(b,C,p\), one can achieve \(N\le1+r(C\log b+K)\) with the Fourier restriction. We will also account for all higher degrees in proving (ACR2).

## 2. The disk calculation

For \(0\le h\le2/p\) and \(a=ph/2\),
\[
      D_p(h)^p=1+a^2,\qquad
      u_h(z)=(a+z)(1+a z)^{2/q-1}.
\]
For \(h\ge2/p\) use \(0<a\le1\) defined by \(h=1/a+(2/p-1)a\). Then
\[
      D_p(h)^p=(1+a^2)a^{-p},\qquad
      u_h(z)=a^{1-p}(1+a z)^{2/q}.                              \tag{ACR5}
\]
At \(a=1\) combine powers first. These are unnormalized extremizers. For \(1<p\le2\) the boundary functions satisfy
\[
    \|u_h\|_q^q=u_h'(0)+h u_h(0)=D_p(h)^p .
\]
Indeed in the first case \(|u_h|^{q-2}\overline{u_h}=(a+\bar z)(1+a z)^{1-2/q}\) on the circle. In the second case this expression is \(a^{-1}(1+a\bar z)(1+a z)^{1-2/q}\). In both cases the negative coefficient at \(-1\) is 1, the constant is \(h\), and there are no other negative coefficients. Integration against a polynomial gives the functional, and Hölder and testing on \(u_h\) give its norm. The norm formulas follow by integrating the modulus powers. The identities on \(H^q\) also follow by radial approximation. For \(p=1\), Schwarz–Pick gives
\[
    D_1(h)=\max_{0\le a\le1}(1-a^2+h a)
          =\begin{cases}1+h^2/4&h\le2,\\h&h\ge2.\end{cases}
\]
The displayed \(u_h\) are extremizers of supremum norm one. Extend to negative real \(h\) by \(u_{-h}(z)=-u_h(-z)\), keeping all norm formulas with \(|h|\).

The even extension of \(\Psi_p\) is convex and continuously differentiable with \(\Psi_p(0)=\Psi_p'(0)=0\). Its second derivative on the positive axis is bounded, nonnegative and nonincreasing. Below \(2/p\) it is \(p^2/2\). Above \(2/p\), for \(p>1\), the first and second derivatives are
\[
                 p a^{1-p},\qquad
         \frac{p(p-1)a^{2-p}}{1-(2/p-1)a^2} .
\]
The denominator is positive and \(a\) decreases from one. For \(p=1\) the second derivative drops to zero. In particular \(0\le\Psi_p(h)\le p^2 h^2/4\). These facts give integrability in (ACR1) and continuity, strict increase from zero and unboundedness of \(I_p\).

Expanding \(e^v/(e^v-1)^2=\sum_{n\ge1}n e^{-n v}\) gives
\[
   I_2(C)=\pi^2 C^2/6,\qquad
   I_1(C)=\frac{C^2}4\sum_{n\ge1}\frac{1-e^{-4n/C}}{n^2}.
\]
For the second formula use \(\Psi_1(h)=(h^2-(h-2)_+^2)/4\). At \(C=1.601\), \(e^{-4/C}<0.08222\) by the first 14 terms of the exponential series for \(e^{4/C}\). Use \(\pi>3.14159\) and bound the subtracted sum by
\(\sum_{n=1}^4 0.08222^n/n^2+0.08222^5/(25(1-0.08222))\), giving \(I_1(C)>1\). More generally \(I_p(C)\le p^2\pi^2 C^2/24\), so \(C_p^*\ge2\sqrt6/(\pi p)>4/(\pi p)\).

## 3. A sharp integral on the zero set of a complex function

Use normalized Haar measure, and let \(\mathcal H\) be the circle Hilbert transform with \(\mathcal H\cos(nt)=\sin(nt)\) for \(n>0\), zero on constants. We need only bounded step functions \(g\) with \(|g|\le1\). For \(C>0\) put
\[
      \Phi(y)=\Psi_p(C\pi |y|/2),\qquad
      L=\int_{\mathbb R}\frac{\pi\,\Phi(t)}{2(\cosh(\pi t)-1)}\,dt
          =I_p(C).
\]
We claim the following for **complex** \(g\):
\[
                \int_{\{g=0\}}\Phi(|\mathcal H g|)\,dm
                         \le L\,m\{g\ne0\}.                     \tag{ACR6}
\]
The constant is attained in the limit by indicators of single arcs of shrinking length.

For \(0<x<1\) define
\[
   U(x,y)=-L x+\int_{\mathbb R}
     \frac{\sin(\pi x)}{2(\cosh(\pi t)-\cos(\pi x))}
                                      \Phi(y-t)\,dt .
\]
The kernel is harmonic in \((x,t)\) by differentiation, has mass \(1-x\) by the substitution \(e^{\pi t}\), and decays exponentially for large \(|t|\). Thus \(U\) is harmonic, \(U\ge-L\), and it extends continuously to \(x=0\) with value \(\Phi(y)\) by the approximate identity. Extend evenly in \(x\). It is even in \(y\) as well. We have \(U(x,0)\le0\) since the kernel is at most \(x\pi/[2(\cosh(\pi t)-1)]\).

The extension is superharmonic on \(|x|<1\). In fact
\[
    \Phi(y+t)+\Phi(y-t)-2\Phi(y)\le 2\Phi(t)
\]
by integrating the even, radially decreasing second derivative against the triangular kernel \((|t|-|s|)_+\) centered at \(y\). The maximal integral is at zero, as follows by writing the two functions as integrals of indicators of centered intervals and comparing intersection lengths. Subtract \((1-x)\Phi(y)\) in the convolution and pair \(t,-t\). The right derivative at \(x=0\) of \(U\) is
\[
 -L-\Phi(y)+\frac12\int_{\mathbb R}
        \frac{\pi[\Phi(y+t)+\Phi(y-t)-2\Phi(y)]}
                         {2(\cosh(\pi t)-1)}\,dt
                         \le-\Phi(y)\le0 .
\]
The quotient limit is dominated by the preceding kernel majorant and the second differences. The derivative from inside the strip tends to the same limit, since the absolute \(x\)-derivative of the kernel is at most \(C_0/(\cosh(\pi t)-1)\) for an absolute \(C_0\), directly by differentiation. The distributional Laplacian is therefore the nonpositive jump of the normal derivative on the seam, by integration by parts from both sides. Convolution with smooth positive kernels on compact substrips gives the supermean inequality and the claim.

Let \(u,v\) be the Poisson extensions of \(g,\mathcal H g\) to the disk. The analytic function
\[
           P=(u+\mathrm i v)(\bar u+\mathrm i\bar v)
              =|u|^2-|v|^2+2\mathrm i\Re(u\bar v)
\]
is a product of two analytic functions by the sign of the Hilbert multiplier. For any square root of \(P\), the square of its real part is \((|P|+\Re P)/2\le|u|^2\). We may assume \(m\{g=0\}>0\), so \(|u|<1\). The function \(U(\Re\sqrt P,\Im\sqrt P)\) is well-defined by evenness and is superharmonic. This follows locally by composition with a holomorphic branch, using the smooth approximations above. Isolated zeros are removable by continuity. For instance on a disk about one zero use the supermean comparison with a harmonic function having the same boundary data, first adding \(-\epsilon\log(|z-z_0|/R)\) on the punctured disk and then decreasing \(\epsilon\) to zero. If \(P\equiv0\) the composition is constant.

At zero its value is \(U(|\int g\,dm|,0)\le0\). At boundary points with \(g=0\) the limiting value is \(\Phi(|\mathcal H g|)\) almost everywhere, since \(P\) tends to \(-|\mathcal H g|^2\) there. The Poisson extensions converge in second norm by Parseval, so a common almost everywhere subsequence suffices. Everywhere else use the lower bound \(-L\). Fatou and the supermean inequality prove (ACR6).

For sharpness let \(g=1_{[-a,a]}\), \(0<a<\pi/2\), and use
\[
  \mathcal H g(t)=\frac1\pi
         \log\left|\frac{\sin((t+a)/2)}{\sin((t-a)/2)}\right|.
\]
This follows by integrating the conjugate Poisson kernel and passing to the boundary, or by the Fourier series for the logarithms. At \(t=a x,\ x>1\), this tends as \(a\downarrow0\) to \(\pi^{-1}\log((x+1)/(x-1))\). Thus by Fatou and oddness the lower limit of the left side of (ACR6) divided by \(a/\pi\) is at least
\[
    \int_1^\infty\Phi\left(\pi^{-1}\log((x+1)/(x-1))\right)\,dx
        =2\int_0^\infty\Psi_p(Cv/2)
                         \frac{e^v}{(e^v-1)^2}\,dv=L.
\]
This proves sharpness.

## 4. The limitation on one-node recovery

We transfer (ACR6) to unit intervals \(I_j=[j,j+1)\) on the line. Given complex \(g_c,\ |g_c|\le1\) at integers \(1\le c\le b\), set \(g=\sum_{c=1}^b g_c 1_{I_c}\), zero elsewhere. For \(j\in E\) we have \(g_j=0\). On these intervals the integral of \(\Phi\) of the absolute value of the line Hilbert transform is at most \(L(b-|E|)\) in total. To see this put the step function on circles of circumference \(T\to\infty\), multiplying (ACR6) by \(T\). The logarithm formula on a translated interval gives the kernel limit \(\pi^{-1}\int g(t)/(x-t)\,dt\) off the support endpoints on the retained intervals. Apply Fatou.

Put \(K(0)=0\) and for integers \(l\ne0\) let
\[
    K(l)=\int_0^1\int_0^1\frac{du\,dv}{l+u-v}
       =(l+1)\log|l+1|+(l-1)\log|l-1|-2l\log|l|,
\]
with zero times its logarithm interpreted as zero. The adjacent integrals are absolutely convergent. By convexity and the preceding estimate at \(C=C_p^*\),
\[
     h_j=\frac{C_p^*}2\sum_{c=1}^b K(j-c)g_c,\qquad
                 \sum_{j\in E}D_p(|h_j|)^p\le b .               \tag{ACR7}
\]
This uses Jensen on each unit interval, with the factor \(\pi\) from the line kernel canceled in \(\Phi\). Also
\[
     \sum_{j,c=1}^b K(j-c)\operatorname{sgn}(j-c)=2b\log b
\]
by telescoping the second differences of \(l\log l\) against \(b-l\) for \(1\le l<b\).

For any rule (ACR3) integrate first in \(\eta\). For retained \(j\), (ACR1) and rotation give
\[
       \left|\int W_j(1+\eta h_j)\,dm(\eta)\right|
                  \le D_p(|h_j|)\|W_j\|_{L^q(d\eta)} .
\]
For \(p=2\) this estimate holds without any mode condition by orthogonality. Apply Hölder on the uniform index and the remaining randomness, using (ACR7). This gives
\[
  1+C_p^* r\log b=
         \frac1b\sum_j\mathbb E[W_j(1+\eta h_j)]\le N .
\]
This proves (ACR4). The extra half-integer positions played no role.

With no Fourier restriction use ordinary Hölder in \(\eta\), replacing \(D_p(h)^p\) in this proof by
\[
        J_p(h)=\int|1+\eta h|^p\,dm(\eta)
                  \le 1+\frac{11p-6}{16}h^2\qquad (h\ge0).
\]
Indeed for \(0\le h<1\), Parseval on \((1+h z)^{1/2}\) gives
\(J_1(h)=\sum_{n\ge0}\binom{1/2}{n}^2 h^{2n}\le1+(4/\pi-1)h^2\)
by passage to \(J_1(1)=4/\pi\). For \(h\ge1\), \(J_1(h)=hJ_1(1/h)\le h+(4/\pi-1)/h\le1+5h^2/16\). The last inequality uses the minimum \(8/27>4/\pi-1\) of \(5h^3/16-h^2+h\) on \([1,\infty)\), at \(4/3\). Now \(J_p\le J_1^{2-p}J_2^{p-1}\le (2-p)J_1+(p-1)J_2\), and \(J_2=1+h^2\).

Scale the \(h_j\) from the \(p=2\) case of (ACR7) by \(4/\sqrt{11p-6}\). The last bound gives \(\sum_{j\in E}J_p(|h_j|)\le b\) for these rescaled values. The same pairing proves (ACR4a), with strict inequality of the constants since \(6p^2-11p+6>0\). This part applies even to a rule recovering every Taylor degree at once if it satisfies the other hypotheses of (ACR3).

## 5. Attaining the local slope

Fix \(C>C_p^*\). Use \(g=1_{[-a,a]}\) on the circle with a sufficiently small fixed \(a>0\). Write \(E_0=\{g=0\}\) and \(h(t)=C\pi\mathcal H g(t)/2\). The sharpness calculation in §3 gives
\[
                   \int_{E_0}D_p(|h(t)|)^p\,dm(t)>1 .
\]
On \(E_0\) use \(W(t,\eta)=\bar\eta u_{h(t)}(\eta)\) from §2, and zero off \(E_0\). Denote \(A(t)=\int W(t,\eta)\,dm(\eta)\) and \(B(t)=\int \eta W(t,\eta)\,dm(\eta)\). These are real with \(A\) even nonnegative and \(B\) odd. By the extremizer formulas
\[
             A_0+C I_B>M,\qquad
  A_0=\int A,\quad I_B=\frac{\pi}2\int B\,\mathcal H g,\quad
                      M=\|W\|_{L^q(dt\,d\eta)} .                 \tag{ACR8}
\]
All circle integrals here are normalized. Indeed for \(p>1\) the left hand side is \(M^q>1\), and for \(p=1\) it exceeds \(M=1\). Clip \(h\) in defining \(W\) at a sufficiently high finite absolute level to keep the strict inequality (ACR8), leaving \(\mathcal H g\) unchanged in \(I_B\). This is possible by the formulas and integrability of all finite powers of the logarithms. For \(p=1\) the extremizer already stops changing above 2 in absolute parameter. With the clipping, \(W\) is bounded, \(B\) has bounded variation by (ACR5) and monotonicity of \(\mathcal H g\) on each complementary half-arc, and \(I_B>0\).

Use independent \(\theta,\omega\) with \(\theta\) uniform on the circle and \(\omega\) of law \(d\omega/(\omega\log b)\) on \([1/b,1]\). Retain child \(j\) if \(\theta+\omega j\in E_0\), set \(g_c=g(\theta+\omega c)\) at all integer and half-integer positions, and use \(W_j(\eta)=W(\theta+\omega j,\eta)\). This rule has constant moment \(A_0\), cost \(M\), and first moments
\[
     \frac1{\log b}\int_{1/b}^1 K_0((j-c)\omega)
                  \frac{d\omega}{\omega},\qquad
       K_0(u)=\int B(t+u)g(t)\,dm(t).
\]
The function \(K_0\) is odd, Lipschitz by the translation estimate for the indicator, and has a bounded primitive. Moreover
\[
              \int_0^\infty K_0(u)\,\frac{du}u=I_B .
\]
Indeed \(B\) has a sine series and \(g\) a cosine series. The corresponding products of coefficients are absolutely summable by Cauchy–Schwarz. Each positive sine frequency contributes \(\pi/2\) to the integral, with uniformly bounded truncated integrals as shown in R362 §2. Orthogonality gives exactly the formula for \(I_B\).

Multiply this rule by \(t_0=r\log b/I_B\). It supplies the desired linear moments up to two tails at cost \(t_0 M\), while contributing \(t_0 A_0\) to each constant moment. Use a second rule retaining all children, \(g_c=0,\ W_j=1\), with multiplier \(1-t_0 A_0\ge0\) for small \(r\). The cost so far is at most \(1+C r\log b\) by (ACR8).

For completeness the two tails admit a further rule of cost \(O_{p,C}(r)\), with zero constant moments. After removing \(r/I_B\), the lower tail is \(L_0((j-c)/b)\) with \(L_0(y)=\int_0^1 K_0(yt)\,dt/t\). It is Lipschitz on \([-1,1]\). Extend it to a periodic Lipschitz function by joining endpoint values linearly on an extra interval. Its Fourier coefficients are absolutely summable by Parseval on the derivative and Cauchy–Schwarz with weights \(1/n\). The upper tail has values \(a_{2(j-c)}\) with \(a_0=0,\ |a_n|\le C'/|n|\) by the bounded primitive and integration by parts. As in R362 §2 the polynomial with these coefficients for \(|n|\le2b\) has bounded first norm by Parseval. Both tails are therefore represented together by \(C''\mathbb E[u_j v_c]\), with bounded numerical factor depending on the fixed angular functions, \(|u_j|,|v_c|\le1\). For the Fourier series use absolute coefficient probabilities and separated phases, and for the polynomial use its modulus as density after normalization. Only off-diagonal entries matter. Independently retain children with probability \(1/2\), set \(g_c=v_c\) at discarded children, zero at retained children and \(v_c/2\) at intervening cuts. Use \(4 C'' u_j\bar\eta\) at retained children and zero elsewhere. This gives the correct off-diagonal moments, zero on the diagonal, and no constant moment. Restore the multiplier \(r/I_B\).

When adding rules with multipliers, mix them with probabilities proportional to their respective upper norm costs including the absolute multipliers, and multiply each weight by its multiplier divided by its probability. Omit zero cost terms. The resulting cost is bounded by the sum of costs, by taking \(q\)-th powers or essential suprema. Thus this is a single rule (ACR3), proving the stated upper bound. The conditional cost on some values of the earlier randomness may exceed \(N\). The norm used throughout is the full \(L^q\) norm separately for each child.

## 6. All symmetric powers of the direction

In the notation of R362 (MCR3)–(MCR4), there is a rule retaining children with probability \(1/2\) each, with coefficients \(a_j\) zero at discarded children, directions \(g_c\) zero at retained children, and
\[
   \mathbb E a_j g_c=\operatorname{sgn}(j-c),\qquad
   \|a_j\|_{L^q}\le L_b=2^{-1/q}
             \left(\frac{\pi}{2G}\log b+C_0\right),
\]
where \(G=\sum_{l\ge0}(-1)^l/(2l+1)^2\) and \(C_0\) is an absolute constant. This uses only R362 §2. Alternatively the angular and tail construction of §5 gives such a linear representation at cost \(O(\log b)\) by integrating \(\eta W_j\) in the active parts and omitting the constant correction.

For \(n\ge2\) draw \(n\) independent copies of this linear rule. Retain the intersection of their retained sets. For independent uniform phases \(\xi_l\), independent also of the rules, put
\[
     G_c=\frac1n\sum_{l=1}^n \xi_l g^{(l)}_c,\qquad
     V_j=\frac{n^n}{n!}\prod_{l=1}^n \bar\xi_l a^{(l)}_j .
\]
The direction has modulus at most one and vanishes at every retained child. The weight vanishes at discarded children. For any positions \(c_1,\ldots,c_n\), with repetitions allowed,
\[
     \mathbb E V_j\prod_{s=1}^n G_{c_s}
              =\prod_{s=1}^n\operatorname{sgn}(j-c_s),\qquad
            \|V_j\|_{L^q}\le\frac{n^n}{n!}L_b^n .               \tag{ACR9}
\]
Indeed the phases select exactly the permutations, each giving the same expectation by independence of the copies. Use \(W_j=V_j\bar\eta^n\), with a further independent uniform phase \(\eta\), to select exactly degree \(n\). One can instead keep a single uniformly chosen child \(u\), use \(G_c=\operatorname{sgn}(u-c)\) and \(V_u=b\) with the others zero. This gives the same moments at cost \(b^{1/p}\).

Mix the rule of §5 with the cheaper of these rules at each \(n\ge2\) multiplied by \(r^n\), as specified at the end of §5. The sum of costs converges by the single-child bound. We now have a rule with directions denoted \(g_c\), weights \(W_j(\eta)\) and cost at most
\[
 \mathcal N=1+r(C\log b+K)+
       \sum_{n\ge2} r^n \min\left\{b^{1/p},\,\frac{n^n}{n!}L_b^n\right\}.
                                                                  \tag{ACR10}
\]
Its moments are
\[
   \mathbb E\left[ W_j(\eta)\prod_{s=1}^n(\eta g_{c_s})\right]
      =r^n\prod_{s=1}^n\operatorname{sgn}(j-c_s)\quad(n\ge0),
\]
including the empty product. The weight now uses higher negative modes. Section 4 for \(p<2\) bounds the first-order rule separately. When \(e L_b r<1\) the tail in (ACR10) is bounded by \((e L_b r)^2/(1-e L_b r)\), since \(n!\ge(n/e)^n\) by integration of \(\log x\).

## 7. The simultaneous substitution

Put \(m_0=\lceil\log_b k\rceil\), pad to \(b^{m_0}\) leaves with unused variables and zero output components, and use the ordered tree of R362 §3. At each visited node draw a fresh independent copy of the full rule in §6. At every intervening split and inside every discarded child, assign all corresponding input coordinates the value \(\eta g_c\) with the position \(c\) of that split or child. Only visit retained children. The assignments are disjoint. The resulting single input \(X\) has all coordinates bounded by one. For each leaf \(j\) let \(Z_j\) be the product of the weights on the path, zero if discarded. One may draw randomness at all nodes in advance. Independence and the per-child norm bound give \(\|Z_j\|_{L^q}\le\mathcal N^{m_0}\).

For any polynomial \(P\) in the input coordinates,
\[
                         \mathbb E Z_j P(X)=P(r s^j).
\]
To check a monomial, on a surviving path first integrate all variables in off-path retained subtrees. Every positive degree belonging to such a subtree makes the term zero. Indeed after fixing the other randomness the assigned coordinates are multiples of independent node phases, and the path weight involves none of those phases. This has the same effect as using the parent value \(\eta g_c=0\) throughout each such subtree. Now partition the monomial factors by the path node where they are a split between children or lie inside a child away from the path. At that node the prescribed sign equals \(\operatorname{sgn}(j'-c)\) with \(j'\) the path child. The node moment of §6 gives exactly the product of the target values. There are no missing terms for discarded paths since the corresponding factor \(W_{j'}\) is zero. Independence along the path permits taking these expectations successively.

Apply this identity to each component of \(f(\rho\,\cdot)\) with \(0<\rho<1\), by uniform polynomial approximation on the closed polydisk and the first-norm bound on \(Z_j\). Thus
\[
   \sum_j |f_j(\rho r s^j)|^p
      \le\mathcal N^{p m_0}
                   \mathbb E\sum_j |f_j(\rho X)|^p
      \le\mathcal N^{p m_0}.
\]
Let \(\rho\uparrow1\). This proves \(A_{k,p}(r)\le\mathcal N^{m_0}\). With \(C>C_p^*\) and \(b\) fixed, first take the upper limit in \(k\), then divide the exponent by \(r\) and take the upper limit as \(r\downarrow0\). The result is at most \(C+K/\log b\). Send \(b\to\infty\) and finally \(C\downarrow C_p^*\), proving (ACR2).

The obstruction (ACR4) applies to an independent circle phase at a node and a direction zero on all retained children. It does not impose a lower bound on \(\Lambda_p\). Even the improved tensor bound in (ACR10) does not permit sending \(b\) to infinity at a fixed positive radius with a small tail. A next test for the unrestricted slope is to allow a child to inherit a nonzero common shift from the parent and still recover all descendant evaluations without repeated loss of radius. This violates the zero-set hypothesis in (ACR6) and requires a new substitution argument. Neither the unrestricted slope nor any uniform bidisk inverse bound follows here.
