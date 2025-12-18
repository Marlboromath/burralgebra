const contenido = document.getElementById("contenido");
const sideMenu = document.querySelector("nav.side");

// Estructura de datos de ejemplo
const unidades = {
  u1: {
    nombre: "Unidad 1. Números Reales y Operaciones",
    temas: {
      reales: { 
        titulo: "Números reales", 
        texto: ` <img src="IMAGENES/NUMEROS_REALES.png" alt="IMAGENES SOBRE NUMEROS REALES" width="100" align="left">

           <p>
        Los números reales, de símbolo <strong>R</strong>, son el conjunto de números
        racionales e irracionales, es decir, se agrupan todos los números que presentan o no una
        parte decimal. Estos números son la base del cálculo y del análisis matemático,
        ya que se utilizan para cuantificar, medir y resolver problemas.
    </p>

    <p>
        Los números reales pueden expresarse de distintas formas: como números enteros,
        decimales, fracciones o raíces.
    </p>

      <img src="IMAGENES/NUMEROS_ENTEROS.png" width="400"><img src="IMAGENES/NUMEROS_DECIMALES.png" width="350"><img src="IMAGENES/FRACCIONES.jpg" width="300"><img src="IMAGENES/RAIZ.jpeg" width="386">

    <h2>La recta real</h2>

    <p>
        El conjunto de los números reales se representa sobre una recta llamada
        <strong>recta real</strong>. Esta recta no tiene principio ni final, ya que
        existen infinitos números reales positivos y negativos.
    <br>
        El conjunto de los números reales positivos se representa como <strong>R+</strong>,
        y el de los números reales negativos como <strong>R−</strong>.
    </p>

          <center><img src="IMAGENES/RECTA_REAL.webp" width="600"></center><br>

    <h2>Propiedades de los números reales</h2>

    <ul>
        <li>
            El dominio de los números reales abarca desde el infinito negativo hasta
            el infinito positivo, sin incluirlos.
        </li>
        <li>
            El conjunto de los números reales es continuo, es decir, no existen
            espacios vacíos entre un número y otro.
        </li>
        <li>
            Existen infinitos números reales, incluso entre dos números reales dados (ejemplo, entre -100 y 100, tambien hay una cantidad infinita de numeros posibles). 
        </li>
        <li>
            Los números reales forman un conjunto totalmente ordenado.
        </li>
        <li>
            La suma, resta y multiplicación entre números reales siempre da como
            resultado otro número real.
        </li>
        <li>
            La división entre números reales también es un número real, excepto
            cuando el divisor es 0.
        </li>
    </ul><br>

    <h3>Propiedad conmutativa</h3>

    <div class="ejemplo">
        3 + 5 = 5 + 3 = 8<br>
        3 × 5 = 5 × 3 = 15
    </div>

    <h3>Propiedad asociativa</h3>

    <div class="ejemplo">
        (3 + 5) + 8 = 3 + (5 + 8) = 16<br>
        (3 × 5) × 8 = 3 × (5 × 8) = 120
    </div>

    <h3>Elemento identidad</h3>

    <ul>
        <li>
            El <strong>0</strong> es el elemento identidad de la suma.
            <div class="ejemplo">3,3 + 0 = 3,3</div>
        </li>
        <li>
            El <strong>1</strong> es el elemento identidad de la multiplicación.
            <div class="ejemplo">4 × 1 = 4 &nbsp;&nbsp; | &nbsp;&nbsp; 4 ÷ 1 = 4</div>
        </li>
    </ul>

    <h3>Opuesto de un número</h3>

    <p>
        Todo número real tiene su opuesto: para cada número positivo existe uno
        negativo del mismo valor, y viceversa.
    </p>

    <div class="ejemplo">
        10 y −10 &nbsp; | &nbsp; −45 y 45 &nbsp; | &nbsp; 2,25 y −2,25
    </div>

    <h3>Raíces</h3>

    <p>
        La raíz de orden par de un número negativo no está definida en el conjunto
        de los números reales.
    </p>

    <div class="ejemplo">
        √2 ∈ R &nbsp;&nbsp; | &nbsp;&nbsp; √(−2) ∉ R
    </div>

    <h2>Ejemplos de números reales</h2>

    <ul>
        <li>El cero: 0</li>
        <li>Números enteros positivos(signo positivo): 5, 27, 81, 1027</li>
        <li>Números enteros negativos(signo negativo): −8, −40, −555</li>
        <li>Números decimales finitos(numero determinado de decimales): 0,47; 12,78; −27,904</li>
        <li>Números decimales periódicos(numero infinito de decimales, que se repiten)): 1,6666…; −8,636363…</li>
        <li>Números decimales aperiódicos(numero infinito de decimales, que no se repiten): 0,1234321845…; 6,834967394…</li>
    </ul>

    <h2>Clasificación de los números reales</h2>

    <p>
        Los números reales se dividen en dos grandes subconjuntos:
        los <strong>números racionales</strong> y los
        <strong>números irracionales</strong>.
    </p>

    <h3>Números racionales (Q)</h3>

     <img src="IMAGENES/NUMEROS_RACIONALES.webp" style="float:left; margin-right:15px;" width="300">

    <p>
        Aborda los valores numericos como aquellos valores que no tienen valores decimales y los valores con expresion decimal finita, es decir, se repiten sus decimales.
          Estos numeros siempre pueden expresar en forma de fraccion como el cociente entre 2 numeros.
    </p>

    <ul>
        <li>Números naturales que son siempre positivos</li>
        <li>Números enteros negativos</li>
        <li>Números fraccionarios, es decir, cifras de numeros con decimales</li>
        <li>El numero cero (0)</li>  
    </ul>

<div style="clear:both;"></div>

    <h3>Números irracionales (I)</h3>

<img src="IMAGENES/NUMEROS_IRRACIONALES.webp" style="float:left; margin-right:15px;" width="300">

    <p>
        Son números con expresión decimal infinita no periódica, es decir, numeros con valores decimales infinitos, pero que no tienen patron de repeticion. 
        No pueden expresarse como fracción de dos números enteros.
    </p>

    <div class="ejemplo">
        √2, π, 0,1234321845…
    </div>
        ` 
      },

      operaciones: { 
        titulo: "Operaciones básicas", 
        texto: ` <img src="IMAGENES/OPERACIONES_BASICAS.jpeg" width="250">

          <p>
        Las operaciones básicas de la matemática son cuatro: la suma, la resta,
        la multiplicación y la división. Estas operaciones nos sirven mucho para
        la vida cotidiana y también para el colegio, ya que se utilizan para
        resolver ejercicios y problemas matemáticos.
    </p>

    <center><h2>SUMA</h2></center>
          <center><img src="IMAGENES/SUMA.jpeg" width="300"></center>

    <p>
        Una suma (del latín <em>summa</em>) es el agregado de cosas. El término hace
        referencia a la acción y efecto de sumar o añadir. En matemáticas, la suma
        es una operación que permite añadir una cantidad a otra u otras homogéneas
        para obtener una cantidad total.
    </p>

    <p>
        La suma también permite reunir dos grupos de cosas para obtener un único
        conjunto.
    </p>

    <div class="ejemplo">
        3 + 2 = 5
    </div>

    <p>
        Si se suman cantidades que no son homogéneas, como manzanas y peras,
        el resultado es correcto numéricamente, pero pertenece a un conjunto
        más general, como el de las frutas.
    </p>

    <center><h2>RESTA</h2></center>
          <center><img src="IMAGENES/RESTA.webp" width="300"></center>

    <p>
        La resta o sustracción es una operación matemática que se representa con
        el signo menos (-) y consiste en quitar o eliminar una cantidad de otra.
        Es la operación inversa de la suma.
    </p>

    <p>
        La resta no cumple la propiedad conmutativa ni la asociativa, por lo que
        el orden de los números sí altera el resultado.
    </p>

    <h3>Términos de la resta</h3>

    <ul>
        <li><strong>Minuendo:</strong> número al que se le resta otro.</li>
        <li><strong>Sustraendo:</strong> número que se resta.</li>
        <li><strong>Diferencia:</strong> resultado de la resta.</li>
        <li><strong>Signo:</strong> signo menos (-).</li>
    </ul>

    <div class="ejemplo">
        8 − 3 = 5
    </div>

    <center><h2>MULTIPLICACIÓN</h2></center>
          <center><img src="IMAGENES/MULTIPLICACION.png" width="300"></center>

    <p>
        La multiplicación es una operación matemática que consiste en sumar un
        número tantas veces como lo indique otro. Los números que intervienen se
        llaman factores y el resultado se denomina producto.
    </p>

    <p>
        El número que se suma repetidamente se llama <strong>multiplicando</strong>,
        y el número que indica cuántas veces se suma se llama
        <strong>multiplicador</strong>.
    </p>

    <div class="ejemplo">
        4 × 3 = 12
    </div>

    <p>
        Esto significa que el número 4 se suma tres veces:
        4 + 4 + 4 = 12.
    </p>

    <center><h2>DIVISIÓN</h2></center>
          <center><img src="IMAGENES/DIVICION.jpg" width="300"></center>

    <p>
        La división es la operación matemática inversa de la multiplicación.
        Consiste en averiguar cuántas veces un número está contenido en otro.
    </p>

    <h3>Términos de la división</h3>

    <ul>
        <li><strong>Dividendo:</strong> número que se va a dividir.</li>
        <li><strong>Divisor:</strong> número por el cual se divide.</li>
        <li><strong>Cociente:</strong> resultado de la división.</li>
        <li><strong>Resto:</strong> cantidad que sobra.</li>
    </ul>

    <h3>Reglas para dividir</h3>

    <ul>
        <li>Se empieza desde la izquierda.</li>
        <li>Se reparten las cifras del dividendo entre las del divisor.</li>
        <li>Se utilizan las tablas de multiplicar al revés.</li>
        <li>Se multiplica el cociente por el divisor y se resta.</li>
        <li>Se baja la siguiente cifra del dividendo y se repite el proceso.</li>
    </ul>

    <div class="ejemplo">
        12 ÷ 3 = 4
    </div>` 
      },

      jerarquia: { 
        titulo: "Jerarquía de operaciones", 
        texto: `<p>
        La prioridad de las operaciones (también llamada jerarquía de operaciones) refiere al conjunto
        de convenciones que regulan el orden en que una calculadora o un sistema evaluará una operación
        en una expresión combinada que contenga dos o más operadores.
    </p>

    <p>
        Es precisa esta información para validar la coincidencia con el resultado pertinente acorde
        a las propiedades matemáticas y, sobre todo, para ingresar las expresiones de las operaciones
        con la notación algebraica adecuada.
    </p>

    <h2>Convenciones generales</h2>

    <ul>
        <li>
            Lo encerrado entre signos de agrupación (llaves, paréntesis o corchetes) tiene prioridad
            respecto de lo exterior. La línea horizontal de una fracción o el signo de radicación
            cumplen el mismo rol que los paréntesis.
        </li>
        <li>
            La exponenciación precede a la multiplicación, la división, la suma o la resta.
        </li>
    </ul>

    <p>
        En aplicaciones o sistemas informáticos, el orden de operaciones aclara de forma precisa la
        secuencia de procedimientos del cálculo en una expresión matemática con dos o más operadores.
    </p>

    <h2>Ejemplos de precedencia</h2>

    <div class="ejemplo">
        2 + 3 × 4 = 14
    </div>

    <p>
        La multiplicación tiene precedencia respecto de la suma, por lo que primero se calcula
        3 × 4 y luego se suma 2.
    </p>

    <div class="ejemplo">
        (2 + 3) × 4 = 20
    </div>

    <p>
        Los paréntesis se utilizan para modificar el orden habitual de las operaciones.
    </p>

    <div class="ejemplo">
        3 + 4 × 5 = 23
    </div>

    <h2>Exponenciación</h2>

    <p>
        Los exponentes tienen precedencia sobre las multiplicaciones y las sumas. Para cambiar el
        orden de las operaciones se utilizan paréntesis.
    </p>

    <div class="ejemplo">
        (3 + 5)<sup>2</sup> = 64
    </div>

    <h2>Propiedades algebraicas</h2>

    <p>
        Las propiedades conmutativa y asociativa de la suma y la multiplicación permiten que los
        términos se sumen en cualquier orden y que los factores se multipliquen sin alterar el
        resultado.
    </p>

    <div class="ejemplo">
        1 − 2 + 3 = 2
    </div>

    <p>
        La resta puede interpretarse como la suma del opuesto, y la división como la multiplicación
        por el inverso.
    </p>

    <h2>Radicación</h2>

    <p>
        El símbolo de la radicación (√) debe extenderse a lo largo de todo el radicando. El símbolo
        habitual de agrupación es la barra horizontal (vinculum).
    </p>

    <h2>División en expresiones complejas</h2>

    <p>
        Para evitar ambigüedades, es recomendable usar la línea horizontal de las fracciones o
        paréntesis claramente definidos cuando se utilizan símbolos como / o :.
    </p>

    <h2>Exponenciaciones sucesivas</h2>

    <p>
        En una sucesión de exponentes, la regla matemática usual es operar de arriba hacia abajo:
    </p>

    <div class="ejemplo">
        a<sup>b<sup>c</sup></sup> = a<sup>(b·c)</sup>
    </div>

    <p>
        En lenguajes de programación no existe una convención universal, por lo que el resultado
        puede variar según el sistema utilizado.
    </p>

    <h2>Potencia de un número negativo</h2>

    <p>
        Según la notación matemática tradicional:
    </p>

    <div class="ejemplo">
        −3<sup>2</sup> = −9
    </div>

    <p>
        Sin embargo, algunos programas interpretan:
    </p>

    <div class="ejemplo">
        (−3)<sup>2</sup> = 9
    </div>

    <h2>Signos y símbolos de agrupación</h2>

    <p>
        Una línea horizontal en una fracción separa al numerador del denominador y actúa como símbolo
        de agrupación.
    </p>

    <p>
        Para facilitar la lectura, se emplean llaves <strong>{ }</strong>, corchetes
        <strong>[ ]</strong> y paréntesis <strong>( )</strong>.
    </p>` 
      }
    }
  },

  u2: {
    nombre: "Unidad 2. Expreciones Algebraicas",
    temas: {
      expresiones: { 
        titulo: "Expresiones Algebraicas", 
        texto: `<p>Una expresión algebraica es mucho más que una simple combinación de símbolos; es una herramienta esencial en el lenguaje de las matemáticas, diseñada para representar y manipular cantidades que no son fijas.</p>

    <h2>Propósito de una expresión algebraica</h2>
    <p>El propósito central de una expresión algebraica es representar cantidades que pueden variar. A diferencia de una ecuación, que busca encontrar un valor específico para una o más variables, una expresión algebraica se enfoca en establecer un modelo general. Esto permite:</p>
    <ul>
        <li>Describir cómo diferentes elementos de un problema matemático interactúan entre sí. Por ejemplo, <code>2x + y</code> podría representar el costo total de comprar dos artículos de precio x más un artículo de precio y.</li>
        <li>Definir una regla o patrón que se aplica a un conjunto de valores, evitando cálculos individuales para cada caso.</li>
        <li>Traducir problemas complejos del mundo real en un lenguaje matemático manejable, permitiendo análisis y predicciones en disciplinas como física, ingeniería, economía o biología.</li>
    </ul>

    <h2>Componentes de una expresión algebraica</h2>
    <p>Para comprender mejor este concepto, es importante desglosar sus elementos principales:</p>
    <ul>
        <li><strong>Variables:</strong> letras que representan valores desconocidos o que pueden cambiar. Ejemplo: en <code>2x + 5</code>, <code>x</code> es una variable.</li>
        <li><strong>Coeficientes:</strong> números que multiplican las variables. Ejemplo: en <code>2x</code>, 2 es el coeficiente.</li>
        <li><strong>Constantes:</strong> números fijos que no cambian. Ejemplo: en <code>2x + 5</code>, 5 es la constante.</li>
        <li><strong>Operaciones:</strong> signos de adición, sustracción, multiplicación y división que conectan los números y variables.</li>
        <li><strong>Exponentes:</strong> variables elevadas a una potencia, como en <code>x²</code>.</li>
    </ul>

    <h2>Ejemplos de expresiones algebraicas</h2>
    <div class="example">
        <p><code>3x + 7</code></p>
        <ul>
            <li><code>3x</code> es un término donde 3 es el coeficiente y x es la variable.</li>
            <li><code>+ 7</code> es una constante.</li>
        </ul>
    </div>

    <div class="example">
        <p><code>5y² – 4y + 6</code></p>
        <ul>
            <li><code>5y²</code>: 5 es el coeficiente y <code>y²</code> indica que la variable y está elevada al cuadrado.</li>
            <li><code>– 4y</code>: -4 es el coeficiente de la variable y.</li>
            <li><code>+ 6</code> es la constante.</li>
        </ul>
    </div>

    <div class="example">
        <p><code>2a + 3b – 4c</code></p>
        <ul>
            <li>2a, 3b y -4c son términos donde a, b y c son las variables y 2, 3 y -4 son los coeficientes.</li>
        </ul>
    </div>

    <div class="example">
        <p><code>x³ – 3x² + 2x – 1</code></p>
        <ul>
            <li>Las x están elevadas a distintas potencias: <code>x³</code> al cubo, <code>x²</code> al cuadrado.</li>
        </ul>
    </div>

    <h2>Representación de multiplicación en álgebra</h2>
    <p>En álgebra, la multiplicación entre un número y una variable a menudo se escribe sin el signo de multiplicar. Por ejemplo, <code>5x</code> significa 5 por x. Otros ejemplos:</p>
    <ul>
        <li><code>xy</code>: multiplicación entre variables x e y.</li>
        <li><code>3xy</code>: multiplicación de 3 por las variables x e y.</li>
    </ul>

    <h2>Cómo resolver una expresión algebraica</h2>
    <p>Para encontrar el valor numérico de una expresión, se siguen dos pasos:</p>
    <ol>
        <li><strong>Sustitución:</strong> reemplazar las variables con los valores dados. Ejemplo: en <code>2x + 5</code>, si <code>x = 3</code>, la expresión se convierte en <code>2(3) + 5</code>.</li>
        <li><strong>Realización de operaciones:</strong> seguir el orden de jerarquía:
            <ul>
                <li>Paréntesis/Corchetes</li>
                <li>Exponentes/Órdenes</li>
                <li>Multiplicación y División (izquierda a derecha)</li>
                <li>Suma y Resta (izquierda a derecha)</li>
            </ul>
        </li>
    </ol>
    <p>Ejemplo de cálculo:</p>
    <pre>
2(3) + 5 = 6 + 5 = 11
    </pre>

    <h2>Importancia de aprender expresiones algebraicas</h2>
    <p>Comprender las expresiones algebraicas permite a los estudiantes:</p>
    <ul>
        <li>Resolver problemas matemáticos y entender relaciones entre cantidades.</li>
        <li>Avanzar hacia temas más complejos como ecuaciones y funciones.</li>
        <li>Aplicar el conocimiento en estudios universitarios relacionados con matemáticas, ciencias e ingeniería.</li>
    </ul>
</body>` 
      },

      productos: { 
        titulo: "Productos Notables", 
        texto: `<h1>Productos Notables</h1>

    <p>Los productos notables son expresiones algebraicas que resultan de aplicar ciertas fórmulas específicas para multiplicar polinomios. Estas fórmulas permiten simplificar cálculos y evitar la multiplicación término a término. Son muy útiles en álgebra porque facilitan la resolución de ejercicios de factorización, simplificación y desarrollo de polinomios.</p>

    <h2>Importancia de los Productos Notables</h2>

    <p>El conocimiento y uso de los productos notables es fundamental en matemáticas porque:</p>
    <ul>
        <li>Permiten simplificar multiplicaciones de polinomios complejos de forma rápida.</li>
        <li>Ayudan en la factorización de expresiones algebraicas.</li>
        <li>Facilitan la resolución de ecuaciones cuadráticas y otras operaciones algebraicas.</li>
        <li>Son la base para muchos métodos en álgebra y cálculo.</li>
    </ul>

    <h2>Principales Tipos de Productos Notables</h2>

    <h3>1. Cuadrado de un binomio</h3>
    <p>El cuadrado de un binomio se obtiene aplicando la fórmula:</p>
    <p><code>(a + b)² = a² + 2ab + b²</code></p>
    <p>y también:</p>
    <p><code>(a - b)² = a² - 2ab + b²</code></p>
    <p>Esto significa que al elevar un binomio al cuadrado, el resultado es la suma del cuadrado del primer término, el doble producto de ambos términos y el cuadrado del segundo término.</p>

    <h3>2. Producto de binomios conjugados</h3>
    <p>Cuando se multiplican dos binomios que son conjugados, se aplica la fórmula:</p>
    <p><code>(a + b)(a - b) = a² - b²</code></p>
    <p>Esto se conoce como diferencia de cuadrados, y es útil porque transforma el producto en una simple resta de cuadrados, eliminando los términos cruzados.</p>

    <h3>3. Cubo de un binomio</h3>
    <p>El cubo de un binomio se desarrolla mediante:</p>
    <p><code>(a + b)³ = a³ + 3a²b + 3ab² + b³</code></p>
    <p>y también:</p>
    <p><code>(a - b)³ = a³ - 3a²b + 3ab² - b³</code></p>
    <p>Esta fórmula permite expandir rápidamente un binomio al cubo sin multiplicarlo repetidamente.</p>

    <h3>4. Producto de binomios con un término común</h3>
    <p>Cuando dos binomios comparten un término, se puede aplicar la fórmula:</p>
    <p><code>(a + b)(a + c) = a² + a(b + c) + bc</code></p>
    <p>Esta fórmula simplifica la expansión de binomios que tienen un término en común, evitando multiplicaciones extensas.</p>

    <h2>Conclusión</h2>
    <p>Los productos notables son herramientas algebraicas esenciales que permiten simplificar cálculos, factorizar expresiones y resolver ecuaciones de manera eficiente. Dominar estas fórmulas mejora significativamente la rapidez y precisión al trabajar con polinomios en matemáticas.</p>` 
      },

      factorizacion: { 
        titulo: "Factorizacion", 
        texto: `<p>La factorización es un proceso algebraico que consiste en expresar un polinomio como el producto de dos o más factores. Es una técnica fundamental en matemáticas porque permite simplificar expresiones, resolver ecuaciones y analizar funciones de manera más eficiente.</p>

    <h2>Importancia de la Factorización</h2>

    <p>La factorización es esencial porque:</p>
    <ul>
        <li>Permite simplificar fracciones algebraicas.</li>
        <li>Facilita la resolución de ecuaciones polinómicas.</li>
        <li>Ayuda a identificar raíces de polinomios.</li>
        <li>Es clave en el estudio de funciones y gráficos algebraicos.</li>
    </ul>

    <h2>Métodos Comunes de Factorización</h2>

    <h3>1. Factor común</h3>
    <p>Se busca el término o expresión que sea común a todos los términos del polinomio y se extrae como factor:</p>
    <p><code>ax + ay = a(x + y)</code></p>

    <h3>2. Factorización por agrupación</h3>
    <p>Se agrupan términos de manera estratégica para factorizar cada grupo y luego extraer un factor común:</p>
    <p><code>ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y)</code></p>

    <h3>3. Diferencia de cuadrados</h3>
    <p>Se aplica cuando un polinomio es la resta de dos cuadrados perfectos:</p>
    <p><code>a² - b² = (a - b)(a + b)</code></p>

    <h3>4. Trinomio cuadrado perfecto</h3>
    <p>Se reconoce un trinomio que es el cuadrado de un binomio:</p>
    <p><code>a² + 2ab + b² = (a + b)²</code></p>
    <p><code>a² - 2ab + b² = (a - b)²</code></p>

    <h3>5. Trinomio de la forma x² + bx + c</h3>
    <p>Se factoriza buscando dos números que multiplicados den <code>c</code> y sumados den <code>b</code>:</p>
    <p><code>x² + 5x + 6 = (x + 2)(x + 3)</code></p>

    <h3>6. Suma y diferencia de cubos</h3>
    <p>Se aplican fórmulas específicas para cubos perfectos:</p>
    <p><code>a³ + b³ = (a + b)(a² - ab + b²)</code></p>
    <p><code>a³ - b³ = (a - b)(a² + ab + b²)</code></p>

    <h2>Conclusión</h2>
    <p>La factorización permite descomponer polinomios en productos más simples, facilitando la resolución de ecuaciones y la simplificación de expresiones algebraicas. Dominar estos métodos es clave para avanzar en álgebra y cálculo.</p>` 
      }
    }
  },

  u3: {
    nombre: "Unidad 3. Ecuaciones e Inecuaciones",
    temas: {
      ecuaciones: { 
        titulo: "Ecuaciones de Primer Grado", 
        texto: ` <p>Las ecuaciones de primer grado son aquellas ecuaciones algebraicas en las que la variable aparece con exponente 1. Su forma general es:</p>
    <p><code>ax + b = 0</code>, donde <code>a</code> y <code>b</code> son números reales y <code>a ≠ 0</code>.</p>

    <h2>Importancia de las Ecuaciones de Primer Grado</h2>

    <p>Las ecuaciones de primer grado son fundamentales porque:</p>
    <ul>
        <li>Son la base para el estudio de ecuaciones más complejas.</li>
        <li>Permiten modelar situaciones cotidianas y problemas matemáticos.</li>
        <li>Son esenciales para el desarrollo del pensamiento lógico y algebraico.</li>
    </ul>

    <h2>Métodos de Resolución</h2>

    <h3>1. Aislar la variable</h3>
    <p>Consiste en despejar la variable <code>x</code> moviendo los términos constantes al otro lado de la ecuación:</p>
    <p><code>ax + b = 0 → ax = -b → x = -b / a</code></p>

    <h3>2. Verificación de la solución</h3>
    <p>Después de hallar <code>x</code>, se sustituye en la ecuación original para confirmar que satisface la igualdad.</p>

    <h3>3. Ecuaciones con paréntesis o fracciones</h3>
    <p>Primero se eliminan paréntesis usando la propiedad distributiva o se multiplican ambos lados por el denominador común en caso de fracciones, para reducirla a la forma <code>ax + b = 0</code>.</p>

    <h2>Ejemplo de Resolución</h2>
    <p>Resolver la ecuación:</p>
    <p><code>3x + 5 = 0</code></p>
    <p>Se despeja <code>x</code>:</p>
    <p><code>3x = -5 → x = -5/3</code></p>

    <h2>Conclusión</h2>
    <p>Las ecuaciones de primer grado son la piedra angular del álgebra, ya que permiten resolver problemas matemáticos simples y sirven como base para ecuaciones más avanzadas. Comprender su resolución desarrolla habilidades de razonamiento lógico y algebraico.</p>` 
      },

      inecuaciones: { 
        titulo: "Inecuaciones", 
        texto: `<p>Las inecuaciones son expresiones algebraicas en las que se establece una relación de desigualdad entre dos cantidades. A diferencia de las ecuaciones, en las inecuaciones el objetivo es encontrar todos los valores de la variable que satisfacen la desigualdad.</p>

    <h2>Tipos de Inecuaciones</h2>

    <ul>
        <li><strong>Inecuaciones de primer grado:</strong> La variable tiene exponente 1, por ejemplo: <code>2x + 3 > 7</code>.</li>
        <li><strong>Inecuaciones de segundo grado:</strong> La variable tiene exponente 2, por ejemplo: <code>x² - 5x + 6 ≤ 0</code>.</li>
        <li><strong>Inecuaciones con valor absoluto:</strong> Involucran expresiones absolutas, por ejemplo: <code>|x - 2| < 5</code>.</li>
    </ul>

    <h2>Importancia de las Inecuaciones</h2>

    <p>Las inecuaciones son importantes porque:</p>
    <ul>
        <li>Permiten modelar problemas de la vida real donde no hay igualdad estricta, como límites de presupuesto o restricciones de tiempo.</li>
        <li>Desarrollan habilidades de razonamiento lógico y algebraico.</li>
        <li>Sirven como base para estudios de funciones y análisis de gráficas.</li>
    </ul>

    <h2>Métodos de Resolución</h2>

    <h3>1. Aislar la variable</h3>
    <p>Se aplican operaciones algebraicas similares a las ecuaciones, teniendo en cuenta que al multiplicar o dividir por un número negativo se invierte la desigualdad:</p>
    <p><code>-2x > 6 → x < -3</code></p>

    <h3>2. Representación en la recta numérica</h3>
    <p>Después de resolver la inecuación, se puede representar el conjunto solución en la recta numérica para visualizar los valores posibles de la variable.</p>

    <h3>3. Sistemas de inecuaciones</h3>
    <p>Cuando hay varias inecuaciones relacionadas, se busca la intersección de los conjuntos solución para encontrar los valores que satisfacen todas las condiciones.</p>

    <h2>Ejemplo de Resolución</h2>
    <p>Resolver la inecuación:</p>
    <p><code>3x - 5 ≤ 7</code></p>
    <p>Se despeja <code>x</code>:</p>
    <p><code>3x ≤ 12 → x ≤ 4</code></p>
    <p>El conjunto solución es <code>{x | x ≤ 4}</code> o representado en la recta numérica como todos los valores menores o iguales a 4.</p>

    <h2>Conclusión</h2>
    <p>Las inecuaciones son herramientas fundamentales en álgebra y en la resolución de problemas prácticos. Entender cómo resolverlas y representarlas gráficamente permite manejar situaciones con restricciones y condiciones variadas de manera eficiente.</p>` 
      },

      sistemas: { 
        titulo: "Sistemas de Ecuaciones", 
        texto: `<p>Un sistema de ecuaciones es un conjunto de dos o más ecuaciones con varias incógnitas que deben satisfacerse simultáneamente. En álgebra, el objetivo es encontrar los valores de las variables que cumplen todas las ecuaciones del sistema.</p>

    <h2>Importancia de los Sistemas de Ecuaciones</h2>

    <p>Los sistemas de ecuaciones son fundamentales porque:</p>
    <ul>
        <li>Permiten resolver problemas con varias incógnitas relacionadas.</li>
        <li>Se utilizan en aplicaciones de física, economía, ingeniería y ciencias sociales.</li>
        <li>Ayudan a desarrollar el razonamiento lógico y algebraico avanzado.</li>
    </ul>

    <h2>Tipos de Sistemas de Ecuaciones</h2>

    <ul>
        <li><strong>Sistemas de dos ecuaciones con dos incógnitas:</strong> Por ejemplo: 
            <code>2x + y = 5</code> y <code>x - y = 1</code>.</li>
        <li><strong>Sistemas de tres ecuaciones con tres incógnitas:</strong> Por ejemplo:
            <code>x + y + z = 6</code>, <code>2x - y + z = 3</code>, <code>x + 2y - z = 4</code>.</li>
        <li><strong>Sistemas lineales y no lineales:</strong> Los lineales tienen variables con exponente 1; los no lineales pueden incluir cuadrados, productos de variables o funciones más complejas.</li>
    </ul>

    <h2>Métodos de Resolución</h2>

    <h3>1. Método de sustitución</h3>
    <p>Se despeja una variable en una ecuación y se sustituye en la otra para reducir el sistema a una sola ecuación:</p>
    <p>Ejemplo: <code>x - y = 1 → x = y + 1</code> y sustituir en <code>2x + y = 5</code> → <code>2(y+1) + y = 5 → 3y + 2 = 5 → y = 1 → x = 2</code></p>

    <h3>2. Método de igualación</h3>
    <p>Se despeja la misma variable en ambas ecuaciones y se igualan para obtener la otra variable:</p>
    <p>Ejemplo: <code>2x + y = 5 → y = 5 - 2x</code> y <code>x - y = 1 → y = x - 1</code> → <code>5 - 2x = x - 1 → 3x = 6 → x = 2 → y = 1</code></p>

    <h3>3. Método de reducción o suma y resta</h3>
    <p>Se suman o restan las ecuaciones multiplicadas por coeficientes adecuados para eliminar una variable y resolver el sistema:</p>
    <p>Ejemplo: <code>2x + y = 5</code> y <code>x - y = 1</code> → sumar <code>2*(x - y = 1) → 2x - 2y = 2</code> y <code>2x + y = 5</code> → restar → <code>3y = 3 → y = 1 → x = 2</code></p>

    <h2>Conclusión</h2>
    <p>Los sistemas de ecuaciones permiten encontrar soluciones simultáneas para varias incógnitas y son herramientas esenciales en álgebra. Dominar los diferentes métodos de resolución facilita el análisis de problemas complejos en matemáticas y ciencias aplicadas.</p>` 
      }
    }
  }
};

