# R599. Necessary infinitesimal tests for convex jet supports

28 December 2026. Endpoint. We prove necessity of (SF6) for the support in R597 and of an averaged version of (SF7). In particular the correcting derivative cannot grow without bound along certain sequences of exposed points, even when the rank of the constraints changes. These statements are in finite dimension and do not assume an analytic selection defined on a neighborhood.

## 1. First two boundary moments

Let \(s\) vary near zero in a complex disk. Suppose \(K(s)\) is nonempty compact convex in a fixed finite-dimensional complex space, locally bounded with closed graph. Assume
\[
                    h(s,\xi)=\max_{q\in K(s)}\Re\xi(q)
\]
is jointly plurisubharmonic. Given \(q_0\in K(0)\) and a small radius \(\epsilon>0\), there are measurable bounded \(q_\theta\in K(\epsilon e^{i\theta})\) almost everywhere with
\[
                \mathbb E q_\theta=q_0,\qquad
                         \mathbb E e^{i\theta}q_\theta=0.       \tag{NM1}
\]
Here and below \(\mathbb E\) is normalized circle average. Indeed the set of such selections before imposing the moments is convex and weakly compact in the space of square-integrable vectors, by boundedness and norm closedness (take an almost everywhere convergent subsequence). It is nonempty and its support for tests \(\xi+e^{i\theta}\eta\) equals the integral of the pointwise supports. To see the measurable choice directly, one can maximize over intersections with each of finitely many closed subcubes covering a bounding cube, keeping the first subcube attaining the full maximum and then repeating on nested subdivisions. For each fixed closed subcube the value, with empty value \(-\infty\), is upper semicontinuous by compactness of the graph on the circle. This makes the choices measurable, and the nested cubes yield a maximizer. Separation of the compact set of moment pairs now gives (NM1), since the integral of the support dominates \(\Re\xi(q_0)\) by submean with dual variable \(\xi+(s/\epsilon)\eta\). No bound on the dual slope is needed.

## 2. Application to the finite shift form

Use \(H,\mathcal C,[\ ,\ ],D,Y,Z,M,T\) as in R597, with \(M\) of class \(C^2\) positive definite. Write \(H(q)\) for the matrix over the underlying real Hilbert space of \(\Re[v,q(S)v]\), distinguishing it from the space \(H\) by its argument. Along any holomorphic disk of rows there is a local holomorphic commuting solution \(G_*(s)\), by fixing a solution at the center and dividing by the nearby pairing. Then
\[
          G=G_*(s)+D(s)q,\qquad T=T_*(s)+q,\qquad
                    T_*(s)=Z(s)G_*(s).
\]
The support of feasible \(q\)'s is jointly plurisubharmonic if the support of \(G\)'s in (SF3) is. Indeed \(q\) is extracted by a holomorphic left inverse of \(D(s)\) applied to \(G-G_*(s)\); for \(G_*=(g_1,g_2)^{\mathsf T}\) use \((-g_2,g_1)\). This only composes with a holomorphic dual map and adds a pluriharmonic function. The finite jet functionals provide the full dual. The graph is closed and locally bounded as required.

Let \(L(s,q)\) be the real symmetric matrix of
\[
       \langle M(s)v,v\rangle-\Re[v,(T_*(s)+q)v].
\]
Take any feasible \(q_0\), put \(L_0=L(0,q_0)\), and let \(E\) be the orthogonal projection onto the real null space of \(L_0\). Then there exists a scalar multiplier \(Q\) such that for
\[
  L(s,q_0+sQ)=L_0+\epsilon L_1(\theta)+\epsilon^2 L_2(\theta)
                    +o(\epsilon^2),\qquad s=\epsilon e^{i\theta},
\]
one has
\[
          E L_1(\theta) E=0,\qquad
          E\,\mathbb E(L_2-L_1 L_0^\dagger L_1)\,E\ \ge0.       \tag{NM2}
\]
The inverse \(L_0^\dagger\) is taken on the real orthogonal complement of the null space and is zero on that space. In terms of \(\dot G\) the first condition is exactly (SF6) with its multiplier there obtained by writing \(\dot G=-G\dot F G+D Q_{\rm SF}\). The chart derivative \(Q\) in (NM2) can differ from \(Q_{\rm SF}\) by the known change of origin.

Moreover if there is a real null vector \(v\) of norm \(\le B\) whose constant coefficient satisfies \(|v_0|\ge b>0\), one can take
\[
                         \|Q\|\le C(B,b) .                       \tag{NM3}
\]
The constant here can depend on \(N\), the local data and their derivatives, but is independent of the feasible \(q_0\) at this fixed center. In particular a small nonzero eigenvalue of \(L_0\) cannot by itself require a large \(Q\).

## 3. Proof by projection onto the first harmonic

