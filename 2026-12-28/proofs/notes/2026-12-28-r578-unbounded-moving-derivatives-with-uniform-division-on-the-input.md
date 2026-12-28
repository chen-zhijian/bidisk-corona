# R578. Unbounded moving derivatives with uniform division on the input

28 December 2026. Endpoint. Working counterexample to a uniform estimate in the full matrix class of R508. This resolves the unrestricted moving test, including the extra cyclicity and prescribed power. The matrices here use varying generators on the rays. R576's more restrictive homogeneous angular question remains distinct.

## 1. Result

Use \(p\)-by-\(p\) polynomial inner matrices \(B\) with \(B^p=t^p I\) and \(B(0)\) cyclic, and normalized area and \(\ell\) as in R577. There are arbitrarily large \(p\), such \(B\), and unit vectors \(e\) cyclic for \(B(0)\), for which **both**
\[
 \begin{split}
 \int\ell\ \max_{0\le j<p}\|B' B^j e\|^2\,dA&\ge c\log p,\\
 \int\ell\ \max_{0\le j<p}\|[B', B^j] e\|^2\,dA&\ge c\log p.       \tag{UD1}
 \end{split}
\]
In particular even the powers as moving disk contractions attain the order of the squared estimate (FC2) for \(d=1\), with the **fixed** scalar \(f(z,w)=w\). For the commutator use (FC1) with the radial integration in R577. For every fixed row length and gap we can at the same time ensure, for **all** parents \(F\) and \(v\in H^2(\mathbb D)\),
\[
 F(t,B(t)) y(t)=v(t)e,\qquad
        \|y\|_{H^2(\mathbb C^p)^m}\le C(m,\delta)\|v\|_{H^2}.     \tag{UD2}
\]
The solution may depend on the parent. Thus the large moving cost need not give a bad inverse for that input.

## 2. Delays on a cycle

Fix \(k\ge2\), let \(s_i=4^{i-1}\) for \(1\le i\le k\), \(S=\sum s_i\), and \(p=16\cdot4^k\), \(n=p-1\). Index the basis \(e_j\) by \(0\le j<p\) cyclically. Put
\[
 c_j=\sum_{\substack{1\le i\le k\\j<i}}s_i
       -\sum_{\substack{1\le i\le k\\p-1-j<i}}s_i,\qquad
 l_j=j+c_j,\qquad d_j=1+l_j-l_{j+1}.
\]
Here \(l_0=S,\ l_{p-1}=p-1-S\), all \(0\le l_j\le n\). The nonnegative integers \(d_j\) sum to \(p\), with \(d_{i-1}=s_i\) for \(1\le i\le k\), a reflected group at the other end, and \(d_{p-1}=p-2S\). In the Fourier basis \(u_j=(\lambda_a^j/\sqrt p)_a\) of the \(p\)-th roots, \(D=\operatorname{diag}(\lambda_a)\) has \(D u_j=u_{j+1}\). Put
\[
 \mathcal L=\bigoplus_j t^{l_j}H^2 u_j,\qquad
 \Theta e_j=t^{l_j}u_j,\qquad
 B_* e_j=t^{d_j} e_{j+1}.
\]
Then \(tD\Theta=\Theta B_*\), and \(B_*^p=t^p I\). This limiting \(B_*(0)\) is **not** cyclic.

Write \(D_i=\sum_{a=1}^i s_a\). For \(1\le i\le k\),
\[
 B_*' B_*^{i-1} e_0=s_i t^{D_i-1}e_i,\qquad
 [B_*',B_*^{i-1}]e_0=(s_i-s_1)t^{D_i-1}e_i.
\]
Use the disjoint annuli \(1\le -s_i\log |t|\le2\). For the first expression the integral there is
\[
              4\int_1^2 u\, e^{-2D_i u/s_i}\,du\ge c_0>0
\]
since \(D_i/s_i\le4/3\). For \(i\ge2\) the second gives at least \(9/16\) of this. Both estimates in (UD1) follow for the limit.

## 3. Placing this cycle in the closure of the required class

Work modulo \(t^n\mathcal H\) in \(\mathcal H=H^2(\mathbb C^p)\), restoring the whole tail whenever taking a subspace of \(\mathcal H\). Start at
\(\mathcal L_0=\bigoplus_j t^j H^2 u_j\).
The orbit under invertible diagonal analytic jets in the ray coordinates consists exactly of the \(\mathcal L_a\) of R508, by multiplication of the constant generator \(u_0\) by the jet. Its closure in the finite Grassmannian is invariant under each such fixed invertible jet.

Make steps \(r=k,k-1,\ldots,1\), in that order. At the start of step \(r\) the offsets \(c_j\) are as in §2 with just \(i>r\) included. Thus on \(j<r\) they are \(C=\sum_{i>r}s_i\), and on \(j\ge p-r\) they are \(-C\). Set
\[
                   b=p-r,\qquad a=b-2C-s_r .
\]
In particular \(a\ge p/2\) and \(a\ge2S\). Use the invertible jet \(I+R t^a D^b\) and let \(R\to+\infty\). It is diagonal in ray coordinates with constant term identity.

Here are the basis changes proving exactly what this limit does. For \(j\ge r\), the target angular index is \(j-r\), and \(l_j+a\ge l_{j-r}\) by \(|c_j|\le S\). For \(j<r\) the target is \(j+b\) and
\[
                     l_j+a=l_{j+b}-s_r .
\]
Thus only the monomials of degrees \(l_j,\ldots,l_j+s_r-1\) in these first \(r\) coordinates have an image term outside the old subspace. For any monomial whose extra term lies inside the old subspace, that extra term is fixed by the jet modulo \(t^n\), since \(2a\ge n\), and can be subtracted. The exceptional monomials are replaced in the limit by the \(s_r\) new monomials immediately below \(l_{j+b}\), by dividing their images by \(R\). They are distinct and outside the old space. This raises \(l_j\) by \(s_r\) for \(j<r\), lowers \(l_{j+b}\) by \(s_r\) there, and changes no other thresholds. It proves the induction in the orbit closure, with constant dimension. In particular the desired \(\mathcal L\) is in this closure. Successive limits can be approximated by single orbit elements in this finite-dimensional Grassmannian.

Choose orbit elements converging to \(\mathcal L\). Their projections converge in norm, and so do the projections on their wandering spaces by \(P_L-M_t P_L M_t^*\). Choose orthonormal bases of these spaces converging to the indicated columns of \(\Theta\), by projection and Gram–Schmidt. The resulting inner \(\Theta_\nu\) converge uniformly on the closed disk since the degrees are bounded by \(n\) at this fixed \(p\). By R508 (PM2) we obtain actual (PM1) matrices \(B_\nu\) with convergence of coefficients and derivatives to those of \(B_*\), using \(B_\nu=\Theta_\nu^* tD\Theta_\nu\) on the circle. Unit cyclic vectors \(e_\nu\to e_0\) can be chosen since the cyclic determinant polynomial for each \(B_\nu(0)\) is nonzero on a dense set. Retain (UD1) with slack by convergence of the finitely many integral tests. This argument does not assert that cyclicity is a closed condition.

## 4. A simultaneous division check

Let \(B_{\rm fl}\) be the cycle with all its delay \(p\) at \(j=p-1\). With \(\Delta_0=0,\ \Delta_j=\sum_{a=0}^{j-1}d_a\), the inner diagonal matrix \(Q=\operatorname{diag}(t^{\Delta_j})\) satisfies
\[
              B_* Q=Q B_{\rm fl},\qquad Q e_0=e_0 .
\]
At the last edge this uses \(\sum d_j=p\). By R577 (FC3) with \(d=p\), division on the flat cycle for \(v e_0\) costs at most \(C(m,\delta)\|v\|\). Multiplying all outputs by \(Q\) gives this same cost on \(B_*\) for that input. This argument also works from any one coordinate after cyclic reindexing.

For the actual matrices, uniformly over the parents, on the circle
\[
 \|F(t,B_\nu)-F(t,B_*)\|\le2\|\Theta_\nu-\Theta\|.
\]
This follows by unitary conjugation of the common diagonal row on the rays, whose norm is at most 1. Use the solution for \(B_*\) on \(B_\nu\) and correct the residual for input \(v e_\nu\) by (FC3) with \(d=1\). The residual norm is at most
\((\|e_\nu-e_0\|+2 C(m,\delta)\|\Theta_\nu-\Theta\|_\infty)\|v\|\).
For each fixed \(p\) we can make this so small that even after multiplication by the bound in (FC3) the extra cost is at most \(\|v\|\), simultaneously for all parents. This proves (UD2).

## 5. Limits

The monomial construction uses the crossing of a gap selected by a different power on each radial annulus. Every fixed power still obeys the bound in R575 §1. The same moving test on homogeneous angular laws does not follow from the construction, which changes the generating jets on the rays. Also the flat comparison for individual coordinates does not combine into a bound for general superpositions by simply adding those solutions. A next question is whether the all-input problem on such delay cycles can be related exactly to the scalar monomial subspaces of A036, including an estimate in terms of the number of delay changes.
