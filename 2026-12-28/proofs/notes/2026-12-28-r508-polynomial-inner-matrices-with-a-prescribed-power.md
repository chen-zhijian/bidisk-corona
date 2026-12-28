# R508. Polynomial inner matrices with a prescribed power

28 December 2026. Endpoint. We identify the disk matrix realizations of R507 and a boundary constraint on their derivatives. Only ordinary shifts and matrices are needed. At fixed length and gap this is a lossless limit test.

## 1. The class

Let \(p\ge2,\ n=p-1,\ D=\operatorname{diag}(\lambda_i)\) be as in R507. Consider square \(p\)-by-\(p\) disk algebra functions \(B\) such that
\[
 B(t)\ \text{is unitary for } |t|=1,\qquad B(t)^p=t^p I,\qquad
                    B(0)\ \text{is cyclic}.                     \tag{PM1}
\]
Cyclic means that a vector and its first \(p-1\) images form a basis. Here \(B(0)\) is necessarily nilpotent. On the circle \(B^*=t^{-p}B^{p-1}\), so \(B\) is a polynomial of degree at most \(p\). At small nonzero \(t\), cyclicity persists by a nonzero determinant and all eigenvalues \(\lambda_i t\) must occur since the annihilating polynomial has simple roots. Therefore the characteristic polynomial is \(x^p-t^p\) everywhere.

Write \(\mathcal H_+=H^2(\mathbb C^p)\), and identify the truncated space of R507 with the orthogonal complement of \(t^n\mathcal H_+\) there. For a generating vector \(a\) as in R507 set
\[
             \mathcal L_a=Y_a\oplus t^n\mathcal H_+ .
\]
It is invariant under both \(tI,tD\). There is a matrix inner polynomial \(\Theta\) of degree at most \(n\) with
\[
       \mathcal L_a=\Theta\mathcal H_+,\qquad tD\Theta=\Theta B
                                                                  \tag{PM2}
\]
for a matrix \(B\) satisfying (PM1). Conversely every (PM1) has this form.

For the forward assertion take an orthonormal basis of \(\mathcal L_a\ominus t\mathcal L_a\) as columns of \(\Theta\). There are \(p\) such vectors by the finite codimensions, and their degrees are at most \(n\) by orthogonality to \(t^{n+1}\mathcal H_+\). The successive shifts are orthonormal and span the invariant subspace by successive orthogonal splitting (the intersection of the tails is zero). The boundary Gram matrix is identity by Fourier coefficients. Thus \(\Theta\) is square inner and \(t^n\Theta^*\) has analytic polynomial extension. Since each column of \(tD\Theta\) belongs to the subspace, \(\Theta^* tD\Theta\) on the circle defines an analytic \(B\). It has the desired power and inner property.

To see cyclicity, \(a\) generates \(\mathcal L_a\) under \(tI,tD\) **locally at zero**. More precisely the columns \(a,(tD)a,\ldots,(tD)^{p-1}a\) span the module of analytic germs with the required first \(n\) coefficients. Up to these coefficients this is the definition of \(Y_a\). All germs divisible by \(t^n\) are in their span over the local ring, since the column matrix is
\[
            \operatorname{diag}(a_i(t))\,(\lambda_i^j)_{i,0\le j<p}
                                     \operatorname{diag}(t^j) .
\]
All \(a_i(0)\ne0\). In particular the columns generate those of \(\Theta\). Conversely they are in \(\Theta\mathcal H_+\). Writing \(a=\Theta v\) and canceling \(\Theta\) off zero shows that \(v,Bv,\ldots,B^{p-1}v\) span the constant basis over germs. This proves cyclicity at zero.

## 2. Converse

For a matrix in (PM1) choose for each \(i\) a polynomial left eigenrow for eigenvalue \(\lambda_i t\), removing every common polynomial factor of its entries. Existence follows by elimination over the rational function field and clearing denominators. The row then has no common zero. Normalize its boundary Euclidean norm to one by a scalar zero-free outer factor, invertible in the disk algebra. Putting these rows together gives \(\Theta\) satisfying the intertwining, unitary on the boundary by distinctness of the eigenvalues there, and invertible everywhere off zero in the closed disk.

