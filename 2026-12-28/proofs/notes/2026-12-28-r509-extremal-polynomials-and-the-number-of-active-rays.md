# R509. Extremal polynomials and the number of active rays

28 December 2026. Endpoint. Use \(p,n=p-1,\lambda_i,Z,W,F,L_p\) as in R507. We give exact conditions at an extremum, allowing rays of zero weight, and a tail estimate on every active ray. The hypothesis on \(F\) is on the full closed bidisk. The last bound also applies to measures of arbitrary density on finitely many distinct rays.

## 1. A norming law with polynomial factors

Set \(h=1/L_p\), and let \(g=hG_0\) for a minimizer in (JG1). Thus \(Fg=h\bmod (z,w)^n\), and \(g(Z,W)\) is a column contraction. There are polynomials \(a_i\) of degree \(<n\), each zero or with no zero in the open disk, with
\[
 \begin{split}
 &\sum_i\|a_i\|_2^2=1,\qquad
 b_i=P_{<n}(g_i a_i),\qquad |b_i(t)|=|a_i(t)|\quad(t\in\mathbb T),\\
 &F_i b_i=h a_i\bmod t^n,\qquad
     \theta_i=b_i/a_i\quad(a_i\ne0).                              \tag{EP1}
 \end{split}
\]
The \(\theta_i\) are rational disk algebra columns of boundary norm one, agreeing with \(g_i\) modulo \(t^n\). Use the probability \(\sigma\) placing \(|a_i(t)|^2dm(t)\) at \((t,\lambda_i t)\) on each active ray. Then for **every** algebra column \(V\)
\[
        \int F V\,d\sigma=h\int\theta^* V\,d\sigma,\qquad
        d(\sigma):=\sup_{\int |V|d\sigma\le1}
                                  \left|\int F V\,d\sigma\right|=h .
                                                                  \tag{EP2}
\]
Also \(\sigma\) annihilates the whole ideal \((z,w)^n\).

Use (JG4) with the maximizing vectors and (JG5) as \(\epsilon\downarrow0\). Passing to a subsequence, the jets \(a_i\) there converge to polynomials as claimed. For the zero-free property, the scalar factors of the positive trigonometric polynomials of degree \(<n\) can be taken of degree \(<n\): pair reciprocal conjugate roots of the polynomial after clearing the negative powers, choosing the outside ones, and scale by a positive constant. The limit has no interior zero unless identically zero, by local uniform convergence. The sum of squared norms tends to one. We obtain
\[
     L_p^2\le\|G(Z,W)a\|^2\quad\text{for every admissible }G,
                    \qquad \|g(Z,W)a\|^2=1.                     \tag{EP3}
\]
Every active input is thus norm-preserved. Since \(g_i(S)^*g_i(S)a_i=a_i\), pairing with \(S^j a_i\) and using commutation gives equality of the autocorrelations of \(a_i,b_i\) in all lags. This proves the boundary equality in (EP1). Any boundary zero of \(a_i\) divides every component of \(b_i\) with its full multiplicity by that equality, so the quotient extends. No single-ray extension theorem is needed here.

Use inner products linear in the first slot. For a column jet \(V\), \(V-G_0(FV)\) is an admissible variation modulo total degree \(n\). Its product with \(a\) is orthogonal to \(b=g(Z,W)a\) by (EP3). Norm preservation on \(a\) then gives
\[
             \langle V(Z,W)a,b\rangle
                         =h^{-1}\langle (FV)(Z,W)a,a\rangle.
\]
This is the integral identity. For equality in (EP2) use an algebra lift of the \(\theta_i\) on the active rays. Indeed on all rays the common jet can be retained, and corrections \(t^n H_i(t)\) can be made independently. Interpolate their coefficients by \(\sum_{j=0}^{p-1}\lambda_i^j H^{(j)}(t)=H_i(t)\), then lift using \(\sum_j z^{n-j} w^j H^{(j)}(z)\). Put zero corrections on inactive rays. No norm control on the lift outside these rays is asserted. The last moment claim follows directly from the degrees of \(a_i\).

## 2. The reversed identity and an exact support estimate

Use \(\widetilde u(t)=t^{n-1}\overline{u(t)}\) componentwise for polynomials of degree below \(n\). The row
\[
 E_i(t)=\lambda_i^{-1}a_i(t)
                \left(\widetilde a_i(t)F_i(t)-h\widetilde b_i(t)^{\mathsf T}
                \right)                                        \tag{EP4}
\]
is the restriction of a single algebra row. To check the low coefficients, (EP2) gives
\[
           [t^{n-1}]\sum_i\lambda_i E_i(t)V_i(t)=0 .
\]
For \(0\le l<n\) take degree \(n-1-l\) homogeneous tests. The vector \(([t^l]E_i)_i\) is orthogonal in the bilinear pairing to \((\lambda_i^k)_i,\ 1\le k\le n-l\). Thus it consists of values of a polynomial in \(\lambda_i\) of degree at most \(l\), by Fourier inversion. Lift the tail as in §1. On the boundary,
\[
     (\delta-h)|a_i|^2\le |E_i|\le(1+h)|a_i|^2,\qquad
          E_i g_i=0\bmod t^n
\]
where the final congruence follows from (EP1) and \(\widetilde b_i^{\mathsf T} b_i=\widetilde a_i a_i\).

Let \(q\) be the number of active rays. The first \(p-q\) degrees of every \(E_i\) vanish, since a polynomial of degree below \(p-q\) vanishing on all inactive nodes is zero. Divide (EP4) by \(a_i\) at zero on each active ray, and apply a disk inverse of \(F_i\) of norm at most \(K=K(m,\delta)\). Thus for **each** ray,
\[
       \|P_{\ge q-1}a_i\|_2
                        \le K h \|P_{\ge q-1}b_i\|_2.          \tag{EP5}
\]
Indeed the estimate holds on the coefficients of the reversed polynomials below \(p-q\) by truncated multiplication. More generally for any \(r\le p-q\) the same bound holds starting at \(n-r\). This is a statement for exact zeros of the other weights. Tiny positive weights cannot simply be declared inactive.

## 3. A bound independent of separation

Suppose \(z^u=FJ+z^v B\) with the uniform bounds (LRC1) of R359, exponent \(\gamma>0\). Every torus probability \(\mu\) supported on \(q\ge1\) distinct rays \(w=\lambda_i z\) with unit \(\lambda_i\) satisfies
\[
        1/d(\mu)\le M_1(1+\log(1+q))^\gamma+K M_0 ,              \tag{EP6}
\]
where \(M_1\) is the coefficient bound in (LRC1) and \(M_0\ge1\) its residual bound. This applies in particular to \(L_p\) via (EP2). For \(q\ge2\) use the transfer with \(u=0,\ v=q-1\). On each ray add \(t^{q-1} B_i(t) U_i(t)\) to \(J_i\) with \(F_i U_i=1,\ \|U_i\|\le K\). Interpolate these corrections as in §1 with the invertible Vandermonde matrix of the actual nodes. Although its condition number is unrestricted, the column on the support has the asserted bound and solves there. Integrate. At \(q=1\) just use a disk inverse. The separation issue returns for any positive mass off these rays, because the construction does not bound the lifted column there.

The exponential lower bound on \(q\) as \(h\) decreases still permits large costs on many rays. The next test is to replace the exact vanishing in (EP5) by a stable estimate using the distribution of angular mass and the shared polynomial moments in (EP4).
