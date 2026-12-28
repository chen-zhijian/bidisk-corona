# R490. Three-coordinate symmetry and a holomorphic separator

28 December 2026. Endpoint, working proof. In the ordered model of R475–R478, the two sides of one cut may share a large symmetric part. Here we test exchangeability of three observations made **under a single conditional law**. The calculation differs from the common-submeasure test across labels of R355 and R476. We also give a polynomial separator for use in tests summed over scales.

## 1. A strict inequality

Fix \(0<r<1\), \(a=(4/\pi)\arctan r\), \(b=1-a\), and write \(P_r\) for the Poisson density against circle probability \(m\). Let \(\mu\) on the distinguished torus represent holomorphic evaluation at \((r,-r)\) or \((r,r,-r)\). Maximize the mass of a permutation-invariant nonnegative submeasure \(\sigma\le\mu\) over both laws. Then
\[
                 c_2=b,\qquad c_3<b .                       \tag{TCS1}
\]
Both maxima exist by weak compactness. The same upper estimate as for \(c_3\) holds in any larger dimension containing at least two plus signs and one minus, or with signs reversed, by projection and reflection.

Indeed the common marginal of \(\sigma\) has density at most \(v=\min(P_r,P_{-r})\), of mass \(b\), by uniqueness of a positive representing law on one circle. For two coordinates take \((t,-t)\) with laws \(P_r\,dm\) and \(v\,dm\). Suppose equality holds for three. The remainder \(\nu=\mu-\sigma\) then has mass \(a\), each of its plus marginals is \((P_r-v)dm\), supported up to null sets on \(\Re t>0\), and its minus marginal is the reflection.

With \(\Phi(z)=(4/\pi)\arctan z\), test against \(\Phi(s(x-z)/2)\), \(0<s<1\), using coordinates \(x,y,z\). This function has real part at most 1, is antisymmetric in \(x,z\), and has integral \(\Phi(sr)\) on \(\mu\). Thus its real part must tend to 1 in first mean on \(\nu\). At every \(x\ne-z\) on the torus the argument stays in a compact subdisk as \(s\uparrow1\). Hence \(x=-z\) almost everywhere on \(\nu\), and the same applies to \(y\). Test now against \(xy-xz\), whose integral on \(\sigma\) vanishes. We obtain
\[
                2r^2=2\int t^2(P_r-v)\,dm>2r^2 ,
\]
a contradiction. Indeed \(\int t^2v\,dm<0\) by evenness and strict negative covariance of \(2|\cos\theta|^2-1\) with \((1-r^2)/(1+r^2+2r|\cos\theta|)\), as is seen by differencing two independent copies.

## 2. A constructive version

There is a holomorphic polynomial \(G\) on three variables with
\[
   \max_{\overline{\mathbb D}^3}\Re G<1,\qquad
   \sum_{\pi\in S_3} G(\pi(x,y,z))=0,\qquad
   \Re G(r,r,-r)>a .                                          \tag{TCS2}
\]
In particular the gain in this test is strict without a compactness argument.

Start with \(H_s=(\Phi(s(x-z)/2)+\Phi(s(y-z)/2))/2\). Take \(c=(1+r)/2\) and
\[
       \phi(t)=\frac{c-t}{(1+\rho t)^4},\qquad
       Q=\frac{\phi(x)(y-z)+\phi(y)(x-z)}4 .
\]
Both symmetrizations vanish. At the vertex \(Q=r\phi(r)>0\). On the set \(E=\{(t,t,-t): |t|=1,\ \Re t\ge0\}\) one has \(Q=t\phi(t)\). For \(\rho=1\), \(t=e^{i\theta}\) on this arc,
\[
                \Re(t\phi(t))=\frac{c\cos\theta-1}{16\cos^4(\theta/2)}<0 .
\]
Fix \(\rho<1\) sufficiently close to 1. Then \(\Re Q\) is strictly negative with a uniform margin on a neighborhood of \(E\). Off this neighborhood on the torus, \(\Re H_s\le1-\epsilon\) for some \(\epsilon>0\) as \(s\uparrow1\). Otherwise a limit point of near maximizers would satisfy \(|x-z|=|y-z|=2\) as above and \(\Re x\ge0\) by the sign of the real part of \(\Phi\). It would belong to \(E\).

Take a sufficiently small fixed \(\eta>0\), then \(s<1\) sufficiently close to 1. Now \(H_s+\eta Q\) has strict slack in both inequalities, using the maximum principle in each variable. Taylor approximation in total degree preserves the vanishing symmetrization and gives (TCS2).

## 3. Scale limitation

The score in (TCS2) has only a one-sided bound. Its use would require an additional argument controlling a sum over different ordered triples. Vanishing symmetrization alone does not give such an exponential estimate. For example the polynomial \(G_0(x,y,z)=(xy-xz)/2\) has zero symmetrization and \(\Re G_0\le1\). Set \(x_i=(-1)^i\) on the integer line. In the sample \(G_0(x_{j-\ell},x_{j-3\ell},x_{j+\ell-1})\) all three indices are distinct and the value is 1 at every \(j,\ell\ge1\). Thus summing with coefficients \(1/\ell\) through \(k\) gives \(\log k+O(1)\) at **all** cuts. One can use interior cuts and \(\ell\le k/12\) to avoid any outside indices. An improvement of the exponent of R353 for unrestricted weights has not yet been obtained by this test.
