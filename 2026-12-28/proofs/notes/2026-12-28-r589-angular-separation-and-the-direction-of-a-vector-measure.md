# R589. Angular separation and the direction of a vector measure

28 December 2026. Endpoint. Working proof. Coordinates are \((z,w)=(t,t\lambda)\) on the torus. For \(D>1\) let \(\mathcal A_D\) be the uniform closure of polynomials in \(t^n\lambda^j\), \(n\ge0,\ |j|\le Dn\). Every original algebra function in the new coordinates has support \(0\le j\le n\). The question at this stage is division in a fixed larger cone. The margin \(D-1\) enters constants.

## 1. A scalar estimate simultaneously on all components

Let \(V\) be any finite complex Euclidean-vector-valued measure whose components annihilate \(\mathcal A_D\), using the bilinear pairing. Its Fourier support lies in
\[
                       r>-|s|/D                                    \tag{AD1}
\]
for indices \((r,s)\) in \(t,\lambda\). For dyadic \(N\ge1\) we construct positive trigonometric probability kernels \(K_N\), supported in frequency in \((-N,N)^2\), and transitions \(Q_{N,B}\) with \(K_N=Q_{N,B}*K_{BN}\) for a fixed sufficiently large dyadic factor \(B\). Put, pointwise on the torus,
\[
    V_N=K_N*V,\qquad M_N=Q_{N,B}*|V_{BN}|,\qquad
                          E_N=M_N-|V_N|.
\]
Then
\[
 E_N\ge0,\qquad \sum_{N\ \mathrm{dyadic}}\int E_N\,dm
                                                  \le(\log_2 B)\|V\|. \tag{AD2}
\]
Here \(m\) in integrals is product Haar and \(\|V\|\) is total variation. For any fixed \(c_0\ge0\), take \(B=B(D,c_0)\) sufficiently large. At each \(N,x\) there is one linear functional \(a_{N,x}\) on
\[
     \mathcal L_N=\{t^{-\lfloor c_0 N\rfloor}G(t,t\lambda):
                                      G\in A(\mathbb D^2)\}
\]
with norm at most \(C=C(D,c_0)\) on the uniform norm, such that
\[
 |(K_N*(T V))(x)-a_{N,x}(T)V_N(x)|
                       \le C\|T\|_\infty \sqrt{M_N(x)E_N(x)}
                                      \qquad(T\in\mathcal L_N). \tag{AD3}
\]
This works even if the multiplier is chosen after the scale and point, and the constants do not grow with the dimension of \(V\). In particular when \(V_N\) is nonzero the error relative to its length has a squared estimate with weight of the **first power** of that length on the set \(M_N\le2|V_N|\). The remaining \(M_N\) mass, summed over the other sets, is bounded by \(2(\log_2 B)\|V\|\). A total square error without such a weight is not asserted.

## 2. Kernels

Write \(P_N(\theta)=N/(1+N^2\theta^2)\) on \([-\pi,\pi]\) as a size majorant, not a normalized measure. In one coordinate take the normalized Fejér kernel \(L_N\) with Fourier multiplier \((1-|k|/N)_+\). Define the one-coordinate \(K_N\) as the convolution product of \(L_{2^iN}\) for \(i\ge0\), and \(Q_{N,B}\) as the product for \(0\le i<\log_2 B\). On the two-torus use tensor products with the same index in both coordinates. We distinguish the dimensions by the argument. The infinite product converges uniformly for fixed \(N\) since only finitely many Fourier coefficients remain and each multiplier converges. All kernels are nonnegative probabilities. The required transition identity follows from the products. In particular (AD2) follows by telescoping the nondecreasing first norms of the \(V_N\), bounded by total variation.

In one coordinate
\[
       K_N\le C P_N,\qquad  c_B P_N\le Q_{N,B}\le C_B P_N
                                                  \quad (B\ge4).       \tag{AD4}
\]
For the first bound the symbol is \(q(k/N)\), where
\[
                    q(x)=\prod_{i\ge0}(1-2^{-i}|x|)_+ .
\]
This notation means each factor is truncated at zero. The even function is supported on \([-1,1]\) and has bounded first and second derivatives on each of \((-1,0),(0,1)\), by the summability of the factors' derivative bounds. Its first derivative has bounded variation, allowing the jumps at \(0,\pm1\). Thus the sum of absolute second differences at step \(1/N\) is \(O(1/N)\), giving the bound by twice summing by parts together with the trivial \(O(N)\) bound. The same proof gives the upper bound for the finite product. For \(L_N*L_{2N}\), integrate with \(|y|\le1/(2N)\) in the second factor. There \(L_{2N}(y)\ge cN\), and
\[
     L_N(\theta-y)\ge c\,\frac{N}{1+N^2\theta^2}
                                         \sin^2(N(\theta-y)/2).
\]
The average of that sine square on this interval is bounded below by an absolute positive constant by translation and fixed interval length after scaling. This gives the lower bound. Further convolutions preserve it up to constants depending on \(B\), by restricting each additional variable to a centered interval of length comparable to its reciprocal index. This proves (AD4). We also use \(P_N*P_N\le C P_N\), by splitting according to which distance is at least half the output distance.

