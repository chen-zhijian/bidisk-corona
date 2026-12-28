# R292. Moving powers, disk substitutions and finite feedback on connected sets

27 December 2026, endpoint. Working proof. We use the compact connected sets and uniform rigidity of [R287 §5](2026-12-27-r287-connected-lifts-detected-by-a-summable-family.md). Use also [R291 §§2–5](2026-12-27-r291-constancy-of-adaptive-disk-observations.md), [R107 §1](2026-12-26-uniform-division-on-moving-levels.md), and the three scalar tests of [R288 §§3–5](2026-12-27-r288-character-localization-for-finite-state-feedback.md). The proof here permits further successive disk substitutions. We do not require a partition tree or domain localization for its new parameters.

## 1. A criterion using powers

For a family of holomorphic parameters \(p:\mathbb D^2\to\mathbb D\), use any countable union \(X\) of bidisks with any member assigned to each copy. Use any nonempty compact connected \(C\subset U_X\), outside the closure of the evaluations. The following are equivalent.

1. Every moving power \(p^n\) has constant character value on \(C\), allowing the integer \(n\ge1\) to vary arbitrarily by copy.
2. For every moving disk point \(t\), if \(\widehat{\phi_t(p)}\) is zero at one point of \(C\), then it is zero everywhere on \(C\).
3. All \(H(p)\) have constant character value on \(C\), for any list \(H\) of disk Schur functions varying by copy.

All conditions are universal in \(X,C\) and the assignment, including repeated copies. We refer to property 3 as **disk substitution** below. Constant inputs in the open disk are permitted. For 1 or 2 and normalized automorphisms, a unimodular constant on an individual copy is harmless. When applying an arbitrary disk function, omit such copies or prescribe separate bounded constants there. Every continuum selects a single class in any finite partition of the indices by the idempotent argument of R291 §5.

**Proof that 1 implies 2.** If \(\chi(\phi_t(p))=0\), then \(\chi(p)=\chi(t)\) by multiplication by \(1-\bar t p\). Constant lists always have one character value on \(C\). If \(|\chi(t)|<1\), division by this same factor at every member of \(C\) proves the claim by rigidity of \(p\). Otherwise restrict to \(|t|>e^{-1}\), which is selected since \(|\chi(t)|=1\). Choose \(n=\lceil1/(-\log |t|)\rceil\) as in R107, obtaining \(e^{-2}\le |t|^n\le e^{-1}\). At \(\chi\), \(p^n=t^n\) as character values, by the bounded disk quotient \((s^n-t^n)/\phi_t(s)\) of norm at most two. Thus all of \(C\) annihilates
\[
                       B(p)=\phi_{t^n}(p^n).                     \tag{MC1}
\]
The zeros of \(B\) are uniformly interpolating. The separation products equal
\(n |t|^{n-1}(1-|t|^2)/(1-|t|^{2n})\ge |t|^n\) by differentiation.

Whenever \(B(p)\) vanishes on \(C\) for a product on uniformly interpolating lists, every \(H(p)\) has constant value there. Indeed on the disjoint union of parameter disks, restriction to the nodes maps onto the full algebra of bounded lists by scalar disk interpolation with a common bound. Its kernel is \(B H^\infty\) by Blaschke division on each disk with no norm loss. Hence the corresponding characters factor through the algebra of bounded lists, whose connected subsets in the spectrum are singletons by the idempotents and uniform approximation by finite-range functions. This proves 2.

**Proof that 2 implies 3.** If some \(B(p)\) on uniformly interpolating lists has value zero at any member of \(C\), use (CO2) of R291 and (NS4) of R286 on \(a=(l_j(p))\) to lift that member to an indexed union with \(a\)-value nonzero. The lifted character vanishes on \(\phi_{v_j}(p)\) by (CO2) and has \(a\)-value one. On its component in \(\pi^{-1}(C)\cap\{|\widehat a|\ge1/2\}\), property 2 gives \(\widehat{\phi_{v_j}(p)}=0\) throughout. Thus \(a\) has value one there by bounded disk division of \(l_j-1\) on the actual indices. Dummy indices are excluded. By R287 (CL2) this compact connected component projects onto \(C\). On it \(H(p)\) has the value of the constant list \(H(v_j)\) by the bounded quotient of \(H-H(v_j)\) by \(\phi_{v_j}\). Hence it is constant on \(C\).

