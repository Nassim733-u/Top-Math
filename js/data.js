
const appData = {
  subjects: {
    math: {
      title: "Mathématiques 2BAC BIOF",
      icon: "fa-calculator",
      lessons: []
    },
    physics: {
      title: "Physique-Chimie 2BAC BIOF",
      icon: "fa-flask",
      lessons: []
    }
  }
};
appData.subjects.math.lessons.push(
  {
    id: "m1",
    title: "1. Limites et Continuité",
    summary: `<h3>1. Continuité en un point et sur un intervalle</h3>
<ul>
<li><strong>Définition :</strong> Soit f une fonction définie sur un intervalle ouvert contenant a. f est continue en a si et seulement si lim(x→a) f(x) = f(a).</li>
<li><strong>Continuité à droite et à gauche :</strong> f est continue en a ssi lim(x→a⁺) f(x) = lim(x→a⁻) f(x) = f(a).</li>
<li><strong>Opérations :</strong> Si f et g sont continues en a, alors f+g, f.g, et f/g (si g(a)≠0) sont continues en a. Les polynômes sont continus sur IR. Les fonctions rationnelles sont continues sur leur domaine de définition.</li>
</ul>
<h3>2. Théorème des Valeurs Intermédiaires (TVI)</h3>
<ul>
<li><strong>Théorème :</strong> Si f est continue sur un intervalle [a, b], alors pour tout réel k compris entre f(a) et f(b), l'équation f(x) = k admet au moins une solution c dans [a, b].</li>
<li><strong>Cas particulier :</strong> Si f est continue sur [a, b] et f(a)×f(b) < 0, alors l'équation f(x)=0 admet au moins une solution dans ]a, b[.</li>
<li><strong>Corollaire (Solution unique) :</strong> Si de plus f est <em>strictement monotone</em> sur [a, b], la solution est <strong>unique</strong>.</li>
</ul>
<h3>3. Fonction Réciproque (f⁻¹)</h3>
<ul>
<li><strong>Propriété :</strong> Si f est continue et strictement monotone sur un intervalle I, alors f réalise une bijection de I vers J = f(I). Elle admet une fonction réciproque f⁻¹ définie de J vers I.</li>
<li><strong>Propriétés de f⁻¹ :</strong>
  - f⁻¹ a le même sens de variation que f.
  - La courbe de f⁻¹ est le symétrique de la courbe de f par rapport à la première bissectrice (y = x) dans un repère orthonormé.
  - f(x)=y ⇔ f⁻¹(y)=x.</li>
</ul>
<h3>4. La Fonction Racine n-ième (x ↦ ⁿ√x)</h3>
<ul>
<li><strong>Définition :</strong> C'est la fonction réciproque de la fonction x ↦ xⁿ sur [0, +∞[ (pour n entier ≥ 2).</li>
<li><strong>Propriétés algébriques :</strong> ⁿ√(a×b) = ⁿ√a × ⁿ√b ; ⁿ√(a/b) = ⁿ√a / ⁿ√b ; (ⁿ√a)ᵐ = ⁿ√(aᵐ) ; ⁿ√(ᵐ√a) = ⁿᵐ√a.</li>
<li><strong>Puissance rationnelle :</strong> x^(p/q) = ᵠ√(xᵖ) pour x>0.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Étudier la continuité de f(x) = (x² - 4)/(x - 2) pour x ≠ 2, et f(2) = 4 en x=2. | Solution : lim(x→2) f(x) = lim(x→2) (x-2)(x+2)/(x-2) = lim(x→2) x+2 = 4 = f(2). Donc f est continue en 2.",
      "Exercice 2 : Montrer que l'équation x³ + x - 1 = 0 admet une unique solution α dans l'intervalle [0, 1]. | Solution : Soit f(x) = x³ + x - 1. f est un polynôme donc continue sur [0,1]. f'(x) = 3x² + 1 > 0, donc f est strictement croissante. f(0) = -1 et f(1) = 1. Puisque f(0)×f(1) < 0 et f est strictement croissante, d'après le corollaire du TVI, l'équation f(x)=0 admet une unique solution α dans ]0, 1[.",
      "Exercice 3 : Soit f(x) = 2x / (x+1) sur [0, +∞[. Déterminer f⁻¹(x). | Solution : f est continue et str. croissante sur I=[0,+∞[. J = f(I) = [0, 2[. Pour y ∈ [0, 2[ et x ∈ [0,+∞[, f(x)=y ⇔ 2x/(x+1)=y ⇔ 2x = xy+y ⇔ x(2-y) = y ⇔ x = y/(2-y). Donc f⁻¹(x) = x/(2-x).",
      "Exercice 4 : Simplifier A = ∛8 × ⁴√16. | Solution : A = ∛(2³) × ⁴√(2⁴) = 2 × 2 = 4.",
      "Exercice 5 : Calculer lim(x→+∞) (√(x²+1) - x). | Solution : Forme indéterminée. Multiplions par l'expression conjuguée : (x²+1 - x²) / (√(x²+1) + x) = 1 / (√(x²+1) + x). La limite en +∞ est 1/(+∞) = 0."
    ],
    exams: ["Examen National 2022 Session Normale (Exercice 1: TVI)", "Examen National 2019 Rattrapage (Fonction réciproque)"],
    qcm: [
      { q: "Si f(x) = (sin(x))/x pour x≠0 et f(0)=1, f est-elle continue en 0 ?", options: ["Oui", "Non", "Impossible de savoir"], correct: 0 },
      { q: "Pour appliquer le TVI afin d'avoir une solution UNIQUE de f(x)=0 sur [a,b], f doit être :", options: ["Continue uniquement", "Continue et dérivable", "Continue et strictement monotone"], correct: 2 },
      { q: "L'image de l'intervalle [1, 2] par la fonction f(x) = 1/x est :", options: ["[1, 2]", "[1/2, 1]", "[-1, -1/2]"], correct: 1 },
      { q: "La dérivée de la fonction réciproque (f⁻¹)'(y₀) vaut :", options: ["1 / f'(x₀) avec y₀=f(x₀)", "- f'(x₀)", "f(1/y₀)"], correct: 0 },
      { q: "L'expression x^(2/3) est équivalente à :", options: ["√(x³)", "∛(x²)", "x² / 3"], correct: 1 }
    ]
  },
  {
    id: "m2",
    title: "2. Dérivation et Étude des Fonctions",
    summary: `<h3>1. Dérivabilité en un point</h3>
<ul>
<li><strong>Définition :</strong> f est dérivable en a si lim(x→a) (f(x) - f(a)) / (x - a) = l (l ∈ IR). Ce nombre l est noté f'(a).</li>
<li><strong>Interprétation géométrique :</strong> La courbe (Cf) admet au point d'abscisse a une tangente d'équation : <strong>y = f'(a)(x - a) + f(a)</strong>.</li>
<li><strong>Dérivabilité à droite/gauche :</strong> f est dérivable en a ssi elle est dérivable à droite et à gauche en a et f'_d(a) = f'_g(a).</li>
</ul>
<h3>2. Opérations sur les dérivées</h3>
<ul>
<li>(u+v)' = u' + v'</li>
<li>(u.v)' = u'v + uv'</li>
<li>(u/v)' = (u'v - uv') / v²</li>
<li>(uⁿ)' = n.u'.uⁿ⁻¹</li>
<li>(√u)' = u' / (2√u)</li>
<li>(f(g(x)))' = g'(x).f'(g(x))</li>
</ul>
<h3>3. Applications de la dérivation</h3>
<ul>
<li><strong>Monotonie :</strong> Si f'(x) ≥ 0 sur I, f est croissante. Si f'(x) ≤ 0, f est décroissante.</li>
<li><strong>Extremums :</strong> Si f'(x) s'annule en 'a' en changeant de signe, f admet un extremum local en 'a'.</li>
<li><strong>Concavité et point d'inflexion :</strong> On étudie le signe de la dérivée seconde f''(x). Si f''(x) > 0, (Cf) est convexe. Si f''(x) < 0, (Cf) est concave. Si f''(x) s'annule en changeant de signe en a, le point (a, f(a)) est un point d'inflexion.</li>
</ul>
<h3>4. Branches infinies</h3>
<ul>
<li><strong>Asymptote verticale :</strong> lim(x→a) f(x) = ±∞ (la droite d'équation x=a).</li>
<li><strong>Asymptote horizontale :</strong> lim(x→±∞) f(x) = b (la droite d'équation y=b).</li>
<li><strong>Asymptote oblique :</strong> lim(x→±∞) (f(x) - (ax+b)) = 0 (la droite y=ax+b).</li>
<li><strong>Branches paraboliques :</strong> Étude de lim(x→±∞) f(x)/x = a. Si la limite de (f(x)-ax) est infinie, la courbe admet une branche parabolique de direction y=ax.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Soit f(x) = √(x²+3). Calculer f'(x). | Solution : f est de la forme √u. f'(x) = (x²+3)' / (2√(x²+3)) = 2x / (2√(x²+3)) = x / √(x²+3).",
      "Exercice 2 : Donner l'équation de la tangente à (Cf) de f(x)=x³-2x au point d'abscisse 1. | Solution : f(1) = 1-2 = -1. f'(x) = 3x²-2, donc f'(1) = 3(1)-2 = 1. Tangente : y = f'(1)(x-1) + f(1) = 1(x-1) - 1 = x - 2.",
      "Exercice 3 : Étudier la concavité de f(x) = x⁴ - 6x². | Solution : f'(x) = 4x³ - 12x. f''(x) = 12x² - 12 = 12(x²-1). f'' s'annule en -1 et 1 en changeant de signe. Donc f est concave sur [-1, 1] et convexe sur ]-∞, -1] et [1, +∞[. Points d'inflexion en x=-1 et x=1.",
      "Exercice 4 : Déterminer l'asymptote oblique de f(x) = (x²+2x-1)/x en +∞. | Solution : f(x) = x + 2 - 1/x. Puisque lim(x→+∞) -1/x = 0, la droite (D): y = x + 2 est une asymptote oblique à (Cf) en +∞."
    ],
    exams: ["Examen National 2023 Session Normale (Problème complet d'étude de fonction)", "Examen National 2021 Session Rattrapage"],
    qcm: [
      { q: "Si la dérivée f'(a) n'existe pas mais lim(x→a) (f(x)-f(a))/(x-a) = +∞, la courbe admet en a :", options: ["Une tangente horizontale", "Une demi-tangente verticale", "Un point d'inflexion"], correct: 1 },
      { q: "Quelle est la dérivée de f(x) = 1/x² ?", options: ["-2/x³", "-1/x³", "1/x"], correct: 0 },
      { q: "Un point d'inflexion est un point où la courbe :", options: ["Change de monotonie", "Change de concavité (f'' s'annule et change de signe)", "Coupe l'axe des abscisses"], correct: 1 },
      { q: "Si lim(x→+∞) f(x) = +∞ et lim(x→+∞) f(x)/x = 0, la courbe admet :", options: ["Une branche parabolique de direction (Ox)", "Une asymptote horizontale", "Une asymptote oblique"], correct: 0 }
    ]
  },
  {
    id: "m3",
    title: "3. Théorème des Accroissements Finis (TAF)",
    summary: `<h3>1. Théorème de Rolle</h3>
<ul>
<li><strong>Énoncé :</strong> Soit f une fonction continue sur [a, b] et dérivable sur ]a, b[. Si f(a) = f(b), alors il existe au moins un réel c ∈ ]a, b[ tel que f'(c) = 0.</li>
<li><strong>Interprétation géométrique :</strong> Il existe au moins un point sur la courbe où la tangente est parallèle à l'axe des abscisses.</li>
</ul>
<h3>2. Théorème des Accroissements Finis (TAF)</h3>
<ul>
<li><strong>Énoncé :</strong> Soit f continue sur [a, b] et dérivable sur ]a, b[. Il existe au moins un réel c ∈ ]a, b[ tel que : <strong>f(b) - f(a) = f'(c)(b - a)</strong>.</li>
<li><strong>Interprétation géométrique :</strong> Il existe au moins un point de la courbe où la tangente est parallèle à la sécante passant par A(a, f(a)) et B(b, f(b)).</li>
</ul>
<h3>3. Inégalité des Accroissements Finis (IAF)</h3>
<ul>
<li><strong>Énoncé :</strong> Si f est dérivable sur un intervalle I, et s'il existe deux réels m et M tels que pour tout x ∈ I, m ≤ f'(x) ≤ M, alors pour tous a, b de I (avec a < b) : <strong>m(b-a) ≤ f(b) - f(a) ≤ M(b-a)</strong>.</li>
<li><strong>Conséquence :</strong> Si |f'(x)| ≤ K sur I, alors pour tous a, b ∈ I : <strong>|f(b) - f(a)| ≤ K|b - a|</strong> (Fonction K-lipschitzienne). Utile pour l'étude de la convergence des suites de type Un+1 = f(Un).</li>
</ul>`,
    exercises: [
      "Exercice 1 : Appliquer le théorème de Rolle à f(x) = x² - 3x + 2 sur [1, 2]. | Solution : f est polynôme (continue sur [1,2], dérivable sur ]1,2[). f(1) = 0 et f(2) = 0. Donc f(1)=f(2). D'après Rolle, ∃ c ∈ ]1,2[ tq f'(c)=0. f'(x)=2x-3. 2c-3=0 => c = 3/2. Et 3/2 ∈ ]1, 2[.",
      "Exercice 2 : Utiliser le TAF pour montrer que pour tout x > 0, ln(x+1) - ln(x) < 1/x. | Solution : Appliquons le TAF à f(t)=ln(t) sur [x, x+1]. f est continue sur [x,x+1] et dérivable sur ]x,x+1[. Il existe c ∈ ]x, x+1[ tq ln(x+1)-ln(x) = f'(c)(x+1-x) = 1/c. Puisque x < c < x+1, alors 1/(x+1) < 1/c < 1/x. Donc ln(x+1)-ln(x) < 1/x.",
      "Exercice 3 : Montrer que |sin(b) - sin(a)| ≤ |b - a|. | Solution : Soit f(x) = sin(x). f'(x) = cos(x). Or pour tout x, |cos(x)| ≤ 1. D'après l'Inégalité des Accroissements Finis, |sin(b) - sin(a)| ≤ 1 × |b - a|."
    ],
    exams: ["Examen Sciences Maths 2021 (Utilisation de l'IAF pour la limite d'une suite)", "Examen Sciences Maths 2019 (Théorème de Rolle)"],
    qcm: [
      { q: "Le théorème de Rolle assure l'existence d'un point où la tangente est :", options: ["Verticale", "Horizontale", "Oblique"], correct: 1 },
      { q: "L'égalité du TAF f(b)-f(a) = f'(c)(b-a) signifie géométriquement que la tangente en c est :", options: ["Perpendiculaire à la sécante (AB)", "Parallèle à la sécante (AB)", "Confondue avec l'axe (Ox)"], correct: 1 },
      { q: "L'inégalité des accroissements finis est particulièrement utile pour démontrer :", options: ["La continuité d'une fonction", "La convergence des suites récurrentes U_{n+1} = f(U_n)", "Le calcul des primitives"], correct: 1 }
    ]
  },
  {
    id: "m4",
    title: "4. Suites Numériques",
    summary: `<h3>1. Suites Majorées, Minorées et Monotonie</h3>
<ul>
<li><strong>Majorée / Minorée :</strong> (U_n) est majorée par M si U_n ≤ M. Elle est minorée par m si U_n ≥ m.</li>
<li><strong>Monotonie :</strong> Étudier le signe de U_{n+1} - U_n. Si c'est ≥ 0, la suite est croissante.</li>
</ul>
<h3>2. Suites Arithmétiques et Géométriques</h3>
<ul>
<li><strong>Arithmétique :</strong> U_{n+1} = U_n + r. Terme général : U_n = U_p + (n-p)r. Somme : S = n × (premier terme + dernier terme)/2.</li>
<li><strong>Géométrique :</strong> U_{n+1} = q.U_n. Terme général : U_n = U_p × q^(n-p). Somme : S = U_p × (1 - q^(n-p+1)) / (1 - q).</li>
</ul>
<h3>3. Convergence des suites</h3>
<ul>
<li><strong>Théorème de convergence monotone :</strong> Toute suite croissante et majorée est convergente. Toute suite décroissante et minorée est convergente.</li>
<li><strong>Suite géométrique (qⁿ) :</strong> Si -1 < q < 1, lim qⁿ = 0. Si q > 1, lim qⁿ = +∞. Si q ≤ -1, pas de limite.</li>
</ul>
<h3>4. Suite liée à une fonction (U_{n+1} = f(U_n))</h3>
<ul>
<li>Si f est continue sur un intervalle I, et f(I) ⊂ I.</li>
<li>Si U_0 ∈ I et (U_n) est convergente vers une limite l.</li>
<li>Alors la limite l est solution de l'équation <strong>f(l) = l</strong>.</li>
</ul>`,
    exercises: [
      "Exercice 1 : (Un) est arithmétique de raison r=3 et U0=2. Calculer U10 et S = U0 + ... + U10. | Solution : U10 = U0 + 10r = 2 + 30 = 32. Nombre de termes = 11. S = 11 × (2 + 32)/2 = 11 × 17 = 187.",
      "Exercice 2 : Montrer par récurrence que pour tout n, Un = 1/(n+1) est minorée par 0. | Solution : Initialisation: U0 = 1 > 0. Hérédité: Supposons Un > 0. U_{n+1} = 1/(n+2) > 0. Donc pour tout n, Un > 0.",
      "Exercice 3 : Soit Un+1 = 1/2 Un + 1 et U0 = 4. (Un) est décroissante et minorée par 2. Déterminer sa limite. | Solution : La suite converge vers l. Soit f(x) = 1/2 x + 1. La fonction f est continue. On résout f(l) = l => 1/2 l + 1 = l => 1/2 l = 1 => l = 2."
    ],
    exams: ["Examen National 2023 Normale (Suite liée à la fonction ln)", "Examen National 2022 Rattrapage (Raisonnement par récurrence)"],
    qcm: [
      { q: "La limite de la suite q^n lorsque q = 0.5 est :", options: ["+∞", "1", "0"], correct: 2 },
      { q: "Si une suite est décroissante et minorée par 5, que peut-on dire ?", options: ["Elle diverge vers -∞", "Elle converge vers une limite l ≥ 5", "Elle converge vers 0"], correct: 1 },
      { q: "Pour une suite définie par Un+1 = f(Un), la limite l éventuelle est solution de l'équation :", options: ["f(l) = 0", "f(l) = l", "f'(l) = 0"], correct: 1 },
      { q: "La somme des n premiers termes d'une suite géométrique de raison q ≠ 1 est :", options: ["Premier terme × n/2", "Premier terme × (1-q^n)/(1-q)", "Dernier terme × (1-q^n)"], correct: 1 }
    ]
  }
);
appData.subjects.math.lessons.push(
  {
    id: "m5",
    title: "5. Fonctions Primitives",
    summary: `<h3>1. Définition et Propriétés</h3>
<ul>
<li><strong>Définition :</strong> Soit f une fonction continue sur un intervalle I. Une fonction F est une primitive de f sur I si F est dérivable sur I et pour tout x ∈ I, F'(x) = f(x).</li>
<li><strong>Propriété fondamentale :</strong> Si F est une primitive de f sur I, alors toute primitive de f sur I est de la forme G(x) = F(x) + C, où C est une constante réelle.</li>
<li><strong>Primitive vérifiant une condition initiale :</strong> Étant donnés x₀ ∈ I et y₀ ∈ IR, il existe une <strong>unique</strong> primitive F de f telle que F(x₀) = y₀.</li>
</ul>
<h3>2. Tableau des primitives usuelles</h3>
<ul>
<li>f(x) = a ⟶ F(x) = ax + C</li>
<li>f(x) = xⁿ (n≠-1) ⟶ F(x) = (1/(n+1)) xⁿ⁺¹ + C</li>
<li>f(x) = 1/x² ⟶ F(x) = -1/x + C</li>
<li>f(x) = 1/√x ⟶ F(x) = 2√x + C</li>
<li>f(x) = cos(x) ⟶ F(x) = sin(x) + C</li>
<li>f(x) = sin(x) ⟶ F(x) = -cos(x) + C</li>
<li>f(x) = 1 + tan²(x) = 1/cos²(x) ⟶ F(x) = tan(x) + C</li>
</ul>
<h3>3. Opérations sur les primitives</h3>
<ul>
<li>u' + v' ⟶ u + v</li>
<li>a.u' ⟶ a.u</li>
<li>u'.uⁿ ⟶ (1/(n+1)) uⁿ⁺¹</li>
<li>u'/u² ⟶ -1/u</li>
<li>u'/√u ⟶ 2√u</li>
</ul>`,
    exercises: [
      "Exercice 1 : Déterminer l'ensemble des primitives de f(x) = 3x² - 4x + 1 sur IR. | Solution : F(x) = 3(x³/3) - 4(x²/2) + 1(x) + C = x³ - 2x² + x + C.",
      "Exercice 2 : Déterminer la primitive F de f(x) = cos(2x) telle que F(0) = 1. | Solution : F(x) = (1/2)sin(2x) + C. F(0) = 1 ⇔ (1/2)sin(0) + C = 1 ⇔ C = 1. Donc F(x) = (1/2)sin(2x) + 1.",
      "Exercice 3 : Déterminer les primitives de f(x) = 2x / (x² + 1)². | Solution : On remarque que f(x) = u'(x) / (u(x))² avec u(x) = x²+1. Les primitives sont F(x) = -1 / u(x) + C = -1 / (x² + 1) + C.",
      "Exercice 4 : Déterminer les primitives de f(x) = sin(x).cos²(x). | Solution : f(x) = -(-sin(x)).cos²(x) = -u'(x).u²(x) avec u(x) = cos(x). Donc F(x) = -cos³(x)/3 + C."
    ],
    exams: ["Souvent intégrées dans les problèmes d'analyse ou de calcul intégral (Ex. National 2021, 2019)"],
    qcm: [
      { q: "La primitive de e^(3x) est :", options: ["e^(3x) + C", "(1/3)e^(3x) + C", "3e^(3x) + C"], correct: 1 },
      { q: "Une fonction admet une infinité de primitives qui diffèrent entre elles d'une :", options: ["Fonction linéaire", "Constante", "Variable"], correct: 1 },
      { q: "La primitive de 1/x (pour x > 0) est :", options: ["-1/x²", "ln(x)", "e^x"], correct: 1 }
    ]
  },
  {
    id: "m6",
    title: "6. Fonctions Logarithmiques",
    summary: `<h3>1. Définition</h3>
<ul>
<li>La fonction logarithme népérien, notée <strong>ln</strong>, est la primitive de la fonction x ↦ 1/x sur ]0, +∞[ qui s'annule en 1. ln(1) = 0.</li>
<li>Le domaine de définition de ln est ]0, +∞[.</li>
</ul>
<h3>2. Propriétés Algébriques</h3>
<ul>
<li>ln(ab) = ln(a) + ln(b)</li>
<li>ln(a/b) = ln(a) - ln(b)</li>
<li>ln(1/a) = -ln(a)</li>
<li>ln(aⁿ) = n.ln(a) (pour n entier)</li>
<li>ln(√a) = (1/2)ln(a)</li>
</ul>
<h3>3. Étude de la fonction ln</h3>
<ul>
<li><strong>Dérivée :</strong> (ln(x))' = 1/x. Puisque x>0, la dérivée est strictement positive. Donc ln est <strong>strictement croissante</strong> sur ]0, +∞[.</li>
<li><strong>Limites usuelles :</strong> 
  <br/>lim(x→+∞) ln(x) = +∞
  <br/>lim(x→0⁺) ln(x) = -∞
  <br/>lim(x→+∞) ln(x)/x = 0
  <br/>lim(x→0⁺) x.ln(x) = 0
  <br/>lim(x→1) ln(x)/(x-1) = 1</li>
<li><strong>Nombre e :</strong> Il existe un unique réel noté 'e' tel que ln(e) = 1. (e ≈ 2.718).</li>
</ul>
<h3>4. Dérivée de ln(u)</h3>
<ul>
<li>Si u est une fonction dérivable et strictement positive sur I, alors la fonction x ↦ ln(u(x)) est dérivable sur I et sa dérivée est <strong>u'(x) / u(x)</strong>.</li>
<li>Conséquence : La primitive de u'(x)/u(x) est ln|u(x)| + C.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Simplifier A = ln(2) + ln(8) - ln(4). | Solution : A = ln(2×8/4) = ln(16/4) = ln(4) = ln(2²) = 2ln(2).",
      "Exercice 2 : Résoudre dans IR l'équation ln(x+2) + ln(x-3) = ln(6). | Solution : Domaine: x+2>0 et x-3>0 => D = ]3, +∞[. ln((x+2)(x-3)) = ln(6) => x² - x - 6 = 6 => x² - x - 12 = 0. Δ = 1 + 48 = 49. Racines: x1 = (1-7)/2 = -3 (rejetée), x2 = (1+7)/2 = 4 (acceptée). S = {4}.",
      "Exercice 3 : Dériver f(x) = ln(x² + x + 1). | Solution : f'(x) = (x²+x+1)' / (x²+x+1) = (2x+1) / (x² + x + 1).",
      "Exercice 4 : Calculer lim(x→+∞) ln(x² + 1) / x. | Solution : ln(x²(1+1/x²))/x = (2ln(x) + ln(1+1/x²))/x = 2(ln(x)/x) + ln(1+1/x²)/x. En +∞, ln(x)/x → 0, et l'autre terme → 0. Donc limite = 0."
    ],
    exams: ["Examen National 2021 Session Normale", "Examen National 2018 Session Rattrapage"],
    qcm: [
      { q: "Quel est le domaine de définition de f(x) = ln(3 - x) ?", options: ["]3, +∞[", "]-∞, 3[", "IR - {3}"], correct: 1 },
      { q: "La limite de x.ln(x) quand x tend vers 0 par valeurs positives est :", options: ["-∞", "0", "1"], correct: 1 },
      { q: "La dérivée de ln(2x+5) est :", options: ["2 / (2x+5)", "1 / (2x+5)", "2x / (2x+5)"], correct: 0 },
      { q: "Laquelle de ces égalités est FAUSSE ?", options: ["ln(e²) = 2", "ln(a+b) = ln(a) + ln(b)", "ln(1/x) = -ln(x)"], correct: 1 }
    ]
  },
  {
    id: "m7",
    title: "7. Nombres Complexes - Partie 1 (Algèbre)",
    summary: `<h3>1. Forme Algébrique</h3>
<ul>
<li>Il existe un ensemble ℂ contenant ℝ, doté d'un élément imaginaire <strong>i</strong> tel que <strong>i² = -1</strong>.</li>
<li>Tout nombre complexe z s'écrit de manière unique sous la forme <strong>z = a + ib</strong> (a = Re(z), b = Im(z)).</li>
<li>Égalité : z = z' ⇔ Re(z) = Re(z') et Im(z) = Im(z').</li>
</ul>
<h3>2. Conjugué et Module</h3>
<ul>
<li><strong>Conjugué :</strong> Le conjugué de z = a + ib est z̄ = a - ib.</li>
<li><strong>Propriétés du conjugué :</strong> (z+z')̄ = z̄ + z'̄ ; (z.z')̄ = z̄ . z'̄ ; (zⁿ)̄ = (z̄)ⁿ ; (z/z')̄ = z̄ / z'̄.</li>
<li><strong>Module :</strong> |z| = √(a² + b²) = √(z.z̄). C'est la distance OM dans le plan complexe.</li>
<li><strong>Propriétés du module :</strong> |z.z'| = |z|.|z'| ; |z/z'| = |z|/|z'| ; |zⁿ| = |z|ⁿ. (Attention : Inégalité triangulaire |z+z'| ≤ |z| + |z'|).</li>
</ul>
<h3>3. Équations du Second Degré dans ℂ</h3>
<ul>
<li>Soit l'équation az² + bz + c = 0 (a,b,c réels). Discriminant Δ = b² - 4ac.</li>
<li>Si Δ > 0 : deux solutions réelles.</li>
<li>Si Δ = 0 : une solution réelle z = -b/2a.</li>
<li>Si Δ < 0 : deux solutions complexes conjuguées : z₁ = (-b - i√(-Δ)) / 2a et z₂ = (-b + i√(-Δ)) / 2a.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Calculer (1+i)². | Solution : 1² + 2i + i² = 1 + 2i - 1 = 2i.",
      "Exercice 2 : Mettre sous forme algébrique z = 1 / (2-i). | Solution : On multiplie par le conjugué: z = (2+i) / ((2-i)(2+i)) = (2+i) / (4 - i²) = (2+i) / 5 = 2/5 + (1/5)i.",
      "Exercice 3 : Résoudre dans ℂ l'équation z² - 4z + 13 = 0. | Solution : Δ = (-4)² - 4(1)(13) = 16 - 52 = -36 = (6i)². Solutions : z₁ = (4 - 6i)/2 = 2 - 3i et z₂ = (4 + 6i)/2 = 2 + 3i.",
      "Exercice 4 : Déterminer l'ensemble des points M(z) tels que |z - 2i| = 3. | Solution : Soit A le point d'affixe 2i. L'équation équivaut à AM = 3. C'est le cercle de centre A et de rayon 3."
    ],
    exams: ["Souvent la Partie 1 de l'exercice des nombres complexes du Bac (ex: Bac 2022, 2020)"],
    qcm: [
      { q: "Le carré de i (i²) est égal à :", options: ["1", "-1", "i"], correct: 1 },
      { q: "Le conjugué de z = -3 + 4i est :", options: ["3 - 4i", "-3 - 4i", "3 + 4i"], correct: 1 },
      { q: "Le module du nombre complexe z = 3 - 4i est :", options: ["-1", "5", "7"], correct: 1 },
      { q: "Si Δ = -4, les solutions de az²+bz+c=0 seront écrites avec :", options: ["± 2i", "± 4i", "Aucune solution n'existe"], correct: 0 }
    ]
  },
  {
    id: "m8",
    title: "8. Nombres Complexes - Partie 2 (Trigonométrie et Géométrie)",
    summary: `<h3>1. Forme Trigonométrique et Exponentielle</h3>
<ul>
<li><strong>Argument :</strong> θ = arg(z) correspond à l'angle orienté (u, OM).</li>
<li><strong>Forme trigonométrique :</strong> z = |z| (cos(θ) + i sin(θ)) = [r, θ].</li>
<li><strong>Forme exponentielle :</strong> z = r e^(iθ).</li>
<li><strong>Opérations sur les arguments :</strong> arg(z.z') = arg(z) + arg(z') [2π] ; arg(z/z') = arg(z) - arg(z') [2π] ; arg(zⁿ) = n.arg(z) [2π].</li>
<li><strong>Formules d'Euler :</strong> cos(θ) = (e^(iθ) + e^(-iθ))/2 ; sin(θ) = (e^(iθ) - e^(-iθ))/2i.</li>
<li><strong>Formule de Moivre :</strong> (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).</li>
</ul>
<h3>2. Applications Géométriques</h3>
<ul>
<li><strong>Affixe d'un vecteur :</strong> L'affixe du vecteur AB est z_B - z_A.</li>
<li><strong>Distance :</strong> AB = |z_B - z_A|.</li>
<li><strong>Angle :</strong> (u, AB) = arg(z_B - z_A) [2π] et (AB, AC) = arg((z_C - z_A)/(z_B - z_A)) [2π].</li>
<li><strong>Points alignés :</strong> A, B, C sont alignés ssi (z_C - z_A)/(z_B - z_A) ∈ ℝ.</li>
<li><strong>Triangles particuliers :</strong> 
  <br/>- Si (z_C - z_A)/(z_B - z_A) = i ou -i, le triangle est rectangle isocèle en A.
  <br/>- Si (z_C - z_A)/(z_B - z_A) = e^(iπ/3) ou e^(-iπ/3), le triangle est équilatéral.</li>
</ul>
<h3>3. Transformations du plan</h3>
<ul>
<li><strong>Translation de vecteur u(w) :</strong> z' = z + w</li>
<li><strong>Homothétie de centre Ω(ω) et rapport k :</strong> z' - ω = k(z - ω)</li>
<li><strong>Rotation de centre Ω(ω) et d'angle θ :</strong> z' - ω = e^(iθ)(z - ω)</li>
</ul>`,
    exercises: [
      "Exercice 1 : Écrire z = 1 - i√3 sous forme exponentielle. | Solution : Module r = √(1+3) = 2. z = 2(1/2 - i√3/2) = 2(cos(-π/3) + i sin(-π/3)) = 2e^(-iπ/3).",
      "Exercice 2 : Soient A(2i) et B(1-i). Déterminer l'affixe du vecteur AB et la distance AB. | Solution : z_AB = z_B - z_A = 1 - i - 2i = 1 - 3i. AB = |1 - 3i| = √(1² + (-3)²) = √10.",
      "Exercice 3 : Montrer que R(B) = C avec R rotation de centre A(i) et d'angle π/2. (z_B=2+i, z_C=i+2i=3i). | Solution : La rotation s'écrit z' - z_A = e^(iπ/2)(z - z_A). z' - i = i(z - i). Vérifions pour B: i(z_B - i) + i = i(2+i-i) + i = 2i + i = 3i = z_C. Donc R(B)=C."
    ],
    exams: ["Baccalauréat 2023 Normale (Rotation)", "Baccalauréat 2021 Normale (Alignement et Forme trigonométrique)"],
    qcm: [
      { q: "La forme exponentielle de -1 est :", options: ["e^(iπ)", "e^(0)", "e^(-iπ/2)"], correct: 0 },
      { q: "L'angle orienté (AB, AC) correspond à :", options: ["arg(z_B - z_A) - arg(z_C - z_A)", "arg((z_C - z_A)/(z_B - z_A))", "|z_C - z_B|"], correct: 1 },
      { q: "Si (z_C - z_A)/(z_B - z_A) = i, le triangle ABC est :", options: ["Équilatéral", "Rectangle et isocèle en A", "Rectangle en B"], correct: 1 },
      { q: "La transformation z' = z + 3 - 2i représente :", options: ["Une homothétie", "Une rotation", "Une translation"], correct: 2 }
    ]
  }
);
appData.subjects.math.lessons.push(
  {
    id: "m9",
    title: "9. Fonctions Exponentielles",
    summary: `<h3>1. Définition et Propriétés</h3>
<ul>
<li><strong>Définition :</strong> La fonction exponentielle népérienne, notée <strong>exp</strong>, est la fonction réciproque de la fonction ln. Elle est définie sur ℝ et prend ses valeurs dans ]0, +∞[. Pour tout réel x, on note exp(x) = eˣ.</li>
<li><strong>Propriétés fondamentales :</strong> e^a × e^b = e^(a+b) ; e^a / e^b = e^(a-b) ; (e^a)ⁿ = e^(n.a) ; 1 / e^a = e^(-a).</li>
<li><strong>Équivalence ln/exp :</strong> y = eˣ ⇔ x = ln(y) (pour y > 0).</li>
<li><strong>Monotonie :</strong> e^a = e^b ⇔ a = b ; e^a < e^b ⇔ a < b. La fonction exponentielle est <strong>strictement croissante</strong> sur ℝ.</li>
</ul>
<h3>2. Limites Usuelles</h3>
<ul>
<li>lim(x→+∞) eˣ = +∞</li>
<li>lim(x→-∞) eˣ = 0</li>
<li>lim(x→+∞) eˣ / x = +∞ (et plus généralement eˣ / xⁿ = +∞)</li>
<li>lim(x→-∞) x.eˣ = 0 (et plus généralement xⁿ.eˣ = 0)</li>
<li>lim(x→0) (eˣ - 1) / x = 1</li>
</ul>
<h3>3. Dérivée et Primitive</h3>
<ul>
<li><strong>Dérivée de eˣ :</strong> La fonction x ↦ eˣ est dérivable sur ℝ et sa dérivée est elle-même : (eˣ)' = eˣ.</li>
<li><strong>Dérivée de e^(u) :</strong> Si u est dérivable sur I, alors la fonction x ↦ e^(u(x)) est dérivable sur I et sa dérivée est : <strong>u'(x).e^(u(x))</strong>.</li>
<li><strong>Primitive :</strong> La primitive de u'(x).e^(u(x)) est e^(u(x)) + C.</li>
</ul>
<h3>4. Fonction Exponentielle de base a (a>0, a≠1)</h3>
<ul>
<li><strong>Définition :</strong> La fonction x ↦ aˣ est définie par aˣ = e^(x.ln(a)).</li>
<li><strong>Dérivée :</strong> (aˣ)' = ln(a).aˣ.</li>
<li><strong>Limites :</strong> Si a > 1, lim(x→+∞) aˣ = +∞ et lim(x→-∞) aˣ = 0. Si 0 < a < 1, lim(x→+∞) aˣ = 0 et lim(x→-∞) aˣ = +∞.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Résoudre dans ℝ l'équation e^(2x) + eˣ - 2 = 0. | Solution : On pose X = eˣ (X > 0). L'équation devient X² + X - 2 = 0. Δ = 1 - 4(1)(-2) = 9. X1 = (-1-3)/2 = -2 (rejeté car X>0). X2 = (-1+3)/2 = 1. Donc eˣ = 1 ⇔ x = ln(1) = 0. S = {0}.",
      "Exercice 2 : Calculer la dérivée de f(x) = (x - 1)e^(2x). | Solution : f est de la forme u.v. f'(x) = 1.e^(2x) + (x-1).2e^(2x) = e^(2x)(1 + 2x - 2) = (2x - 1)e^(2x).",
      "Exercice 3 : Calculer lim(x→+∞) (eˣ - x). | Solution : On factorise par eˣ : lim (eˣ(1 - x/eˣ)). Or lim x/eˣ en +∞ est 0. Donc la limite est +∞(1 - 0) = +∞.",
      "Exercice 4 : Déterminer la primitive de f(x) = x.e^(x²) sur ℝ. | Solution : f(x) = (1/2) * 2x.e^(x²) = (1/2).u'(x).e^(u(x)). Donc F(x) = (1/2)e^(x²) + C."
    ],
    exams: ["Baccalauréat 2022 Session Normale (Problème sur la fonction exponentielle)", "Baccalauréat 2019 Rattrapage"],
    qcm: [
      { q: "La limite de x.e^x quand x tend vers -∞ est :", options: ["-∞", "0", "+∞"], correct: 1 },
      { q: "L'équation e^x = -1 :", options: ["a une seule solution", "n'a aucune solution", "a deux solutions"], correct: 1 },
      { q: "La dérivée de la fonction f(x) = e^(-3x) est :", options: ["e^(-3x)", "-3e^(-3x)", "-3x.e^(-3x)"], correct: 1 },
      { q: "a^x est strictement décroissante si :", options: ["a > 1", "a < 0", "0 < a < 1"], correct: 2 }
    ]
  },
  {
    id: "m10",
    title: "10. Calcul Intégral",
    summary: `<h3>1. Définition et Propriétés</h3>
<ul>
<li><strong>Définition :</strong> Soit f continue sur [a,b] et F une primitive de f. L'intégrale de f de a à b est le réel : ∫[a,b] f(x)dx = [F(x)]_a^b = F(b) - F(a).</li>
<li><strong>Propriétés :</strong> 
  <br/>- Relation de Chasles : ∫[a,c] f + ∫[c,b] f = ∫[a,b] f.
  <br/>- Linéarité : ∫(αf + βg) = α∫f + β∫g.
  <br/>- Positivité : Si f ≥ 0 sur [a,b] (a≤b), alors ∫[a,b] f(x)dx ≥ 0.
  <br/>- Conservation de l'ordre : Si f ≤ g sur [a,b], alors ∫f ≤ ∫g.</li>
<li><strong>Valeur moyenne :</strong> La valeur moyenne de f sur [a,b] est μ = (1/(b-a)) ∫[a,b] f(x)dx.</li>
</ul>
<h3>2. Intégration par parties</h3>
<ul>
<li><strong>Théorème :</strong> Si u et v sont dérivables sur [a,b] et que leurs dérivées sont continues, alors :
  <br/><strong>∫[a,b] u'(x)v(x)dx = [u(x)v(x)]_a^b - ∫[a,b] u(x)v'(x)dx</strong>.</li>
<li><strong>Méthode ALPES :</strong> Pour choisir u et v', on utilise l'ordre de priorité ALPES : Arc (trig réciproque) - Logarithme - Polynôme - Exponentielle - Sin/Cos. (La première de la liste est prise comme fonction à dériver 'v', l'autre comme 'u' à intégrer).</li>
</ul>
<h3>3. Calcul d'Aires et de Volumes</h3>
<ul>
<li><strong>Aire d'un domaine :</strong> L'aire délimitée par (Cf), (Ox), et les droites x=a et x=b est A = ∫[a,b] |f(x)|dx (en unité d'aire: u.a = ||i||×||j||).</li>
<li><strong>Aire entre deux courbes :</strong> A = ∫[a,b] |f(x) - g(x)|dx (u.a).</li>
<li><strong>Volume de révolution :</strong> Le volume engendré par la rotation de (Cf) autour de l'axe (Ox) sur [a,b] est V = π ∫[a,b] (f(x))²dx (en unité de volume).</li>
</ul>`,
    exercises: [
      "Exercice 1 : Calculer I = ∫(0 à 1) (2x + 1) dx. | Solution : F(x) = x² + x. I = [x² + x]_0^1 = (1² + 1) - 0 = 2.",
      "Exercice 2 : Calculer J = ∫(1 à e) ln(x) dx en utilisant une intégration par parties. | Solution : Posons u'(x) = 1 => u(x) = x, et v(x) = ln(x) => v'(x) = 1/x. J = [x ln(x)]_1^e - ∫(1 à e) x*(1/x) dx = (e.ln(e) - 1.ln(1)) - ∫(1 à e) 1 dx = e - [x]_1^e = e - (e - 1) = 1.",
      "Exercice 3 : Calculer l'aire entre (Cf): f(x)=eˣ et (Cg): g(x)=e⁻ˣ sur [0, 1]. | Solution : Sur [0,1], eˣ ≥ e⁻ˣ. A = ∫(0 à 1) (eˣ - e⁻ˣ) dx = [eˣ + e⁻ˣ]_0^1 = (e + e⁻¹) - (1 + 1) = e + 1/e - 2 (u.a)."
    ],
    exams: ["Baccalauréat 2023 Normale (Calcul d'aire avec ln)", "Baccalauréat 2020 Normale (Intégration par parties)"],
    qcm: [
      { q: "L'intégrale de a à a de f(x)dx vaut :", options: ["1", "f(a)", "0"], correct: 2 },
      { q: "Lors d'une intégration par parties entre un polynôme et une exponentielle (ex: x.e^x), on pose u'(x) = :", options: ["x", "e^x", "1"], correct: 1 },
      { q: "L'unité d'aire (u.a) dans un repère orthogonal équivaut à :", options: ["||i|| + ||j||", "||i|| × ||j||", "1 cm² toujours"], correct: 1 },
      { q: "La valeur moyenne de f(x)=x sur [0, 2] est :", options: ["1", "2", "0.5"], correct: 0 }
    ]
  },
  {
    id: "m11",
    title: "11. Équations Différentielles",
    summary: `<h3>1. Équations du 1er ordre : y' = ay + b</h3>
<ul>
<li><strong>Résolution :</strong> L'équation différentielle y' = ay + b (avec a ≠ 0) admet pour solution générale la famille de fonctions définies sur ℝ par : <strong>y(x) = k.e^(ax) - b/a</strong> (où k est une constante réelle).</li>
<li><strong>Condition initiale :</strong> La condition y(x₀) = y₀ permet de déterminer de façon unique la constante k.</li>
</ul>
<h3>2. Équations du 2ème ordre : y'' + ay' + by = 0</h3>
<ul>
<li><strong>L'équation caractéristique :</strong> On associe à l'équation différentielle l'équation algébrique : <strong>r² + ar + b = 0</strong>.</li>
<li><strong>Résolution selon le signe du discriminant Δ = a² - 4b :</strong>
  <br/>- <strong>Si Δ > 0 :</strong> l'éq carac a 2 solutions réelles r₁ et r₂. La solution générale de l'éq diff est <strong>y(x) = α.e^(r₁x) + β.e^(r₂x)</strong> (α, β réels).
  <br/>- <strong>Si Δ = 0 :</strong> l'éq carac a 1 solution réelle r = -a/2. La solution générale est <strong>y(x) = (αx + β)e^(rx)</strong>.
  <br/>- <strong>Si Δ < 0 :</strong> l'éq carac a 2 solutions complexes p ± iq. La solution générale est <strong>y(x) = e^(px) [α.cos(qx) + β.sin(qx)]</strong>.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Résoudre y' = 2y - 6. | Solution : y(x) = k.e^(2x) - (-6/2) = k.e^(2x) + 3 (k ∈ ℝ).",
      "Exercice 2 : Résoudre y'' - 3y' + 2y = 0. | Solution : Équation caractéristique r² - 3r + 2 = 0. Δ = 9 - 8 = 1. Racines r1=1 et r2=2. Solution générale : y(x) = α.e^x + β.e^(2x).",
      "Exercice 3 : Résoudre y'' + 4y = 0. | Solution : Équation caractéristique r² + 4 = 0. Δ = -16. Solutions complexes: ±2i (p=0, q=2). Solution générale : y(x) = α.cos(2x) + β.sin(2x)."
    ],
    exams: ["Souvent présent dans les exercices de fin de sujet. (Bac 2018 Normale, Bac 2015)"],
    qcm: [
      { q: "La solution de y' = -y est :", options: ["k.e^x", "k.e^(-x)", "-k.x"], correct: 1 },
      { q: "Si l'équation caractéristique r² + r + 1 = 0 a un Δ < 0, la solution générale de l'équa. diff contient :", options: ["Seulement des exponentielles", "Des sinus et cosinus multipliés par une exponentielle", "Des polynômes"], correct: 1 },
      { q: "Pour trouver les constantes α et β d'une éq diff de 2ème ordre, on a besoin de :", options: ["1 condition initiale", "2 conditions initiales (ex: y(0) et y'(0))", "Aucune condition"], correct: 1 }
    ]
  },
  {
    id: "m12",
    title: "12. Géométrie dans l'Espace : Produit Scalaire",
    summary: `<h3>1. Repérage et Produit Scalaire</h3>
<ul>
<li>Le repère (O, i, j, k) est orthonormé. Soit u(x,y,z) et v(x',y',z').</li>
<li><strong>Produit scalaire analytique :</strong> u • v = xx' + yy' + zz'.</li>
<li><strong>Norme et distance :</strong> ||u|| = √(x² + y² + z²). AB = √((x_B - x_A)² + (y_B - y_A)² + (z_B - z_A)²).</li>
<li><strong>Orthogonalité :</strong> Deux vecteurs sont orthogonaux (u ⟂ v) si et seulement si u • v = 0.</li>
</ul>
<h3>2. Équation d'un plan</h3>
<ul>
<li>Un plan (P) de vecteur normal n(a,b,c) a pour équation cartésienne : <strong>ax + by + cz + d = 0</strong>.</li>
<li>Distance d'un point A(x_A, y_A, z_A) au plan (P) : <strong>d(A, P) = |ax_A + by_A + cz_A + d| / √(a² + b² + c²)</strong>.</li>
</ul>
<h3>3. Équation d'une sphère</h3>
<ul>
<li>Une sphère (S) de centre Ω(a,b,c) et de rayon R a pour équation : <strong>(x-a)² + (y-b)² + (z-c)² = R²</strong>.</li>
<li>Équation développée : x² + y² + z² - 2ax - 2by - 2cz + d = 0 (avec R = √(a²+b²+c²-d)).</li>
</ul>
<h3>4. Position relative Plan / Sphère</h3>
<ul>
<li>On calcule d = d(Ω, P).</li>
<li>Si d > R : Le plan (P) est strictement extérieur à la sphère. (Pas d'intersection).</li>
<li>Si d = R : Le plan (P) est tangent à la sphère en un point H (projeté orthogonal de Ω sur P).</li>
<li>Si d < R : Le plan coupe la sphère selon un cercle de rayon r = √(R² - d²). Le centre du cercle est H.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Déterminer l'équation du plan (P) passant par A(1, 2, -1) et de vecteur normal n(2, -1, 3). | Solution : L'équation est de la forme 2x - y + 3z + d = 0. A ∈ P => 2(1) - 2 + 3(-1) + d = 0 => 2 - 2 - 3 + d = 0 => d = 3. Équation : 2x - y + 3z + 3 = 0.",
      "Exercice 2 : Calculer la distance de B(0, 1, 1) au plan P: x - 2y + 2z - 1 = 0. | Solution : d(B, P) = |0 - 2(1) + 2(1) - 1| / √(1² + (-2)² + 2²) = |-1| / √9 = 1/3.",
      "Exercice 3 : Étudier l'intersection du plan P précédent avec la sphère (S) de centre B(0,1,1) et de rayon R=1. | Solution : On a d(B, P) = 1/3. Puisque d < R (1/3 < 1), le plan coupe la sphère selon un cercle de rayon r = √(1² - (1/3)²) = √(1 - 1/9) = √(8/9) = (2√2)/3."
    ],
    exams: ["Exercice 1 classique de chaque examen national (Bac 2023, 2022)"],
    qcm: [
      { q: "Deux vecteurs u(2, -1, 3) et v(1, 2, 0) sont :", options: ["Colinéaires", "Orthogonaux", "Ni l'un ni l'autre"], correct: 1 },
      { q: "Si d(Ω, P) = R, le plan (P) et la sphère (S) :", options: ["Sont disjoints", "S'intersectent selon un cercle", "Sont tangents en un point"], correct: 2 },
      { q: "Le vecteur de coordonnées (a, b, c) tiré de l'équation ax+by+cz+d=0 d'un plan est :", options: ["Un vecteur directeur du plan", "Un vecteur normal au plan", "Un point du plan"], correct: 1 }
    ]
  }
);
appData.subjects.math.lessons.push(
  {
    id: "m13",
    title: "13. Géométrie dans l'Espace : Produit Vectoriel",
    summary: `<h3>1. Produit Vectoriel</h3>
<ul>
<li><strong>Définition :</strong> Soit u et v deux vecteurs de l'espace. Le produit vectoriel u ∧ v est un vecteur orthogonal à la fois à u et à v. L'orientation du repère formé par (u, v, u ∧ v) est directe (Règle de la main droite).</li>
<li><strong>Expression analytique :</strong> Si u(x,y,z) et v(x',y',z'), alors u ∧ v a pour coordonnées : (yz' - zy', zx' - xz', xy' - yx'). (On utilise le déterminant barré).</li>
<li><strong>Propriétés :</strong> 
  <br/>- u ∧ v = - (v ∧ u) (Antisymétrie).
  <br/>- u ∧ u = 0 (Vecteur nul).
  <br/>- u et v sont colinéaires si et seulement si u ∧ v = 0.</li>
</ul>
<h3>2. Applications Géométriques</h3>
<ul>
<li><strong>Aire d'un triangle :</strong> L'aire du triangle ABC est <strong>S = (1/2) || AB ∧ AC ||</strong>. L'aire du parallélogramme ABCD est || AB ∧ AD ||.</li>
<li><strong>Équation d'un plan défini par 3 points :</strong> Le vecteur n = AB ∧ AC est un vecteur normal au plan (ABC). On l'utilise pour déduire l'équation ax+by+cz+d=0.</li>
<li><strong>Distance d'un point à une droite :</strong> La distance d'un point M à la droite (D) passant par A et dirigée par u est : <strong>d(M, D) = || AM ∧ u || / || u ||</strong>.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Calculer u ∧ v avec u(1, -2, 1) et v(2, 0, 3). | Solution : u ∧ v = ( (-2)(3) - (1)(0) ) i - ( (1)(3) - (1)(2) ) j + ( (1)(0) - (-2)(2) ) k = -6i - j + 4k.",
      "Exercice 2 : Soient A(1,0,0), B(0,1,0), C(0,0,1). Déterminer l'aire du triangle ABC. | Solution : AB(-1, 1, 0) et AC(-1, 0, 1). AB ∧ AC = (1, 1, 1). L'aire S = (1/2) ||AB ∧ AC|| = (1/2)√(1²+1²+1²) = √3 / 2.",
      "Exercice 3 : Déterminer l'équation du plan (ABC) précédent. | Solution : n = AB ∧ AC(1, 1, 1) est normal à (ABC). L'équation est x + y + z + d = 0. A(1,0,0) appartient au plan => 1 + 0 + 0 + d = 0 => d = -1. Équation : x + y + z - 1 = 0."
    ],
    exams: ["Toujours inclus dans l'Exercice 1 du Baccalauréat avec le produit scalaire (Normale 2023, 2021)"],
    qcm: [
      { q: "Si u et v sont non nuls, le vecteur u ∧ v est :", options: ["Colinéaire à u", "Orthogonal à u et à v", "Un scalaire (nombre)"], correct: 1 },
      { q: "Laquelle de ces propriétés est vraie ?", options: ["u ∧ v = v ∧ u", "u ∧ u = 1", "u ∧ v = - (v ∧ u)"], correct: 2 },
      { q: "La formule de l'aire d'un parallélogramme construit sur les vecteurs AB et AC est :", options: ["(1/2) ||AB ∧ AC||", "||AB ∧ AC||", "|AB . AC|"], correct: 1 }
    ]
  },
  {
    id: "m14",
    title: "14. Dénombrement",
    summary: `<h3>1. Principe Fondamental du Dénombrement</h3>
<ul>
<li>Si une expérience est constituée de 'p' choix successifs (choix 1 avec n₁ possibilités, choix 2 avec n₂ possibilités, etc.), le nombre total de résultats est : n₁ × n₂ × ... × nₚ.</li>
</ul>
<h3>2. Modèles de Tirages</h3>
<ul>
<li><strong>Tirage SIMULTANÉ de p éléments parmi n :</strong> L'ordre n'a pas d'importance, sans remise. On utilise les <strong>Combinaisons (C)</strong> : 
  <br/><strong>C(n, p) = n! / (p! (n-p)!)</strong>.</li>
<li><strong>Tirage SUCCESSIF SANS REMISE de p parmi n :</strong> L'ordre est important, sans répétition. On utilise les <strong>Arrangements (A)</strong> : 
  <br/><strong>A(n, p) = n! / (n-p)!</strong>. (A(n,n) = n! correspond aux Permutations).</li>
<li><strong>Tirage SUCCESSIF AVEC REMISE de p parmi n :</strong> L'ordre est important, avec répétition permise. Le nombre de résultats est <strong>nᵖ</strong>.</li>
</ul>
<h3>3. Coefficient d'ordre</h3>
<ul>
<li>Lorsqu'on tire successivement (avec ou sans remise) des objets de nature différente, l'ordre d'apparition compte. Il faut multiplier par le nombre d'anagrammes (permutations avec répétition) représentant l'ordre des couleurs.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Une urne contient 5 boules rouges et 3 noires. On tire simultanément 3 boules. Combien de tirages possibles ? | Solution : C(8, 3) = (8×7×6)/(3×2×1) = 56 tirages.",
      "Exercice 2 : Combien de tirages donnent 2 boules rouges et 1 noire ? | Solution : C(5,2) × C(3,1) = 10 × 3 = 30.",
      "Exercice 3 : Même urne. On tire successivement sans remise 3 boules. Combien de tirages donnent 1 rouge puis 2 noires dans cet ordre ? | Solution : A(5,1) × A(3,2) = 5 × (3×2) = 5 × 6 = 30. (Pas de coefficient d'ordre car l'ordre est imposé).",
      "Exercice 4 : Avec remise, tirer 2 rouges et 1 noire dans n'importe quel ordre. | Solution : (5² × 3¹) × (3!/(2!1!)) = 75 × 3 = 225."
    ],
    exams: ["Baccalauréat 2020 Normale (Dénombrement avant les probabilités)"],
    qcm: [
      { q: "Tirer simultanément p éléments parmi n correspond aux :", options: ["Arrangements A(n,p)", "Puissances n^p", "Combinaisons C(n,p)"], correct: 2 },
      { q: "La valeur de 0! (factorielle zéro) est conventionnellement :", options: ["0", "1", "Indéfinie"], correct: 1 },
      { q: "Lors d'un tirage successif AVEC remise, l'ordre est-il pris en compte ?", options: ["Oui, toujours", "Non, jamais", "Seulement si p=n"], correct: 0 }
    ]
  },
  {
    id: "m15",
    title: "15. Probabilités",
    summary: `<h3>1. Notion de Probabilité</h3>
<ul>
<li><strong>Probabilité d'un événement A :</strong> P(A) = Card(A) / Card(Ω), sous l'hypothèse d'équiprobabilité (Ω = univers des possibles).</li>
<li><strong>Propriétés :</strong> P(∅) = 0 ; P(Ω) = 1 ; P(Ā) = 1 - P(A) ; P(A ∪ B) = P(A) + P(B) - P(A ∩ B).</li>
</ul>
<h3>2. Probabilité Conditionnelle et Indépendance</h3>
<ul>
<li><strong>Définition :</strong> La probabilité de A sachant que B est réalisé (P(B) ≠ 0) est : <strong>P(A|B) = P(A ∩ B) / P(B)</strong>.</li>
<li><strong>Formule des probabilités totales :</strong> Si B₁, B₂... forment une partition de Ω, P(A) = P(A∩B₁) + P(A∩B₂) + ...</li>
<li><strong>Indépendance :</strong> A et B sont indépendants si et seulement si <strong>P(A ∩ B) = P(A) × P(B)</strong>.</li>
</ul>
<h3>3. Variable Aléatoire et Loi Binomiale</h3>
<ul>
<li><strong>Loi de probabilité :</strong> C'est associer à chaque valeur x_i de X la probabilité P(X = x_i). La somme des probabilités vaut 1.</li>
<li><strong>Espérance E(X) :</strong> Σ (x_i × P(X=x_i)). Variance V(X) = E(X²) - (E(X))².</li>
<li><strong>Loi Binomiale (B(n, p)) :</strong> Répétition de n épreuves de Bernoulli indépendantes. Succès de probabilité p. La variable X (nombre de succès) suit la loi binomiale. 
  <br/><strong>P(X = k) = C(n, k) × pᵏ × (1-p)ⁿ⁻ᵏ</strong>. 
  <br/>E(X) = n.p ; V(X) = n.p.(1-p).</li>
</ul>`,
    exercises: [
      "Exercice 1 : On jette un dé non pipé. A='Pair', B='Multiple de 3'. Calculer P(A∪B). | Solution : Ω={1..6}. A={2,4,6}, B={3,6}. A∩B={6}. P(A∪B) = P(A) + P(B) - P(A∩B) = 3/6 + 2/6 - 1/6 = 4/6 = 2/3.",
      "Exercice 2 : Une urne a 3 boules blanches, 2 noires. On tire 2 boules simultanément. Soit X le nbre de noires. Donner la loi de X. | Solution : Card(Ω) = C(5,2)=10. P(X=0) = C(3,2)/10 = 3/10. P(X=1) = C(2,1)C(3,1)/10 = 6/10. P(X=2) = C(2,2)/10 = 1/10. Vérification: 3/10+6/10+1/10=1.",
      "Exercice 3 : L'expérience du tirage d'une boule noire (P=2/5) est répétée 4 fois avec remise. Probabilité d'avoir exactement 3 noires ? | Solution : Loi binomiale B(n=4, p=2/5). P(X=3) = C(4,3) * (2/5)³ * (3/5)¹ = 4 * (8/125) * (3/5) = 96/625."
    ],
    exams: ["Exercice 2 du Baccalauréat très régulier (Ex: 2023 Normale, 2022 Rattrapage)"],
    qcm: [
      { q: "La somme P(A) + P(Ā) est toujours égale à :", options: ["0", "0.5", "1"], correct: 2 },
      { q: "Deux événements sont dits incompatibles (ou disjoints) si :", options: ["P(A∩B) = P(A)P(B)", "P(A∩B) = 0", "P(A|B) = P(A)"], correct: 1 },
      { q: "Pour une loi Binomiale de paramètres n et p, l'espérance mathématique E(X) est :", options: ["n.p", "n.p(1-p)", "p^n"], correct: 0 }
    ]
  },
  {
    id: "m16",
    title: "16. Structures Algébriques : Lois de composition (SM)",
    summary: `<h3>1. Loi de composition interne (LCI)</h3>
<ul>
<li><strong>Définition :</strong> Une LCI * sur un ensemble E est une application de E×E dans E. (Pour tout x, y de E, x*y appartient à E).</li>
<li><strong>Propriétés fondamentales :</strong>
  <br/>- <strong>Commutativité :</strong> Pour tout x, y ∈ E, x*y = y*x.
  <br/>- <strong>Associativité :</strong> Pour tout x, y, z ∈ E, (x*y)*z = x*(y*z).</li>
</ul>
<h3>2. Élément neutre et Symétrique</h3>
<ul>
<li><strong>Élément neutre (e) :</strong> e ∈ E tel que pour tout x ∈ E, x*e = e*x = x. (S'il existe, il est unique).</li>
<li><strong>Symétrique :</strong> x ∈ E est symétrisable s'il existe x' ∈ E tel que x*x' = x'*x = e. Si * est associative, x' est unique.</li>
</ul>
<h3>3. Morphisme</h3>
<ul>
<li>Soient (E, *) et (F, T) deux magmas. Une application f de E vers F est un morphisme si : ∀x,y ∈ E, <strong>f(x*y) = f(x) T f(y)</strong>.</li>
<li>Un morphisme bijectif est appelé <strong>Isomorphisme</strong>. Il transporte toutes les propriétés algébriques (commutativité, neutre, symétrique) de E vers F.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Dans ℝ, on définit x*y = x + y - xy. Vérifier la commutativité. | Solution : y*x = y + x - yx. Puisque l'addition et la multiplication dans ℝ sont commutatives, y+x-yx = x+y-xy = x*y. Donc * est commutative.",
      "Exercice 2 : Déterminer l'élément neutre de *. | Solution : On cherche e tq x*e = x. x+e-xe = x ⇔ e(1-x) = 0. Pour que ce soit vrai pour TOUT x, il faut e = 0. Vérifions e*x=0+x-0=x. Le neutre est 0.",
      "Exercice 3 : Montrer que f(x) = 1-x est un isomorphisme de (ℝ, *) vers (ℝ, ×). | Solution : f(x*y) = 1 - (x+y-xy) = 1 - x - y + xy = (1-x)(1-y) = f(x)×f(y). f est bijective (équation de degré 1). C'est un isomorphisme."
    ],
    exams: ["Baccalauréat Sciences Maths (Exercice d'algèbre abstrait annuel)"],
    qcm: [
      { q: "Si la LCI n'est pas commutative, l'élément neutre doit vérifier :", options: ["x*e = x", "e*x = x", "x*e = x ET e*x = x"], correct: 2 },
      { q: "L'image de l'élément neutre de (E,*) par un morphisme f vers (F,T) est :", options: ["Toujours 0", "L'élément neutre de (F,T)", "N'a pas de propriété spéciale"], correct: 1 }
    ]
  },
  {
    id: "m17",
    title: "17. Groupes, Anneaux et Corps (SM)",
    summary: `<h3>1. Structure de Groupe</h3>
<ul>
<li><strong>Définition :</strong> (G, *) est un groupe si : 1) * est une LCI associative, 2) Il existe un élément neutre e dans G, 3) Tout élément de G admet un symétrique dans G.</li>
<li><strong>Groupe abélien :</strong> Si la loi * est de plus commutative, le groupe est dit abélien (ou commutatif).</li>
<li><strong>Sous-groupe :</strong> H est un sous-groupe de (G, *) ssi H n'est pas vide (e ∈ H) et pour tous x, y ∈ H, on a <strong>x * y' ∈ H</strong> (où y' est le symétrique de y).</li>
</ul>
<h3>2. Structure d'Anneau</h3>
<ul>
<li><strong>Définition :</strong> (A, +, ×) est un anneau si : 1) (A, +) est un groupe abélien (neutre noté 0_A), 2) × est associative, 3) × est distributive par rapport à + (à gauche et à droite).</li>
<li><strong>Anneau commutatif / unitaire :</strong> Si × est commutative, A est commutatif. Si × admet un neutre (noté 1_A), l'anneau est unitaire.</li>
</ul>
<h3>3. Structure de Corps</h3>
<ul>
<li><strong>Définition :</strong> (K, +, ×) est un corps si : 1) C'est un anneau unitaire (1_K ≠ 0_K), et 2) <strong>Tout élément non nul de K est symétrisable pour la loi ×</strong> (il possède un inverse).</li>
<li><strong>Exemples classiques :</strong> (ℝ, +, ×), (ℂ, +, ×) sont des corps. (ℤ, +, ×) est un anneau mais pas un corps (2 n'a pas d'inverse dans ℤ).</li>
</ul>`,
    exercises: [
      "Exercice 1 : Montrer que H = {x ∈ ℝ / x > 0} est un sous-groupe de (ℝ*, ×). | Solution : L'élément neutre de × est 1. Or 1 > 0 donc 1 ∈ H. Soient x, y ∈ H. Le symétrique de y pour × est 1/y. Calculons x × (1/y) = x/y. Puisque x>0 et y>0, x/y > 0, donc x/y ∈ H. Ainsi H est un sous-groupe.",
      "Exercice 2 : Les matrices carrées d'ordre 2, (M2(ℝ), +, ×) forment-elles un corps ? | Solution : Non. C'est un anneau unitaire. Cependant, toutes les matrices non nulles ne sont pas inversibles (il existe des matrices M telles que det(M)=0). Donc ce n'est pas un corps."
    ],
    exams: ["Baccalauréat Sciences Maths (Normale 2023, Normale 2022)"],
    qcm: [
      { q: "Pour montrer que H est un sous-groupe de (G, *), on peut utiliser la caractérisation :", options: ["x*y ∈ H pour tout x, y de H", "x*y' ∈ H pour tout x,y de H", "H est stable pour *"], correct: 1 },
      { q: "La différence majeure entre un anneau unitaire et un corps réside dans :", options: ["La commutativité de la première loi", "L'existence d'un neutre pour la seconde loi", "L'inversibilité de tous les éléments non nuls pour la seconde loi"], correct: 2 },
      { q: "L'ensemble (Z, +, ×) est :", options: ["Un corps", "Un anneau", "Un groupe pour la multiplication"], correct: 1 }
    ]
  }
);
appData.subjects.physics.lessons.push(
  {
    id: "p1",
    title: "1. Les Ondes Mécaniques Progressives",
    summary: `<h3>1. Définition et Types d'Ondes</h3>
<ul>
<li><strong>Onde mécanique progressive :</strong> C'est le phénomène de propagation d'une perturbation dans un milieu matériel élastique (solide, liquide ou gaz) sans transport de matière, mais avec transport d'énergie.</li>
<li><strong>Onde transversale :</strong> La direction de perturbation est perpendiculaire à la direction de propagation (Ex: onde sur une corde, vague à la surface de l'eau).</li>
<li><strong>Onde longitudinale :</strong> La direction de perturbation est parallèle à la direction de propagation (Ex: le son, ressort).</li>
</ul>
<h3>2. Célérité (Vitesse) de l'Onde</h3>
<ul>
<li>La célérité <strong>v</strong> est la vitesse de propagation de l'onde : <strong>v = d / Δt</strong> (en m/s).</li>
<li>Dans une corde tendue de tension T et de masse linéique μ (m/L) : <strong>v = √(T / μ)</strong>.</li>
<li>Propriété : La célérité dépend de la nature physique du milieu (température, densité, rigidité) et non de la forme de la perturbation.</li>
</ul>
<h3>3. Le Retard Temporel (τ)</h3>
<ul>
<li>Si l'onde parcourt la distance d séparant les points M et M', elle subit un retard temporel τ.</li>
<li><strong>τ = M M' / v</strong>.</li>
<li>Relation de mouvement : L'élongation du point M' à l'instant t est la même que celle du point M à l'instant (t - τ) : <strong>y_M'(t) = y_M(t - τ)</strong>.</li>
</ul>`,
    exercises: [
      "Exercice 1 : Une onde se propage sur une corde avec v = 4 m/s. Le point M est situé à 2m de la source S. Calculer le retard temporel τ du point M. | Solution : τ = SM / v = 2 / 4 = 0.5 s.",
      "Exercice 2 : On donne l'élongation de S : y_S(t) = 0 pour t < 0. Écrire l'élongation de M en fonction de y_S. | Solution : y_M(t) = y_S(t - 0.5) pour t ≥ 0.5s, et y_M(t) = 0 pour t < 0.5s.",
      "Exercice 3 : La masse d'une corde de longueur L=10m est m=100g. La tension est T=4N. Calculer la célérité. | Solution : Masse linéique μ = m/L = 0.1kg / 10m = 0.01 kg/m. v = √(T/μ) = √(4/0.01) = √400 = 20 m/s."
    ],
    exams: ["Baccalauréat National 2022 Session Normale", "Baccalauréat 2019 Rattrapage"],
    qcm: [
      { q: "L'onde sonore dans l'air est une onde :", options: ["Transversale", "Longitudinale", "Électromagnétique"], correct: 1 },
      { q: "Lors de la propagation d'une onde mécanique, il y a transfert de :", options: ["Matière", "Énergie", "Matière et Énergie"], correct: 1 },
      { q: "Si la tension d'une corde est multipliée par 4, sa célérité est multipliée par :", options: ["4", "2", "16"], correct: 1 }
    ]
  },
  {
    id: "p2",
    title: "2. Les Ondes Périodiques et la Lumière",
    summary: `<h3>1. Ondes Mécaniques Périodiques et Sinusoïdales</h3>
<ul>
<li><strong>Période T (en s) :</strong> Plus petite durée au bout de laquelle le phénomène se répète identique à lui-même. Fréquence N = 1/T (en Hz).</li>
<li><strong>Longueur d'onde λ (en m) :</strong> Distance parcourue par l'onde pendant une période T. Périodicité spatiale.</li>
<li><strong>Relation fondamentale :</strong> <strong>v = λ / T = λ . N</strong>.</li>
<li><strong>Diffraction :</strong> Lorsqu'une onde rencontre un obstacle ou une fente de largeur 'a' (avec a ≈ λ), elle se propage dans toutes les directions. La longueur d'onde ne change pas.</li>
</ul>
<h3>2. Propagation de la Lumière (Onde Électromagnétique)</h3>
<ul>
<li>La lumière est une onde électromagnétique, elle se propage dans le vide et dans les milieux transparents.</li>
<li><strong>Célérité dans le vide :</strong> c ≈ 3.10⁸ m/s. <strong>λ₀ = c / ν</strong>.</li>
<li>La fréquence ν dépend uniquement de la source (elle ne change pas de milieu).</li>
<li><strong>Indice de réfraction n :</strong> Pour un milieu donné, <strong>n = c / v</strong> (n ≥ 1). Donc λ_milieu = λ₀ / n.</li>
</ul>
<h3>3. Diffraction et Dispersion de la Lumière</h3>
<ul>
<li><strong>Diffraction (Lumière monochromatique) :</strong> Faisceau laser sur fente (largeur a). Écart angulaire θ = λ / a. 
  <br/>Si l'écran est à distance D, on observe une tache centrale de largeur L. Approximation tan(θ) ≈ θ (rad) => <strong>θ = L / (2D)</strong>.
  <br/>Donc : <strong>L = (2.λ.D) / a</strong>.</li>
<li><strong>Dispersion :</strong> Un prisme décompose la lumière blanche polychromatique (phénomène lié à la variation de l'indice n en fonction de λ).</li>
</ul>`,
    exercises: [
      "Exercice 1 : Un laser de longueur d'onde λ = 632.8 nm éclaire une fente de a = 0.1 mm. L'écran est à D = 2 m. Calculer la largeur de la tache centrale L. | Solution : L = 2λD / a = 2(632.8.10⁻⁹)(2) / (0.1.10⁻³) = 0.0253 m = 2.53 cm.",
      "Exercice 2 : La lumière d'un laser a pour fréquence ν = 4.74.10¹⁴ Hz. Calculer sa longueur d'onde dans le vide. | Solution : λ₀ = c / ν = (3.10⁸) / (4.74.10¹⁴) ≈ 633.10⁻⁹ m = 633 nm.",
      "Exercice 3 : La même lumière passe dans du verre (n=1.5). Calculer la vitesse v et la nouvelle longueur d'onde λ'. | Solution : v = c/n = 3.10⁸/1.5 = 2.10⁸ m/s. λ' = λ₀/n = 633/1.5 = 422 nm."
    ],
    exams: ["Baccalauréat 2021 Normale (Diffraction)", "Baccalauréat 2018 Rattrapage (Le prisme)"],
    qcm: [
      { q: "La longueur de la tache centrale L de diffraction est :", options: ["Proportionnelle à la largeur de la fente 'a'", "Inversement proportionnelle à 'a'", "Indépendante de 'a'"], correct: 1 },
      { q: "Dans un milieu dispersif, la vitesse de propagation de la lumière dépend de :", options: ["Sa fréquence (donc sa couleur)", "L'intensité lumineuse", "La température uniquement"], correct: 0 },
      { q: "L'indice de réfraction du vide est exactement :", options: ["0", "1", "3.10^8"], correct: 1 }
    ]
  },
  {
    id: "p3",
    title: "3. La Décroissance Radioactive",
    summary: `<h3>1. Stabilité et Instabilité du Noyau</h3>
<ul>
<li>Le noyau atomique est noté <strong>^A_Z X</strong> (A = nombre de masse = nucléons = protons + neutrons. Z = numéro atomique = protons. N = A - Z neutrons).</li>
<li><strong>Isotopes :</strong> Noyaux ayant le même Z mais un A différent.</li>
<li>La radioactivité est une désintégration nucléaire naturelle, spontanée et inéluctable d'un noyau instable (Père) vers un noyau plus stable (Fils) avec émission de particules.</li>
</ul>
<h3>2. Les types de Radioactivité</h3>
<ul>
<li><strong>Loi de Soddy (Conservation) :</strong> Conservation du nombre de nucléons A et de la charge électrique Z.</li>
<li><strong>α (Alpha) :</strong> Émission d'un noyau d'Hélium ^4_2 He. (Ex: ^A_Z X ⟶ ^(A-4)_(Z-2) Y + ^4_2 He).</li>
<li><strong>β⁻ (Bêta moins) :</strong> Émission d'un électron ^0_{-1} e (Un neutron se transforme en proton).</li>
<li><strong>β⁺ (Bêta plus) :</strong> Émission d'un positon ^0_{+1} e (Un proton se transforme en neutron).</li>
<li><strong>γ (Gamma) :</strong> Émission d'un rayonnement électromagnétique de très haute énergie (dé-sexcitation du noyau fils).</li>
</ul>
<h3>3. Loi de Décroissance Radioactive</h3>
<ul>
<li><strong>Loi :</strong> Le nombre de noyaux non désintégrés à l'instant t est : <strong>N(t) = N₀ . e^(-λt)</strong> (où λ est la constante radioactive en s⁻¹).</li>
<li><strong>Temps de demi-vie (t₁/₂) :</strong> Durée au bout de laquelle la moitié des noyaux initiaux se sont désintégrés. <strong>N(t₁/₂) = N₀ / 2</strong>. 
  <br/>Relation : <strong>t₁/₂ = ln(2) / λ</strong>.</li>
<li><strong>L'Activité A(t) :</strong> Nombre de désintégrations par seconde. A(t) = -dN/dt = λ.N(t). Unité : Becquerel (Bq). A(t) = A₀ . e^(-λt).</li>
</ul>`,
    exercises: [
      "Exercice 1 : Écrire l'équation de la désintégration α du Polonium 210 (Z=84) vers le Plomb Pb. | Solution : ^210_84 Po ⟶ ^A_Z Pb + ^4_2 He. D'après Soddy: 210 = A+4 => A=206. 84 = Z+2 => Z=82. L'équation : ^210_84 Po ⟶ ^206_82 Pb + ^4_2 He.",
      "Exercice 2 : L'activité initiale d'un échantillon de Carbone 14 est A₀. Après combien de temps l'activité sera-t-elle A₀/4 ? (t₁/₂ = 5730 ans). | Solution : A(t) = A₀/4 équivaut à 2 périodes (A₀/2, puis A₀/4). Donc t = 2 × t₁/₂ = 2 × 5730 = 11460 ans.",
      "Exercice 3 : Calculer la constante radioactive λ du Carbone 14 en an⁻¹. | Solution : λ = ln(2)/t₁/₂ = ln(2)/5730 ≈ 1.2 × 10⁻⁴ an⁻¹."
    ],
    exams: ["Baccalauréat 2023 Normale (Datation au C14)", "Baccalauréat 2020 Rattrapage"],
    qcm: [
      { q: "La radioactivité β- correspond à l'émission d'un :", options: ["Noyau d'Hélium", "Positon", "Électron"], correct: 2 },
      { q: "L'unité de l'activité radioactive (Bq) équivaut à :", options: ["1 désintégration par seconde", "1 désintégration par an", "1 particule émise au total"], correct: 0 },
      { q: "La constante radioactive λ est :", options: ["Dépendante de la température", "Indépendante des conditions physiques et chimiques", "Proportionnelle à la masse"], correct: 1 }
    ]
  },
  {
    id: "p4",
    title: "4. Électricité : Les Dipôles RC et RL",
    summary: `<h3>1. Le Dipôle RC (Charge et Décharge d'un Condensateur)</h3>
<ul>
<li><strong>Relations fondamentales :</strong> q = C.u_C (q en Coulomb, C en Farad, u en Volt). i = dq/dt = C(du_C/dt).</li>
<li><strong>Équation différentielle (Charge sous un échelon de tension E) :</strong> Loi des mailles : u_R + u_C = E. => R.i + u_C = E => <strong>R.C (du_C/dt) + u_C = E</strong>.</li>
<li><strong>Constante de temps (τ) :</strong> τ = R.C (en secondes). Elle caractérise la rapidité de la charge. (Charge atteinte à 63% de E pour t=τ, et ~99% pour t=5τ).</li>
<li><strong>Solution analytique :</strong> u_C(t) = E(1 - e^(-t/τ)).</li>
<li><strong>Énergie emmagasinée :</strong> E_e = (1/2) C u_C² = (1/2) q² / C.</li>
</ul>
<h3>2. Le Dipôle RL (Établissement et rupture du courant)</h3>
<ul>
<li><strong>La bobine :</strong> Caractérisée par son inductance L (en Henry) et sa résistance interne r.</li>
<li><strong>Tension aux bornes d'une bobine :</strong> u_L = L(di/dt) + r.i.</li>
<li><strong>Équation différentielle (Établissement, échelon E) :</strong> Loi des mailles : u_R + u_L = E => (R_eq).i + L(di/dt) = E. (Où R_eq = R + r).</li>
<li><strong>Constante de temps (τ) :</strong> τ = L / R_eq. (Le courant s'établit à 63% de I_max à t=τ).</li>
<li><strong>Solution analytique :</strong> i(t) = I_max(1 - e^(-t/τ)) avec I_max = E / R_eq.</li>
<li><strong>Énergie magnétique emmagasinée :</strong> E_m = (1/2) L i².</li>
</ul>`,
    exercises: [
      "Exercice 1 : Lors de la charge d'un condensateur C=10μF par R=10kΩ, calculer τ. | Solution : τ = R.C = (10 × 10³) × (10 × 10⁻⁶) = 100 × 10⁻³ = 0.1 s.",
      "Exercice 2 : Déterminer la tension u_C à t=0.1s si E=5V. | Solution : Puisque t = τ, u_C(τ) = 0.63 × E = 0.63 × 5 = 3.15 V.",
      "Exercice 3 : Une bobine (L=0.5H, r=10Ω) en série avec un conducteur ohmique R=90Ω est branchée à un générateur E=10V. Calculer le courant maximal permanent. | Solution : En régime permanent, L(di/dt)=0. L'équation devient (R+r).I_max = E. I_max = E / (R+r) = 10 / (90+10) = 10/100 = 0.1 A.",
      "Exercice 4 : Calculer l'énergie magnétique maximale emmagasinée par la bobine. | Solution : E_m = (1/2) L I_max² = 0.5 × 0.5 × (0.1)² = 0.25 × 0.01 = 0.0025 J = 2.5 mJ."
    ],
    exams: ["Baccalauréat 2022 Normale (RLC amorti et RC)", "Baccalauréat 2020 Rattrapage (RL)"],
    qcm: [
      { q: "La constante de temps d'un dipôle RC s'exprime par :", options: ["R/C", "C/R", "R.C"], correct: 2 },
      { q: "À t = 5τ lors de la charge d'un condensateur, la tension aux bornes du condensateur est approximativement :", options: ["0 V", "0.63 E", "0.99 E (soit E)"], correct: 2 },
      { q: "En régime permanent d'un circuit comportant une bobine idéale (r=0), la tension à ses bornes est :", options: ["Nulle (0V)", "Maximale (E)", "L.i"], correct: 0 },
      { q: "L'énergie emmagasinée par un condensateur s'écrit :", options: ["(1/2)Li²", "(1/2)Cu²", "R.i²"], correct: 1 }
    ]
  }
);