Choose a constant cyclic vector \(v\) at zero. Then \(a=\Theta v\) has every \(a_i(0)\ne0\), since a nonzero left null row of \(B(0)\) annihilating \(v\) would annihilate the whole cyclic basis. Now
\[
 \Theta [v,Bv,\ldots,B^{p-1}v]
   =\operatorname{diag}(a_i(t))\,(\lambda_i^j)_{i,j}
                                           \operatorname{diag}(t^j).
                                                                  \tag{PM3}
\]
The square matrix in brackets is invertible near zero. Hence \(t^n\Theta^{-1}\) extends analytically across zero. On the boundary it is \(t^n\Theta^*\), so \(\Theta\) is a polynomial of degree at most \(n\). Its range contains \(t^n\mathcal H_+\), and (PM3) identifies the first \(n\) coefficients with \(Y_{P_{<n}a}\). This proves the converse. In both directions \(\det\Theta\) has order \(np/2\) at zero and is a unit constant times this power of \(t\), by (PM3) or the forward local basis and invertibility off zero.

## 3. Exact limit

Let \(F,M,L_p\) be as in R507, and write \(\mathcal A_B(t)=F(t,B(t))\) for the operator row evaluated by the disk calculus in the second variable. This is well-defined by polynomial approximation and the boundary unitary property. Put
\[
          K(B)=\left(\inf_{\|x\|_2=1}\|M_{\mathcal A_B}^*x\|_2
                 \right)^{-1}
          \qquad (x\in\mathcal H_+).
\]
Then
\[
       L_p\le\sup_{B\text{ in (PM1)}} K(B)\le M,\qquad
       M=\lim_{p\to\infty}\sup_{B\text{ in (PM1)}}K(B).         \tag{PM4}
\]
Indeed an individual bidisk inverse induces a multiplier right inverse with at most its original norm, by the boundary spectral theorem. In the other direction multiplication by \(\Theta\) identifies the multipliers with the two restrictions on \(\mathcal L_a\). Inside this space \(Y_a\) is invariant for both adjoints because the tail is invariant for both forward multipliers. The compressed forward operators are precisely those in R507. Thus (JG3) gives the first bound and (JG2) gives the limit. The pointwise operator row gap throughout the disk also has a uniform lower bound, by choosing a disk inverse to \(F(t,\cdot)\) and evaluating at the contraction \(B(t)\). This last assertion alone gives no uniform lower bound on the Hardy adjoint.

## 4. Boundary derivative constraint

At each \(|t|=1\) put
\[
       A=t\Theta'\Theta^*,\qquad
       H=\Theta (tB' B^*)\Theta^* .
\]
Both are positive semidefinite by differentiating in angle and radially in the unitary boundary and contractive interior conditions. More explicitly the angular derivative makes \(tB'B^*\) self-adjoint and the outward radial derivative of \(BB^*\) is positive. The same applies to \(\Theta\). Differentiating the intertwining in (PM2) gives
\[
        H=I+D A D^*-A,\qquad H_{ii}=1,\qquad
        |A_{ij}|\le |1-\lambda_i\bar\lambda_j|^{-1}
                                      \quad(i\ne j).             \tag{PM5}
\]
The last bound follows from \(|H_{ij}|\le1\). Also \(0\le A\le nI\) by the inner polynomial \(t^n\Theta^*\), and \(\operatorname{tr} A=np/2\). For \(1\le j\le p\), applying (PM5) to \(B^j\) gives \(jI+D^j A D^{*j}-A\ge0\) by telescoping. The trace constraints do not control the largest derivative independently of dimension. For equal constant generating entries the Fourier basis gives \(\Theta=U\operatorname{diag}(1,t,\ldots,t^{p-1})\), \(U_{ij}=\lambda_i^j/\sqrt p\). Then \(B\) is a cyclic shift with one weight \(t^p\) and all others one. Its derivative norm on the circle is \(p\).

The remaining estimate in (PM4) must be independent of \(p\) and the generating jets. A further test is to relate the angular off-diagonal matrix in (PM5) to the motion of the individual spectral projections in the disk.