Otherwise \(p_*C\) in the spectrum of the disjoint disk union misses all interpolating zero sets. To prove constancy of any fixed bounded list \(H\) there, use disk partitions from 006 (20) of oscillation \(<\epsilon\) for \(H\), then round by R290. By R291 §2 the continuum misses the closure of evaluations of the exceptional regions \(E\). Every disk-union character there is a limit of evaluations off \(E\). Indeed evaluations are dense by the disk corona theorem with uniform bounds, and one can exclude the closed exceptional set in the spectrum. Apply R291 §4 directly on the parameter disks with the identity query, \(O=X_1\setminus E\). Existence of a lift to \(O\) follows by taking a cluster point of those evaluations in \(M(H^\infty(O))\). Formula (CO4) makes its projection to labeled ambient disk copies unique. Hence the projected lifts form a continuum on which constants per labeled copy have a single value. Approximate \(H\) on \(O\) by one such list of constants within \(\epsilon\). This gives diameter at most \(2\epsilon\), as in (CO1). Let \(\epsilon\downarrow0\). This proof uses no bidisk extension theorem for \(p\). Finally 3 implies 1 directly.

## 2. Products, positive real parts and sums

Disk substitution is inherited by arbitrary disk postcomposition, and by products of a fixed finite number of such parameters, since the moving powers multiply. The number can be bounded in advance by padding with constants. R291 supplies the starting families of R281 parameters.

For a holomorphic scalar \(T\) with \(\Re T\ge0\) we mean disk substitution for its Cayley transform \((1-T)/(1+T)\), using the constant convention above. Equivalently it suffices that
\[
             e^{-hT}\quad\text{is rigid for all positive
                    copy-dependent }h .                         \tag{MC2}
\]
Necessity follows by disk substitution. Conversely consider a target corresponding under the Cayley transform to \(b+i d\), \(b>0,\ d\) real, both varying by copy. Set \(L=(T-i d)/b\) and \(G=1/(1+L)\). The normalized test in property 2 is \(2G-1\) times a unimodular constant per copy, by the two conformal maps to the disk sending the given point to zero. By (MC2), \(e^{-L}\) is rigid. Where \(\psi(G)\ne0\),
\[
              \psi(e^{-L})=\exp(1-1/\psi(G)).
\]
Indeed \(G\) is in the closed disk of diameter \([0,1]\), as is \(\psi(G)\) by the norm bound about \(1/2\). The difference quotient of \(v\mapsto\exp(1-1/v)\) about any nonzero point of this disk is bounded on the punctured disk by boundedness and local analyticity. Apply it before evaluating. The possible values of \(\psi(G)\) with \(\psi(e^{-L})\) fixed are a countable subset together with zero. Its connected image is a singleton. This proves property 2.

Consequently a finite sum of such \(T\)'s, with arbitrary nonnegative real coefficients constant on each copy, again has this property. So does its reciprocal when defined with positive real part, by disk substitution. In particular if \(p_i\) have disk substitution, then so does
\[
                  P=\sum_{i=1}^s c_i p_i,\qquad
                            \sum |c_i|\le1                        \tag{MC3}
\]
with a fixed bound on \(s\). Indeed for any phase \(\gamma\) per copy, \(1-\gamma P\) is a sum of positive-real-part functions by splitting off the nonnegative constant \(1-\sum |c_i|\). For any \(t\), rotate so \(\gamma t=r=|t|\). On \(r<1/2\) use ordinary rigidity of \(P\) and the bounded reciprocal to obtain rigidity of \(\phi_r(\gamma P)\). On \(r\ge1/2\) use (FL3) of R288 with \(h=(1-r)/r\) and solve for \(\phi_r\), since \(1/r\le2\) and \(h/(h+1-\gamma P)\) is a bounded disk function of the Cayley transform. Thus property 2 holds. These arguments do not pass to growing finite sums without an independent uniform estimate.

## 3. A scalar feedback operation

For a holomorphic two by two contraction
\[
        V=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad
                       P=a+b(1-d)^{-1}c                          \tag{MC4}
\]
assume \(1-d\) never zero. By contractivity on the equilibrium input \((1,c/(1-d))^t\) we have \(|P|\le1\). Suppose for every rotation of the first output by a constant phase and every unit vector \(e\in\mathbb C^2\), the scalar compression \(e^*V e\) of this rotated matrix has disk substitution. Choices vary freely by copy. Then \(P\) has disk substitution. The hypothesis is verified below for finite-state transfers of bounded-length contractive words.

To prove property 2 rotate the output as in Section 2, writing \(P,V\) now for the rotated objects and \(r\) for the real target. Split off copies with \(P\equiv1\). On the others both \(A=1-d\) and \(S=1-P\) are nowhere zero and accretive, meaning their real parts are nonnegative. Set
\[
       \sigma=1-r,\quad q=S/\sigma,\quad G=(1+q)^{-1},\quad
         g_h(A)=h/(h+A).
\]
At a character \(\chi\) killing \(\phi_r(P)\) we have \(\chi(G)=1/2\). Indeed \((1-2G)=-\phi_r(P)(G+r(1-G))\). Here \(q\) need not be bounded across the copies.