// Estado actual
let modoActual = "temas";

// Mostrar unidades según el menú superior
function mostrarUnidades(modo) {
  modoActual = modo;
  sideMenu.innerHTML = `<h3>${modo.charAt(0).toUpperCase() + modo.slice(1)}</h3><ul>` +
    Object.entries(unidades)
      .map(([id, u]) => `<li data-unidad="${id}">${u.nombre}</li>`)
      .join("") +
    `</ul>`;

  contenido.innerHTML = `<h2>${modo.toUpperCase()}</h2><p>Selecciona una unidad para continuar.</p>`;

  document.querySelectorAll("nav.side li").forEach(li => {
    li.addEventListener("click", () => mostrarTemas(li.dataset.unidad));
  });
}

// Mostrar temas al seleccionar una unidad
function mostrarTemas(idUnidad) {
  const unidad = unidades[idUnidad];
  sideMenu.innerHTML = `<h3>${unidad.nombre}</h3><ul>` +
    Object.entries(unidad.temas)
      .map(([id, t]) => `<li data-tema="${id}" data-unidad="${idUnidad}">${t.titulo}</li>`)
      .join("") +
    `</ul>`;

  contenido.innerHTML = `<h2>${unidad.nombre}</h2><p>Selecciona un tema.</p>`;

  document.querySelectorAll("nav.side li").forEach(li => {
    li.addEventListener("click", () => mostrarContenido(li.dataset.unidad, li.dataset.tema));
  });
}

