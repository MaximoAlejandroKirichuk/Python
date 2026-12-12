window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  "id": "n7",
  "number": 7,
  "title": "Librerías e Introducción a IA",
  "source": "Clases 12 y 13",
  "sections": [
    {
      "id": "n7-c",
      "number": "A",
      "title": "Sub-rama Conceptual",
      "topics": [
        {
          "id": "n7-c1",
          "code": "C1",
          "title": "Librerías del programa",
          "summary": "La Unidad 5 recorre las librerías más usadas del ecosistema Python: cada una resuelve un tipo de problema concreto (juegos 2D, cálculo con vectores y tablas, imágenes, HTTP, bases de datos y estructuras de datos especializadas). En el final se pide saber <strong>para qué sirve cada una</strong> y reconocerla en un fragmento de código.",
          "keyPoints": [
            {
              "term": "Estándar vs. terceros",
              "text": "<code>collections</code> (y <code>re</code>) forman parte de la biblioteca estándar: se importan sin instalar nada. Pygame, NumPy, pandas, Pillow, Requests y SQLAlchemy son de terceros y se instalan con <code>pip</code>, idealmente dentro de un entorno virtual por proyecto (<code>python -m venv .venv</code>)."
            },
            {
              "term": "Pygame",
              "text": "Módulos para videojuegos 2D y programas multimedia, orientados al manejo de <em>sprites</em>. Todo juego se apoya en un bucle que se repite unas 60 veces por segundo: eventos, actualizar, dibujar y esperar (<code>clock.tick(60)</code>). Las colisiones se detectan con <code>Rect</code>, por ejemplo <code>colliderect()</code>."
            },
            {
              "term": "NumPy / pandas",
              "text": "NumPy agrega vectores y matrices (<code>ndarray</code>) con operaciones vectorizadas: <code>notas + 1</code> suma 1 a cada elemento sin <code>for</code>. pandas organiza los datos en tablas (<code>DataFrame</code>) como una planilla y permite agrupar con <code>groupby</code> o exportar con <code>to_csv</code>."
            },
            {
              "term": "Pillow, Requests y SQLAlchemy",
              "text": "Pillow (fork de PIL) abre, crea, edita y guarda imágenes. Requests envía peticiones HTTP a APIs REST y convierte la respuesta JSON en un <code>dict</code> con <code>r.json()</code>. SQLAlchemy es un ORM: cada clase es una tabla y cada atributo <code>Mapped</code> es una columna; nada se guarda hasta el <code>commit()</code>."
            },
            {
              "term": "collections",
              "text": "Amplía listas, tuplas y diccionarios: <code>Counter</code> cuenta ocurrencias, <code>defaultdict</code> crea la clave con un valor inicial si no existe, <code>deque</code> agrega y quita rápido por ambos extremos, <code>ChainMap</code> busca en varios diccionarios sin modificarlos y <code>namedtuple</code> es una tupla con campos accesibles por nombre."
            }
          ],
          "table": {
            "title": "Librerías del programa",
            "headers": [
              "Librería",
              "Para qué sirve",
              "Ejemplo típico"
            ],
            "rows": [
              [
                "Pygame",
                "Videojuegos 2D y multimedia: ventanas, imágenes, sonido, teclado y colisiones",
                "<code>pygame.display.flip()</code>, <code>hongo.colliderect(abeja)</code>"
              ],
              [
                "NumPy / pandas",
                "Cálculo con vectores y matrices / tablas de datos tipo planilla",
                "<code>np.array([7, 9]).mean()</code>, <code>df.groupby(\"comision\")</code>"
              ],
              [
                "Pillow (PIL)",
                "Abrir, crear, transformar y guardar imágenes",
                "<code>Image.new(\"RGB\", (800, 400))</code>, <code>img.convert(\"L\")</code>"
              ],
              [
                "Requests",
                "Peticiones HTTP y consumo de servicios REST (JSON)",
                "<code>requests.get(url, timeout=10).json()</code>"
              ],
              [
                "SQLAlchemy",
                "ORM: mapear tablas relacionales a clases de Python",
                "<code>class Usuario(Base)</code>, <code>sesion.commit()</code>"
              ],
              [
                "collections",
                "Estructuras de datos especializadas (estándar)",
                "<code>Counter</code>, <code>deque</code>, <code>defaultdict</code>, <code>ChainMap</code>, <code>namedtuple</code>"
              ]
            ]
          },
          "example": {
            "title": "Ejemplo resuelto: collections en acción",
            "statement": "Indique qué imprime el siguiente programa.<pre><code>from collections import Counter, defaultdict, deque, ChainMap, namedtuple\nconteo = Counter(\"abracadabra\")\nprint(conteo.most_common(2))\npor_materia = defaultdict(list)\nfor nombre, materia in [(\"Ana\", \"Python\"), (\"Luis\", \"Java\"), (\"Sol\", \"Python\")]:\n    por_materia[materia].append(nombre)\nprint(dict(por_materia))\nultimos = deque(maxlen=2)\nfor c in [\"abrir\", \"editar\", \"guardar\"]:\n    ultimos.append(c)\nprint(ultimos)\nconfig = ChainMap({\"tema\": \"oscuro\"}, {\"tema\": \"claro\", \"idioma\": \"es\"})\nprint(config[\"tema\"], config[\"idioma\"])\nPunto = namedtuple(\"Punto\", \"x y\")\np = Punto(3, 4)\nprint(p.x + p.y)</code></pre>",
            "steps": [
              "<code>Counter(\"abracadabra\")</code> cuenta letras: a aparece 5 veces y b 2, así que <code>most_common(2)</code> devuelve <code>[('a', 5), ('b', 2)]</code>.",
              "<code>defaultdict(list)</code> crea una lista vacía la primera vez que aparece cada materia, por eso se puede hacer <code>append</code> sin verificar si la clave existe.",
              "<code>deque(maxlen=2)</code> conserva solo los 2 últimos elementos: al agregar \"guardar\" se descarta \"abrir\".",
              "<code>ChainMap</code> busca primero en el diccionario del usuario (tema oscuro) y, si la clave no está, en el de valores por defecto (idioma es).",
              "La <code>namedtuple</code> permite usar <code>p.x</code> y <code>p.y</code>: 3 + 4 = 7."
            ],
            "result": "Salida:<br><pre><code>[('a', 5), ('b', 2)]\n{'Python': ['Ana', 'Sol'], 'Java': ['Luis']}\ndeque(['editar', 'guardar'], maxlen=2)\noscuro es\n7</code></pre>"
          },
          "examTip": "No confunda <code>collections</code> con una librería externa: es estándar y no requiere <code>pip</code>. Si piden el ORM, la respuesta es SQLAlchemy; si piden consumir una API REST, Requests.",
          "sources": [
            "Clase 12 - Librerías de Python e introducción a la IA.pptx",
            "Clase 12.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "Un sistema debe guardar alumnos en una base relacional manipulándolos como objetos de Python, sin escribir SQL a mano. ¿Qué librería corresponde?",
              "options": [
                "Requests",
                "SQLAlchemy",
                "pandas",
                "collections"
              ],
              "answer": 1,
              "explain": "SQLAlchemy es un ORM: mapea cada tabla a una clase y cada fila a un objeto; las operaciones de la sesión se traducen a INSERT, SELECT, UPDATE y DELETE."
            },
            {
              "q": "¿Qué imprime?<pre><code>import numpy as np\nnotas = np.array([7, 9, 4, 10, 6])\nprint(notas + 1)\nprint(notas[notas &gt;= 6])</code></pre>",
              "options": [
                "<code>[ 8 10  5 11  7]</code> y <code>[ 7  9 10  6]</code>",
                "<code>[7, 9, 4, 10, 6, 1]</code> y <code>[True, True, False, True, True]</code>",
                "<code>TypeError</code> al sumar un entero a un arreglo",
                "<code>[ 8 10  5 11  7]</code> y <code>[ 9 10]</code>"
              ],
              "answer": 0,
              "explain": "NumPy opera con todo el vector a la vez: <code>notas + 1</code> suma 1 a cada elemento y <code>notas[notas &gt;= 6]</code> filtra los elementos que cumplen la condición."
            },
            {
              "q": "¿Qué estructura de <code>collections</code> conviene para guardar solo las 3 últimas acciones de un usuario, descartando automáticamente las más viejas?",
              "options": [
                "<code>Counter</code>",
                "<code>ChainMap</code>",
                "<code>deque(maxlen=3)</code>",
                "<code>namedtuple</code>"
              ],
              "answer": 2,
              "explain": "Un <code>deque</code> con <code>maxlen</code> descarta el elemento del extremo opuesto cuando se llena, y agrega o quita rápido por ambos extremos."
            }
          ]
        },
        {
          "id": "n7-c2",
          "code": "C2",
          "title": "Anaconda vs. Miniconda",
          "summary": "Anaconda y Miniconda instalan <code>conda</code>, un gestor de paquetes y de entornos aislados muy usado en ciencia de datos y machine learning. La diferencia es el tamaño: Anaconda es una distribución completa con cientos de paquetes preinstalados, mientras que Miniconda es un instalador mínimo que solo trae Python, pip y conda.",
          "keyPoints": [
            {
              "term": "Anaconda",
              "text": "Distribución libre y abierta de Python y R orientada a ciencia de datos, procesamiento de grandes volúmenes de información, análisis predictivo y cómputo científico. Incluye Anaconda Navigator y más de 250 paquetes científicos, por lo que ocupa varios gigabytes."
            },
            {
              "term": "Miniconda",
              "text": "Versión pequeña de Anaconda que solo incluye Python, pip y conda (más lo necesario para funcionar). Los demás paquetes se instalan bajo demanda, según lo que necesite cada proyecto."
            },
            {
              "term": "pip y conda",
              "text": "Ambos son <em>package managers</em>: descargan e instalan paquetes automáticamente. conda además administra entornos aislados para evitar conflictos de versiones entre librerías con dependencias binarias complejas (NumPy, TensorFlow, PyTorch)."
            },
            {
              "term": "¿Por qué Miniconda?",
              "text": "Por espacio en disco (se instala solo lo necesario) y para aprender a instalar paquetes, por si alguna vez se necesita uno que Anaconda no incluye."
            },
            {
              "term": "Licencia",
              "text": "Para la facultad Anaconda es gratuito, pero en empresas de 200 empleados o más su canal por defecto requiere licencia. La alternativa libre que menciona la cátedra es Miniforge (canal conda-forge)."
            }
          ],
          "table": {
            "title": "Anaconda vs. Miniconda",
            "headers": [
              "Aspecto",
              "Anaconda",
              "Miniconda"
            ],
            "rows": [
              [
                "Qué instala",
                "conda, Python, Navigator y más de 250 paquetes científicos",
                "Solo conda, Python, pip y dependencias básicas"
              ],
              [
                "Espacio en disco",
                "Varios gigabytes",
                "Liviano"
              ],
              [
                "Paquetes",
                "Preinstalados (\"todo incluido\")",
                "Se instalan bajo demanda"
              ],
              [
                "Cuándo conviene",
                "Empezar rápido en ciencia de datos sin instalar nada más",
                "Poco disco o control fino de qué se instala en cada entorno"
              ]
            ]
          },
          "example": {
            "title": "Ejemplo resuelto: elegir el entorno",
            "statement": "Un estudiante tiene una notebook con poco espacio libre y solo necesita NumPy y pandas para un trabajo práctico. ¿Instalaría Anaconda o Miniconda? Justifique en prosa, en no más de 60 palabras.",
            "steps": [
              "Identificar la restricción: espacio en disco limitado y pocas librerías necesarias.",
              "Comparar: Anaconda trae cientos de paquetes que no se van a usar y ocupa varios gigabytes; Miniconda solo instala conda, Python y pip.",
              "Concluir: con Miniconda se instalan únicamente NumPy y pandas en un entorno propio del proyecto."
            ],
            "result": "Conviene Miniconda, porque instala solo conda, Python y pip, y permite agregar únicamente NumPy y pandas en un entorno aislado. Anaconda ocuparía varios gigabytes con más de 250 paquetes que el trabajo no necesita, algo inconveniente en una notebook con poco espacio libre."
          },
          "examTip": "La pregunta típica es la diferencia: \"suite completa preinstalada\" (Anaconda) frente a \"instalador ligero\" (Miniconda). Ambos usan conda; no diga que Miniconda carece de gestor de paquetes.",
          "sources": [
            "Clase 13.pdf",
            "Clase 12 - Librerías de Python e introducción a la IA.pptx",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué incluye Miniconda?",
              "options": [
                "Python, pip y conda, más lo mínimo para funcionar",
                "Python, Navigator y más de 250 paquetes científicos",
                "Solo pip, sin intérprete de Python",
                "Únicamente las librerías de machine learning"
              ],
              "answer": 0,
              "explain": "Miniconda es la versión pequeña de Anaconda: trae Python, pip y conda; el resto se instala bajo demanda."
            },
            {
              "q": "¿Cuál es una razón válida para preferir Miniconda en lugar de Anaconda?",
              "options": [
                "Miniconda incluye más paquetes científicos",
                "Ahorrar espacio en disco instalando solo lo necesario",
                "Miniconda no necesita Python",
                "Anaconda no permite crear entornos"
              ],
              "answer": 1,
              "explain": "La cátedra menciona el espacio en disco y la práctica de instalar paquetes por cuenta propia como motivos para elegir Miniconda."
            },
            {
              "q": "¿Qué tienen en común Anaconda y Miniconda?",
              "options": [
                "Ninguno permite instalar paquetes nuevos",
                "Ambos ocupan varios gigabytes",
                "Ambos traen el gestor conda para paquetes y entornos aislados",
                "Ambos son exclusivos para el lenguaje R"
              ],
              "answer": 2,
              "explain": "Los dos instalan conda, que gestiona paquetes y entornos; la diferencia está en cuántos paquetes vienen preinstalados."
            }
          ]
        },
        {
          "id": "n7-c3",
          "code": "C3",
          "title": "Perceptrón",
          "summary": "El perceptrón simple, creado por Frank Rosenblatt a partir del modelo neuronal de McCulloch y Pitts, es una red neuronal de una sola capa que realiza clasificación binaria. Multiplica cada entrada por su peso, suma un sesgo y pasa el resultado por una función de activación: \\(y = f\\left(\\sum_i w_i x_i + b\\right)\\).",
          "keyPoints": [
            {
              "term": "Entradas x",
              "text": "Valores numéricos que recibe la neurona; equivalen a las dendritas de la neurona biológica."
            },
            {
              "term": "Pesos w",
              "text": "Indican la importancia de cada entrada (como la sinapsis). Son lo que el perceptrón <strong>aprende</strong> durante el entrenamiento, junto con el sesgo."
            },
            {
              "term": "Sesgo b (bias)",
              "text": "Término que se suma a la suma ponderada; desplaza el umbral a partir del cual la neurona se activa."
            },
            {
              "term": "Función de activación",
              "text": "Decide la salida a partir de la suma. En la simulación de la clase es un escalón (\\(1\\) si la suma es mayor que \\(0\\), si no \\(0\\)); la sigmoide da en cambio un valor continuo entre \\(0\\) y \\(1\\). La salida equivale al axón."
            },
            {
              "term": "Límite",
              "text": "El perceptrón simple solo resuelve funciones <strong>linealmente separables</strong> (AND, OR), es decir, aquellas en las que una recta separa las respuestas 0 de las 1."
            }
          ],
          "formulas": [
            {
              "label": "Suma ponderada",
              "tex": "z = \\sum_{i=1}^{n} w_i x_i + b"
            },
            {
              "label": "Activación escalón",
              "tex": "y = \\begin{cases} 1 & \\text{si } z > 0 \\\\ 0 & \\text{si } z \\le 0 \\end{cases}"
            },
            {
              "label": "Sigmoide",
              "tex": "\\sigma(z) = \\frac{1}{1 + e^{-z}}"
            }
          ],
          "example": {
            "title": "Ejemplo resuelto: salida de un perceptrón",
            "statement": "Un perceptrón tiene pesos \\(w = (0.5, -0.3)\\) y sesgo \\(b = -0.2\\). Calcule su salida para la entrada \\(x = (1, 0)\\) con activación escalón y con sigmoide.<pre><code>import math\nx = [1, 0]\nw = [0.5, -0.3]\nb = -0.2\nz = sum(wi * xi for wi, xi in zip(w, x)) + b\nprint(round(z, 2))\nprint(1 if z &gt; 0 else 0)\nprint(round(1 / (1 + math.exp(-z)), 4))</code></pre>",
            "steps": [
              "Suma ponderada: \\(z = 0.5 \\cdot 1 + (-0.3) \\cdot 0 + (-0.2) = 0.3\\).",
              "Escalón: como \\(z = 0.3 &gt; 0\\), la salida es \\(1\\).",
              "Sigmoide: \\(\\sigma(0.3) = \\frac{1}{1 + e^{-0.3}} \\approx 0.5744\\), un valor entre 0 y 1 levemente mayor que 0.5."
            ],
            "result": "Salida:<br><pre><code>0.3\n1\n0.5744</code></pre>"
          },
          "examTip": "Si piden los componentes, nombre los cinco: entradas, pesos, sesgo, función de activación y salida. Recuerde que lo que se aprende son los pesos y el sesgo, no las entradas.",
          "sources": [
            "Clase 13.pdf",
            "Clase 12 - Librerías de Python e introducción a la IA.pptx",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "Con pesos \\(w = (0.4, 0.4)\\), sesgo \\(b = -0.5\\) y activación escalón (\\(1\\) si \\(z &gt; 0\\)), ¿qué salidas da el perceptrón para \\(x = (1, 1)\\) y \\(x = (0, 1)\\)?",
              "options": [
                "1 y 1",
                "1 y 0",
                "0 y 0",
                "0 y 1"
              ],
              "answer": 1,
              "explain": "Para (1, 1): z = 0.4 + 0.4 − 0.5 = 0.3 &gt; 0, salida 1. Para (0, 1): z = 0.4 − 0.5 = −0.1, salida 0. Este perceptrón implementa AND."
            },
            {
              "q": "¿Qué valor devuelve la sigmoide cuando la suma ponderada es \\(z = 0\\)?",
              "options": [
                "0",
                "1",
                "0.5",
                "−1"
              ],
              "answer": 2,
              "explain": "σ(0) = 1 / (1 + e<sup>0</sup>) = 1 / 2 = 0.5. La sigmoide siempre devuelve valores entre 0 y 1."
            },
            {
              "q": "Durante el entrenamiento de un perceptrón, ¿qué se modifica?",
              "options": [
                "Las entradas x",
                "Los pesos y el sesgo",
                "La función de activación",
                "La cantidad de entradas"
              ],
              "answer": 1,
              "explain": "Las entradas son los datos; el aprendizaje consiste en ajustar los pesos y el sesgo para reducir el error."
            }
          ]
        },
        {
          "id": "n7-c4",
          "code": "C4",
          "title": "Redes multicapa y Backpropagation",
          "summary": "El problema XOR no es linealmente separable: ninguna recta separa sus salidas 0 de las 1, por lo que un perceptrón simple no puede aprenderlo. La solución es el <strong>perceptrón multicapa</strong>, que agrega capas ocultas entre la entrada y la salida y se entrena con el algoritmo de <strong>backpropagation</strong> (descenso de gradiente).",
          "keyPoints": [
            {
              "term": "Problema XOR",
              "text": "XOR devuelve 1 solo cuando las entradas son distintas. Los puntos (0, 1) y (1, 0) quedan en diagonal frente a (0, 0) y (1, 1), y no hay una única recta que los separe."
            },
            {
              "term": "Capas ocultas",
              "text": "Una red neuronal se organiza en capa de entrada, una o más capas ocultas (<em>hidden layers</em>) y capa de salida. Las ocultas combinan varias fronteras lineales y permiten resolver problemas no lineales."
            },
            {
              "term": "Backpropagation",
              "text": "Retropropagación del error: calcula el gradiente de la función de pérdida respecto de cada peso aplicando la regla de la cadena desde la capa de salida hacia atrás; luego un optimizador, como el descenso de gradiente, actualiza los pesos para reducir el error."
            },
            {
              "term": "Función de activación no lineal",
              "text": "Funciones como la sigmoide introducen no linealidad; sin ellas, apilar capas equivaldría a una sola transformación lineal."
            },
            {
              "term": "Deep learning",
              "text": "Machine learning con redes de muchas capas ocultas. Las redes convolucionales (CNN), inspiradas en la corteza visual, son un ejemplo aplicado a imagen y video."
            }
          ],
          "table": {
            "title": "Compuertas lógicas y separabilidad",
            "headers": [
              "x1",
              "x2",
              "AND",
              "OR",
              "XOR"
            ],
            "rows": [
              [
                "0",
                "0",
                "0",
                "0",
                "0"
              ],
              [
                "0",
                "1",
                "0",
                "1",
                "1"
              ],
              [
                "1",
                "0",
                "0",
                "1",
                "1"
              ],
              [
                "1",
                "1",
                "1",
                "1",
                "0"
              ]
            ]
          },
          "example": {
            "title": "Ejemplo resuelto: XOR con una capa oculta",
            "statement": "Muestre que una red con dos neuronas ocultas (OR y NAND) y una de salida (AND), todas con activación escalón, calcula XOR.<pre><code>def escalon(z):\n    return 1 if z &gt; 0 else 0\n\ndef red_xor(x1, x2):\n    h1 = escalon(x1 + x2 - 0.5)      # neurona oculta 1: OR\n    h2 = escalon(-x1 - x2 + 1.5)     # neurona oculta 2: NAND\n    return escalon(h1 + h2 - 1.5)    # neurona de salida: AND\n\nfor x1, x2 in [(0, 0), (0, 1), (1, 0), (1, 1)]:\n    print(x1, x2, red_xor(x1, x2))</code></pre>",
            "steps": [
              "La neurona oculta h1 se activa si al menos una entrada vale 1 (OR): \\(x_1 + x_2 - 0.5 &gt; 0\\).",
              "La neurona oculta h2 se activa salvo cuando ambas entradas valen 1 (NAND): \\(-x_1 - x_2 + 1.5 &gt; 0\\).",
              "La salida se activa solo si h1 y h2 valen 1 (AND): \\(h_1 + h_2 - 1.5 &gt; 0\\). Eso ocurre exactamente cuando las entradas son distintas.",
              "Los pesos se fijaron a mano para ilustrar; en la práctica la red los encuentra sola mediante backpropagation."
            ],
            "result": "Salida:<br><pre><code>0 0 0\n0 1 1\n1 0 1\n1 1 0</code></pre>"
          },
          "examTip": "Ante \"¿por qué el perceptrón no aprende XOR?\" la respuesta clave es que XOR no es linealmente separable; la solución es agregar capas ocultas y entrenar con backpropagation.",
          "sources": [
            "Clase 13.pdf",
            "Clase 12 - Librerías de Python e introducción a la IA.pptx",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Por qué un perceptrón simple no puede aprender XOR?",
              "options": [
                "Porque tiene demasiados pesos",
                "Porque XOR no es linealmente separable",
                "Porque la tasa de aprendizaje es muy baja",
                "Porque XOR tiene más de dos entradas"
              ],
              "answer": 1,
              "explain": "Un perceptrón simple traza una sola frontera lineal; ninguna recta separa (0, 1) y (1, 0) de (0, 0) y (1, 1)."
            },
            {
              "q": "¿Qué hace el algoritmo de backpropagation?",
              "options": [
                "Elige al azar la cantidad de capas ocultas",
                "Propaga las entradas hacia adelante sin modificar nada",
                "Calcula el gradiente del error respecto de cada peso, desde la salida hacia atrás, para actualizar los pesos",
                "Elimina las neuronas que no se activan"
              ],
              "answer": 2,
              "explain": "Backpropagation aplica la regla de la cadena desde la capa de salida hacia las iniciales y un optimizador como el descenso de gradiente actualiza los pesos."
            },
            {
              "q": "En una red multicapa, ¿qué capas existen entre la capa de entrada y la de salida?",
              "options": [
                "Capas ocultas",
                "Capas de sesgo",
                "Capas de activación lineal",
                "No existen capas intermedias"
              ],
              "answer": 0,
              "explain": "Las capas ocultas (<em>hidden layers</em>) están entre la entrada y la salida; son las que permiten resolver problemas no lineales como XOR."
            }
          ]
        }
      ]
    },
    {
      "id": "n7-p",
      "number": "B",
      "title": "Sub-rama Práctica",
      "topics": [
        {
          "id": "n7-p1",
          "code": "P1",
          "title": "Necesidad → librería (cuadro)",
          "summary": "Ejercicio de correspondencia: dada una necesidad de software, indicar qué librería de Python la resuelve y justificar brevemente. Se resuelve identificando el <strong>tipo de problema</strong> (gráficos de juego, números, tablas, imágenes, HTTP, base de datos, estructuras de datos, texto).",
          "keyPoints": [
            {
              "term": "Paso 1: clasificar",
              "text": "Detectar el verbo de la necesidad: dibujar o mover sprites (Pygame), calcular con vectores (NumPy), tabular y agrupar (pandas), graficar (Matplotlib), editar imágenes (Pillow), consumir una API (Requests), persistir en tablas (SQLAlchemy), contar o encolar (collections), buscar patrones de texto (re)."
            },
            {
              "term": "Paso 2: justificar",
              "text": "Una línea que mencione la característica decisiva: \"ORM que mapea tablas a clases\", \"operaciones vectorizadas sin for\", \"peticiones HTTP con JSON\"."
            },
            {
              "term": "Distractores frecuentes",
              "text": "pandas y NumPy se complementan, pero las tablas con columnas nombradas son de pandas. Requests no guarda datos: solo se comunica por HTTP. SQLAlchemy no descarga nada de Internet."
            }
          ],
          "table": {
            "title": "Cuadro de correspondencia necesidad → librería",
            "headers": [
              "Necesidad",
              "Librería",
              "Por qué"
            ],
            "rows": [
              [
                "Juego 2D con teclado, sprites y colisiones",
                "Pygame",
                "Bucle de juego, eventos y <code>Rect.colliderect()</code>"
              ],
              [
                "Promedio y filtrado de un vector de notas",
                "NumPy",
                "Operaciones vectorizadas sobre <code>ndarray</code>"
              ],
              [
                "Promedio por comisión desde una planilla CSV",
                "pandas",
                "<code>DataFrame</code> y <code>groupby</code>"
              ],
              [
                "Gráfico de barras o de líneas",
                "Matplotlib",
                "Figura y ejes: <code>fig, ax = plt.subplots()</code>"
              ],
              [
                "Generar miniaturas o pasar fotos a grises",
                "Pillow",
                "<code>thumbnail()</code> y <code>convert(\"L\")</code>"
              ],
              [
                "Consultar datos de una API REST",
                "Requests",
                "<code>requests.get(...).json()</code>"
              ],
              [
                "Guardar usuarios en SQLite como objetos",
                "SQLAlchemy",
                "ORM: clase = tabla, sesión y <code>commit()</code>"
              ],
              [
                "Las 10 palabras más frecuentes de un texto",
                "collections",
                "<code>Counter(...).most_common(10)</code>"
              ],
              [
                "Validar el formato de un legajo o un email",
                "re",
                "Expresiones regulares: <code>re.fullmatch</code>, <code>re.findall</code>"
              ]
            ]
          },
          "example": {
            "title": "Ejercicio tipo: completar el cuadro",
            "statement": "Complete la librería adecuada para cada necesidad: (a) mostrar un personaje que se mueve con las flechas y choca con enemigos; (b) leer el clima desde un servicio web que responde JSON; (c) crear la tabla <code>usuario</code> y dar de alta registros sin escribir SQL; (d) contar cuántas veces aparece cada palabra en un archivo.",
            "steps": [
              "(a) Movimiento con teclado y colisiones entre rectángulos: es un juego 2D, por lo tanto <strong>Pygame</strong> (<code>key.get_pressed()</code>, <code>colliderect()</code>).",
              "(b) Servicio web con respuesta JSON: <strong>Requests</strong>, con <code>requests.get(url, timeout=10)</code>, <code>raise_for_status()</code> y <code>r.json()</code>.",
              "(c) Tabla manipulada como objetos: <strong>SQLAlchemy</strong>, definiendo <code>class Usuario(Base)</code> y guardando con <code>sesion.add()</code> y <code>sesion.commit()</code>.",
              "(d) Conteo de ocurrencias: <strong>collections.Counter</strong> sobre <code>texto.split()</code>."
            ],
            "result": "(a) Pygame · (b) Requests · (c) SQLAlchemy · (d) collections (Counter)."
          },
          "examTip": "Justifique con la característica técnica, no con generalidades: \"SQLAlchemy porque es un ORM que mapea tablas a clases\" vale más que \"porque sirve para bases de datos\".",
          "sources": [
            "Clase 12 - Librerías de Python e introducción a la IA.pptx",
            "Clase 12.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué librería usa el siguiente fragmento y para qué?<pre><code>r = ___.get(url, timeout=10)\nr.raise_for_status()\ndatos = r.json()</code></pre>",
              "options": [
                "Pillow, para abrir una imagen",
                "Requests, para hacer una petición HTTP y leer la respuesta JSON",
                "SQLAlchemy, para consultar una tabla",
                "pandas, para leer un CSV"
              ],
              "answer": 1,
              "explain": "<code>get</code> con <code>timeout</code>, <code>raise_for_status()</code> y <code>json()</code> son la interfaz de Requests para consumir una API."
            },
            {
              "q": "¿Qué imprime?<pre><code>from collections import Counter\nfrase = \"el que lee mucho y anda mucho ve mucho y sabe mucho\"\nprint(Counter(frase.split()).most_common(2))</code></pre>",
              "options": [
                "<code>[('mucho', 4), ('y', 2)]</code>",
                "<code>[('el', 1), ('que', 1)]</code>",
                "<code>{'mucho': 4, 'y': 2}</code>",
                "<code>[('y', 2), ('mucho', 4)]</code>"
              ],
              "answer": 0,
              "explain": "<code>most_common(2)</code> devuelve una lista de tuplas ordenada de mayor a menor frecuencia: mucho aparece 4 veces e y 2."
            },
            {
              "q": "Se necesita pasar a escala de grises todas las fotos de una carpeta. ¿Qué librería corresponde?",
              "options": [
                "Pillow",
                "NumPy",
                "Requests",
                "collections"
              ],
              "answer": 0,
              "explain": "Pillow abre, transforma y guarda imágenes; <code>convert(\"L\")</code> las pasa a grises."
            }
          ]
        },
        {
          "id": "n7-p2",
          "code": "P2",
          "title": "Componentes del perceptrón y aprendizaje",
          "summary": "Ejercicio teórico-práctico: definir cada componente del perceptrón y explicar cómo aprende. El ciclo es siempre el mismo: calcula su respuesta, la compara con la correcta, si se equivocó corrige los pesos y repite hasta no fallar. Cada pasada completa por los ejemplos se llama <strong>época</strong>.",
          "keyPoints": [
            {
              "term": "Error",
              "text": "Diferencia entre la respuesta esperada y la obtenida: \\(e = \\text{objetivo} - \\text{salida}\\). Con salidas 0/1 vale \\(-1\\), \\(0\\) o \\(1\\)."
            },
            {
              "term": "Regla de actualización",
              "text": "Cada peso se corrige en proporción al error y a su entrada: \\(w_i \\leftarrow w_i + \\eta \\, e \\, x_i\\); el sesgo, \\(b \\leftarrow b + \\eta \\, e\\). Si el error es 0, nada cambia."
            },
            {
              "term": "Tasa de aprendizaje",
              "text": "\\(\\eta\\) (<code>tasa</code> en el código) regula el tamaño de cada corrección; en la clase vale 0.1."
            },
            {
              "term": "Convergencia",
              "text": "Si la función es linealmente separable (AND, OR), el entrenamiento termina en una época sin errores. Con XOR nunca ocurre: hace falta una red multicapa."
            }
          ],
          "formulas": [
            {
              "label": "Actualización de pesos",
              "tex": "w_i \\leftarrow w_i + \\eta\\,(\\text{objetivo} - \\text{salida})\\,x_i"
            },
            {
              "label": "Actualización del sesgo",
              "tex": "b \\leftarrow b + \\eta\\,(\\text{objetivo} - \\text{salida})"
            }
          ],
          "example": {
            "title": "Ejercicio tipo: entrenar la compuerta AND",
            "statement": "Defina los componentes del perceptrón y muestre cómo aprende AND partiendo de pesos y sesgo en 0, con tasa 0.1 y activación escalón.<pre><code>X = [(0, 0), (0, 1), (1, 0), (1, 1)]\ny = [0, 0, 0, 1]  # respuestas de AND\npesos = [0.0, 0.0]\nsesgo = 0.0\ntasa = 0.1\n\ndef activar(x):\n    z = x[0] * pesos[0] + x[1] * pesos[1] + sesgo\n    return 1 if z &gt; 0 else 0\n\nfor epoca in range(1, 21):\n    errores = 0\n    for xi, objetivo in zip(X, y):\n        error = objetivo - activar(xi)\n        if error != 0:\n            errores += 1\n            pesos[0] += tasa * error * xi[0]\n            pesos[1] += tasa * error * xi[1]\n            sesgo += tasa * error\n    if errores == 0:\n        print(\"Aprendió en la época\", epoca)\n        break\n\nprint([activar(x) for x in X])</code></pre>",
            "steps": [
              "Componentes: entradas <code>xi</code> (los pares de bits), pesos <code>pesos</code>, sesgo <code>sesgo</code>, función de activación <code>activar</code> (escalón) y salida 0/1.",
              "Época 1, ejemplo (1, 1): la suma es 0, la salida es 0 y el objetivo es 1, entonces el error es 1 y se actualiza: pesos = [0.1, 0.1], sesgo = 0.1.",
              "Época 2, ejemplo (0, 0): con sesgo 0.1 la suma es 0.1 &gt; 0, responde 1 pero el objetivo es 0; el error es −1 y el sesgo baja a 0.0. Cada corrección desplaza la frontera lineal.",
              "La última corrección ocurre en la época 5. En la época 6 no hay errores en ninguno de los cuatro ejemplos (pesos ≈ [0.2, 0.1], sesgo ≈ −0.2) y el bucle termina con <code>break</code>.",
              "Si se cambian las respuestas por las de XOR (<code>[0, 1, 1, 0]</code>), el programa nunca imprime \"Aprendió\" aunque se entrene 100 épocas y termina respondiendo <code>[1, 1, 0, 0]</code>."
            ],
            "result": "Salida:<br><pre><code>Aprendió en la época 6\n[0, 0, 0, 1]</code></pre>"
          },
          "examTip": "En la definición del aprendizaje mencione los cuatro pasos (calcular, comparar, corregir pesos, repetir) y que lo ajustado son los pesos y el sesgo. Si preguntan por XOR, vincule con separabilidad lineal.",
          "sources": [
            "Clase 12 - Librerías de Python e introducción a la IA.pptx",
            "Clase 13.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>pesos = [0.0, 0.0]\nsesgo = 0.0\ntasa = 0.1\n\ndef activar(x):\n    z = x[0] * pesos[0] + x[1] * pesos[1] + sesgo\n    return 1 if z &gt; 0 else 0\n\nxi, objetivo = (1, 1), 1\nsalida = activar(xi)\nerror = objetivo - salida\npesos[0] += tasa * error * xi[0]\npesos[1] += tasa * error * xi[1]\nsesgo += tasa * error\nprint(salida, error, pesos, sesgo)</code></pre>",
              "options": [
                "<code>0 1 [0.1, 0.1] 0.1</code>",
                "<code>1 0 [0.0, 0.0] 0.0</code>",
                "<code>0 1 [1, 1] 1</code>",
                "<code>0 -1 [-0.1, -0.1] -0.1</code>"
              ],
              "answer": 0,
              "explain": "Con pesos y sesgo en 0 la suma es 0, que no es mayor que 0: salida 0. El error es 1 − 0 = 1 y cada peso aumenta 0.1 · 1 · 1 = 0.1, igual que el sesgo."
            },
            {
              "q": "Un perceptrón tiene pesos [0.2, −0.1], sesgo 0.0 y tasa 0.1. Para la entrada (1, 1) con objetivo 0 la salida es 1. ¿Cómo quedan los pesos y el sesgo tras la corrección?",
              "options": [
                "[0.3, 0.0] y 0.1",
                "[0.1, −0.2] y −0.1",
                "[0.2, −0.1] y 0.0",
                "[0.1, −0.1] y −0.1"
              ],
              "answer": 1,
              "explain": "Error = 0 − 1 = −1. Cada peso suma 0.1 · (−1) · 1 = −0.1: [0.1, −0.2]. El sesgo pasa de 0.0 a −0.1."
            },
            {
              "q": "Si el error de un ejemplo es 0, ¿qué ocurre con los pesos?",
              "options": [
                "Se duplican",
                "Se reinician en 0",
                "No cambian",
                "Se multiplican por la tasa"
              ],
              "answer": 2,
              "explain": "La corrección es tasa · error · entrada; con error 0 el incremento es 0 y los pesos quedan iguales."
            }
          ]
        }
      ]
    }
  ]
});