Use the dyadic telescoping list of R288 (FL4)
\[
   a_h=g_h(A)-g_{h/2}(A)
      =\frac{g_h(A)(1-g_h(A))}{2-g_h(A)},\qquad h\in2^{\mathbb Z}.
\]
It sums to one with a uniform pointwise sum of \(3/4\) powers of absolute values. R286 (NS4) lifts \(\chi\) to the copies indexed by \(h\) with \(a_h\)-value nonzero. This indexed function is rigid by the compression hypothesis applied to \(d\). By R287 (CL2) obtain a compact connected lift \(C_1\) projecting onto \(C\), containing this lift of \(\chi\), on which \(g_h(A)\) is constant in character value, different from both zero and one. We use \(h\) as a copy-dependent constant from now on.

The following replaces the restriction to \(|A|\asymp h\) in R288. All indexed functions used for spectral lifting must be bounded on full copies.

## 4. A lattice estimate valid on the full domains

Put \(B=A/h\), and take principal square roots in the open right half-plane, extended to nonzero imaginary arguments. Define
\[
 u=\sqrt{h/\sigma}\ c/A,\quad v=\sqrt{h/\sigma}\ b/A,\qquad
 T=\sqrt q\,\sqrt{1/B},\qquad L=1+4T .
\]
All quantities are holomorphic on each copy. By the congruence calculation of R288 §4,
\[
       |v-\bar u|^2\le4\Re q\,\Re(1/B)\le4(\Re T)^2 .           \tag{MC5}
\]
For the last inequality use
\(\cos^2((\alpha+\beta)/2)-\cos\alpha\cos\beta
=\sin^2((\alpha-\beta)/2)\)
on the two arguments in \([-\pi/2,\pi/2]\). In particular \(\Re L\ge1\). For \(\alpha\in\mathbb C\) use
\[
 X_0=u-\alpha,\qquad Y_0=v-\bar\alpha,\qquad
            D_\alpha=L^2+X_0Y_0,\quad J_\alpha=D_\alpha^{-4}.
\]
Writing \(s=|X_0|\), we have
\[
 |L^2+s^2|^2=(|L|^2-s^2)^2+4s^2(\Re L)^2 .
\]
The perturbation \(X_0(Y_0-\bar X_0)\) has modulus at most \(s\Re L/2\), hence at most a quarter of \(|L^2+s^2|\). Also \(|L^2+s^2|=|L+is||L-is|\ge \Re L\sqrt{|L|^2+s^2}\). It follows that
\[
           |D_\alpha|\ge c(1+|L|+s+|Y_0|),\qquad
        |J_\alpha|+|\nabla_\alpha J_\alpha|\le C(1+s)^{-4}.     \tag{MC6}
\]
The derivative estimate follows by differentiating in the two real variables of \(\alpha\).

With ordinary area measure,
\[
      \frac3\pi\int_{\mathbb C} J_\alpha\,dA(\alpha)=L^{-6}.      \tag{MC7}
\]
Indeed translate \(\alpha=u+\beta\). On each circle \(|\beta|=s\), the denominator before taking the inverse fourth power is \(L^2+s^2-\beta(v-\bar u)\). The strict perturbation estimate gives angular mean \((L^2+s^2)^{-4}\) for the inverse fourth power by a geometric expansion. Integrate in \(s\) by the primitive of \((L^2+t)^{-4}\) in \(t=s^2\). This also handles complex \(L^2\) with negative real part.

On a square lattice \(\mathcal L_\eta=\eta(\mathbb Z+i\mathbb Z)\), \(0<\eta\le1\), (MC6) gives
\[
 \left\|\frac{3\eta^2}\pi\sum_{\alpha\in\mathcal L_\eta}J_\alpha
                    -L^{-6}\right\|_\infty\le C\eta,\qquad
 \sum_{\alpha\in\mathcal L_\eta}|J_\alpha|^{3/4}\le C\eta^{-2}.   \tag{MC8}
\]
Compare each square to its center, using comparability of \(1+|u-\alpha|\) on it and integrability of the third inverse power.

At the selected lift of \(\chi\) in \(C_1\), the bounded function \(Z=1/L\) has nonzero value. In fact letting \(g=g_h(A)\) we have the bounded identity
\[
                (1-Z)^2G(1-g)=16Z^2(1-G)g ,                    \tag{MC9}
\]
and \(G\) has value \(1/2\), while \(g\) has value different from one. Choose \(\eta\) positive small enough that the weighted sum in (MC8) has nonzero value there. There is no requirement of a universal mesh for this implication about character values. Apply (NS4) to obtain a lift \(\psi\) to the copies now indexed also by \(\alpha\), with \(J=(J_\alpha)\) of nonzero value.

