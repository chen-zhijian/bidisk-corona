# R452. A growing signed moment on exact product pencils

28 December 2026, endpoint. Working counterexample to replacing the two inverse factors in [R451 (RC7)](2026-12-28-r451-the-fixed-rescaling-and-radial-inverse-costs.md) by their common boundary value. The vectors in the integral are the actual ones from the adjoint test. This concerns general bidisk algebra rows. It does not require the special rescaling in R451. Compare [A025 §§2–3](../../output/pdf/bidisk-corona-2026-12-24/notes/025-pointwise-matrix-inverse.tex) on the absolute square estimate.

## 1. Statement

Take \(c=2/\sqrt{10},\ u=1/\sqrt{10}\). For integers \(M\) below use
\[
        F=(c+u z^M,\ w^M(c-u z^M)).
\]
On the closed bidisk \(c-u\le |F|\le1\), with equality to one on the torus by \(2(c^2+u^2)=1\). The inverse using just the first entry costs at most \(1/(c-u)\). There are commuting affine product pencils \(X,Y\) as in A087 (19), with \(XY=tI\), and powers \(A=X^M,\ B=Y^M\). Write
\[
 f=cI+uA,\qquad b=cB-u t^M I,\qquad
 \mathcal A=(f,b),\qquad D=(-b,f)^{\mathsf T}.
\]
Take unit Hardy polynomial vectors \(x,g\), with \(x\) constant, and put \(y=M_{\mathcal A}^* x,\ v=D^* y\) on the circle. As in R451 let \(v^\#(t)=\sum_{k\ge1}\widehat v(-k)\bar t^{k-1}\).

On the circle \(\mathcal A\mathcal A^*=D^*D=I\), while throughout the disk both are at least \((c-u)^2I\). In this notation the true and simplified integrands use
\[
 e=(D^*D)^{-1}D^*(\mathcal A')^*(\mathcal A\mathcal A^*)^{-1},
       \qquad e_0=D^*(\mathcal A')^*=(b'f-f'b)^* .
\]
Indeed \(D^*\mathcal A^*=0\) removes the other term in differentiating \(a_0=\mathcal A^*(\mathcal A\mathcal A^*)^{-1}\), and \(D\) is injective. With normalized disk area there are choices indexed by \(n\ge2\) for which
\[
 \boxed{\quad \left|\int\langle e_0 g,v^\#\rangle\,dA\right|
                   \ge c_1\log n-C,\qquad
             \left|\int\langle e g,v^\#\rangle\,dA\right|\le C .\quad}       \tag{SM1}
\]
The second bound already follows from Stokes in (RC7) with \(\theta=1\). Thus the replacement fails even for this signed pairing when the positive matrices being inverted are identity on the boundary. No lower bound on the actual inverse cost is implied.

## 2. Two complementary matrix powers

Let \(N=2n,\ d_i=2^i\) for \(1\le i\le N,\ M=8d_N\). Take a real orthogonal \(N\)-square matrix \(V\) with leading \(n\)-square block
\[
                   V_{ij}=\begin{cases}
                   1/(\pi(j-i)),&i\ne j,\\0,&i=j.
                   \end{cases}
\]
This block is contractive by compressing multiplication by \(-i(\pi-\theta)/\pi\) on the circle, \(0<\theta<2\pi\), to the first \(n\) monomials (here \(i\) in the multiplier denotes the imaginary unit). Complete its columns using the square root of the defect and extend orthogonally. Set
\[
 U=2^{-1/2}\begin{pmatrix}V&V\\ I&-I\end{pmatrix},\qquad
 \alpha=(d_i,M-d_i)_{i=1}^N,\qquad \beta=(d_i,0)_{i=1}^N.
\]
Use concatenated blocks in both lists. For \(D_\alpha=\operatorname{diag}(t^{\alpha_i})\), and similarly for \(\beta\), put on a distinguished \(2N\)-dimensional summand
\[
 A=D_\alpha U D_\beta,\qquad
 B=t^M D_\beta^{-1} U^* D_\alpha^{-1}.
\]
They are polynomial inner matrices with \(AB=BA=t^M I\). The only possible negative powers in \(B\) occur in the upper right block, where \(U^*\) is supported on the diagonal of that block and the exponent is zero. Likewise \(A\) has degree at most \(M\). The sparse lower blocks of \(U\) allow the two lists to use powers up to \(M\) without increasing the total degree.

For clarity these are realizable as **powers of the same product pair**. Every polynomial inner square matrix \(A=\sum_{j=0}^l A_j t^j\) of degree \(l>0\) factors on the right by \(I-P+tP\), with \(P\) the orthogonal projection onto \(\operatorname{ran} A_l^*\). Indeed \(A_0 A_l^*=0\), so multiplying by \(I-P+t^{-1}P\) leaves an inner polynomial of degree at most \(l-1\). Iterate and pad with identities. Write \(A=E_M\cdots E_1\) with \(E_j=U_j(I-P_j+tP_j)\) and constant unitaries \(U_j\). On \(M\) copies of the summand take the cyclic forward shift \(X\) with weights \(E_1,\ldots,E_M\), and \(Y=tX^{-1}\), continued at zero. With \(P\) now the block sum of \(P_j\), these are \(W(I-P+tP),(P+t(I-P))W^*\) for a constant unitary \(W\). Then \(X^M,Y^M\) reduce the first copy with the specified restrictions. We use vectors supported on this copy. All norm and column assertions in §1 hold on the entire space by boundary diagonalization and the elementary lower bound for \(f\) and \(f^*\).

## 3. The vector and the integral

Let \(\xi\) have entries \(1/\sqrt n\) on the first \(n\) positions and zero elsewhere in \(\mathbb R^N\). Use
\[
 x=(0,\xi)^{\mathsf T},\qquad g=(D_d\xi,0)^{\mathsf T}.
\]
Both \(A(0)^*x\) and \(B(0)^*x\) vanish by the powers in their last rows. Thus \(y=(c x,0)^{\mathsf T}\) and \(v=-c b^*x\). On the circle \(B^*=t^{-M} A\). In particular
\[
  v^\#=-\frac{c^2}{\sqrt2}
             \binom{(\bar t^{M-d_j-1}(V\xi)_j)_j}
                   {-(\bar t^{d_j-1}\xi_j)_j}
               +cu\binom{0}{\bar t^{M-1}\xi}.                    \tag{SM2}
\]
These terms will be called the low block, the short high block and the last block, respectively, referring to their coordinate positions and exponents.

Let \(H_\alpha,H_\beta\) denote the diagonal matrices of exponents. Since \(B'A=M t^{M-1}I-BA'\), we have, in the indicated order,
\[
 \begin{split}
 L=b'f-f'b
    &=c^2 B'-cu(BA'+A'B)+u^2 t^{M-1}(t A'-M A),\\
 A'B&=t^{M-1}(H_\alpha+D_\alpha U H_\beta U^*D_\alpha^{-1}),\\
 BA'&=t^{M-1}(H_\beta+D_\beta^{-1} U^* H_\alpha U D_\beta).
 \end{split}                                                       \tag{SM3}
\]
Use \(\langle e_0 g,v^\#\rangle=\langle g,L v^\#\rangle\). All coefficients are real. In output row \(i\le N\), a term \(t^k\) against \(\bar t^q\) in the input contributes only at \(k=d_i+q\), with factor \(1/(k+1)\) by radial integration.

The upper right block of \(A'B\) has entries
\[
                \tfrac12 V_{ij} d_j t^{d_i+d_j-1}.
\]
Against the short high block in (SM2), this gives the contribution
\[
       -\frac{c^3 u}{2\sqrt2}\,
              \sum_{i,j\le n}\xi_i V_{ij}\frac{d_j}{d_i+d_j}\xi_j .
                                                                    \tag{SM4}
\]
Writing \(l=j-i>0\) and pairing opposite indices, the sum is
\[
               \frac1{\pi n}\sum_{l=1}^{n-1}
                      \frac{n-l}{l}\frac{2^l-1}{2^l+1}
                          \ \ge\ c_2\log n-C.
\]
This term misses the last block by degree.

Here are the other contributions, to check that there is no cancellation of this size.

* In the top row of blocks of \(B'\) the right block vanishes, and on the left the exponent \(M-d_i-d_j-1\) misses \(d_i+M-d_j-1\).
* In \(BA'\) on the right the exponent \(M-1-d_i\) misses both high-block tests. On the left \(M-1-d_i+d_j\) matches \(d_i+M-d_j-1\) only for \(i=j\). The diagonal coefficients are at most \(2M\) and the integration divisor is \(M\), giving a bounded contribution.
* On the left of \(A'B\) the matrix of coefficients before division has norm at most \(2d_N\). After dividing its \(ij\) entry by \(M+d_i-d_j\), its norm is at most \(2d_N/(M-d_N)\). Indeed integrate its conjugation by \(D_d(r)\) against \(r^{M-1}dr\) from zero to one. Both \(\xi\) and \(V\xi\) are unit vectors.
* In \(t^{M-1}(tA'-MA)\) the left block has exponent \(M-1+d_i+d_j\), missing the low block. The right block has exponent \(M-1+d_i\), matching only the last block. Division gives the matrix \(2^{-1/2}\operatorname{diag}((d_i-M)/(M+d_i))V\), a contraction.

This proves (SM1) with exact vectors and no dimension-dependent errors. As an independent check on the second estimate, \(\langle g,x\rangle=0\), \(a_0=\mathcal A^*\) on the circle, and \(\langle a_0 g,y\rangle=c\langle g,f x\rangle\). The latter has absolute value at most \(cu\), so (RC7) actually bounds the full signed moment by \(cu\).

## 4. Scope

Here \(M=8\cdot2^{2n}\), so the lower growth is logarithmic in the logarithm of the monomial degree. For a fixed positive perturbation \(u\) the example rules out treating all the interior inverse factors as scalar boundary constants, even in the unweighted signed integral on an exact, boundary normalized pair. It also shows that a bound on the leading term of the formal expansion in the number of matrix factors cannot be taken for granted. The two full inverse factors restore cancellation here. The row admits an elementary inverse and has no near-zero singular directions. This leaves open testing a calibrated identity at such directions, including for the special compositions of R451. A next test is whether scalar disk precomposition can transfer this obstruction to those compositions while preserving the product constraint on the pencils.
