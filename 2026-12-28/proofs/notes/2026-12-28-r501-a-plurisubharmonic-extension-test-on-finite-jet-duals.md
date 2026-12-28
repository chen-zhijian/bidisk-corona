# R501. A plurisubharmonic extension test on finite jet duals

28 December 2026. Endpoint. This gives an equivalent problem with ordinary finite-dimensional plurisubharmonic functions. It has a prescribed linear translation rule and one dimension-free constant. Necessity uses the ordered disk compatibility in R499. Sufficiency uses only ordinary disks and scalar and row trigonometric polynomials. No candidate with the required uniform constant is established here.

## 1. Formulation

Fix \(m,\ 0<a<b<\infty\). Let \(B=A(\mathbb D_w)\) with the uniform norm, and let \(E_N\subset B^*\) be the span of the coefficient functionals at \(0,\ldots,N-1\), \(N\ge1\). All functionals are complex linear. Give \(E_N^m\) the dual norm on **columns** in \(B^m\) of uniform Euclidean norm at most one. For a row \(f\in B^{1\times m}\) set
\[
          (f\mu)(g)=\mu(fg),\qquad \mu\in E_N,\quad g\in B^m.
\]
This is a row of coefficient functionals in \(E_N^m\), with bilinear dependence on \(f,\mu\). Let
\[
   \Omega_D=\{f\text{ a row polynomial of degree }\le D:
                    a<|f(w)|<b\text{ for all }|w|\le1\}.
\]

The uniform bidisk theorem at all gaps for length \(m\) is equivalent to the following for all \(a,b\). There is \(C=C(m,a,b)<\infty\), independent of \(D\ge0,N\ge1\), and for each \(D,N\) a finite plurisubharmonic \(u\) on \(\Omega_D\times E_N^m\) such that
\[
 \boxed{\begin{split}
      &u(f,0)=0,\qquad
        u(f,\xi+f\mu)=u(f,\xi)+\Re\mu(1),\\
      & |u(f,\xi)-u(f,\eta)|\le C\|\xi-\eta\|,\qquad
        u(f,r\xi)=r u(f,\xi)\quad(r\ge0).
 \end{split}}                                                   \tag{PE1}
\]
A weaker equivalent condition is just \(u(f,0)\ge0\) and
\[
   u(f,\xi)\le H(f,\xi):=
       \inf_{\mu\in E_N}\big\{\Re\mu(1)+C\|\xi-f\mu\|\big\}.     \tag{PE2}
\]
Indeed (PE1) implies (PE2). The direction to inversion uses only (PE2). Both variables in plurisubharmonicity are essential in this argument.

## 2. Sufficiency and the signs in the annihilator

Take a polynomial row \(F(z,w)\) with \(a<|F|<b\) on the closed bidisk, of degree at most \(D\) in the second variable, and \(f_z=F(z,\cdot)\). Let \(l(z,w)\) be a scalar trigonometric polynomial and \(V(z,w)\) a row trigonometric polynomial annihilating analytic columns in the bilinear Haar pairing. Its frequencies have first index strictly positive **or** second index strictly positive. For \(z\) on the circle write \(\mu_z\) and \(\xi_z\) for the functionals in \(w\) given by \(l(z,\cdot)\) and \(V(z,\cdot)\) respectively. Choose \(N\) above all negative orders in \(w\). Then \(\mu_z\in E_N\) and \(\xi_z\in E_N^m\). In \(\xi_z\) all positive \(w\)-indices disappear, so it extends to an analytic polynomial in \(z\) with value zero at zero. No analyticity of \(\mu_z\) is required.

Use submean on \(z\mapsto(f_z,\xi_z)\), lying strictly in the domain on the closed disk. By (PE2)
\[
    0\le\int_{\mathbb T}u(f_z,\xi_z)\,dm(z)
        \le\Re\int_{\mathbb T^2}l\,dm_2+
                              C\int_{\mathbb T^2}|V-lF|\,dm_2.
\]
Rotating both polynomials yields
\[
       \left|\int l\,dm_2\right|\le C\int|lF-V|\,dm_2.           \tag{PE3}
\]
The functional \(lF-V\mapsto\int l\) is therefore well-defined on this linear subspace of \(L^1\). Extend with norm at most \(C\), obtaining a bounded column \(G\). All the \(V\)-tests make its negative Fourier indices vanish in both axes, and all the \(l\)-tests give \(FG=1\). Product Poisson extension gives a bounded analytic inverse of norm at most \(C\) by the Fourier identities. Dilate it and divide by the pairing to obtain algebra inverses with arbitrarily small norm slack, since \(F\) is continuous. For general algebra data of gap \(\delta\), approximate by polynomials with \(a=\delta/2,\ b=2\) and correct by division once more. The same uniform bound follows by taking limits. For bounded holomorphic data use dilation of the data and normal families.

## 3. The envelope from ordered disks

