# Scaled graphs through the outer circle

26 December 2026. Conditional on \(S_z(m,\delta)\le1\).
All rows obey \(\delta\le|F|\le1\) on the entire closed
bidisk. Put \(g=z^h-\eta w\), with **any** integer \(h\ge1\)
and \(0<a\le\eta\le1\). Phases may be incorporated by rotation.
Use the closed ideals \(\overline{gA}\). For the full family,
under failure of uniform inversion,
\[
 \boxed{\quad S_{\mathscr C}=1/a,\qquad
                 B_{\mathscr C}=\sqrt{1-a^2}.\quad}            \tag{OC1}
\]
In particular this uses a common budget through \(\eta=1\),
without assuming a bounded lift for \(z^h\). The supremum over
parameters and laws is taken **before** the budget limit.
The uniform coefficient uses the norm of the residual, the
quadratic coefficient the order of choices of (GR3). If there
is uniform inversion both are zero.

By [Moving graphs, (PG3)](2026-12-26-projection-on-moving-power-graphs.md)
and [Graph residual, (GR2)–(GR4)](2026-12-26-graph-residual-and-slice-coefficient.md)
it remains only to show the following for arbitrary sequences
\(\eta\to1\). With \(\|x\|\le1,\ \|M_F^*x\|\to0\)
on the varying analytic closures \(\mathcal H_\sigma\),
and \(R\) the projection onto \(\ker M_g^*\), we have
\[
                              \|R x\|=o(1).                     \tag{OC2}
\]
The exact case \(\eta=1\) follows from
[Angular sum, (AS7)](2026-12-26-angular-sum-on-any-analytic-graph.md)
and (GR3), or the low part argument below without a cutoff.
We treat \(0<\eta<1\) tending to 1.

## 1. Removing the high \(w\)-frequencies

Fix \(c>0\) small, and set \(N=\lfloor c/(1-\eta)\rfloor\),
eventually positive. Then \(\eta^N\to e^{-c}\). For
\(y=E_{w^N} x\) the conclusion (PG1) gives singularity and
high status for \(w^N\). Also
\(\ker M_g^*\subset\ker M_{z^{hN}-\eta^N w^N}^*\)
by divisibility. Apply (PG3) to this latter projection:
\[
               \limsup\|R y\|\le\sqrt{1-e^{-2c}} .             \tag{OC3}
\]
The other piece \(x_0=(1-E_{w^N})x\) is singular and exactly
orthogonal to \(w^N\mathcal H_\sigma\).

## 2. Using the unscaled angular sum at low frequencies

Take \(t=z^h\), and a disk algebra column \(J_0(z)\)
inverting \(F(z,t)\) with common bound \(D_*\). Then
\(D=1-FJ_0\) vanishes on the **unscaled** graph. Fix a small
uniform approximation error, use (AS1) after rescaling, and
take (AS6) with \(\epsilon>0\). All terms \(D_n\) with
\(n\ge N\) pair to zero on multiplying by any analytic vector
and pairing with \(x_0\). For the other terms put
\(Y=D_0G_0+\sum_{2\le n<N}(D_n/w^n)G_n\), with a common
bound depending on \(\epsilon\). Thus for every unit
\(f\in\ker M_g^*\),
\[
   |\langle f,x_0\rangle|
       \le (\|J_0\|_\infty+\|Y\|_\infty)\|M_F^*x_0\|
              +\big\|\sum_{0\le n<N}D_n q_n\big\|_{L^2(\nu)}
              +\text{approximation error},
   \qquad \nu=|f|^2\sigma .
\]
Indeed \(\int g A\,d\nu=0\) since \(gf A\subset g\mathcal H_\sigma\).
Apply (AS5) with its modified moment identity
\[
     \int q_n\psi_k(t/w)\,d\nu
                         =\psi_k(\eta)\int q_n\,d\nu .           \tag{OC4}
\]
Subtract the constant \(\psi_k(\eta)\) and cancel the powers
of \(w\) to see divisibility by \(t-\eta w\).
For the same dyadic choices \(k=k(n)\) as in (AS3),
\[
        \sum_{0\le n<N}|\psi_{k(n)}(\eta)|
             \le C(1-\eta)\sum_{0\le n<N} k(n)
             \le C(1-\eta)(1+N)\le C c+o(1).
\]
Use \(k(0)=1\). This replaces the small total error in (AS3)
by \(O(\epsilon+c)+o(1)\) at the integrated mask step.
For clarity, the first-norm contribution of the terms with
\(n d\notin[\lambda,L]\) at \(n\ge B\) is
\(O(\lambda+1/L)\). On the middle regions the bound is
\(O_{\lambda,B}(\epsilon+c)+o(1)\), with dyadic \(B\ge4L\)
fixed. For the initial finitely many terms use the square
root estimate with \(\epsilon+c\) instead. The second norm
is small by the uniform pointwise bound. These estimates are
independent of \(f\) and \(N\).

