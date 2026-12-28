# R454. Positive regularization of either factor breaks the signed bound

28 December 2026, endpoint. Working proof for general scalar bidisk polynomial pairs on finite product pencils. Compared with [R452](2026-12-28-r452-a-growing-signed-moment-on-exact-product-pencils.md), the two interior matrices are now retained, with an arbitrarily small **fixed positive addition** to either or both before inversion. We use the last-row estimate from [A025 §1](../../output/pdf/bidisk-corona-2026-12-24/notes/025-pointwise-matrix-inverse.tex) for a signed pairing. The additions are of opposite spectral sign to the real resolvents exterior to the spectrum of the self-adjoint differential used in A093 (7)–(9).

## 1. Test

Keep \(c=2/\sqrt{10}, u=1/\sqrt{10}\), the row
\[
 F=(c+u z^M,w^M(c-u z^M))
\]
and the affine pencils of the form in R452. Throughout the closed bidisk \(c-u\le |F|\le1\), and \(|F|=1\) on the torus. The first entry has an inverse of norm at most \(1/(c-u)\). Write \(A=X^M,\ B=Y^M,\ f=cI+uA,\ b=cB-u t^M I,\ \mathcal A=(f,b),\ D=(-b,f)^{\mathsf T}\). Set
\[
 \begin{split}
 Q_\rho&=(ff^*+bb^*+\rho I)^{-1},\quad
 W_\sigma=(f^* f+b^* b+\sigma I)^{-1},\quad L=b'f-f'b,\\
 I_{\rho,\sigma}
   &=\int_{\mathbb D}g^* Q_\rho L W_\sigma v^\#\,dA,\qquad
 v=D^*M_{\mathcal A}^* x,\qquad
 v^\#(t)=\sum_{k\ge1}\widehat v(-k)\bar t^{k-1}.
 \end{split}                                                       \tag{PR1}
\]
Use normalized area and **unit Hardy polynomial** tests \(g,x\). The two matrices before addition are bounded below by \((c-u)^2 I\) and are identity on the boundary. For fixed \(\rho,\sigma\ge0\) we obtain
\[
 \boxed{\qquad
  \sup_{M,X,Y,x,g}|I_{\rho,\sigma}|<\infty
                    \quad\Longleftrightarrow\quad \rho=\sigma=0 .
           \qquad}                                                  \tag{PR2}
\]
At zero use the identity (RC7) of [R451](2026-12-28-r451-the-fixed-rescaling-and-radial-inverse-costs.md) with scalar right side one. The pair has a uniformly bounded inverse, so the divergence below does not indicate failure of the corona theorem.

## 2. Realizing a three-space calculation

Let \(N=2n,\ a_i=h^{2i-1},\ d_i=h^{2i}\), \(1\le i\le N\), for an integer \(h\ge2\) to be made sufficiently large at each \(n\). Take \(M=8d_N\). Write \(T_a=\operatorname{diag}(t^{a_i}),\ T_d=\operatorname{diag}(t^{d_i})\). Use three spaces \(E_L,\ Z=Z_1\oplus Z_2,\ E_H\), each of the four individual blocks of dimension \(N\). A real orthogonal \(N\)-square matrix \(V\) is specified in §4. We first calculate with
\[
 A_0:Z\to E_L,\qquad A_0=2^{-1/2}T_a V(T_d,I),\qquad
 B_0:E_H\to Z,\qquad B_0=2^{-1/2}\binom{I}{-T_d},                \tag{PR3}
\]
zero elsewhere. In particular \(A_0B_0=B_0A_0=0\). Use \(f_0=cI+u A_0,\ b_0=cB_0\) in place of \(f,b\). We will call this the reduced calculation.

Here is the exact realization up to a bounded additive error in the integral. On \((E_L\oplus E_H)\oplus Z\) put
\[
 U=2^{-1/2}\begin{pmatrix}V&V\\I&-I\end{pmatrix},\quad
 J=\operatorname{diag}(T_a,t^M T_d^{-1})\,U\,\operatorname{diag}(T_d,I),
\qquad
 A=\begin{pmatrix}0&J\\ t^{M/2}I&0\end{pmatrix},\quad
 B=\begin{pmatrix}0&t^{M/2}I\\ t^M J^{-1}&0\end{pmatrix}.
\]
The powers with apparently negative exponents cancel. As in R452 §2 the two sparse diagonal blocks in the bottom of \(U\) ensure \(J\) and \(t^M J^{-1}\) are polynomial inner of degree at most \(M\). Thus \(A,B\) are polynomial inner and \(AB=BA=t^M I\). Factor \(A\) into \(M\) elementary inner pencils and cycle them as in R452 §2. We obtain \(X^M,Y^M\) restricting to these \(A,B\) on a common reducing summand. We may also realize \(A^{\mathsf T},B^{\mathsf T}\) this way. The reduced calculations below take place on this summand.