## 5. Keeping the selected values on a connected lift

At each index use \(\beta=\alpha,\alpha+1,\alpha+i\), and set
\[
 e_\beta=(1,\sqrt{\sigma/h}\,\beta)^t,\qquad
 m_\beta=e_\beta^*(I-V)e_\beta/\sigma
       =q+B(u-\beta)(v-\bar\beta),\qquad R_\beta=(1+m_\beta)^{-1}.
                                                                    \tag{MC10}
\]
These \(R_\beta\) are bounded by one and rigid by the compression hypothesis. Indeed \(R_\beta\) is the function \(g_{\sigma/\|e_\beta\|^2}\) of \(1-\widehat e_\beta^*V\widehat e_\beta\), with \(\widehat e_\beta=e_\beta/\|e_\beta\|\).

Consider any compact connected subset above \(C_1\) containing \(\psi\) on which \(J\) has no zero. On it each \(R_\beta\) has nonzero character value. In fact
\[
              Jg/R_\beta=Jg(1+m_\beta)
\]
is bounded on the entire enlarged union. Use \(q=BT^2\), \(|Bg|=|1-g|\le1\), (MC6) and (MC10). As \(g\) has nonzero character value, multiplication proves the assertion. Now \(B=(1-g)/g\) and the three \(m_\beta=1/R_\beta-1\) can be used in identities at the characters by clearing the indicated denominators. Their values so obtained are constant on the connected set, with \(B\ne0\). The equations
\[
 \frac{m_{\alpha+1}-m_\alpha}{B}=1-X_0-Y_0,\qquad
 \frac{m_{\alpha+i}-m_\alpha}{B}=1+iX_0-iY_0,\qquad
                  q=m_\alpha-BX_0Y_0                              \tag{MC11}
\]
recover \(X_0,Y_0,q\) as rational expressions in these bounded tests. To be explicit, substitute these expressions into \(G(1+q)=1\) and multiply by the denominators, which are products of powers of \(g,1-g,R_\beta\) and nonzero constants. This is a bounded holomorphic identity before evaluation. Hence \(G\) has constant value \(1/2\) on the connected set. Equation (MC9) gives only finitely many possibilities for \(Z\), so this too has constant nonzero value. Finally substitute into
\[
                J(1+Z^2X_0Y_0)^4=Z^8
\]
and clear denominators in the same way. The right side has nonzero value, so \(J\) is constant as well. No character has been applied directly to an unbounded state or a ratio with vanishing denominator.

Take the component at \(\psi\) in the inverse image of \(C_1\) cut down by \(|\widehat J|\ge|\psi(J)|/2\). The preceding argument applies there. R287 (CL2) projects it onto all of \(C_1\). Therefore \(G\) has value \(1/2\) on all of \(C\), and the identity in Section 3 forces \(\phi_r(P)\) to have value zero everywhere there since \(G+r(1-G)\) has modulus at least \(1/2\) at these characters. This proves property 2 and hence disk substitution for (MC4).

## 6. Consequence for finite state spaces

In (FL1) of R288 let \(W\) be any uniformly bounded-length word of Hilbert contractions from R282 on the R281 parameters, with arbitrary intermediate Hilbert spaces. For a fixed number \(k\) of feedback states and pointwise invertible \(I-d\), its scalar output has disk substitution. At zero states this follows from (CR1) of R282 and R291. For the induction eliminate \(k-1\) states, leaving the external coordinate and one state. The smaller block has invertible state denominator since a fixed vector of its compression would give a fixed vector for the full state block by contractivity. The resulting two by two matrix is a contraction by substituting the equilibrium of the eliminated coordinates. Its remaining scalar state denominator is nonzero by the Schur complement. Every rotated unit scalar compression is a transfer with \(k-1\) states, inserting constant inclusions and projections into the word and keeping the eliminated coordinates. Thus Sections 3–5 apply. This induction also works whenever all the scalar compressions at zero states have disk substitution with arbitrary constant unit inputs and outputs.

One may now take arbitrary disk functions of these scalar outputs and iterate the operations of Section 2, with a fixed finite bound on the number of stages. One may use the resulting entries in the sums of R287 with (CL5). For a row with one further unrestricted scalar and uniform Euclidean gap on the closed bidisk, R287 §5 gives uniform division, including the usual dilation and correction for algebra parents. The quantifiers require common bounds for the input classes before the sequence of examples. In particular this proof does not address unbounded state dimension. Iterated lifting in (CL2) incurs no numerical count of labels, but the existence of a lift over the whole original continuum used the induction at every state. No limit of that induction for growing \(k\) has been established.
