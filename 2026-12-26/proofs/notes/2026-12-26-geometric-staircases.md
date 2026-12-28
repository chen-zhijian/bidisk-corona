# A uniform bound for arrays with few changes in each dyadic interval

26 December 2026, endpoint track. This refines the logarithmic bound of
[036, Theorem 2](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex)
for the Fourier arrays of that note. The total number of changes in
the array can be arbitrarily large. The proof uses [036, Lemma 3].
There is no assumption on the slice endpoint.

## 1. The bound

Let \(E_{ab}\) be closed subspaces of a Hilbert space \(E\), increasing
in each of \(a,b\in\mathbb Z\), and let \(\mathcal H\subset L^2(\mathbb T^2;E)\)
be the space with coefficient at \((a,b)\) in \(E_{ab}\).
A row is the **entire list** \(R_a=(E_{ab})_{b\in\mathbb Z}\).
Fix a cut \(h\in\mathbb Z\) in the first coordinate. On each side use
the dyadic intervals
\[
          2^n\le a-h+1<2^{n+1}\quad (a\ge h),
 \qquad   2^n\le h-a<2^{n+1}\quad (a<h),\qquad n\ge0 .
\]
Suppose each such interval has at most \(M\) distinct rows, including
zero rows. For every \(F\in A(\mathbb D^2)^{1\times m}\) with
\(\delta\le |F|\le1\) on the closed bidisk and every \(f\in\mathcal H\),
\[
           FG=f,\qquad G\in\mathcal H^m,\qquad
   \|G\|_2\le C_{m,\delta}(1+\log(1+M))\|f\|_2 .                  \tag{GS1}
\]
The same holds with the coordinates interchanged. One may choose the
cut separately for each array. Incomparable coefficient subspaces need
not have commuting projections. The bound also works at every exterior
degree, with \(F\) replaced by \(D=\iota_F\) and \(Df=0\).

## 2. Truncating multiplication by a bounded function

Split the dyadic intervals further into maximal consecutive groups of
equal rows within each interval. By monotonicity there are at most
\(M\) groups in each. Denote by \(P_I\) the first-coordinate Fourier
projection onto the integer interval \(I\), allowing all second
indices. For any scalar \(B\in L^\infty(\mathbb T^2)\), we claim
\[
      T_B=\sum_{I<J}P_I B P_J,\qquad
                \|T_B\|\le C(1+\log(1+M))\|B\|_\infty ,         \tag{GS2}
\]
with \(I,J\) groups and \(I<J\) in the usual integer order.
The matrix specifies an operator by testing finite Fourier sums.
We can take \(h=0\) by modulation, work in the first variable at
fixed second variable and then integrate. The Hilbert coefficient
extension follows by tensoring with the identity.

The block across the cut is an ordinary compression. On the negative
half reflect \(a\mapsto -a-1\) and take adjoints to reduce to the
nonnegative half for a bounded reflected conjugate symbol. Within
each dyadic interval use the binary splitting of [036, Section 4].
At each depth of a balanced binary tree sum the compressions
\(P_{\rm left}B P_{\rm right}\). Their input sets and output sets
are separately disjoint, and there are at most \(\lceil\log_2 M\rceil\)
depths. Adjacent dyadic intervals similarly cost at most \(\|B\|_\infty\)
in total across all levels.

It remains to bound the part sending an input block \(2^n=N\le k+1<2N\)
to output \(0\le j,\ j+1<N/2\). For \(N\ge8\) replace this output
projection by a smooth low cutoff \(S_N\) in \(j\), equal to one on
\(|j|\le N/2\) and zero on \(|j|\ge3N/4\), followed by projection
onto nonnegative frequencies. The difference is confined to
\(N/2-1\le j\le3N/4\), so these errors have bounded overlap on
output and disjoint input blocks. The finitely many smaller blocks
cost an absolute constant. Denote by \(f_n\) the input pieces, and
test against \(v\) with nonnegative frequencies. Only frequencies
\(-2N\le j-k\le -N/8\) of \(B\) can contribute. Let \(B_n\) be a
smooth cutoff retaining that band, supported in
\([-3N,-N/16]\). The total pairing is bounded by
\[
      \left(\sum_n\|f_n\|_2^2\right)^{1/2}
      \left(\sum_n\int |B_n|^2 |S_N v|^2\,dm\right)^{1/2}.       \tag{GS3}
\]

