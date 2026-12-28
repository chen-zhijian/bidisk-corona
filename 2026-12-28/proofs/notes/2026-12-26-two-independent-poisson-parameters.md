# Two independent Poisson parameters

26 December 2026. Both tracks. The complementary factors in
[Entropy factorization](2026-12-26-entropy-factorization-of-the-weights.md)
give a Markov operator with a frequency restriction on its
**output** and a fixed-budget transference in the opposite direction.

Use normalized Haar throughout. We take \(p>0\) trigonometric
polynomial, \(p\,dm_2\) representing the origin for
\(A=A(\mathbb D^2)\), and \(q>0\) the real part of an analytic
polynomial with mean one. By (EF1) in its point version, these
products still test the worst quadratic error over arbitrary
laws at fixed \(F,K\). In the first factor the only nonconstant
frequencies have opposite nonzero signs. Consequently
\[
 p=P_{v(z,\bar w)}(1),\qquad q=P_{u(z,w)}(1),\qquad
       P_a(\xi)=(1-|a|^2)/|\xi-a|^2,\quad |\xi|=1,             \tag{TP1}
\]
where \(u,v\in A\) are strict contractions, \(u(0,0)=0\),
\(v\in zw A\). Write each positive polynomial as a real part
after the indicated choice of variables, normalize the imaginary
constant to zero and take the Cayley transform \((H-1)/(H+1)\).
Positivity in the closed bidisk follows by separate harmonic
extension.

## 1. The two kernels

The following works for all \(u,v\) satisfying the conditions
just stated, even if the boundary densities are not polynomials.
Put \(p_\eta=P_{v(z,\bar w)}(\eta), q_\xi=P_{u(z,w)}(\xi)\).
Then
\[
      \int p_\eta q_\xi\,dm_2=1\quad\text{for all }\xi,\eta,
   \qquad {\cal C}h(\xi,\eta)=\int h\,p_\eta q_\xi\,dm_2 .       \tag{TP2}
\]
Indeed each \(p_\eta\,dm_2\) represents the origin by the
Poisson expansion. All nonconstant powers of \(u\) have
mean zero for that law. The joint probability with density
\(p_\eta q_\xi\) relative to Haar on the four circles has
Haar product marginal on **each pair** of circles. Thus
\(\xi,\eta\) are independent, conditionally on \(z,w\)
and unconditionally. In the reverse direction the law of
\((z,w)\) given \((\xi,\eta)\) is \(p_\eta q_\xi\,dm_2\),
generally not a product. The operator \({\cal C}\) is
contractive in every \(L^p,\ 1\le p\le\infty\) by Jensen.
For any \(h\in A\) its output is analytic in \(\xi\), with
\[
       {\cal C}h(0,\eta)=h(0,0),\qquad
       [\xi^i]{\cal C}h=\int h\,\bar u^i p_\eta\,dm_2
                                  \quad(i\ge1).                 \tag{TP3}
\]
This follows from the same expansion. All series here
converge absolutely in the norms needed for fixed strict maps.

More precisely for \(h=z^a w^b\), \(a,b\ge0\), a nonzero
coefficient at \((i,j)\ne(0,0)\) requires \(i>0\) and
\[
 \begin{array}{ll}
  |j|\le a&\text{if }j>0,\\
  |j|\le b&\text{if }j<0 .
 \end{array}
\]
If \(u\in z^r w^s A\) with \(r,s\ge0,\ r+s>0\), the following
stronger restrictions hold:
\[
 \begin{array}{ll}
    ri+j\le a& (j>0),\\
    si+|j|\le b& (j<0),\\
    ri\le a,\quad si\le b&(j=0).
 \end{array}                                                    \tag{TP4}
\]
For \(j>0\) integrate against \(\bar u^i\bar v^j\) with \(v\)
in the mixed variables, using the minimum first exponent.
For \(j<0\) use \(v^{|j|}\) and the minimum second exponent.
In particular a function of \(z\) alone has analytic output
in both variables, and a function of \(w\) alone has analytic
output in \(\xi,\bar\eta\). These are dependence statements
for averages. There is no multiplicativity assumption.

## 2. A budget inequality

Let \(b_K(F,\lambda)\) denote the minimum error in the
analytic closure for \(1-FG\) with \(\|G\|_{L^2(\lambda)}\le K\).
The row has \(\delta\le|F|\le1\) on the full closed bidisk.
For every \(K>0,\ 0<\tau<1\), every \(\eta\),
\[
 \begin{split}
   m\{\xi:\ b_{K/\sqrt{\tau}}(F,p_\eta q_\xi\,dm_2)>a\}
       &\le \tau+a^{-2} b_K(F,p_\eta\,dm_2)^2,\qquad a>0 .
 \end{split}                                                    \tag{TP5}
\]
Indeed use a single almost minimizing column for \(p_\eta\),
then integrate its squared cost and error in \(\xi\). Apply
Chebyshev separately and decrease the slack. The sets are
measurable by the strict slack characterization with a countable
dense polynomial family. In particular at \(S_z\le1\) the
left side can be made arbitrarily small for any accuracy
\(a>0\) at one finite enlarged budget, uniformly in the maps,
the fixed second phase and the parent. For the same proof with
the roles exchanged, use \(b_K(F,q_\xi\,dm_2)\) on the right,
which need not be a slice test.

These inequalities allow a single exceptional phase. A uniform
strict bound below one at **all** phases and one fixed budget
is equivalent to full uniform division by (TP1), (EF1) and
its minimax consequence. Thus merely discarding small sets of
phases cannot complete the proof.

## 3. Which limits preserve the statements?

For a fixed \(h\in A\), (TP3) also gives a bound
\(\|{\cal C}h(\xi,\eta)\|\le\|h\|_\infty\) up to the phase
circle, with an obvious vector version. For arbitrary sequences
of strict maps the functions at fixed \(\eta\) are a normal
family in the open \(\xi\)-disk, with values fixed at zero
for fixed \(h\). This does not give convergence uniform up to
the circle. For example take \(u=t zw,\ v=0\), \(0<t<1\).
On the single moment \(h=(zw)^N\) the output is \(t^N\xi^N\).
With \(t=1-1/N^2\) these moments vanish locally uniformly
in the open disk and have boundary norm tending to one.
A passage to boundary point estimates with varying tests
would require additional control.