// Mostrar contenido según el modo
function mostrarContenido(idUnidad, idTema) {
  const tema = unidades[idUnidad].temas[idTema];

  if (modoActual === "temas") {
    contenido.innerHTML = `<h2>${tema.titulo}</h2><p>${tema.texto}</p>`;

  } else if (modoActual === "videos") {
    contenido.innerHTML = `<h2>Videotutorial: ${tema.titulo}</h2><div class="video-box"><div class="video-placeholder">Video disponible próximamente</div></div><p>${tema.texto}</p>`;

  }else if (modoActual === "guias") {
    // Variable para el botón de descarga
    let extraBoton = "";

    // Definimos las rutas de las guías dependiendo de la unidad y el tema
    const rutasGuias = {
        u1: {
            reales: "guias/u1_reales.pdf",
            operaciones: "guias/u1_operaciones.pdf",
            jerarquia: "guias/u1_jerarquia.pdf"
        },
        u2: {
            expresiones: "guias/u2_expresiones.pdf",
            productos: "guias/u2_productos.pdf",
            factorizacion: "guias/u2_factorizacion.pdf"
        },
        u3: {
            ecuaciones: "guias/u3_ecuaciones.pdf",
            inecuaciones: "guias/u3_inecuaciones.pdf",
            sistemas: "guias/u3_sistemas.pdf"
        }
    };

    // Verificamos si la unidad y tema son válidos
    if (rutasGuias[idUnidad] && rutasGuias[idUnidad][idTema]) {
        extraBoton = `<br><a href="${rutasGuias[idUnidad][idTema]}" download class="boton-guinda">Descargar guía</a>`;
    }

    // Aseguramos que el contenido se coloque solo en el área principal (contenido), no el nav lateral
    const contenidoPrincipal = document.getElementById('contenido'); // Asegúrate de que 'contenido' es el área correcta para el contenido principal
    if (contenidoPrincipal) {
        contenidoPrincipal.innerHTML = `
            <h2>Guía de estudio: ${tema.titulo}</h2>
            <p>${extraBoton ? "Material descargable en formato PDF." : "Material descargable próximamente."}</p>
            ${extraBoton}
        `;
    
    
    } else {
        // Si no hay guía, mostrar un mensaje de "próximamente"
        let contenido = document.getElementById('contenido');
        contenido.innerHTML = `
            <h2>Guía de estudio: ${tema.titulo}</h2>
            <p>Material descargable próximamente.</p>
        `;
    }

  } else if (modoActual === "pruebas") {

    let extraBoton = "";

    if (idUnidad === "u1" && idTema === "reales") {
      extraBoton = `<br><a href="Prueba1.html" class="boton-guinda">Ir a la prueba</a>`;
    } else if (idUnidad === "u1" && idTema === "operaciones") {
      extraBoton = `<br><a href="pruebaob.html" class="boton-guinda">Ir a la prueba</a>`;
    } else if (idUnidad === "u1" && idTema === "jerarquia") {
      extraBoton = `<br><a href="pruebajo.html" class="boton-guinda">Ir a la prueba</a>`;
    } else if (idUnidad === "u2" && idTema === "expresiones") {
      extraBoton = `<br><a href="pruebaea.html" class="boton-guinda">Ir a la prueba</a>`;
    } else if (idUnidad === "u2" && idTema === "productos") {
      extraBoton = `<br><a href="pruebapn.html" class="boton-guinda">Ir a la prueba</a>`;
    } else if (idUnidad === "u2" && idTema === "factorizacion") {
      extraBoton = `<br><a href="pruebaf.html" class="boton-guinda">Ir a la prueba</a>`;
    } else if (idUnidad === "u3" && idTema === "ecuaciones") {
      extraBoton = `<br><a href="pruebaepg.html" class="boton-guinda">Ir a la prueba</a>`;
    } else if (idUnidad === "u3" && idTema === "inecuaciones") {
      extraBoton = `<br><a href="pruebainec.html" class="boton-guinda">Ir a la prueba</a>`;
    } else if (idUnidad === "u3" && idTema === "sistemas") {
      extraBoton = `<br><a href="pruebase.html" class="boton-guinda">Ir a la prueba</a>`;
    }

    contenido.innerHTML = `
      <h2>Prueba: ${tema.titulo}</h2>
      <p>Aquí irá el formulario de evaluación.</p>
      ${extraBoton}
    `;

  }else if (modoActual === "apoyos") {
    // Variable para el botón de descarga
    let extraBoton = "";

    // Definimos las rutas de las guías dependiendo de la unidad y el tema
    const rutasGuias = {
        u1: {
            reales: "guias/u1_reales.pdf",
            operaciones: "guias/u1_operaciones.pdf",
            jerarquia: "guias/u1_jerarquia.pdf"
        },
        u2: {
            expresiones: "guias/u2_expresiones.pdf",
            productos: "guias/u2_productos.pdf",
            factorizacion: "guias/u2_factorizacion.pdf"
        },
        u3: {
            ecuaciones: "guias/u3_ecuaciones.pdf",
            inecuaciones: "guias/u3_inecuaciones.pdf",
            sistemas: "guias/u3_sistemas.pdf"
        }
    };

    // Verificamos si la unidad y tema son válidos para descargar la guía
    if (rutasGuias[idUnidad] && rutasGuias[idUnidad][idTema]) {
        extraBoton = `<br><a href="${rutasGuias[idUnidad][idTema]}" download class="boton-guinda">Descargar guía</a>`;
    }

    // Actualizamos el contenido
    contenido.innerHTML = `
        <h2>Apoyo extra: ${tema.titulo}</h2>
        <p>${extraBoton ? "Recursos descargables en formato PDF." : "Recursos adicionales próximamente."}</p>
        ${extraBoton}
    `;
  }
}

// Manejar clics en el menú superior
document.querySelectorAll("nav.top a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const seccion = link.textContent.trim().toLowerCase();
    mostrarUnidades(seccion);
  });
});