For completeness, on any arc \(I\),
\[
 \sum_{N\ge 1/|I|}\int_I |B_n|^2dm\le C\|B\|_\infty^2 |I|.
\]
Split \(B\) on and off \(3I\). On it use bounded overlap of annuli
and Parseval. Off it use the smooth kernel bound
\(C N(1+N|t|)^{-3}\) and sum the squares geometrically.
The same kernel estimate gives
\(|S_N v(e^{it})|\le C\inf_{|s-t|\le 1/N} M_{\rm HL}v(e^{is})\),
by summing on concentric arcs, with \(M_{\rm HL}\) the circle maximal
operator. At each positive level the whole arc of radius \(1/N\)
about a counted point lies in one component of the corresponding
maximal superlevel set. Apply the packing bound on those components
and integrate the levels. The second factor of (GS3) is thus at most
\(C\|B\|_\infty\|v\|_2\). This proves (GS2). The same estimate for
the exterior multiplications below follows by finite expansion in
the \(m\) components.

## 3. Exact division

Take \(H_z,H_w,B\) of [036, Lemma 3]. Thus \(D H_z=D H_w=1\),
\(H_w-H_z=DB\), \(H_z\) is analytic in \(z\), \(H_w\) in \(w\),
and \(B\) has no Fourier coefficient with both indices negative.
Write \(f_J=P_J f\), \(l=\min J\). The vector \(f_J\) is supported
in first indices \(\ge l\) and its \(b\)-th second coefficient takes
values in \(E_{lb}\). Write
\[
    V_J=P_{(-\infty,l)}(B\wedge f_J),\qquad
    G_J=H_w\wedge f_J-D V_J
          =H_z\wedge f_J+D(B\wedge f_J-V_J).
\]
Every contributing coefficient of \(B\) in \(V_J\) has negative
first index, hence nonnegative second index. Therefore the first
expression for \(G_J\) respects the whole row \(R_l\) in the second
variable. The other expression shows that \(G_J\) is supported in
first indices \(\ge l\). Together these imply \(G_J\in\mathcal H\)
with the prescribed exterior coefficients. The Fourier support
arguments follow first for finite sums and then by Fejér approximation
of the bounded fields and \(L^2\) convergence.

Sum the formulas. By (GS2) the column
\(G=H_w\wedge f-D T_B f\), with \(T_B\) acting by exterior multiplication,
belongs to the required space and has the bound (GS1).
Now \(DG=f-H_w\wedge Df=f\) on cycles. The individual \(f_J\) need
not be cycles. This argument uses the cycle identity only after summing.

## 4. A family of shifts with unrestricted multiplicity

For a scalar nondecreasing sequence of nonnegative integers \(D_j\),
\(j\ge0\), use the array supported on \(b=j\ge0,\ a\ge-D_j\).
If the distinct positive values of \(D_j\) number at most \(M\)
in each \([2^n,2^{n+1})\), the row count with cut zero is at most
\(M+1\) on each interval. Under the unitary identification
\[
          z^a w^j\ \longleftrightarrow\ z^{a+D_j} e_j
                    \quad\text{in }H^2_z(\ell^2),
\]
multiplication by \(w\) becomes
\(B(z)e_j=z^{D_{j+1}-D_j} e_{j+1}\). Thus (GS1) gives uniform
Hardy division for \(F(z,B(z))\) at bounded \(M\), including
\(D_j=2^j-1\). Finite compressions to the first \(d\) coordinates
inherit the estimate by solving for a zero-extended target and
projecting back, since the omitted tail is forward invariant.

This last example prevents a tempting proof by derivative averaging.
For \(B(z)e_j=z^{2^j}e_{j+1}\), \(v=e_0\), one has for every \(k\ge0\),
with normalized disk area and \(\ell=\log(1/|z|^2)\),
\[
 \int_{\mathbb D}\ell\,\|B'(z)B(z)^k v\|^2dA
       =\frac{2^{2k}}{(2^{k+1}-1)^2}\ge1/4.                     \tag{GS4}
\]
Indeed \(B^k v=z^{2^k-1}e_k\), and the Green norm of
\(z^{n-1}\) is \(1/n\). Thus even Cesàro means of these derivative
energies need not decay. The exact division result shows that this
obstruction by itself does not create a failing scalar row.

The supremum in [036, Theorem 1] still requires arbitrary row
changes within a dyadic interval. The scalar truncation example in
[036, Section 7] already has this feature. (GS1) does not give a
uniform bound on those general arrays.