## 3. Frequency separation and removal of the fine smoothing

For any test in \(\mathcal L_N\), the low output \(K_N*(TV)\) uses only input frequencies of \(T\) and \(V\) in a square \([-C_1 N,C_1 N]^2\), where \(C_1\) depends on \(c_0,D\). Indeed write a frequency of \(T\) as \((n-d,j)\) with \(0\le j\le n,\ d=\lfloor c_0 N\rfloor\), and that of \(V\) as \((r,s)\). At an allowed output \(|s|\le N+n\) and
\[
      N>n-d+r>n-d-(N+n)/D .
\]
This bounds \(n\) since \(D>1\). The remaining bounds follow by subtraction. One first uses polynomials, then uniform approximation. Apply a smooth product multiplier in both variables to \(T\), equal to one on this square and zero off the square of twice its size, obtaining \(T_0\) with \(\|T_0\|\le C\|T\|\) by two finite differences. Thus
\[
       (K_N*(T V))(x)=\int K_N(x-y) T_0(y)\,dV(y)
                        =\int H_{T,x}(y) V_{BN}(y)\,dm(y),     \tag{AD5}
\]
using additive coordinates. To obtain the last integrand apply to \(K_N(x-\cdot)T_0\) a product multiplier with symbol in each coordinate \(\chi(k/(BN))/q(k/(BN))\). Here \(\chi\) is smooth, one on \([-1/4,1/4]\), supported in \((-1/2,1/2)\), and \(B\ge4\) is large enough for the frequencies of the product to be in the indicated plateau. The multiplier is real even, and it cancels \(K_{BN}\) there. Its convolution kernel is bounded by \(C P_{BN}\) by the same derivative and difference argument as in (AD4), since \(q\) is bounded below on that support. Thus
\[
                   |H_{T,x}(y)|\le C \|T\|\, Q_{N,B}(x-y)
\]
by (AD4), the convolution comparison, and fixed \(B\).

## 4. The direction estimate

For \(M_N(x)>0\) take
\[
 a_{N,x}(T)=M_N(x)^{-1}\int H_{T,x}(y)|V_{BN}(y)|\,dm(y).
\]
Use zero when \(M_N=0\). Take a unit vector \(e\) in the direction of \(V_N(x)\), arbitrary if it vanishes. Under weight \(Q_{N,B}(x-y)|V_{BN}(y)|\,dm(y)\), the integral of the squared difference of the unit direction at \(y\) from \(e\) is exactly \(2E_N(x)\) by expansion. Zero values have zero weight. Subtract \(a_{N,x}(T)M_N e\) in (AD5), use Cauchy–Schwarz, then replace \(M_N e\) by \(V_N\) at cost \(\le C\|T\| E_N\). This proves (AD3).

## 5. A gap consequence

Suppose that \(V\) contains simultaneous components \(U,F_1U,\ldots,F_m U\), with \(U\) a scalar or vector measure and \(F\) an original parent with gap \(\delta\) and upper bound one. These products do annihilate \(\mathcal A_D\) when \(U\) does, since it is an algebra. Take \(c_0=1\). Write \(f_N=(a_{N,x}(F_i))_i\). Then
\[
 \begin{split}
 |(FU)_N-f_N\otimes U_N|&\le C\sqrt{M_N E_N},\\
 |U_N|&\le C |(F U)_N|+C\sqrt{M_N E_N}.                       \tag{AD6}
 \end{split}
\]
Constants may now depend on \(m,\delta\). In fact R359 (LRC1) at \(u=N,\ v=(1+q_0)N\), \(q_0\) a sufficiently large fixed integer, gives \(J_N\in\mathcal L_N^m\), \(\|J_N\|\le C\) with \(FJ_N=1+t^{q_0 N}H\), \(H\) an original algebra multiplier in these coordinates. The last term times \(U\) has zero \(K_N\) smoothing by the frequency argument in §3, since \(q_0>1+1/D\) suffices. Thus \(U_N=\sum_i K_N*((J_N)_i F_i U)\). Apply (AD3) to get the second inequality. In the important case \(V=(U,FU)\) the two inequalities imply that off a set of finite total \(M_N\) mass, \(U_N\) has norm comparable to \(M_N\) and \(f_N\) is bounded away from zero. More precisely this holds if \(E_N/M_N\) is below a sufficiently small fixed constant and \(M_N>0\), by rearranging (AD6). Bounds are uniform over original parents, component dimensions and measures.

The two estimates concern a common measure direction, not an assertion that the angularly smoothed row itself has the gap. The next question is to combine them with the determinant identities of a norming measure. Taking \(D=1\) would invalidate the frequency separation in §3.
