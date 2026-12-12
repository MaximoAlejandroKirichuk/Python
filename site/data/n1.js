window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  "id": "n1",
  "number": 1,
  "title": "Fundamentos y Paradigmas",
  "source": "Clase 1",
  "sections": [
    {
      "id": "n1-c",
      "number": "A",
      "title": "Sub-rama Conceptual",
      "topics": [
        {
          "id": "n1-c1",
          "code": "C1",
          "title": "Características del lenguaje",
          "summary": "Python, creado por Guido van Rossum a principios de los años 90, es un lenguaje de alto nivel con sintaxis limpia y legible. La cátedra lo caracteriza como <strong>semi-interpretado</strong>, de <strong>tipado dinámico</strong>, <strong>fuertemente tipado</strong>, multiplataforma y orientado a objetos (aunque admite también programación imperativa y funcional).",
          "keyPoints": [
            {
              "term": "Tipado dinámico",
              "text": "No se declara el tipo de una variable: se determina en tiempo de ejecución según el valor asignado, y puede cambiar si luego se le asigna un valor de otro tipo."
            },
            {
              "term": "Fuertemente tipado",
              "text": "No se puede tratar un dato como si fuera de otro tipo: hay que convertirlo explícitamente (<code>str()</code>, <code>int()</code>). Por ejemplo, <code>\"10\" + 5</code> lanza <code>TypeError</code> en lugar de convertir en silencio."
            },
            {
              "term": "Semi-interpretado",
              "text": "El código fuente <code>.py</code> se traduce primero a un código intermedio llamado <em>bytecode</em> (archivos <code>.pyc</code> dentro de <code>__pycache__</code>), que luego ejecuta la Máquina Virtual de Python (PVM). Toma rasgos de los lenguajes compilados y de los interpretados."
            },
            {
              "term": "Multiplataforma",
              "text": "El intérprete existe para Linux, Windows, Mac OS y otros sistemas; si no se usan librerías específicas de una plataforma, el mismo programa corre en todos ellos sin grandes cambios."
            },
            {
              "term": "Multiparadigma",
              "text": "Es orientado a objetos (los conceptos del problema se trasladan a clases y objetos), pero también permite programación imperativa, funcional y orientada a aspectos."
            },
            {
              "term": "Limitaciones",
              "text": "No es adecuado para programación de bajo nivel ni para aplicaciones donde el rendimiento sea crítico (tiempo real estricto, controladores de hardware), por la sobrecarga de su máquina virtual."
            }
          ],
          "example": {
            "title": "Tipado dinámico y fuerte en acción",
            "statement": "Indique qué imprime el siguiente fragmento, línea por línea, y en qué línea se produce un error.<pre><code>x = 10\nprint(type(x))\nx = \"diez\"\nprint(type(x))\nprint(\"10\" + str(5))\nprint(int(\"10\") + 5)\nprint(\"10\" + 5)</code></pre>",
            "steps": [
              "Líneas 1–4: <code>x</code> primero referencia un <code>int</code> y luego un <code>str</code>. No hay declaración de tipo y el cambio es válido: eso es <strong>tipado dinámico</strong>.",
              "Línea 5: se convierte explícitamente <code>5</code> a texto, así que <code>+</code> concatena: <code>105</code>.",
              "Línea 6: se convierte explícitamente <code>\"10\"</code> a entero, así que <code>+</code> suma: <code>15</code>.",
              "Línea 7: se mezclan <code>str</code> e <code>int</code> sin conversión. Python no adivina la intención y lanza <code>TypeError</code>: eso es <strong>tipado fuerte</strong>."
            ],
            "result": "Salida obtenida:<pre><code>&lt;class 'int'&gt;\n&lt;class 'str'&gt;\n105\n15\nTypeError: can only concatenate str (not \"int\") to str</code></pre>"
          },
          "examTip": "No confunda los dos ejes: <em>dinámico</em> responde a <strong>cuándo</strong> se determina el tipo (en ejecución), y <em>fuerte</em> a <strong>si se convierte solo</strong> (no lo hace). Python es dinámico <em>y</em> fuerte a la vez.",
          "sources": [
            "Clase 1.pdf",
            "Guia PY",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>dato = 3.5\ndato = [dato]\nprint(type(dato).__name__)</code></pre>",
              "options": [
                "<code>float</code>",
                "<code>list</code>",
                "<code>TypeError</code>",
                "<code>tuple</code>"
              ],
              "answer": 1,
              "explain": "Con tipado dinámico la variable no tiene tipo fijo: <code>dato</code> pasa a referenciar una lista que contiene el <code>3.5</code>, por lo que su tipo es <code>list</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>edad = \"20\"\nprint(edad * 2)</code></pre>",
              "options": [
                "<code>40</code>",
                "<code>TypeError</code>",
                "<code>2020</code>",
                "<code>20 20</code>"
              ],
              "answer": 2,
              "explain": "<code>edad</code> es un <code>str</code>. Multiplicar una cadena por un entero es una operación válida (repetición), así que no hay conversión a número: el resultado es <code>2020</code>."
            },
            {
              "q": "¿Qué ocurre al ejecutar este fragmento?<pre><code>total = 7\nprint(\"Total: \" + total)</code></pre>",
              "options": [
                "Imprime <code>Total: 7</code>",
                "Lanza <code>TypeError: can only concatenate str (not \"int\") to str</code>",
                "Imprime <code>Total: 7.0</code>",
                "Lanza <code>NameError</code>"
              ],
              "answer": 1,
              "explain": "Python es fuertemente tipado: no convierte implícitamente el entero a texto. Se corrige con <code>\"Total: \" + str(total)</code>."
            }
          ]
        },
        {
          "id": "n1-c2",
          "code": "C2",
          "title": "Entornos de desarrollo",
          "summary": "Un <strong>IDE</strong> (<em>Integrated Development Environment</em>) reúne en una sola aplicación las herramientas para desarrollar software: editor, construcción automática, depurador, autocompletado e intérprete. La cátedra distingue además un <strong>programa</strong> (tarea acotada, pocos archivos) de un <strong>proyecto</strong> (estructura mayor que agrupa programas, módulos, dependencias, pruebas y documentación).",
          "keyPoints": [
            {
              "term": "Componentes de un IDE",
              "text": "Editor de código fuente, herramientas de construcción automática, depurador (<em>debugger</em>) para seguir variables y flujo paso a paso, IntelliSense (autocompletado) y compilador/intérprete. Suele integrar control de versiones (Git) y gestión de entornos."
            },
            {
              "term": "IDEs para Python",
              "text": "Visual Studio, Visual Studio Code, IDLE, PyCharm, PyDev y Spyder; también entornos en línea como trinket.io o python.microbit.org."
            },
            {
              "term": "VS Code",
              "text": "Se configura instalando la extensión de Python desde el Marketplace; desde ahí se trabaja con intérpretes y entornos virtuales."
            },
            {
              "term": "Programa",
              "text": "Conjunto finito de instrucciones (uno o pocos archivos fuente) que resuelve una tarea específica y acotada. Es el <em>producto</em> de la construcción de software."
            },
            {
              "term": "Proyecto",
              "text": "Estructura organizativa que agrupa varios programas, módulos, paquetes, dependencias, configuración, recursos, pruebas y documentación para construir un sistema completo y mantenible. Involucra planificación, verificación del plan y control de calidad."
            },
            {
              "term": "Construcción de software",
              "text": "La cátedra la presenta en cuatro dimensiones: proceso, personal, proyecto y producto (programa). El producto atraviesa análisis y diseño, codificación, prueba y despliegue (A&amp;D, <em>coding</em>, <em>test</em>, <em>deploy</em>)."
            }
          ],
          "table": {
            "title": "Programa vs. Proyecto",
            "headers": [
              "Aspecto",
              "Programa",
              "Proyecto"
            ],
            "rows": [
              [
                "Alcance",
                "Una tarea específica y acotada",
                "Un sistema de software completo"
              ],
              [
                "Archivos",
                "Uno o pocos archivos fuente",
                "Varios programas, módulos, paquetes y recursos"
              ],
              [
                "Elementos extra",
                "Normalmente ninguno",
                "Dependencias, configuración, pruebas, documentación"
              ],
              [
                "Gestión",
                "Codificar y ejecutar",
                "Planificación, verificación del plan y control de calidad"
              ]
            ]
          },
          "example": {
            "title": "Del programa al proyecto",
            "statement": "En un archivo llamado <code>holamundo.py</code> se escribe el primer programa (ejemplo de la Clase 2). ¿Qué imprime y qué agregaría un proyecto?<pre><code>print(\"Hola mundo\")  # Comentario de línea\n\"\"\"Comentario multi-\nlínea\"\"\"</code></pre>",
            "steps": [
              "<code>#</code> inicia un comentario de línea; el texto entre triples comillas actúa como comentario multilínea (es una cadena que no se asigna ni se usa).",
              "Este archivo único es un <strong>programa</strong>: resuelve una tarea acotada y se ejecuta con <code>python3 holamundo.py</code>.",
              "Un <strong>proyecto</strong> organizaría además varios módulos, paquetes, pruebas automatizadas, archivos de configuración, dependencias externas y documentación, normalmente gestionados desde un IDE con control de versiones."
            ],
            "result": "Salida obtenida:<pre><code>Hola mundo</code></pre>"
          },
          "examTip": "Si piden diferenciar programa y proyecto, no alcanza con «tamaño»: mencione que el proyecto agrupa programas, dependencias, pruebas y documentación, y que exige planificación y control de calidad.",
          "sources": [
            "Clase 1.pdf",
            "Clase 2.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Cuál de estos elementos <strong>no</strong> forma parte de lo que la cátedra enumera como componentes típicos de un IDE?",
              "options": [
                "Depurador",
                "IntelliSense",
                "Motor de base de datos relacional",
                "Herramientas de construcción automática"
              ],
              "answer": 2,
              "explain": "Un IDE reúne editor, construcción automática, depurador, IntelliSense y compilador/intérprete. Un motor de base de datos es otro tipo de software."
            },
            {
              "q": "Un equipo organiza varios módulos, pruebas automatizadas, dependencias externas y documentación para construir un sistema mantenible. ¿Qué está construyendo?",
              "options": [
                "Un programa",
                "Un proyecto",
                "Un IDE",
                "Un intérprete"
              ],
              "answer": 1,
              "explain": "El proyecto es la estructura de mayor escala que agrupa programas, módulos, dependencias, pruebas y documentación. Un programa resuelve una tarea acotada."
            },
            {
              "q": "¿Qué imprime este programa?<pre><code>print(\"Hola mundo\")  # Comentario de línea\n\"\"\"Comentario multi-\nlínea\"\"\"</code></pre>",
              "options": [
                "<code>Hola mundo  # Comentario de línea</code>",
                "<code>Hola mundo</code>",
                "<code>Hola mundo</code> seguido del comentario multilínea",
                "Nada: da <code>SyntaxError</code>"
              ],
              "answer": 1,
              "explain": "El texto después de <code>#</code> es ignorado, y la cadena entre triples comillas no se imprime porque no se pasa a <code>print</code>. Solo se ve <code>Hola mundo</code>."
            }
          ]
        },
        {
          "id": "n1-c3",
          "code": "C3",
          "title": "Comparativa de paradigmas",
          "summary": "Un <strong>paradigma</strong> define las herramientas conceptuales para construir un programa y las formas válidas de combinarlas. El <strong>imperativo</strong> describe <em>cómo</em> se hace algo (instrucciones que cambian el estado); el <strong>declarativo</strong>, <em>qué</em> es el problema. Dentro de la práctica, el <strong>estructurado</strong> separa datos y funciones, mientras que la <strong>POO</strong> integra atributos y métodos en una misma entidad.",
          "keyPoints": [
            {
              "term": "Imperativo",
              "text": "Secuencia ordenada de instrucciones que manipulan un espacio de memoria; las instrucciones cambian el estado del programa. Basado en <em>cómo</em> se hace algo (como una receta de cocina). Ej.: Cobol, Pascal, C."
            },
            {
              "term": "Declarativo",
              "text": "Se describe el problema mediante condiciones o afirmaciones y la solución la obtienen mecanismos internos de control (inferencia). Basado en <em>qué</em> es algo. Incluye el funcional y el lógico. Ej.: Haskell, Prolog, SQL, HTML."
            },
            {
              "term": "Estructurado",
              "text": "Unidad fundamental: funciones o procedimientos y bloques de control. Los datos y las funciones están separados. Se apoya en el teorema de Böhm y Jacopini: secuencia, selección e iteración, sin saltos <code>goto</code>."
            },
            {
              "term": "Orientado a objetos",
              "text": "Unidad fundamental: clases y objetos. Combina datos (atributos) y procedimientos (métodos) en una entidad única con estado interno; los objetos se envían mensajes. Se apoya en encapsulamiento, herencia y polimorfismo."
            },
            {
              "term": "Ventajas y desventajas",
              "text": "Estructurado: lectura secuencial sencilla y menos esfuerzo de diseño, pero monobloque difícil de extender y reutilizar. POO: flexibilidad, reuso, mantenibilidad y extensibilidad, pero «pasos extra» en desarrollos simples y más memoria."
            },
            {
              "term": "Python y los paradigmas",
              "text": "El lenguaje no determina el paradigma: Python permite combinar ideas imperativas, estructuradas, orientadas a objetos y funcionales."
            }
          ],
          "table": {
            "title": "Paradigma estructurado vs. orientado a objetos",
            "headers": [
              "Criterio",
              "Estructurado",
              "Orientado a objetos"
            ],
            "rows": [
              [
                "Unidad fundamental",
                "Funciones / procedimientos",
                "Clases y objetos"
              ],
              [
                "Datos y comportamiento",
                "Separados",
                "Integrados (atributos + métodos)"
              ],
              [
                "Abstracción",
                "El procedimiento",
                "El objeto"
              ],
              [
                "Reutilización",
                "Compleja (monobloque)",
                "Herencia y polimorfismo"
              ]
            ]
          },
          "example": {
            "title": "Mismo problema, enfoque imperativo y más declarativo",
            "statement": "Contar cuántos números pares hay en una lista.<pre><code>numeros = [4, 7, 10, 3, 8]\n\n# Imperativo: se describe CÓMO, paso a paso, mutando un acumulador\npares = 0\nfor n in numeros:\n    if n % 2 == 0:\n        pares = pares + 1\nprint(\"Imperativo:\", pares)\n\n# Más declarativo: se describe QUÉ se quiere obtener\nprint(\"Declarativo:\", len([n for n in numeros if n % 2 == 0]))</code></pre>",
            "steps": [
              "La versión imperativa indica <em>cómo</em>: inicializa un acumulador, recorre la lista y cambia el estado (<code>pares = pares + 1</code>) en cada paso. Esa es una <strong>asignación destructiva</strong>.",
              "La segunda versión describe <em>qué</em> se quiere: la longitud de la colección de números pares. No hay acumulador visible ni orden explícito de pasos.",
              "Ambas producen el mismo resultado; la diferencia está en el modelo mental. Python admite los dos estilos porque es multiparadigma."
            ],
            "result": "Salida obtenida:<pre><code>Imperativo: 3\nDeclarativo: 3</code></pre>"
          },
          "examTip": "Diferencia clave para justificar: en el estructurado los datos viajan como parámetros hacia funciones separadas; en POO cada objeto guarda su propio estado y lo modifica a través de sus métodos.",
          "sources": [
            "Clase 1.pdf",
            "Guia PY",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "Una consulta SQL describe qué datos se quieren y el motor decide cómo buscarlos. ¿A qué paradigma corresponde?",
              "options": [
                "Imperativo",
                "Declarativo",
                "Estructurado",
                "Orientado a objetos"
              ],
              "answer": 1,
              "explain": "En el declarativo se describe el problema y la solución la obtienen mecanismos internos del motor. La cátedra cita SQL como ejemplo de declaratividad en la industria."
            },
            {
              "q": "¿Qué imprime? (observe el estado global que modifica la función)<pre><code>contador = 0\ndef sumar_uno():\n    global contador\n    contador = contador + 1\n    return contador\nprint(sumar_uno(), sumar_uno())</code></pre>",
              "options": [
                "<code>1 1</code>",
                "<code>1 2</code>",
                "<code>0 1</code>",
                "<code>2 2</code>"
              ],
              "answer": 1,
              "explain": "La función cambia una variable global: tiene <strong>efecto colateral</strong> y no hay transparencia referencial, porque la misma llamada devuelve valores distintos (1 y luego 2)."
            },
            {
              "q": "¿Cuál afirmación describe correctamente a la POO frente al estructurado?",
              "options": [
                "La POO separa los datos de las funciones que los manipulan",
                "La POO integra atributos y métodos en una misma entidad",
                "La POO prohíbe usar <code>if</code> y <code>for</code>",
                "El estructurado se basa en herencia y polimorfismo"
              ],
              "answer": 1,
              "explain": "En POO los datos (atributos) y el comportamiento (métodos) se encapsulan juntos en la clase; separar datos y funciones es propio del estructurado."
            }
          ]
        }
      ]
    },
    {
      "id": "n1-p",
      "number": "B",
      "title": "Sub-rama Práctica",
      "topics": [
        {
          "id": "n1-p1",
          "code": "P1",
          "title": "¿Por qué Python es semi-interpretado?",
          "summary": "Pregunta clásica de parcial: «¿Por qué decimos que Python es un lenguaje semi-interpretado y con tipado dinámico?». La respuesta debe nombrar las dos fases (compilación a <em>bytecode</em> y ejecución en la PVM) y definir el tipado dinámico, en prosa y en un máximo de 60 palabras por justificación.",
          "keyPoints": [
            {
              "term": "Fase 1: compilación",
              "text": "El intérprete traduce el código fuente <code>.py</code> a <em>bytecode</em>, un pseudocódigo máquina intermedio, y lo guarda en <code>.pyc</code> dentro de <code>__pycache__</code>."
            },
            {
              "term": "Fase 2: interpretación",
              "text": "La Máquina Virtual de Python (PVM) ejecuta ese <em>bytecode</em> instrucción por instrucción. En ejecuciones sucesivas se reutiliza el <code>.pyc</code> si el fuente no cambió."
            },
            {
              "term": "Por qué «semi»",
              "text": "Tiene rasgos de compilado (genera un código intermedio, como Java) y de interpretado (no produce código máquina nativo: lo ejecuta una máquina virtual)."
            },
            {
              "term": "Tipado dinámico",
              "text": "El tipo no se declara: se determina en ejecución según el valor asignado y puede cambiar. Es independiente de ser semi-interpretado."
            },
            {
              "term": "Formato de respuesta",
              "text": "Prosa con palabras propias, sin listas ni títulos, máximo 60 palabras por justificación (regla de los parciales)."
            }
          ],
          "example": {
            "title": "Ejercicio tipo parcial (10 puntos)",
            "statement": "¿Por qué decimos que Python es un lenguaje semi-interpretado y con tipado dinámico? Responda en prosa, máximo 60 palabras, y muestre evidencia con un programa de dos archivos:<pre><code># modulo.py\ndef saludar(nombre):\n    return \"Hola, \" + nombre\n\n# main.py\nimport modulo\nprint(modulo.saludar(\"Python\"))</code></pre>",
            "steps": [
              "Al ejecutar <code>main.py</code>, el <code>import</code> compila <code>modulo.py</code> a <em>bytecode</em> y lo guarda en <code>__pycache__</code>. El número <code>314</code> indica la versión del intérprete (3.14) y cambia según la instalación.<pre><code>$ ls\nmain.py  modulo.py\n$ python3 main.py\nHola, Python\n$ ls __pycache__\nmodulo.cpython-314.pyc</code></pre>",
              "El script que se ejecuta directamente también se compila a <em>bytecode</em>, pero solo en memoria; el <code>.pyc</code> en disco se guarda para los módulos importados. (Si la variable de entorno <code>PYTHONDONTWRITEBYTECODE</code> está activa, no se escriben <code>.pyc</code>.)",
              "<strong>Respuesta modelo (54 palabras):</strong> Python es semi-interpretado porque ejecuta en dos fases: primero compila el código fuente a un código intermedio llamado bytecode, guardado en archivos .pyc, y luego la máquina virtual de Python lo interpreta instrucción por instrucción. Tiene tipado dinámico porque las variables no declaran tipo: este se determina en ejecución y puede cambiar al reasignarlas."
            ],
            "result": "La justificación nombra ambas fases (bytecode + PVM) y define el tipado dinámico sin confundirlo con el tipado fuerte."
          },
          "examTip": "Error frecuente: decir que Python «compila a código máquina» o que es «solo interpretado». La palabra clave que el corrector busca es <strong>bytecode</strong> (y, si entra en el límite, PVM y <code>.pyc</code>).",
          "sources": [
            "Clase 1.pdf",
            "Guia PY",
            "Python Parcial1",
            "Parcial+1+Programacion+en+python(1).pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué está mal en esta justificación de un alumno? <em>«Python es semi-interpretado porque su código fuente se compila directamente a código máquina nativo, igual que C.»</em>",
              "options": [
                "Nada, es correcta",
                "Python compila a <em>bytecode</em> intermedio que ejecuta la PVM, no a código máquina nativo",
                "Python no compila nada: interpreta línea por línea el <code>.py</code>",
                "El error es mencionar a C; debería mencionar a Java"
              ],
              "answer": 1,
              "explain": "La fase de compilación de Python produce <em>bytecode</em> (<code>.pyc</code>), un código intermedio que luego interpreta la máquina virtual. Compilar a código máquina nativo es lo propio de C."
            },
            {
              "q": "¿Qué imprime? ¿Qué característica demuestra?<pre><code>x = 5\nprint(type(x).__name__)\nx = \"cinco\"\nprint(type(x).__name__)</code></pre>",
              "options": [
                "<code>int<br>str</code> (tipado dinámico)",
                "<code>int</code> y luego <code>TypeError</code> (tipado fuerte)",
                "<code>int<br>int</code> (tipado estático)",
                "<code>str<br>str</code> (semi-interpretado)"
              ],
              "answer": 0,
              "explain": "La misma variable referencia primero un entero y luego una cadena sin declarar tipos: el tipo se resuelve en ejecución. Eso es tipado dinámico."
            },
            {
              "q": "Se ejecuta <code>python3 main.py</code>, donde <code>main.py</code> hace <code>import modulo</code>. ¿Qué archivo aparece en <code>__pycache__</code>?",
              "options": [
                "<code>main.cpython-314.pyc</code> únicamente",
                "<code>modulo.cpython-314.pyc</code>",
                "<code>modulo.exe</code>",
                "Ninguno: Python no genera archivos intermedios"
              ],
              "answer": 1,
              "explain": "El <em>bytecode</em> de los módulos importados se guarda en <code>__pycache__</code> (comprobado al ejecutar con Python 3.14). El script principal se compila en memoria y no deja <code>.pyc</code>."
            }
          ]
        },
        {
          "id": "n1-p2",
          "code": "P2",
          "title": "Estructurado vs. POO (cuadro)",
          "summary": "Consigna de parcial: «Indique tres diferencias sustanciales al momento de diseñar un programa utilizando el paradigma estructurado y paradigma orientado a objetos». Conviene responder con un cuadro de tres filas y respaldarlo con el mismo problema resuelto en ambos estilos.",
          "keyPoints": [
            {
              "term": "Diferencia 1: organización",
              "text": "Estructurado: datos y funciones separados; los datos se pasan como parámetros. POO: atributos y métodos encapsulados en una clase."
            },
            {
              "term": "Diferencia 2: unidad de diseño",
              "text": "Estructurado: se descompone el problema en procedimientos paso a paso. POO: se modelan entidades del dominio (objetos) que interactúan enviándose mensajes."
            },
            {
              "term": "Diferencia 3: reutilización y extensión",
              "text": "Estructurado: monobloque, agregar funcionalidad sin daño colateral es complejo. POO: herencia y polimorfismo permiten extender sin tocar lo existente."
            },
            {
              "term": "Estado",
              "text": "En el estructurado el estado vive en variables globales o estructuras que circulan entre funciones; en POO cada objeto conserva su propio estado."
            },
            {
              "term": "Formato",
              "text": "El cuadro puede acompañarse de una justificación en prosa de hasta 60 palabras."
            }
          ],
          "table": {
            "title": "Tres diferencias sustanciales (respuesta modelo)",
            "headers": [
              "Criterio",
              "Paradigma estructurado",
              "Paradigma orientado a objetos"
            ],
            "rows": [
              [
                "Organización de datos y comportamiento",
                "Separados: funciones que reciben los datos por parámetro",
                "Integrados: la clase reúne atributos y métodos"
              ],
              [
                "Unidad de diseño / abstracción",
                "El procedimiento (descomposición en pasos)",
                "El objeto (modelo de entidades del dominio)"
              ],
              [
                "Reutilización y extensión",
                "Compleja: monobloque, riesgo de daño colateral",
                "Herencia y polimorfismo: se extiende sin modificar lo existente"
              ]
            ]
          },
          "example": {
            "title": "Ejercicio tipo parcial: el mismo personaje en ambos paradigmas",
            "statement": "Implemente «un personaje recibe un ataque y queda fuera de combate si su vida llega a 0» en estilo estructurado y en POO (agregando un <code>Soldado</code> que ataca). Todo lo que se imprime empieza con las iniciales entre corchetes, como en los parciales (ejemplo: <code>[JP]</code>).<pre><code># Versión estructurada: datos y funciones separados\ndef crear_personaje(nombre, vida):\n    return {\"nombre\": nombre, \"vida\": vida}\n\ndef recibir_ataque(personaje, cantidad):\n    personaje[\"vida\"] = personaje[\"vida\"] - cantidad\n    if personaje[\"vida\"] &lt;= 0:\n        personaje[\"vida\"] = 0\n        print(\"[JP]\", personaje[\"nombre\"], \"quedó fuera de combate\")\n\np = crear_personaje(\"Ana\", 15)\nrecibir_ataque(p, 20)\nprint(\"[JP]\", p)\n\n# Versión POO: atributos y métodos integrados en la clase\nclass Personaje:\n    def __init__(self, nombre, vida):\n        self.nombre = nombre\n        self.vida = vida\n\n    def recibir_ataque(self, cantidad):\n        self.vida = self.vida - cantidad\n        if self.vida &lt;= 0:\n            self.vida = 0\n            print(\"[JP]\", self.nombre, \"quedó fuera de combate\")\n\nclass Soldado(Personaje):\n    def __init__(self, nombre, vida, ataque):\n        super().__init__(nombre, vida)\n        self.ataque = ataque\n\n    def atacar(self, otro):\n        print(\"[JP]\", self.nombre, \"ataca a\", otro.nombre)\n        otro.recibir_ataque(self.ataque)\n\ns = Soldado(\"Aquiles\", 30, 18)\nc = Personaje(\"Héctor\", 15)\ns.atacar(c)\nprint(\"[JP]\", c.nombre, c.vida)</code></pre>",
            "steps": [
              "Estructurado: el personaje es un diccionario y <code>recibir_ataque(personaje, cantidad)</code> es una función aparte que recibe los datos por parámetro.",
              "POO: <code>Personaje</code> encapsula <code>nombre</code> y <code>vida</code> junto con el método que los modifica; cada objeto guarda su estado.",
              "<code>Soldado</code> hereda de <code>Personaje</code> y solo agrega <code>ataque</code> y <code>atacar</code>: se extiende sin reescribir lo existente (diferencia 3 del cuadro).",
              "<strong>Justificación (46 palabras):</strong> En el estructurado los datos y las funciones están separados y el diccionario viaja como parámetro. En POO la clase integra atributos y métodos, cada objeto conserva su estado, y la herencia permitió crear Soldado reutilizando Personaje sin modificarlo, algo más costoso en un diseño monobloque."
            ],
            "result": "Salida obtenida:<pre><code>[JP] Ana quedó fuera de combate\n[JP] {'nombre': 'Ana', 'vida': 0}\n[JP] Aquiles ataca a Héctor\n[JP] Héctor quedó fuera de combate\n[JP] Héctor 0</code></pre>"
          },
          "examTip": "Las tres diferencias deben ser <em>sustanciales</em> y de diseño: «usa la palabra <code>class</code>» no suma. Apunte a separación vs. integración, procedimiento vs. objeto, y extensibilidad (herencia/polimorfismo).",
          "sources": [
            "Clase 1.pdf",
            "Guia PY",
            "Python Parcial1",
            "Parcial 1 Programacion en python(1).docx"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime? (versión estructurada)<pre><code>def curar(personaje, cantidad):\n    personaje[\"vida\"] += cantidad\n\np = {\"nombre\": \"Ana\", \"vida\": 10}\ncurar(p, 5)\ncurar(p, 5)\nprint(p[\"vida\"])</code></pre>",
              "options": [
                "<code>10</code>",
                "<code>15</code>",
                "<code>20</code>",
                "<code>TypeError</code>"
              ],
              "answer": 2,
              "explain": "El diccionario se pasa por referencia y la función lo modifica (efecto colateral): dos curaciones de 5 sobre 10 dan 20."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>class Personaje:\n    def __init__(self, vida):\n        self.vida = vida\n\n    def curar(cantidad):\n        self.vida += cantidad\n\np = Personaje(10)\np.curar(5)</code></pre>",
              "options": [
                "Falta <code>return</code> en <code>curar</code>",
                "Falta <code>self</code> como primer parámetro: <code>def curar(self, cantidad):</code>",
                "<code>vida</code> debería llamarse <code>_vida</code>",
                "No se puede usar <code>+=</code> en un atributo"
              ],
              "answer": 1,
              "explain": "Python pasa el objeto como primer argumento implícito, por eso falla con <code>TypeError: Personaje.curar() takes 1 positional argument but 2 were given</code>. Además, sin <code>self</code> el método no puede acceder al estado del objeto."
            },
            {
              "q": "¿Qué imprime? (versión POO)<pre><code>class Contador:\n    def __init__(self):\n        self.valor = 0\n\n    def sumar(self):\n        self.valor += 1\n\na = Contador()\nb = Contador()\na.sumar()\na.sumar()\nb.sumar()\nprint(a.valor, b.valor)</code></pre>",
              "options": [
                "<code>3 3</code>",
                "<code>2 1</code>",
                "<code>1 1</code>",
                "<code>2 2</code>"
              ],
              "answer": 1,
              "explain": "Cada objeto conserva su propio estado: <code>a</code> se incrementó dos veces y <code>b</code> una. Esa es una diferencia clave con el estado compartido del estructurado."
            }
          ]
        }
      ]
    }
  ]
});