All entries removed to get \(f_0,b_0\) from \(f,b\) are divisible by \(t^{M/2}\). The differences are bounded by a constant times \(r^{M/2}\) for \(r=|t|\), and the derivatives by \(CM r^{M/2-1}\) by polynomial Bernstein on the divided difference. The latter is used here in the elementary form for a polynomial divisible by a monomial, differentiating the monomial and the remaining polynomial separately. The derivatives of the reduced symbols cost at most \(C d_N\). The inverse difference identity therefore bounds the operator error in \(Q_\rho L W_\sigma\) by \(CM r^{M/2-1}\). Both reduced and actual inverses are controlled by the first entry. Radial integration costs at most a constant by circular Cauchy–Schwarz on the two test vectors.

Every \(x\) used below has degree \(\le d_N\). The vector \(M_{\mathcal A}^*x\) is thus unchanged by dropping the high terms. The change in \(v\) has negative frequencies of index at most \(-M/2+d_N\) and norm at most \(C\). Its extension with the sharp sign in (PR1) has circular norm at most \(C r^{M/2-d_N-1}\). This change against the reduced integrand costs \(O(d_N/(M/2-d_N))=O(1)\). All these estimates also apply to the transposes. Hence it suffices to obtain divergence in the reduced calculation with the specified tests.

## 3. Schur complement at the first factor

For now assume \(\rho>0,\ \sigma\ge0\) and suppress the subscript 0 in the reduced calculation. Put
\[
  l=c^2+\rho,\quad k=c^2+\sigma,\quad
  \alpha=\frac{u^2\rho}{2l},\quad
  P_*=(lI+2\alpha AA^*)^{-1}\quad\text{on } E_L,\quad
  W_*=(kI+c^2 B^*B)^{-1}\quad\text{on } E_H .
\]
The latter is the \(E_H\) block of \(W_\sigma\), which reduces \(E_H\). On \(E_L\oplus Z\), the matrix \(Q_\rho^{-1}\) is
\[
       \begin{pmatrix}
          lI+u^2 AA^*&cu A\\
          cu A^*&lI+c^2 BB^*
       \end{pmatrix}.
\]
Since \(AB=0\), the upper row of its inverse is \((P_*,-cu P_* A/l)\). Also \(B'A=BA'=0\) by positions and \(A B'=-A'B\). Therefore \(L\) has just one column of blocks, with input \(E_H\), and for \(\mathcal L=Q_\rho L W_\sigma\)
\[
 \begin{split}
 \mathcal L_{L,H}
   &= -\frac{cu\rho}{l}\,P_* A'B W_*,
                 \qquad A'B=\tfrac12 T_a V T_d',\\
 \mathcal L_{Z,H}
   &= (lI+c^2 BB^*)^{-1} c^2 B' W_* -
                              \frac{cu}{l} A^*\mathcal L_{L,H}.
 \end{split}                                                       \tag{PR4}
\]
In particular the possibly large term in the first line disappears before integration at \(\rho=0\).