Choose \(q_\theta\) by (NM1) and put \(L_\theta=L(s,q_\theta)\). The dependence on \(q\) is real linear up to a term independent of \(q\), whence
\[
       0\le L_\theta\le C I,\qquad
       \mathbb E L_\theta=L_0+\epsilon^2 B_2+o(\epsilon^2),
       \qquad B_2=\partial_s\partial_{\bar s} L(s,q_0)|_0.
\]
Consequently \(\mathbb E\|L_\theta v\|^2\le C'\epsilon^2\|v\|^2\) on the null space, by \(L_\theta^2\le C L_\theta\). These constants use local bounds independent of \(q_0\). Also \(\mathbb E\|E L_\theta E\|=O(\epsilon^2)\), by positivity and taking the real trace on that space.

Set \(Q_\epsilon=\epsilon^{-1}\mathbb E e^{-i\theta}(q_\theta-q_0)\). By (NM1) the projection of \(q_\theta-q_0\) onto both first harmonics is exactly \(\epsilon e^{i\theta}Q_\epsilon\). After applying the real-linear map \(H(\cdot)\) this identity persists for the real harmonic projection. Thus \(H(Q_\epsilon)E\) and \(H(iQ_\epsilon)E\) are bounded, by the estimate on \(L_\theta E\) and smoothness of \(L(s,q_0)\). Pass to a subsequence where both converge. The pair of limits is attained by some \(Q\), by closedness of the range of a linear map in finite dimension. It follows that the first harmonic of \(L_\theta E/\epsilon\) tends to \(L_1(\theta)E\), and the estimate on the null compression gives \(E L_1 E=0\).

If \(v\) is as in (NM3), boundedness of \(H(Q_\epsilon)v\) bounds \(\|Q_\epsilon(S)v\|\) since \(H(Q_\epsilon)v=\mathcal C Q_\epsilon(S)v\) in the real Hilbert space. Multiplication by the polynomial with coefficients \(v\) modulo \(w^N\) has uniformly bounded inverse on this compact set of \(v\)'s. Hence \(Q_\epsilon\) itself is bounded uniformly, proving (NM3) by taking a subsequential limit.

To get the second condition, first note
\[
      \mathbb E\langle L_\theta v,v\rangle_{\mathbb R}
           =\epsilon^2\langle B_2 v,v\rangle_{\mathbb R}
                             +o(\epsilon^2)
                       \qquad(v\in\ker L_0).
\]
First suppose the null space contains a vector as in (NM3). The invertibility argument applied to \((L_\theta-L_0)v\) for that vector gives \(\mathbb E\|q_\theta-q_0\|^2=O(\epsilon^2)\). For every null vector \(v\), average the nonnegative form of \(L_\theta\) at \(v+\epsilon u(\theta)\), with \(u\) any fixed real first harmonic. The cross term uses only the first harmonic. In the last term one may replace \(L_\theta\) by \(L_0\) with error \(o(1)\) before the factor \(\epsilon^2\). Dividing by \(\epsilon^2\) and taking the limit yields
\[
       \langle B_2 v,v\rangle_{\mathbb R}
          +\mathbb E\left(2\langle L_1 v,u\rangle_{\mathbb R}
                           +\langle L_0 u,u\rangle_{\mathbb R}\right)
                                    \ge0 .                     \tag{NM4}
\]
Here \(B_2=\mathbb E L_2\). Taking \(u(\theta)=-L_0^\dagger L_1(\theta)v\) proves (NM2) in this case.

To cover arbitrary \(q_0\), observe that every extreme point of the compact feasible set has some null vector with nonzero constant coefficient. Otherwise \(H(w^{N-1})\) kills the whole null space, since its bilinear form tests the square of the constant coefficient. Small positive and negative increments in that last coefficient then preserve positivity by strict positivity on the complement. This contradicts extremality, including when the null space is zero.

Decompose \(q_0\) into a finite convex combination of extreme points. This elementary finite-dimensional decomposition follows also by iterating the two endpoints of a chord inside the smallest face and then restricting to proper supporting faces. A null vector at \(q_0\) is null at every contributing point by positivity. Use the same convex combination of the already chosen derivatives there. Both the first equality of (NM2) on the common null space and (NM4) at every such \(v,u\) persist by linearity, since the chart is fixed. Minimizing as above proves the second condition in (NM2) in full generality.

## 4. When the averaged test suffices

If the restriction map \(Q_2\mapsto E H(Q_2) E\) is onto the real symmetric forms on the null space at a particular point, (NM2) there implies the condition (SF7) at that point. Apply a fixed linear right inverse to the oscillation of \(E(L_2-L_1 L_0^\dagger L_1)E\) about its average. This gives a bounded mean-zero correction. The surjectivity is a statement about the products of null vectors modulo \(w^N\); it is not assumed in the necessity proof. Together with the strict feasibility and smoothness assumptions of R597 this provides a local test at these points.

The next application uses (NM3) when the restriction map is about to lose rank. Solving the linear equalities with derivatives depending on a vanishing denominator would miss the uniform constraint at the fixed center.
