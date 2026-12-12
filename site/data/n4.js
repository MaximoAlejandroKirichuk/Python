window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  "id": "n4",
  "number": 4,
  "title": "Funcional, Excepciones y Módulos",
  "source": "Clases 8 y 9",
  "sections": [
    {
      "id": "n4-c",
      "number": "A",
      "title": "Sub-rama Conceptual",
      "topics": [
        {
          "id": "n4-c1",
          "code": "C1",
          "title": "Lambda, map, filter y reduce",
          "summary": "En Python las funciones son objetos: pueden pasarse como parámetros o devolverse como resultado. Eso habilita las <strong>funciones de orden superior</strong>, las funciones anónimas con <code>lambda</code> y las iteraciones sobre secuencias con <code>map</code>, <code>filter</code> y <code>reduce</code>.",
          "keyPoints": [
            {
              "term": "Función de orden superior",
              "text": "Es la que recibe una o más funciones como argumento o devuelve una función como resultado. Es posible porque en Python todo es objeto, y las funciones no son la excepción.<pre><code>def aplicar(f, x):\n    return f(x)\n\ndef doble(n):\n    return n * 2\n\nprint(aplicar(doble, 5))\nprint(aplicar(lambda n: n + 1, 5))</code></pre>"
            },
            {
              "term": "lambda",
              "text": "Crea una función anónima en línea: <code>lambda parámetros: expresión</code>. Los parámetros van separados por comas y sin paréntesis; el cuerpo es una única expresión cuyo valor se retorna implícitamente. Uso típico: la función de clave de <code>sorted()</code>.<pre><code>alumnos = [(\"Ana\", 8), (\"Luis\", 6), (\"Eva\", 9)]\nprint(sorted(alumnos, key=lambda a: a[1]))\nprint(sorted(alumnos, key=lambda a: a[1], reverse=True)[0][0])</code></pre>"
            },
            {
              "term": "map(funcion, iterable)",
              "text": "Aplica la función a cada elemento. En Python 3 devuelve un iterador (objeto <code>map</code>), por eso se lo envuelve en <code>list()</code>. Con n secuencias la función recibe n argumentos y el recorrido se corta en la secuencia más corta: <code>list(map(lambda a, b: a + b, [1, 2, 3], [10, 20]))</code> da <code>[11, 22]</code>."
            },
            {
              "term": "filter(funcion, iterable)",
              "text": "Evalúa la función (un predicado) sobre cada elemento y conserva solo aquellos para los que devuelve <code>True</code>. También devuelve un iterador: <code>list(filter(lambda n: n % 2 == 0, [1, 2, 3, 4, 5, 6]))</code> da <code>[2, 4, 6]</code>."
            },
            {
              "term": "reduce(funcion, iterable)",
              "text": "Aplica una función de dos argumentos de izquierda a derecha, acumulando, hasta dejar un único valor. Desde Python 3 está en el módulo estándar <code>functools</code>: <code>from functools import reduce</code>. <code>reduce(lambda a, b: a * b, [1, 2, 3, 4, 5, 6])</code> da <code>720</code>."
            }
          ],
          "table": {
            "title": "Iteraciones de orden superior",
            "headers": [
              "Función",
              "Qué hace la función que recibe",
              "Resultado en Python 3"
            ],
            "rows": [
              [
                "<code>map</code>",
                "Transforma cada elemento",
                "Iterador con un resultado por elemento"
              ],
              [
                "<code>filter</code>",
                "Decide (True/False) si el elemento se conserva",
                "Iterador con los elementos que dieron True"
              ],
              [
                "<code>reduce</code>",
                "Combina acumulado y siguiente elemento",
                "Un único valor (requiere <code>functools</code>)"
              ]
            ]
          },
          "example": {
            "title": "Ejemplo resuelto: filtrar, ordenar y totalizar",
            "statement": "Dada una lista de tuplas <code>(nombre, precio)</code>, obtener los nombres de los productos de más de 100 ordenados de mayor a menor precio, y el total de todos los precios, usando solo <code>lambda</code>, <code>filter</code>, <code>map</code>, <code>sorted</code> y <code>reduce</code>.",
            "steps": [
              "<pre><code>from functools import reduce\n\nproductos = [(\"teclado\", 150), (\"mouse\", 80), (\"monitor\", 900), (\"cable\", 20)]\ncaros = list(filter(lambda p: p[1] &gt; 100, productos))\nordenados = sorted(caros, key=lambda p: p[1], reverse=True)\nnombres = list(map(lambda p: p[0], ordenados))\ntotal = reduce(lambda a, b: a + b, map(lambda p: p[1], productos))\nprint(nombres)\nprint(total)</code></pre>",
              "<code>filter</code> conserva <code>(\"teclado\", 150)</code> y <code>(\"monitor\", 900)</code>, los únicos con precio mayor a 100.",
              "<code>sorted</code> usa <code>key=lambda p: p[1]</code> para comparar por precio; <code>reverse=True</code> invierte el orden.",
              "<code>map</code> extrae el nombre de cada tupla; <code>list()</code> materializa el iterador.",
              "<code>reduce</code> suma de a pares los precios que entrega <code>map</code>: 150 + 80 = 230, + 900 = 1130, + 20 = 1150."
            ],
            "result": "<pre><code>['monitor', 'teclado']\n1150</code></pre>"
          },
          "examTip": "En Python 3 <code>map</code> y <code>filter</code> devuelven iteradores: imprimirlos directamente muestra <code>&lt;map object ...&gt;</code>, no una lista. Usar <code>reduce</code> sin importarlo de <code>functools</code> produce <code>NameError</code>. La diapositiva que habla de lista y de <code>None</code> para secuencias cortas describe el comportamiento de Python 2.",
          "sources": [
            "Clase 8.pdf",
            "Guia PY",
            "Clase 6.pdf",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>print(list(filter(lambda x: x &gt; 2, map(lambda x: x * 2, [1, 2, 3]))))</code></pre>",
              "options": [
                "<code>[6]</code>",
                "<code>[4, 6]</code>",
                "<code>[3]</code>",
                "<code>[2, 4, 6]</code>"
              ],
              "answer": 1,
              "explain": "<code>map</code> se aplica primero y genera 2, 4 y 6; luego <code>filter</code> conserva los mayores que 2: 4 y 6."
            },
            {
              "q": "¿Qué imprime?<pre><code>from functools import reduce\nprint(reduce(lambda a, b: a - b, [10, 3, 2]))</code></pre>",
              "options": [
                "<code>5</code>",
                "<code>9</code>",
                "<code>15</code>",
                "<code>-5</code>"
              ],
              "answer": 0,
              "explain": "<code>reduce</code> acumula de izquierda a derecha: 10 - 3 = 7 y luego 7 - 2 = 5."
            },
            {
              "q": "¿Qué imprime?<pre><code>notas = {\"Ana\": 7, \"Luis\": 9, \"Eva\": 4}\nprint(sorted(notas, key=lambda k: notas[k]))</code></pre>",
              "options": [
                "<code>['Eva', 'Ana', 'Luis']</code>",
                "<code>[4, 7, 9]</code>",
                "<code>['Luis', 'Ana', 'Eva']</code>",
                "<code>['Ana', 'Eva', 'Luis']</code>"
              ],
              "answer": 0,
              "explain": "Recorrer un diccionario entrega sus claves; la <code>lambda</code> devuelve la nota de cada clave y <code>sorted</code> ordena las claves por ese valor ascendente: 4, 7, 9."
            }
          ]
        },
        {
          "id": "n4-c2",
          "code": "C2",
          "title": "Comprensiones y generadores",
          "summary": "Una <strong>comprensión de listas</strong> construye una lista nueva a partir de otra con la forma <code>[expresión for x in iterable if condición]</code>. Una <strong>expresión generadora</strong> usa la misma sintaxis con paréntesis, pero no arma la lista: devuelve un generador que produce los valores bajo demanda (<em>lazy evaluation</em>).",
          "keyPoints": [
            {
              "term": "Comprensión de listas",
              "text": "Consta de una expresión que transforma cada elemento, seguida de una o varias cláusulas <code>for</code> y opcionalmente una o varias <code>if</code>. <code>[n ** 2 for n in l]</code> se lee «para cada n en l haz n ** 2». Varios <code>for</code> equivalen a bucles anidados.<pre><code>l = [0, 1, 2, 3]\nm = [\"a\", \"b\"]\nn = [s * v for s in m for v in l if v &gt; 0]\nprint(n)</code></pre>"
            },
            {
              "term": "Expresión generadora",
              "text": "<code>(n ** 2 for n in l)</code>: igual a la comprensión pero entre paréntesis. No devuelve una lista sino un objeto <code>generator</code>, que no almacena toda la colección en memoria."
            },
            {
              "term": "Función generadora y yield",
              "text": "Un generador también puede escribirse como función que usa <code>yield</code> en lugar de <code>return</code>. Al llamarla no se ejecuta el cuerpo: se obtiene el generador. Cada pedido ejecuta hasta el próximo <code>yield</code>, entrega ese valor y queda en pausa.<pre><code>def mi_generador(n, m, s):\n    while n &lt;= m:\n        yield n\n        n += s\n\nprint(list(mi_generador(0, 5, 2)))</code></pre>"
            },
            {
              "term": "Consumo progresivo",
              "text": "<code>next(gen)</code> pide un solo valor; <code>for</code>, <code>sum()</code> y <code>list()</code> consumen todos los que quedan. Lo consumido no vuelve: un generador agotado da <code>[]</code> con <code>list()</code>, <code>0</code> con <code>sum()</code> y <code>StopIteration</code> con <code>next()</code>."
            },
            {
              "term": "Evaluación bajo demanda",
              "text": "Cada valor se calcula recién cuando se lo pide. Por eso un <code>print</code> dentro de una función generadora aparece intercalado con las llamadas a <code>next()</code>, no todo junto al crear el generador.<pre><code>def gen2():\n    print(\"inicio\")\n    yield 1\n    print(\"medio\")\n    yield 2\n\ng = gen2()\nprint(\"creado\")\nprint(next(g))\nprint(next(g))</code></pre>"
            }
          ],
          "table": {
            "title": "Comprensión de listas vs expresión generadora",
            "headers": [
              "Aspecto",
              "<code>[x**2 for x in l]</code>",
              "<code>(x**2 for x in l)</code>"
            ],
            "rows": [
              [
                "Devuelve",
                "Una lista",
                "Un generador"
              ],
              [
                "Memoria",
                "Almacena todos los elementos",
                "Produce un valor por vez"
              ],
              [
                "Recorridos",
                "Se puede recorrer muchas veces",
                "Se agota después de un recorrido"
              ],
              [
                "Acceso",
                "Índices y <code>len()</code>",
                "Solo iteración (<code>next</code>, <code>for</code>, <code>sum</code>, <code>list</code>)"
              ]
            ]
          },
          "example": {
            "title": "Ejemplo resuelto: lista vs generador sobre los mismos datos",
            "statement": "Indicar qué imprime el siguiente fragmento, línea por línea.",
            "steps": [
              "<pre><code>l = [1, 2, 3, 4]\nlista = [n ** 2 for n in l]\ngen = (n ** 2 for n in l)\nprint(lista)\nprint(type(gen).__name__)\nprint(next(gen))\nprint(list(gen))\nprint(list(gen))</code></pre>",
              "<code>lista</code> se calcula completa en el momento: <code>[1, 4, 9, 16]</code>.",
              "<code>gen</code> todavía no calculó nada; su tipo es <code>generator</code>.",
              "<code>next(gen)</code> produce solo el primer cuadrado: <code>1</code>.",
              "El primer <code>list(gen)</code> consume lo que queda: <code>[4, 9, 16]</code>. El segundo encuentra el generador agotado y devuelve <code>[]</code>."
            ],
            "result": "<pre><code>[1, 4, 9, 16]\ngenerator\n1\n[4, 9, 16]\n[]</code></pre>"
          },
          "examTip": "La diferencia entre corchetes y paréntesis cambia todo: con corchetes hay una lista reutilizable, con paréntesis un generador de un solo uso. Si un enunciado necesita recorrer los datos dos veces, hay que guardar <code>list(gen)</code>.",
          "sources": [
            "Clase 8.pdf",
            "Clase 9.pdf",
            "Guia PY",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>g = (x for x in range(5) if x % 2 == 0)\nprint(next(g))\nprint(sum(g))</code></pre>",
              "options": [
                "<code>2<br>4</code>",
                "<code>0<br>0</code>",
                "<code>0<br>6</code>",
                "<code>0<br>4</code>"
              ],
              "answer": 2,
              "explain": "El generador produce 0, 2 y 4. <code>next</code> consume el 0 y <code>sum</code> suma lo que queda: 2 + 4 = 6."
            },
            {
              "q": "¿Qué imprime?<pre><code>print([s * v for s in [\"a\", \"b\"] for v in [1, 2]])</code></pre>",
              "options": [
                "<code>['ab', 'aabb']</code>",
                "<code>['a', 'aa', 'b', 'bb']</code>",
                "<code>['a', 'b', 'aa', 'bb']</code>",
                "<code>['a1', 'a2', 'b1', 'b2']</code>"
              ],
              "answer": 1,
              "explain": "El primer <code>for</code> es el bucle externo: para <code>\"a\"</code> recorre 1 y 2, luego para <code>\"b\"</code>. Multiplicar una cadena por un entero la repite."
            },
            {
              "q": "¿Cuál es la diferencia principal entre <code>[x * 2 for x in datos]</code> y <code>(x * 2 for x in datos)</code>?",
              "options": [
                "La primera construye la lista completa en memoria; la segunda devuelve un generador que calcula cada valor cuando se lo pide",
                "La segunda devuelve una tupla inmutable con los resultados",
                "Ninguna: los paréntesis son opcionales y ambas devuelven una lista",
                "La primera es perezosa y la segunda calcula todo de inmediato"
              ],
              "answer": 0,
              "explain": "Con paréntesis no se obtiene una tupla sino un objeto <code>generator</code>, que aplica evaluación bajo demanda y se agota tras recorrerse."
            }
          ]
        },
        {
          "id": "n4-c3",
          "code": "C3",
          "title": "Decoradores y clausuras",
          "summary": "Un <strong>decorador</strong> es una función que recibe una función como parámetro y devuelve otra función como resultado. Permite agregar conducta antes o después de la original sin modificar su código. Se apoya en dos ideas: las funciones son objetos de primera clase y las funciones internas forman <strong>clausuras</strong>.",
          "keyPoints": [
            {
              "term": "Funciones de primera clase",
              "text": "Una función puede asignarse a una variable, pasarse como argumento y devolverse desde otra función, igual que cualquier valor."
            },
            {
              "term": "Clausura (closure)",
              "text": "Una función definida dentro de otra recuerda las variables de la función externa aunque esta ya haya terminado.<pre><code>def crear_multiplicador(k):\n    def multiplicar(x):\n        return x * k\n    return multiplicar\n\ntriple = crear_multiplicador(3)\nprint(triple(5))</code></pre>"
            },
            {
              "term": "Sintaxis @",
              "text": "Escribir <code>@mi_decorador</code> sobre <code>def imp</code> equivale a <code>imp = mi_decorador(imp)</code>. El decorador se ejecuta una sola vez, al definir la función, no en cada llamada."
            },
            {
              "term": "Modificación de conducta",
              "text": "La función interna (envoltura) hace algo extra, llama a la original con <code>funcion(*args)</code> y devuelve su resultado. Si la envoltura no hace <code>return</code>, toda llamada decorada devuelve <code>None</code>. Usos citados: logging, permisos, caché, medición de tiempos."
            },
            {
              "term": "Reemplazo de __name__",
              "text": "Después de decorar, el nombre <code>imp</code> apunta a la envoltura, así que <code>imp.__name__</code> vale <code>\"nueva\"</code>. Dentro de la envoltura, <code>funcion.__name__</code> sigue siendo el nombre original."
            }
          ],
          "example": {
            "title": "Ejemplo resuelto: decorador de depuración (Clase 9)",
            "statement": "Decorar <code>imp</code> para que, antes de ejecutarse, imprima el nombre de la función llamada. Indicar la salida.",
            "steps": [
              "<pre><code>def mi_decorador(funcion):\n    def nueva(*args):\n        print(\"Llamada a la función\", funcion.__name__)\n        retorno = funcion(*args)\n        return retorno\n    return nueva\n\n@mi_decorador\ndef imp(s):\n    print(s)\n\nimp(\"hola\")\nprint(imp.__name__)</code></pre>",
              "Al definir <code>imp</code>, Python ejecuta <code>imp = mi_decorador(imp)</code>: el nombre <code>imp</code> pasa a referirse a <code>nueva</code>.",
              "<code>imp(\"hola\")</code> ejecuta <code>nueva(\"hola\")</code>: imprime el mensaje con <code>funcion.__name__</code> (la original, <code>imp</code>) y luego llama a la original, que imprime <code>hola</code>.",
              "<code>imp.__name__</code> muestra <code>nueva</code>, porque el objeto guardado en <code>imp</code> es la envoltura."
            ],
            "result": "<pre><code>Llamada a la función imp\nhola\nnueva</code></pre>"
          },
          "examTip": "Las dos preguntas clásicas del parcial: por qué un contador dentro del decorador no vuelve a 0 (la envoltura es una clausura sobre una variable de la función externa, que se ejecutó una sola vez) y por qué <code>f.__name__</code> no muestra el nombre original (el decorador reemplazó la función por la envoltura).",
          "sources": [
            "Clase 9.pdf",
            "Guia PY",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>def gritar(f):\n    def envoltura(texto):\n        return f(texto).upper()\n    return envoltura\n\n@gritar\ndef saludar(nombre):\n    return \"hola \" + nombre\n\nprint(saludar(\"ana\"))\nprint(saludar.__name__)</code></pre>",
              "options": [
                "<code>HOLA ANA<br>saludar</code>",
                "<code>hola ana<br>saludar</code>",
                "<code>HOLA ANA<br>gritar</code>",
                "<code>HOLA ANA<br>envoltura</code>"
              ],
              "answer": 3,
              "explain": "<code>saludar</code> quedó reemplazada por <code>envoltura</code>, que pasa a mayúsculas el resultado de la original; por eso su <code>__name__</code> es <code>envoltura</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>def deco(f):\n    print(\"decorando\", f.__name__)\n    return f\n\n@deco\ndef g():\n    print(\"g\")\n\nprint(\"inicio\")\ng()</code></pre>",
              "options": [
                "<code>inicio<br>g</code>",
                "<code>inicio<br>g<br>decorando g</code>",
                "<code>decorando g<br>inicio<br>g</code>",
                "<code>inicio<br>decorando g<br>g</code>"
              ],
              "answer": 2,
              "explain": "El decorador se ejecuta al definir la función, antes del <code>print(\"inicio\")</code>. Como devuelve la misma <code>f</code>, llamar a <code>g()</code> no vuelve a pasar por <code>deco</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>def deco(f):\n    def nueva(*args):\n        f(*args)\n    return nueva\n\n@deco\ndef suma(a, b):\n    return a + b\n\nprint(suma(2, 3))</code></pre>",
              "options": [
                "<code>nueva</code>",
                "<code>None</code>",
                "<code>5</code>",
                "<code>TypeError</code>"
              ],
              "answer": 1,
              "explain": "La envoltura llama a la original pero no devuelve su resultado; una función sin <code>return</code> devuelve <code>None</code>. La corrección es <code>return f(*args)</code>."
            }
          ]
        },
        {
          "id": "n4-c4",
          "code": "C4",
          "title": "Tratamiento de excepciones",
          "summary": "Las <strong>excepciones</strong> son errores detectados durante la ejecución, como dividir por 0 o abrir un archivo inexistente. Sin tratamiento, el programa se detiene y muestra el <em>traceback</em>. Se capturan con <code>try/except</code>, que admite además <code>else</code> y <code>finally</code>, y el programador puede definir y lanzar las propias con <code>raise</code>.",
          "keyPoints": [
            {
              "term": "try / except",
              "text": "<code>try</code> encierra el código que podría fallar; <code>except Tipo as e</code> indica el tratamiento. Pueden encadenarse varios <code>except</code>, uno puede atender varios tipos con una tupla, y un <code>except</code> solo atrapa cualquier error."
            },
            {
              "term": "else y finally",
              "text": "<code>else</code> se ejecuta solo si el <code>try</code> terminó sin excepción. <code>finally</code> se ejecuta siempre, haya o no excepción (tareas de limpieza). Si ningún <code>except</code> coincide, <code>finally</code> corre igual y luego la excepción se propaga.<pre><code>try:\n    int(\"x\")\nfinally:\n    print(\"limpieza\")</code></pre>"
            },
            {
              "term": "Jerarquía de captura",
              "text": "Todas heredan de <code>BaseException</code>; <code>Exception</code> es la base de las que no son de salida, y por ejemplo <code>ZeroDivisionError</code> hereda de <code>ArithmeticError</code>. Un <code>except</code> de una clase padre atrapa a sus hijas, y se evalúan en orden: el primero que coincide gana.<pre><code>try:\n    1 / 0\nexcept ArithmeticError:\n    print(\"aritmético\")\nexcept ZeroDivisionError:\n    print(\"división por cero\")</code></pre>"
            },
            {
              "term": "Excepciones personalizadas",
              "text": "Basta crear una clase que herede de <code>Exception</code> (o de una de sus hijas) y lanzarla con <code>raise</code>. Al imprimir la excepción capturada se ve el mensaje pasado al constructor.<pre><code>class SaldoInsuficiente(Exception):\n    pass\n\ntry:\n    raise SaldoInsuficiente(\"Falta 30\")\nexcept SaldoInsuficiente as e:\n    print(\"Error:\", e)</code></pre>"
            },
            {
              "term": "Excepciones frecuentes",
              "text": "<code>ZeroDivisionError</code> (división por cero), <code>ValueError</code> (valor inadecuado, como <code>int(\"x\")</code>), <code>TypeError</code> (tipo inadecuado, como comparar <code>str</code> con <code>int</code>), <code>NameError</code> (variable inexistente), <code>FileNotFoundError</code> (archivo inexistente)."
            }
          ],
          "table": {
            "title": "¿Cuándo se ejecuta cada bloque?",
            "headers": [
              "Bloque",
              "Sin excepción en try",
              "Con excepción capturada",
              "Con excepción no capturada"
            ],
            "rows": [
              [
                "<code>except</code>",
                "No",
                "Sí (el primero que coincide)",
                "No"
              ],
              [
                "<code>else</code>",
                "Sí",
                "No",
                "No"
              ],
              [
                "<code>finally</code>",
                "Sí",
                "Sí",
                "Sí, y luego se propaga el error"
              ]
            ]
          },
          "example": {
            "title": "Ejemplo resuelto: try/except/else/finally completo",
            "statement": "Indicar qué imprimen las tres llamadas a <code>dividir</code>.",
            "steps": [
              "<pre><code>def dividir(a, b):\n    try:\n        r = a / b\n    except ZeroDivisionError:\n        print(\"No se puede dividir por cero\")\n    except (TypeError, ValueError) as e:\n        print(\"Dato inválido:\", type(e).__name__)\n    else:\n        print(\"Resultado:\", r)\n    finally:\n        print(\"Fin de dividir\")\n\ndividir(10, 4)\ndividir(1, 0)\ndividir(1, \"x\")</code></pre>",
              "<code>dividir(10, 4)</code>: no hay error, se ejecuta <code>else</code> (<code>Resultado: 2.5</code>) y luego <code>finally</code>.",
              "<code>dividir(1, 0)</code>: se lanza <code>ZeroDivisionError</code>, lo atrapa el primer <code>except</code>; <code>else</code> no corre; <code>finally</code> sí.",
              "<code>dividir(1, \"x\")</code>: dividir un entero por una cadena lanza <code>TypeError</code>, que entra en el <code>except</code> con tupla; <code>finally</code> se ejecuta igual."
            ],
            "result": "<pre><code>Resultado: 2.5\nFin de dividir\nNo se puede dividir por cero\nFin de dividir\nDato inválido: TypeError\nFin de dividir</code></pre>"
          },
          "examTip": "Ordenar los <code>except</code> de lo más específico a lo más general: un <code>except Exception</code> o <code>except ArithmeticError</code> antes de <code>ZeroDivisionError</code> deja inalcanzable al segundo. La lista de la diapositiva que menciona <code>StandardError</code> corresponde a Python 2; en Python 3 <code>ArithmeticError</code> hereda directamente de <code>Exception</code>.",
          "sources": [
            "Clase 9.pdf",
            "Guia PY",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>try:\n    x = int(\"12\")\nexcept ValueError:\n    print(\"A\")\nelse:\n    print(\"B\", x)\nfinally:\n    print(\"C\")</code></pre>",
              "options": [
                "<code>B 12<br>C</code>",
                "<code>A<br>C</code>",
                "<code>B 12</code>",
                "<code>A<br>B 12<br>C</code>"
              ],
              "answer": 0,
              "explain": "La conversión funciona, así que no entra al <code>except</code>; corre <code>else</code> y después, como siempre, <code>finally</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>class EdadInvalida(Exception):\n    pass\n\ndef validar(edad):\n    if edad &lt; 0:\n        raise EdadInvalida(\"Edad negativa: \" + str(edad))\n    return edad\n\ntry:\n    validar(-3)\nexcept Exception as e:\n    print(type(e).__name__, \"-\", e)</code></pre>",
              "options": [
                "<code>Exception - Edad negativa: -3</code>",
                "<code>ValueError - Edad negativa: -3</code>",
                "<code>No imprime nada: except Exception no captura excepciones propias</code>",
                "<code>EdadInvalida - Edad negativa: -3</code>"
              ],
              "answer": 3,
              "explain": "<code>EdadInvalida</code> hereda de <code>Exception</code>, por eso la atrapa <code>except Exception</code>; pero el objeto sigue siendo de su propia clase, y <code>print(e)</code> muestra el mensaje del constructor."
            },
            {
              "q": "¿Qué imprime el siguiente fragmento?<pre><code>try:\n    1 / 0\nexcept ArithmeticError:\n    print(\"aritmético\")\nexcept ZeroDivisionError:\n    print(\"división por cero\")</code></pre>",
              "options": [
                "<code>aritmético<br>división por cero</code>",
                "<code>ZeroDivisionError: division by zero</code>",
                "<code>aritmético</code>",
                "<code>división por cero</code>"
              ],
              "answer": 2,
              "explain": "<code>ZeroDivisionError</code> es hija de <code>ArithmeticError</code>; el primer <code>except</code> que coincide la captura y el segundo nunca se evalúa."
            }
          ]
        },
        {
          "id": "n4-c5",
          "code": "C5",
          "title": "Módulos y paquetes",
          "summary": "Un <strong>módulo</strong> es la unidad lógica de organización del código y su contrapartida física es un archivo <code>.py</code>. Un <strong>paquete</strong> organiza módulos: es un directorio que contiene un archivo <code>__init__.py</code> y agrupa módulos relacionados.",
          "keyPoints": [
            {
              "term": "Módulo",
              "text": "Cada archivo Python en disco equivale a un módulo. Se importa con <code>import</code> seguido del nombre del archivo sin la extensión, y sus objetos se usan con el prefijo: <code>modulo.mi_funcion()</code>."
            },
            {
              "term": "from-import",
              "text": "<code>from modulo import MiClase</code> trae el objeto indicado al espacio de nombres actual, de modo que se usa sin prefijo. Si Python no encuentra el módulo lanza <code>ImportError</code> (en Python 3, concretamente <code>ModuleNotFoundError</code>, que es subclase de <code>ImportError</code>)."
            },
            {
              "term": "__name__ y __main__",
              "text": "Los módulos son objetos de tipo <code>module</code>. Su atributo <code>__name__</code> vale <code>\"__main__\"</code> si el archivo se ejecuta directamente y el nombre del módulo si se importa. Así, <code>if __name__ == \"__main__\":</code> incluye código que solo corre al ejecutarlo como programa."
            },
            {
              "term": "__doc__",
              "text": "Si la primera línea del cuerpo del módulo es una cadena, esa es su documentación (<em>docstring</em>) y queda en <code>__doc__</code>; si no, vale <code>None</code>."
            },
            {
              "term": "Paquete",
              "text": "Directorio con un archivo <code>__init__.py</code> (habitualmente vacío, aunque puede definir elementos del paquete, como una constante <code>DRIVER</code>). Un módulo pertenece al paquete si su archivo está en ese directorio, y se importa como <code>import paquete.modulo</code>. Según la Guía, <code>__init__.py</code> es obligatorio en paquetes regulares y opcional en los <em>namespace packages</em> de Python 3.3+."
            }
          ],
          "table": {
            "title": "Módulo vs paquete",
            "headers": [
              "Aspecto",
              "Módulo",
              "Paquete"
            ],
            "rows": [
              [
                "Nivel físico",
                "Un archivo <code>.py</code>",
                "Un directorio"
              ],
              [
                "Organiza",
                "Funciones, clases y variables",
                "Módulos y subpaquetes"
              ],
              [
                "Requisito",
                "Ser un archivo Python",
                "Contener <code>__init__.py</code> (paquete regular)"
              ],
              [
                "Importación",
                "<code>import modulo</code>",
                "<code>import paquete.modulo</code>"
              ]
            ]
          },
          "example": {
            "title": "Ejemplo resuelto: módulo con guarda __main__ y paquete bbdd",
            "statement": "Estructura de archivos:<pre><code>mi_app/\n    modulo.py\n    main.py\n    bbdd/\n        __init__.py      # DRIVER = \"sqlite\"\n        conexion.py      # def conectar(): return \"conectado\"</code></pre>Contenido de <code>modulo.py</code>:<pre><code>\"\"\"Módulo de ejemplo.\"\"\"\ndef mi_funcion():\n    print(\"una funcion\")\n\nclass MiClase:\n    def __init__(self):\n        print(\"una clase\")\n\nprint(\"__name__ vale\", __name__)\nif __name__ == \"__main__\":\n    mi_funcion()</code></pre>Indicar qué se imprime al ejecutar <code>python3 modulo.py</code> y al ejecutar <code>python3 main.py</code>.",
            "steps": [
              "Contenido de <code>main.py</code>:<pre><code>import modulo\nmodulo.mi_funcion()\nprint(modulo.__doc__)\nfrom modulo import MiClase\nobj = MiClase()\nimport bbdd.conexion\nprint(bbdd.DRIVER, bbdd.conexion.conectar())\nprint(type(modulo).__name__)\ntry:\n    import modulo_inexistente\nexcept ImportError as e:\n    print(type(e).__name__, issubclass(type(e), ImportError))</code></pre>",
              "<code>python3 modulo.py</code>: el archivo es el programa principal, <code>__name__</code> vale <code>__main__</code> y se ejecuta el bloque protegido:<pre><code>__name__ vale __main__\nuna funcion</code></pre>",
              "<code>python3 main.py</code>: al importarlo, <code>__name__</code> vale <code>modulo</code> y el bloque protegido no corre. El segundo import (<code>from modulo import MiClase</code>) no vuelve a ejecutar el módulo:<pre><code>__name__ vale modulo\nuna funcion\nMódulo de ejemplo.\nuna clase\nsqlite conectado\nmodule\nModuleNotFoundError True</code></pre>",
              "<code>bbdd.DRIVER</code> sale del <code>__init__.py</code> del paquete; <code>bbdd.conexion</code> es el módulo dentro del directorio."
            ],
            "result": "Ejecutado directamente: <code>__name__ == \"__main__\"</code>. Importado: <code>__name__ == \"modulo\"</code>."
          },
          "examTip": "Pregunta típica: diferencia entre módulo (un archivo <code>.py</code>) y paquete (un directorio con <code>__init__.py</code> que agrupa módulos). Otra: para qué sirve <code>if __name__ == \"__main__\":</code>, que evita que el código de prueba de un módulo se ejecute al importarlo.",
          "sources": [
            "Clase 9.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "El archivo <code>util.py</code> contiene:<pre><code>print(\"cargando util\")\nif __name__ == \"__main__\":\n    print(\"prueba\")</code></pre>¿Qué imprime <code>python3 app.py</code> si <code>app.py</code> contiene <code>import util</code> y luego <code>import util</code> otra vez?",
              "options": [
                "No imprime nada",
                "<code>cargando util</code>",
                "<code>cargando util<br>prueba</code>",
                "<code>cargando util<br>cargando util</code>"
              ],
              "answer": 1,
              "explain": "Al importarlo, <code>__name__</code> vale <code>util</code>, así que el bloque protegido no corre. El código del módulo se ejecuta solo en la primera importación."
            },
            {
              "q": "¿Qué hace que Python trate a un directorio como un paquete regular?",
              "options": [
                "Contener un archivo <code>__init__.py</code>",
                "Tener el mismo nombre que un módulo <code>.py</code>",
                "Contener un archivo <code>__main__.py</code>",
                "Haberlo importado con <code>from</code>"
              ],
              "answer": 0,
              "explain": "Según la Clase 9, hace falta crear <code>__init__.py</code> en la carpeta; suele estar vacío, aunque puede definir elementos del paquete."
            },
            {
              "q": "¿Qué ocurre al ejecutar <code>import noexiste</code> si no hay ningún módulo con ese nombre?",
              "options": [
                "Se lanza <code>NameError</code>",
                "Se crea un módulo vacío llamado <code>noexiste</code>",
                "Se lanza <code>FileNotFoundError</code>",
                "Se lanza <code>ModuleNotFoundError</code>, que es subclase de <code>ImportError</code>"
              ],
              "answer": 3,
              "explain": "La Clase 9 indica <code>ImportError</code>; en Python 3 la clase concreta es <code>ModuleNotFoundError: No module named 'noexiste'</code>, que se puede atrapar con <code>except ImportError</code>."
            }
          ]
        }
      ]
    },
    {
      "id": "n4-p",
      "number": "B",
      "title": "Sub-rama Práctica",
      "topics": [
        {
          "id": "n4-p1",
          "code": "P1",
          "title": "Trazabilidad de generadores",
          "summary": "Ejercicio tipo parcial: determinar qué imprimen <code>next()</code> y <code>sum()</code> sobre un generador que ya fue consumido en parte. La clave es que cada valor se produce una sola vez y lo consumido no vuelve.",
          "keyPoints": [
            {
              "term": "Paso 1: datos de origen",
              "text": "Reemplazar el valor personal (D) y escribir la lista completa antes de razonar sobre el generador."
            },
            {
              "term": "Paso 2: qué produce el generador",
              "text": "Aplicar el <code>if</code> y la expresión de la expresión generadora para listar, en orden, los valores que entregaría. Todavía no se calculó ninguno."
            },
            {
              "term": "Paso 3: tachar lo consumido",
              "text": "Cada <code>next(gen)</code> consume exactamente un valor. <code>sum()</code>, <code>list()</code> y <code>for</code> consumen todo lo que quede."
            },
            {
              "term": "Paso 4: generador agotado",
              "text": "Después de agotarse: <code>sum(gen)</code> da <code>0</code>, <code>list(gen)</code> da <code>[]</code> y <code>next(gen)</code> lanza <code>StopIteration</code>."
            },
            {
              "term": "Funciones con yield y print",
              "text": "Si la función generadora imprime, los mensajes aparecen recién cuando se pide cada valor, intercalados con las salidas del programa principal."
            }
          ],
          "example": {
            "title": "Ejercicio resuelto (estilo T1 del 2.º parcial, con D = 5)",
            "statement": "Indicar exactamente qué imprime, línea por línea. Justificar por qué <code>sum(gen)</code> no suma los tres valores mayores que D.<pre><code>D = 5\nnums = [D, D + 1, D + 2, D + 3]\npares = list(filter(lambda n: n % 2 == 0, nums))\ndobles = list(map(lambda n: n * 2, pares))\nprint(pares)\nprint(dobles)\ngen = (n * 10 for n in nums if n &gt; D)\nprint(next(gen), next(gen))\nprint(sum(gen))\nprint(sum(gen))</code></pre>",
            "steps": [
              "Con D = 5: <code>nums = [5, 6, 7, 8]</code>. <code>filter</code> conserva los pares: <code>[6, 8]</code>; <code>map</code> los duplica: <code>[12, 16]</code>.",
              "<code>gen</code> produciría, en orden, <code>60, 70, 80</code> (los mayores que 5, por 10).",
              "<code>print(next(gen), next(gen))</code> consume dos valores: <code>60 70</code>.",
              "El primer <code>sum(gen)</code> solo encuentra el <code>80</code>; el segundo encuentra el generador agotado y da <code>0</code>. Un <code>next(gen)</code> posterior lanzaría <code>StopIteration</code>.",
              "Salida verificada:<pre><code>D = 5\nnums = [D, D + 1, D + 2, D + 3]\npares = list(filter(lambda n: n % 2 == 0, nums))\ndobles = list(map(lambda n: n * 2, pares))\nprint(pares)\nprint(dobles)\ngen = (n * 10 for n in nums if n &gt; D)\nprint(next(gen), next(gen))\nprint(sum(gen))\nprint(sum(gen))</code></pre>",
              "Variante con función generadora: los <code>print</code> internos se intercalan.<pre><code>def pares_hasta(limite):\n    n = 0\n    while n &lt;= limite:\n        print(\"produce\", n)\n        yield n\n        n += 2\n\ng = pares_hasta(8)\nprint(next(g))\nprint(next(g))\nprint(sum(g))\nprint(list(g))</code></pre>",
              "Justificación (prosa, máx. 60 palabras): el generador entrega sus valores bajo demanda y no los guarda; las dos llamadas a <code>next</code> ya consumieron 60 y 70, así que <code>sum</code> solo recibe el 80. Una lista conservaría los tres valores y podría recorrerse varias veces."
            ],
            "result": "<pre><code>[6, 8]\n[12, 16]\n60 70\n80\n0</code></pre>"
          },
          "examTip": "Si después hay que reutilizar los datos (por ejemplo, para varias rutas de Flask como en el 2.º parcial), se guarda <code>list(generador)</code>: el generador solo se puede recorrer una vez.",
          "sources": [
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf",
            "Clase 9.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>def contar(n):\n    for i in range(1, n + 1):\n        print(\"genera\", i)\n        yield i\n\ng = contar(3)\nprint(next(g))\nprint(sum(g))</code></pre>",
              "options": [
                "<code>genera 1<br>1<br>genera 2<br>genera 3<br>6</code>",
                "<code>1<br>5</code>",
                "<code>genera 1<br>1<br>genera 2<br>genera 3<br>5</code>",
                "<code>genera 1<br>genera 2<br>genera 3<br>1<br>6</code>"
              ],
              "answer": 2,
              "explain": "El cuerpo corre solo al pedir valores: <code>next</code> imprime «genera 1» y entrega 1; <code>sum</code> pide el resto, imprime «genera 2» y «genera 3» y suma 2 + 3 = 5."
            },
            {
              "q": "¿Qué imprime?<pre><code>gen = (x * x for x in [1, 2, 3])\nlista = list(gen)\nprint(sum(gen), sum(lista))</code></pre>",
              "options": [
                "<code>6 14</code>",
                "<code>0 14</code>",
                "<code>14 14</code>",
                "<code>14 0</code>"
              ],
              "answer": 1,
              "explain": "<code>list(gen)</code> agotó el generador, por eso <code>sum(gen)</code> da 0. La lista conserva <code>[1, 4, 9]</code> y suma 14."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>g = (n for n in [4, 5])\nprint(next(g), next(g), next(g))</code></pre>",
              "options": [
                "Se piden tres valores a un generador que produce dos: el tercer <code>next</code> lanza <code>StopIteration</code>; hay que pedir solo dos o recorrerlo con <code>for</code>",
                "Imprime <code>4 5 None</code>: el tercer <code>next</code> devuelve <code>None</code>",
                "Imprime <code>4 5 4</code>: el generador vuelve a empezar",
                "Lanza <code>TypeError</code> porque un generador no admite <code>next</code>"
              ],
              "answer": 0,
              "explain": "Un generador agotado no reinicia ni devuelve <code>None</code>: <code>next</code> lanza <code>StopIteration</code>. Un <code>for</code> detecta ese fin automáticamente."
            }
          ]
        },
        {
          "id": "n4-p2",
          "code": "P2",
          "title": "Decoradores contadores y medidores",
          "summary": "Ejercicio tipo parcial: escribir un decorador que cuente las llamadas a una función o que mida su tiempo de ejecución, y explicar por qué el contador persiste entre llamadas y por qué <code>__name__</code> cambia.",
          "keyPoints": [
            {
              "term": "Plantilla",
              "text": "<code>def deco(funcion):</code> define una envoltura <code>def nueva(*args):</code> que hace el trabajo extra, llama a <code>funcion(*args)</code>, devuelve su resultado, y al final <code>return nueva</code>."
            },
            {
              "term": "Contador con clausura",
              "text": "El estado se guarda en una variable de la función externa, que se ejecuta una sola vez al decorar. La cátedra usa una lista mutable <code>llamadas = [0]</code> y la modifica con <code>llamadas[0] += 1</code>."
            },
            {
              "term": "Un contador por función",
              "text": "Cada aplicación del decorador crea una clausura nueva: dos funciones decoradas con el mismo decorador llevan cuentas independientes."
            },
            {
              "term": "Medidor",
              "text": "Tomar el tiempo antes y después de la llamada (por ejemplo con <code>time.perf_counter()</code>), imprimir la diferencia y devolver el resultado de la original."
            },
            {
              "term": "__name__ y apilado",
              "text": "La función decorada pasa a llamarse como la envoltura (<code>nueva</code>). Con dos decoradores apilados, el de abajo se aplica primero y el de arriba envuelve al resultado, por lo que ve la envoltura como <code>funcion</code>."
            }
          ],
          "example": {
            "title": "Ejercicio resuelto: contador de llamadas y medidor de tiempo",
            "statement": "Escribir <code>contar_llamadas</code>, que imprima <code>Llamada N a &lt;nombre&gt;</code> antes de cada ejecución, y <code>medir</code>, que imprima cuánto tardó la función. Aplicarlos a <code>potencia</code> y a <code>esperar</code> y mostrar la salida.",
            "steps": [
              "<pre><code>import time\n\ndef contar_llamadas(funcion):\n    llamadas = [0]\n    def nueva(*args):\n        llamadas[0] += 1\n        print(\"Llamada\", llamadas[0], \"a\", funcion.__name__)\n        return funcion(*args)\n    return nueva\n\ndef medir(funcion):\n    def nueva(*args):\n        inicio = time.perf_counter()\n        resultado = funcion(*args)\n        fin = time.perf_counter()\n        print(funcion.__name__, \"tardó\", round(fin - inicio, 1), \"s\")\n        return resultado\n    return nueva\n\n@contar_llamadas\ndef potencia(base, exp):\n    return base ** exp\n\n@medir\ndef esperar(seg):\n    time.sleep(seg)\n    return \"listo\"\n\nprint(potencia(2, 3))\nprint(potencia(3, 2))\nprint(potencia.__name__)\nprint(esperar(0.2))\nprint(esperar.__name__)</code></pre>",
              "<code>contar_llamadas</code> se ejecuta una vez, al decorar <code>potencia</code>: ahí se crea <code>llamadas = [0]</code>. Cada llamada posterior ejecuta <code>nueva</code>, que incrementa esa misma lista; por eso la cuenta va 1, 2 y no vuelve a 0.",
              "<code>funcion.__name__</code> dentro de la envoltura muestra el nombre original (<code>potencia</code>, <code>esperar</code>), pero <code>potencia.__name__</code> afuera muestra <code>nueva</code>: el decorador reemplazó la función por su envoltura.",
              "<code>medir</code> devuelve <code>resultado</code>; sin ese <code>return</code>, <code>print(esperar(0.2))</code> mostraría <code>None</code>. El tiempo exacto varía entre ejecuciones; con <code>round(..., 1)</code> se observó <code>0.2</code>."
            ],
            "result": "<pre><code>Llamada 1 a potencia\n8\nLlamada 2 a potencia\n9\nnueva\nesperar tardó 0.2 s\nlisto\nnueva</code></pre>"
          },
          "examTip": "Justificaciones esperadas: el contador persiste porque la envoltura es una clausura sobre la lista creada al decorar; la última línea imprime <code>nueva</code> porque el nombre ahora apunta a la envoltura. El material no usa <code>functools.wraps</code> y el 2.º parcial prohibía <code>functools</code>, así que se espera explicar el reemplazo, no evitarlo.",
          "sources": [
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf",
            "Clase 9.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>def a(f):\n    def nueva(*args):\n        print(\"a -&gt;\", f.__name__)\n        return f(*args)\n    return nueva\n\ndef b(f):\n    def envoltura(*args):\n        print(\"b -&gt;\", f.__name__)\n        return f(*args)\n    return envoltura\n\n@a\n@b\ndef saludo():\n    return \"hola\"\n\nprint(saludo())</code></pre>",
              "options": [
                "<code>a -&gt; saludo<br>b -&gt; saludo<br>hola</code>",
                "<code>b -&gt; saludo<br>a -&gt; envoltura<br>hola</code>",
                "<code>a -&gt; nueva<br>b -&gt; envoltura<br>hola</code>",
                "<code>a -&gt; envoltura<br>b -&gt; saludo<br>hola</code>"
              ],
              "answer": 3,
              "explain": "Equivale a <code>saludo = a(b(saludo))</code>. Al llamar, corre primero la envoltura de <code>a</code>, cuya <code>f</code> es la envoltura de <code>b</code>; luego la de <code>b</code>, cuya <code>f</code> es la original."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>def contar(funcion):\n    llamadas = 0\n    def nueva(*args):\n        llamadas += 1\n        print(\"Llamada\", llamadas)\n        return funcion(*args)\n    return nueva\n\n@contar\ndef doble(x):\n    return x * 2\n\nprint(doble(4))</code></pre>",
              "options": [
                "Lanza <code>NameError</code> porque <code>funcion</code> no está definida dentro de <code>nueva</code>",
                "Imprime <code>Llamada 0</code> porque el contador se reinicia en cada llamada",
                "Lanza <code>UnboundLocalError</code>: <code>llamadas += 1</code> la vuelve local a <code>nueva</code>; se arregla guardando el contador en una lista (<code>llamadas = [0]</code> y <code>llamadas[0] += 1</code>)",
                "Imprime <code>Llamada 1</code> y <code>8</code>; no tiene errores"
              ],
              "answer": 2,
              "explain": "Asignar a un nombre dentro de una función lo hace local, y se lee antes de tener valor. Mutar una lista no reasigna el nombre, por eso la versión de la cátedra con <code>[0]</code> funciona."
            },
            {
              "q": "Con el decorador <code>contar_llamadas</code> del ejemplo, ¿qué imprime?<pre><code>def contar_llamadas(funcion):\n    llamadas = [0]\n    def nueva(*args):\n        llamadas[0] += 1\n        print(\"Llamada\", llamadas[0], \"a\", funcion.__name__)\n        return funcion(*args)\n    return nueva\n\n@contar_llamadas\ndef f():\n    return 1\n\n@contar_llamadas\ndef g():\n    return 2\n\nf()\ng()\nf()</code></pre>",
              "options": [
                "<code>Llamada 1 a nueva<br>Llamada 1 a nueva<br>Llamada 2 a nueva</code>",
                "<code>Llamada 1 a f<br>Llamada 1 a g<br>Llamada 2 a f</code>",
                "<code>Llamada 1 a f<br>Llamada 2 a g<br>Llamada 3 a f</code>",
                "<code>Llamada 1 a f<br>Llamada 1 a g<br>Llamada 1 a f</code>"
              ],
              "answer": 1,
              "explain": "Cada decoración ejecuta <code>contar_llamadas</code> de nuevo y crea su propia lista, así que <code>f</code> y <code>g</code> cuentan por separado; dentro, <code>funcion.__name__</code> es el nombre original."
            }
          ]
        },
        {
          "id": "n4-p3",
          "code": "P3",
          "title": "Excepciones con finally",
          "summary": "Ejercicio tipo parcial: manejar errores de conversión (<code>int()</code>) o de archivos (<code>open()</code>) con <code>try/except/else/finally</code>, garantizando que el bloque <code>finally</code> se ejecute en todos los casos.",
          "keyPoints": [
            {
              "term": "Errores de conversión",
              "text": "<code>int(\"abc\")</code> e <code>int(\"4.5\")</code> lanzan <code>ValueError</code>. Comparar una cadena con un entero (<code>\"10\" &gt; 20</code>) lanza <code>TypeError</code>."
            },
            {
              "term": "Errores de archivo",
              "text": "Abrir para lectura un archivo inexistente lanza <code>FileNotFoundError</code>, que deriva de <code>OSError</code>. La Clase 10 lo menciona como <code>IOError</code>, que en Python 3 es el mismo <code>OSError</code>."
            },
            {
              "term": "try anidados",
              "text": "Un <code>try</code> externo atiende el archivo y uno interno, dentro del bucle, cada conversión: así una línea inválida se informa y se sigue con la siguiente sin abandonar la lectura."
            },
            {
              "term": "finally y return",
              "text": "<code>finally</code> se ejecuta aunque el <code>try</code>, el <code>except</code> o el <code>else</code> terminen con <code>return</code>: primero corre <code>finally</code> y después la función devuelve el valor."
            },
            {
              "term": "Orden de los except",
              "text": "Poner primero las excepciones específicas (<code>ValueError</code>, <code>FileNotFoundError</code>) y al final las generales (<code>Exception</code>); de lo contrario las específicas nunca se alcanzan."
            }
          ],
          "example": {
            "title": "Ejercicio resuelto: conversión y lectura de archivo",
            "statement": "a) Escribir <code>convertir(texto)</code>, que intente pasar el texto a entero y siempre imprima <code>finally de &lt;texto&gt;</code>. b) Escribir <code>sumar_archivo(ruta)</code>, que sume las líneas numéricas de un archivo, informe <code>Línea inválida: &lt;linea&gt;</code> y siga, informe <code>No existe el archivo &lt;ruta&gt;</code> si no existe, e imprima siempre <code>Fin de lectura de &lt;ruta&gt;</code>. El archivo <code>numeros.txt</code> contiene las líneas <code>10</code>, <code>5</code>, <code>abc</code> y <code>7</code>.",
            "steps": [
              "Parte a:<pre><code>def convertir(texto):\n    try:\n        n = int(texto)\n    except ValueError:\n        print(\"No es un entero:\", texto)\n        return None\n    else:\n        print(\"Convertido:\", n)\n        return n\n    finally:\n        print(\"finally de\", texto)\n\nprint(convertir(\"42\"))\nprint(convertir(\"4.5\"))</code></pre>",
              "Con <code>\"42\"</code> no hay error: corre <code>else</code>, que hace <code>return n</code>, pero antes de salir se ejecuta <code>finally</code>. Con <code>\"4.5\"</code>, <code>int</code> lanza <code>ValueError</code>: corre el <code>except</code> y también <code>finally</code>.",
              "Parte b:<pre><code>def sumar_archivo(ruta):\n    total = 0\n    try:\n        with open(ruta) as f:\n            for linea in f:\n                linea = linea.strip()\n                try:\n                    total += int(linea)\n                except ValueError:\n                    print(\"Línea inválida:\", linea)\n    except FileNotFoundError:\n        print(\"No existe el archivo\", ruta)\n        return None\n    else:\n        print(\"Total:\", total)\n        return total\n    finally:\n        print(\"Fin de lectura de\", ruta)\n\nprint(sumar_archivo(\"numeros.txt\"))\nprint(sumar_archivo(\"no_existe.txt\"))</code></pre>",
              "Con <code>numeros.txt</code>, el <code>try</code> interno atrapa el <code>ValueError</code> de <code>abc</code> y suma 10 + 5 + 7 = 22; al no haber error en el externo, corre <code>else</code>. Con <code>no_existe.txt</code>, <code>open</code> lanza <code>FileNotFoundError</code>. En ambos casos se imprime el mensaje de <code>finally</code>."
            ],
            "result": "<pre><code>Línea inválida: abc\nTotal: 22\nFin de lectura de numeros.txt\n22\nNo existe el archivo no_existe.txt\nFin de lectura de no_existe.txt\nNone</code></pre>"
          },
          "examTip": "En el 2.º parcial, con <code>[D, 50, \"10\"]</code> el tercer valor no llega al <code>raise</code>: la comparación <code>monto &gt; saldo</code> ya lanza <code>TypeError</code>. Y el <code>finally</code> imprime en las tres iteraciones, haya o no excepción.",
          "sources": [
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf",
            "Clase 9.pdf",
            "Clase 10.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime? (variante del T3 del 2.º parcial con D = 5)<pre><code>class SaldoInsuficiente(Exception):\n    pass\n\ndef retirar(saldo, monto):\n    if monto &gt; saldo:\n        raise SaldoInsuficiente(\"Falta \" + str(monto - saldo))\n    return saldo - monto\n\nfor monto in [5, 50, \"10\"]:\n    try:\n        print(retirar(20, monto))\n    except SaldoInsuficiente as e:\n        print(\"Error:\", e)\n    except TypeError:\n        print(\"Tipo inválido\")\n    finally:\n        print(\"Fin\", monto)</code></pre>",
              "options": [
                "<code>15<br>Fin 5<br>Error: Falta 30<br>Fin 50<br>Tipo inválido<br>Fin 10</code>",
                "<code>15<br>Fin 5<br>Error: Falta 30<br>Fin 50<br>Error: Falta 10<br>Fin 10</code>",
                "<code>15<br>Error: Falta 30<br>Tipo inválido<br>Fin 10</code>",
                "<code>15<br>Fin 5<br>Error: Falta 30<br>Tipo inválido<br>Fin 10</code>"
              ],
              "answer": 0,
              "explain": "Con 5 se devuelve 15; con 50 se lanza la excepción propia; con <code>\"10\"</code> la comparación entre cadena y entero lanza <code>TypeError</code> antes del <code>raise</code>. <code>finally</code> corre en las tres iteraciones."
            },
            {
              "q": "¿Qué imprime?<pre><code>def f():\n    try:\n        return int(\"x\")\n    except ValueError:\n        return -1\n    finally:\n        print(\"cierre\")\n\nprint(f())</code></pre>",
              "options": [
                "<code>-1</code>",
                "<code>-1<br>cierre</code>",
                "<code>ValueError: invalid literal for int() with base 10: 'x'</code>",
                "<code>cierre<br>-1</code>"
              ],
              "answer": 3,
              "explain": "El <code>except</code> prepara el retorno de -1, pero antes de salir de la función se ejecuta <code>finally</code>; recién después <code>print</code> muestra el valor devuelto."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>texto = \"3.5\"\ntry:\n    n = int(texto)\nexcept Exception:\n    print(\"Error genérico\")\nexcept ValueError:\n    print(\"No es entero\")</code></pre>",
              "options": [
                "Imprime <code>3</code>, porque <code>int</code> trunca la parte decimal de la cadena",
                "Lanza <code>SyntaxError</code> porque no se puede escribir <code>except Exception</code> antes de otro <code>except</code>",
                "Imprime <code>Error genérico</code>: <code>except Exception</code> atrapa también el <code>ValueError</code> y el segundo bloque nunca se alcanza; hay que poner <code>except ValueError</code> primero",
                "Imprime <code>No es entero</code>, porque Python elige el <code>except</code> más específico"
              ],
              "answer": 2,
              "explain": "Los <code>except</code> se evalúan en orden y gana el primero compatible; <code>ValueError</code> es subclase de <code>Exception</code>. Además, <code>int(\"3.5\")</code> no trunca: lanza <code>ValueError</code>."
            }
          ]
        }
      ]
    }
  ]
});