For real unit vectors \(\xi,\eta\in\mathbb R^N\) use \(x=\eta\) constant in \(Z_2\), and \(g=T_a\xi\) in \(E_L\). We have \(M_{\mathcal A}^*x=(cx,0)^{\mathsf T}\), \(v^\#=(c^2/\sqrt2)\operatorname{diag}(\bar t^{d_j-1})\eta\) in \(E_H\). Thus the integral equals \(-c^3u\rho/(2\sqrt2\,l)\) times \(\xi^{\mathsf T} J_h\eta\), where the real matrix \(J_h\) has columns
\[
 \begin{split}
 J_h e_j&=\int_0^1 \frac{2d_j r^{2d_j-1}}{k+(c^2/2)(1+r^{2d_j})}
                                      \,\mathcal R(r)V e_j\,dr,\\
 \mathcal R(r)&=(lI+\alpha R_a V(I+R_d)V^*)^{-1}R_a,\qquad
 R_a=\operatorname{diag}(r^{2a_i}),\quad R_d=\operatorname{diag}(r^{2d_i}).
 \end{split}                                                       \tag{PR5}
\]
Indeed \(T_a^* P_* T_a=\mathcal R(r)\), by moving the outer factors through the inverse. In particular \(0\le\mathcal R(r)\le l^{-1} I\), also at zero. The derivative \(T_d'\) supplies the powers matching \(v^\#\). There is no inequality involving absolute values inside this pairing.

## 4. Growth of the integrated matrix

Set \(\mu=\alpha/(l+\alpha)>0\), \(\gamma=\pi^{-1}\arctan\sqrt\mu\in(0,1/4)\). Use \(V\) whose leading \(n\)-square block is the compression of the Toeplitz operator with symbol \(i\,\mathrm{sgn}(\sin\theta)\), a real skew-symmetric contraction. Complete to an orthogonal matrix as in R452. For \(j\le n\) let \(V_j\) be its leading \(j\)-square, \(m_j=\sqrt\mu\,V_j,\ w_j=m_j e_j\).

At fixed \(n\), substitute \(t_0=r^{2d_j}\) in (PR5) and take \(h\to\infty\). On \(0<t_0<1\) we have \(R_a\to P_j,\ R_d\to P_{j-1}+t_0 e_j e_j^*\), with \(P_j\) the first \(j\) coordinates. This uses the strict order \(a_j\ll d_j\ll a_{j+1}\). By the displayed bound and dominated convergence the limit of the first \(n\) columns has column \(j\) supported through \(j\), equal there to
\[
 \frac{1}{(l+\alpha)\sqrt\mu}
   \int_0^1
     \frac{(I+m_jm_j^*-(1-t_0)w_jw_j^*)^{-1}w_j}
          {k+(c^2/2)(1+t_0)}\,dt_0 .
\]
Writing \(C_j=I+m_jm_j^*\), the numerator is \(C_j^{-1} w_j\) divided by
\(1-(1-t_0)w_j^* C_j^{-1}w_j\). This denominator lies in \([1-\mu,1]\). Consequently the limiting columns are the transposes of the last rows of \(m_j^*(I+m_jm_j^*)^{-1}\), padded by zeros and multiplied by positive scalars bounded above and below independently of \(n,j\).

For convenience we recall the growth argument of A025 (1)–(4). The infinite Toeplitz matrix \(m\) with these leading sections has symbol \(i\tan(\pi\gamma)\mathrm{sgn}(\sin\theta)\). With \(B_\gamma(z)=((1+z)/(1-z))^\gamma\), branch one at zero, the symbols of \(I\pm m\) are \(B_\gamma/\bar B_\gamma\) and its reciprocal, respectively, divided by \(\cos(\pi\gamma)\). Apply \(I+m\) to \(1/B_\gamma\) and \(I-m\) to \(B_\gamma\) to get the constant \(1/\cos(\pi\gamma)\) in both cases. Thus the first column of \(\frac12((I+m)^{-1}-(I-m)^{-1})=m^*(I+mm^*)^{-1}\) is the coefficient vector of \(\frac12\cos(\pi\gamma)(1/B_\gamma-B_\gamma)\). The coefficients \(b_i\) of \(B_\gamma\) are positive and bounded by \(C i^{\gamma-1}\) for \(i\ge1\), by \((1-z^2)B_\gamma'=2\gamma B_\gamma\) and the bound on the sum through \(i\) from evaluation at \(e^{-1/i}\). Since \(1/B_\gamma=B_\gamma(-z)\), the column has only negative odd-index coefficients in zero-based indexing. Their absolute sum through \(q-1\) is at least \(c_\gamma q^\gamma\) for large \(q\), by evaluating the odd part at \(e^{-A/q}\) and bounding the tail by \(C e^{-A/2}(q/A)^\gamma\) for large fixed \(A\).

The finite first columns differ from these truncations in Euclidean norm by at most \(C j^{\gamma-1/2}\). Project each of the two inverse equations and use the coefficient tail in \(\ell^2\) and \(\|(I\pm m_j)^{-1}\|\le1\) by skew symmetry. Reversal conjugates \(m_j\) to \(-m_j\), so its finite transformed last row read backwards is the corresponding first column by skew symmetry. Test the stacked last rows on the vector constant \(q^{-1/2}\) on the last \(q=\lfloor\varepsilon n\rfloor\) positions, zero earlier. Each of the last \(\lfloor q/2\rfloor\) row pairings has modulus at least
\(c_\gamma q^{\gamma-1/2}-C n^{\gamma-1/2}\).
Choosing fixed sufficiently small \(\varepsilon\) proves a norm lower bound \(c'_\gamma n^\gamma\). The positive column scalars in our transpose do not decrease this order. Thus for sufficiently large \(h=h(n)\),
\[
                 \|J_h\|\ge c_{\rho,\sigma} n^\gamma .            \tag{PR6}
\]
This proves (PR2) for \(\rho>0\), by choosing the real testing vectors and using §2.

## 5. Changing just the second factor

Use the transpose pencils in §2 with the additions interchanged, so that \(\rho>0\) in the preceding formulas is now added on the **right** of \(L\). The reduced expressions for the inverse factors become \(W_\sigma^{\mathsf T}\) and \(Q_\rho^{\mathsf T}\). For the derivative expression the transpose rule is not automatic. Here
\[
        f b'-b f'=c^2 B'+cu A B'=c^2 B'-cu A'B=L
\]
by the positions in (PR3). Thus the new reduced product really is \(\mathcal L^{\mathsf T}\).

For real unit vectors \(\xi,\eta\) supported in the first \(n\) coordinates choose in \(E_H\)
\[
            x=\operatorname{diag}(t^{d_j-1})V^*\xi,\qquad
            g=\operatorname{diag}(t^{d_j-1})\eta .
\]
Then the first component of the new adjoint image is \(cx\) and the second is \(cx/\sqrt2\) placed in \(Z_1\). Indeed on the boundary \(\bar B x\) has its other component at frequency \(-1\). Applying the transposed exterior column adjoint gives
\[
           v_L^\#=(cu/2)\overline{T_a}\xi,\qquad
           v_{Z_2}^\#=(c^2/\sqrt2)V^*\xi ,
\]
zero elsewhere. In the pairing \((v^\#)^{\mathsf T}\mathcal L\bar g\) the first term of \(\mathcal L_{Z,H}\) in (PR4) contributes a bounded amount. In fact \(B'=(0,-T_d')^{\mathsf T}/\sqrt2\), and the inverse to its left acts in the separate pairs \((Z_{1,j},Z_{2,j})\) at norm at most \(1/l\). The right factor \(W_*\) is diagonal. The absolute bound integrates \(2d_j r^{2d_j-1}\) to one for each \(j\), then uses \(\sum |(V^*\xi)_j\eta_j|\le1\).

For the remaining terms the row against \(\mathcal L_{L,H}\) is
\[
     (v_L^\#)^{\mathsf T}-\frac{cu}{l}(v_Z^\#)^{\mathsf T}A^*
           =\frac{cu}{2}\left(1-\frac{c^2}{l}\right)\xi^{\mathsf T} T_a^*
           =\frac{cu\rho}{2l}\xi^{\mathsf T} T_a^* .
\]
Thus the remaining integral is a nonzero fixed multiple of \(\xi^{\mathsf T}J_h\eta\). The lower bound in §4 already holds on the first \(n\)-square block, so the support restriction is permitted. In particular \(\sigma=0,\rho>0\) here proves divergence for an addition **only on the right** in (PR1). This finishes the proof of (PR2).

## 6. Distinctions

The calculation uses signed angular matching. In (PR4) the factor \(\rho/l\) is essential, and it occurs twice in the transposed test. For each arbitrarily small fixed \(\rho>0\), the power of \(n\) overcomes these constants. Taking \(\rho\downarrow0\) first at fixed size gives no such conclusion. This also checks why the direction of the real spectral shift in A093 matters. The additions here give inverses of positive matrices shifted upwards, whereas combining the real resolvents at opposite exterior points there gives a shift past the **top** of the spectrum in the opposite direction.

A remaining test is to transfer (PR2) to R453 with its exponential weight. The primitive identity (ST2) does not apply to the nonholomorphic inverses. A direct Green formula with strong convergence of fixed-dimensional derivative energies is one possible replacement.