First take the sequence limit at fixed \(c,\epsilon,\lambda,L,B\)
and fixed approximation accuracy. Next decrease the error,
\(\epsilon\) and \(c\) to zero, and finally decrease \(\lambda\)
and increase \(L\). With (OC3) this proves (OC2). Taking
subsequences of \(\eta\in[a,1]\) with convergent parameters
proves (OC1), including \(a=1\).

## 3. A version for maps with delayed power estimates

The upper bounds in (OC1) persist for \(g=t-\eta w\) with
\(t=t(z)\) in any family of disk algebra contractions satisfying
the following hypothesis. For every fixed \(k\ge1,\epsilon>0\)
there is a common bound \(C_{k,\epsilon}\) and for every
\(n\ge1\) there are \(q\in t^{kn} A\) and \(J\) with
\[
 t^n(1-q)=FJ,\qquad \|J\|_\infty\le C_{k,\epsilon},\qquad
 \|q/t^{kn}\|_\infty\le C_{k,\epsilon},\qquad
             {\rm dist}(q,[0,1])\le\epsilon.                    \tag{OC5}
\]
To use the proof below, we specify the dependence more
precisely. It suffices to have \(q_*=t^{kn}H\),
\(\|H\|_\infty\le1+\xi,\ t^n(1-q_*)=FJ_*\), with a finite
common bound on \(J_*\) for each fixed \(k,\xi>0\).
Composition with a fixed polynomial as in (16) of Moving
fibers gives (OC5) with a bound for \(q/t^{kn}\)
independent of \(k\) at each fixed \(\epsilon\).
That independence, or at least subexponential growth in \(k\),
is required here. For \(t=z^h\) this follows from (11)
with ratio \(k+1\), uniformly in \(h\).
The quotient bound means a bound on a chosen factor also
when \(t\) is identically zero.

We give a direct proof of the needed high estimate, without
using isometric multiplication by \(t\). Suppose \(n\) moves
and \(\eta^n\to b<1\); allow \(b=0\). Let \(y=E_{w^n}x\)
and choose (OC5). Set \(y_0=(1-M_q^*)y\). By (PG1),
\[
         \|M_{t^n}^*y_0\|\le C_{k,\epsilon}\|M_F^*y\|=o(1),
         \qquad \|y_0\|\le(1+\epsilon)\|y\|.
\]
For every fixed \(j\ge1\), \(E_{w^{jn}} y_0=y_0+o(1)\).
Indeed the projection \(E_{w^{jn}}\) acts on every bounded
singular test as the adjoint of a scalar multiplier up to
\(o(1)\), by (PG2), with the same multiplier on \(y,y_0\).
It therefore commutes with \(1-M_q^*\) on \(y\) to this
accuracy, and the claim follows from (PG1).
For \(f\in\ker M_g^*,\ \|f\|\le1\), put \(u=t^n\bar w^n\).
Then
\[
       \int u^j |y_0|^2\,d\sigma=o(1),\qquad
       \langle u^j y_0,f\rangle
                    =\eta^{nj}\langle y_0,f\rangle+o(1).
\]
Replace \(\bar w^{nj}y_0\) by its analytic projection and
use the preceding adjoint estimate for the first assertion,
or \(t^{nj}\equiv\eta^{nj}w^{nj}\) modulo \(g\) for the second.
For every fixed polynomial \(P\),
\[
      \|P(u)y_0\|^2\le
           \|P\|_{H^2}^2\|y_0\|^2+o(1).
\]
Indeed the harmonic polynomial extending \(|P|^2\) from
the circle majorizes \(|P|^2\) in the disk, so only the
analytic and conjugate moments above are needed. Taking
\(P(v)=\sum_{j=0}^L b^j v^j\) and then \(L\to\infty\)
shows \(\limsup\|R y_0\|\le(1+\epsilon)\sqrt{1-b^2}\).
Also
\[
  |\langle M_q^*y,f\rangle|\le
        2\epsilon+\|M_q^* f\|\le
               2\epsilon+\|q/t^{kn}\|_\infty\,\eta^{kn}.
\]
The first step uses the small imaginary part. Now let \(k\)
increase at fixed \(\epsilon\), and only afterwards let
\(\epsilon\) decrease. This gives
\[
             \limsup\|R E_{w^n}x\|\le\sqrt{1-b^2}.              \tag{OC6}
\]
Apply it with \(n=1\) for \(\eta\to b<1\) (since \(E_w x=x+o(1)\)),
and with \(n=N\) in (OC3). The entire low argument used only
the Schur property of \(t(z)\). This proves the stated extension,
subject to the growth qualification in (OC5).

There is no deduction of (OC5) for arbitrary Schur maps.
The endpoint itself is still a hypothesis. Even the bound one
at \(a=1\) in (OC1) allows failure.