Assume uniform inversion at all gaps for this length. There is \(K\), depending only on \(m,a,b\), such that every continuous ordered family \(P\in\mathcal L_d(B^{1\times m})\) with all its (OD1) values in \(\Omega_D\) has an inverse of norm at most \(K\) in \(\mathcal A_{d,1}\), independently of \(D,d\). Here a family has polynomial coefficients in \(w\) of degree at most \(D\). This is R499 §2 after rescaling and allowing slack, including \(d=0\). Take \(C>K\). The function \(H\) in (PE2) is upper semicontinuous by its formula, lies between \(-K\|\xi\|\) and \(C\|\xi\|\), and has the translation, homogeneity and Lipschitz properties in (PE1). For the lower bound use any disk inverse of norm at most \(K\), pairing with \(\xi-f\mu\).

Take
\[
 u(f,\xi)=\inf_{d,P,W}\int_{\mathbb T^d} H(P(x),W(x))\,dm_d(x), \tag{PE4}
\]
where \(P\) is as above, \(W\in\mathcal L_d(E_N^m)\), and their Haar means are \(f,\xi\). Allow constant families. Given an inverse \(J\) as in the preceding paragraph,
\[
      H(P(x),W(x))\ge\Re W(x)(J(x,\cdot)).
\]
Indeed the inequality holds for every \(\mu\) in the infimum. Averaging the right side gives \(\Re\xi(J_{\rm av})\ge-K\|\xi\|\) because averaging is multiplicative on the ordered algebra, applied also to each of the first \(N\) coefficients of the column. Thus \(u\) is finite and \(u(f,0)=0\). Translation by \(P\mu\) has mean \(f\mu\) and preserves admissibility of the second component. This gives the translation rule by reversing the change. Scaling \(W\) and adding constant increments give the other properties in (PE1). Upper semicontinuity follows by translating a fixed near-optimal family by small constants in the two variables. The image of its whole tower is compact in the open domain, and upper semicontinuity under integration follows from the local upper bound.

## 4. Submean without a convexity assumption on the gap domain

Take a complex affine disk \((f(t),\xi(t)),\ |t|\le1\) with image in the domain. Let \(v(t)\) on the boundary be any continuous majorant of \(u(f(t),\xi(t))\). Fix \(\epsilon>0\). At each boundary point choose a family in (PE4) with average at most \(v(t)+\epsilon\). By the constant translations just used, this family translated to nearby centers has average \(<v(t')+2\epsilon\) on a neighborhood, and remains admissible there. Use a finite such cover, partition the circle into finitely many consecutive arcs with each closed arc in a chosen neighborhood, and pad the families by unused last circles to a common length.

At the finitely many junctions we need continuity in the first phase. Every one of these families has a continuous deformation to its constant center keeping the mean and with image still in the original allowed set of values on the disks. First replace the last coordinate on the circle by radius \(r\) times that coordinate using analytic extension, reducing \(r\) from one to zero. At zero the last coordinate disappears. Then repeat with the previous coordinate. At every intermediate stage all earlier averages are unchanged, and the last surviving disks only shrink. This argument works for both components simultaneously, also after translating the centers as above. The deformations are continuous in the uniform norm by polynomial approximation. In small arcs immediately before each junction deform to the center, and immediately after it reverse the deformation for the next family. The values of \(H\) there have a common upper bound since the number of chosen families is finite and the second components stay bounded. The contribution to excess over \(v+2\epsilon\) can be made less than \(\epsilon\) in total. Direct linear interpolation of two row families would not justify the gap.

This defines one longer ordered family, with the new first circle \(t\). Indeed all later indices satisfy the order condition at fixed \(t\), and the averages in the later variables are exactly \((f(t),\xi(t))\), analytic in \(t\). The (OD1) values of its first component lie in \(\Omega_D\) also on the first disk by hypothesis. It has the required center. Hence
\[
       u(f(0),\xi(0))\le\int_{\mathbb T}v\,dm+3\epsilon .
\]
Take continuous majorants decreasing to the bounded upper semicontinuous function on this compact circle and let \(\epsilon\downarrow0\). This proves submean on all affine disks, hence plurisubharmonicity. In §2 one can pass from this definition to submean on the polynomial curve by ordinary local convolution inside the domain: radially smoothed plurisubharmonic functions have positive semidefinite complex Hessian, pull back subharmonically, and converge pointwise with local bounds.

## 5. Tests and the gap

When \(m=1\), \(u(f,\xi)=\Re\xi(1/f)\) is pluriharmonic and gives the required constant \(1/a\). For general \(m\) on a region with one common analytic choice \(g(f)\) of bounded disk inverses, \(\Re\xi(g(f))\) also works. A disk inverse chosen separately for each \(f\) gives neither the required submean nor the asserted regularity. For fixed \(f\) the obstacle (PE2) is convex in the real variables of \(\xi\), but its infimum formula does not give joint plurisubharmonicity. The next test is a construction in local analytic frames, controlling their differences by a single plurisubharmonic term with uniform slope on the quotient by \(f E_N\).
