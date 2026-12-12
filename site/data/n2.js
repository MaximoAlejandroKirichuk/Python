window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  "id": "n2",
  "number": 2,
  "title": "Secuencias, Colecciones y Control",
  "source": "Clases 2 y 3",
  "sections": [
    {
      "id": "n2-c",
      "number": "A",
      "title": "Sub-rama Conceptual",
      "topics": [
        {
          "id": "n2-c1",
          "code": "C1",
          "title": "Secuencias y slicing",
          "summary": "Listas, tuplas y cadenas son <strong>secuencias</strong>: colecciones ordenadas cuyos elementos se acceden por índice desde 0 (o con índices negativos desde el final). El <strong>slicing</strong> <code>s[inicio:fin:salto]</code> devuelve una nueva secuencia con los elementos desde <code>inicio</code> hasta <code>fin</code> <em>excluido</em>; <code>l[:]</code> crea una copia independiente de la lista.",
          "keyPoints": [
            {
              "term": "Índices",
              "text": "<code>s[0]</code> es el primer elemento y <code>s[-1]</code> el último. Una cadena también es una secuencia, así que admite índices y slicing igual que una lista o una tupla."
            },
            {
              "term": "Mecánica de [inicio:fin:salto]",
              "text": "Incluye <code>inicio</code> y excluye <code>fin</code>. Si se omite <code>inicio</code> vale el principio, si se omite <code>fin</code> vale el final, y el <code>salto</code> por defecto es 1."
            },
            {
              "term": "Salto negativo",
              "text": "Recorre de derecha a izquierda: <code>l[::-1]</code> devuelve la secuencia invertida, y <code>l[5:1:-2]</code> va del índice 5 hacia el 2, de dos en dos."
            },
            {
              "term": "Copia vs. alias",
              "text": "<code>b = a</code> no copia: ambos nombres apuntan a la misma lista. <code>c = a[:]</code> crea una lista nueva; modificar <code>c</code> no afecta a <code>a</code>."
            },
            {
              "term": "Copia superficial",
              "text": "<code>l[:]</code> copia el primer nivel: si la lista contiene listas internas, esas sublistas siguen compartidas."
            }
          ],
          "example": {
            "title": "Recorrido completo de slicing",
            "statement": "Indique qué imprime cada línea.<pre><code>l = [10, 20, 30, 40, 50, 60]\nprint(l[0], l[-1])\nprint(l[1:4])\nprint(l[:3])\nprint(l[3:])\nprint(l[-2:])\nprint(l[::2])\nprint(l[::-1])\ncopia = l[:]\nalias = l\ncopia[0] = 99\nalias[1] = 77\nprint(l)\nprint(copia)</code></pre>",
            "steps": [
              "<code>l[1:4]</code> toma los índices 1, 2 y 3 (el 4 queda excluido): <code>[20, 30, 40]</code>.",
              "<code>l[:3]</code> y <code>l[3:]</code> parten la lista en dos sin solaparse; <code>l[-2:]</code> son los dos últimos.",
              "<code>l[::2]</code> toma índices pares (0, 2, 4) y <code>l[::-1]</code> invierte.",
              "<code>alias</code> es la misma lista que <code>l</code>, por eso <code>alias[1] = 77</code> modifica <code>l</code>. <code>copia</code> es independiente: el <code>99</code> no aparece en <code>l</code>."
            ],
            "result": "Salida obtenida:<pre><code>10 60\n[20, 30, 40]\n[10, 20, 30]\n[40, 50, 60]\n[50, 60]\n[10, 30, 50]\n[60, 50, 40, 30, 20, 10]\n[10, 77, 30, 40, 50, 60]\n[99, 20, 30, 40, 50, 60]</code></pre>"
          },
          "examTip": "La trampa más común es incluir el índice <code>fin</code>: <code>l[1:4]</code> tiene 4 − 1 = 3 elementos. Y recuerde que la asignación <code>b = a</code> nunca copia.",
          "sources": [
            "Clase 2.pdf",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>s = \"Python\"\nprint(s[1:4])</code></pre>",
              "options": [
                "<code>Pyt</code>",
                "<code>yth</code>",
                "<code>ytho</code>",
                "<code>ython</code>"
              ],
              "answer": 1,
              "explain": "Índices 1, 2 y 3 de <code>\"Python\"</code>: <code>y</code>, <code>t</code>, <code>h</code>. El índice 4 está excluido."
            },
            {
              "q": "¿Qué imprime?<pre><code>l = [1, 2, 3, 4, 5, 6, 7]\nprint(l[5:1:-2])</code></pre>",
              "options": [
                "<code>[6, 4, 2]</code>",
                "<code>[]</code>",
                "<code>[6, 4]</code>",
                "<code>[2, 4, 6]</code>"
              ],
              "answer": 2,
              "explain": "Con salto −2 se parte del índice 5 (valor 6), luego el 3 (valor 4); el índice 1 es el límite excluido. Resultado: <code>[6, 4]</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>a = [1, 2, 3]\nb = a\nc = a[:]\nb.append(4)\nprint(len(a), len(c))</code></pre>",
              "options": [
                "<code>3 3</code>",
                "<code>4 4</code>",
                "<code>4 3</code>",
                "<code>3 4</code>"
              ],
              "answer": 2,
              "explain": "<code>b</code> es un alias de <code>a</code>, así que el <code>append</code> modifica <code>a</code> (longitud 4). <code>c</code> es una copia hecha con <code>a[:]</code> y conserva 3 elementos."
            }
          ]
        },
        {
          "id": "n2-c2",
          "code": "C2",
          "title": "Listas",
          "summary": "La <strong>lista</strong> (<code>list</code>) es una colección <strong>ordenada, mutable, indexada y que admite duplicados</strong>, de tamaño dinámico. Sus métodos modifican la propia lista: <code>append</code>, <code>extend</code>, <code>insert</code>, <code>pop</code>, <code>remove</code>, <code>index</code>, <code>count</code>, <code>reverse</code> y <code>sort</code>.",
          "keyPoints": [
            {
              "term": "Características",
              "text": "Ordenada (conserva el orden de inserción), mutable (se agregan, quitan o cambian elementos), indexada desde 0 y con duplicados permitidos."
            },
            {
              "term": "Agregar",
              "text": "<code>append(obj)</code> añade un objeto al final; <code>extend(iterable)</code> añade <em>cada</em> elemento del iterable; <code>insert(i, obj)</code> inserta en la posición <code>i</code>."
            },
            {
              "term": "Quitar",
              "text": "<code>pop([i])</code> elimina y <strong>devuelve</strong> el elemento de la posición <code>i</code> (por defecto, el último); <code>remove(valor)</code> elimina la <strong>primera</strong> ocurrencia de ese valor."
            },
            {
              "term": "Consultar",
              "text": "<code>index(valor)</code> devuelve la posición de la primera ocurrencia; <code>count(valor)</code> cuenta cuántas veces aparece."
            },
            {
              "term": "Reordenar en el lugar",
              "text": "<code>reverse()</code> y <code>sort()</code> trabajan sobre la propia lista y devuelven <code>None</code>. <code>sort(reverse=True)</code> ordena de mayor a menor."
            }
          ],
          "example": {
            "title": "Secuencia de métodos",
            "statement": "Siga el estado de la lista después de cada operación.<pre><code>colores = [\"rojo\", \"verde\"]\ncolores.append(\"azul\")\nprint(colores)\ncolores.extend([\"negro\", \"verde\"])\nprint(colores)\ncolores.insert(1, \"blanco\")\nprint(colores)\nprint(colores.index(\"verde\"), colores.count(\"verde\"))\nultimo = colores.pop()\nprint(ultimo, colores)\ncolores.remove(\"rojo\")\nprint(colores)\ncolores.reverse()\nprint(colores)\ncolores.sort()\nprint(colores)\nprint(colores.sort())</code></pre>",
            "steps": [
              "<code>append</code> agrega <code>\"azul\"</code> al final; <code>extend</code> agrega dos elementos sueltos.",
              "<code>insert(1, ...)</code> desplaza a la derecha todo lo que estaba desde la posición 1.",
              "<code>index(\"verde\")</code> devuelve 2 (primera aparición) y <code>count(\"verde\")</code> devuelve 2.",
              "<code>pop()</code> quita y devuelve el último; <code>remove(\"rojo\")</code> quita la primera ocurrencia.",
              "<code>reverse()</code> y <code>sort()</code> modifican la lista; imprimir el resultado de <code>sort()</code> muestra <code>None</code>."
            ],
            "result": "Salida obtenida:<pre><code>['rojo', 'verde', 'azul']\n['rojo', 'verde', 'azul', 'negro', 'verde']\n['rojo', 'blanco', 'verde', 'azul', 'negro', 'verde']\n2 2\nverde ['rojo', 'blanco', 'verde', 'azul', 'negro']\n['blanco', 'verde', 'azul', 'negro']\n['negro', 'azul', 'verde', 'blanco']\n['azul', 'blanco', 'negro', 'verde']\nNone</code></pre>"
          },
          "examTip": "Trampas típicas: <code>x = l.sort()</code> deja <code>x</code> en <code>None</code>; <code>append([3, 4])</code> agrega <em>una</em> lista anidada mientras que <code>extend([3, 4])</code> agrega dos elementos.",
          "sources": [
            "Clase 2.pdf",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>a = [1, 2]\nb = [1, 2]\na.append([3, 4])\nb.extend([3, 4])\nprint(len(a), len(b))</code></pre>",
              "options": [
                "<code>4 4</code>",
                "<code>3 4</code>",
                "<code>4 3</code>",
                "<code>3 3</code>"
              ],
              "answer": 1,
              "explain": "<code>append</code> agrega la lista <code>[3, 4]</code> como un único elemento (longitud 3); <code>extend</code> agrega cada elemento por separado (longitud 4)."
            },
            {
              "q": "¿Qué imprime?<pre><code>nums = [3, 1, 2]\nordenada = nums.sort()\nprint(ordenada, nums)</code></pre>",
              "options": [
                "<code>[1, 2, 3] [1, 2, 3]</code>",
                "<code>[1, 2, 3] [3, 1, 2]</code>",
                "<code>None [1, 2, 3]</code>",
                "<code>None [3, 1, 2]</code>"
              ],
              "answer": 2,
              "explain": "<code>sort()</code> ordena la propia lista y devuelve <code>None</code>, por eso <code>ordenada</code> vale <code>None</code> y <code>nums</code> quedó ordenada."
            },
            {
              "q": "¿Qué imprime?<pre><code>l = [5, 8, 5, 2, 5]\nl.remove(5)\nprint(l)</code></pre>",
              "options": [
                "<code>[8, 2]</code>",
                "<code>[8, 5, 2, 5]</code>",
                "<code>[5, 8, 5, 2]</code>",
                "<code>ValueError</code>"
              ],
              "answer": 1,
              "explain": "<code>remove</code> elimina solo la <strong>primera</strong> ocurrencia del valor; los otros dos <code>5</code> permanecen."
            }
          ]
        },
        {
          "id": "n2-c3",
          "code": "C3",
          "title": "Tuplas",
          "summary": "La <strong>tupla</strong> (<code>tuple</code>) es una secuencia <strong>inmutable</strong> y de tamaño fijo: una vez creada no se pueden cambiar sus elementos. Es más «liviana» que la lista y se aconseja para ahorrar memoria. El verdadero constructor es la <strong>coma</strong>: <code>(5)</code> es un entero, <code>(5,)</code> es una tupla.",
          "keyPoints": [
            {
              "term": "Inmutable",
              "text": "No se puede hacer <code>t[0] = ...</code> (<code>TypeError</code>) ni usar <code>append</code> (<code>AttributeError</code>): las tuplas no tienen métodos que las modifiquen."
            },
            {
              "term": "La coma construye",
              "text": "Los paréntesis solo agrupan. <code>t = 5, 6, 7</code> ya es una tupla, y una tupla de un elemento necesita la coma final: <code>(5,)</code>."
            },
            {
              "term": "Liviana",
              "text": "Ocupa menos memoria que una lista con los mismos elementos; la cátedra la aconseja cuando se quiere ahorrar memoria y los datos no cambiarán."
            },
            {
              "term": "Sigue siendo secuencia",
              "text": "Admite índices, índices negativos y slicing; el slicing devuelve otra tupla."
            },
            {
              "term": "Inmutable no es «congelada»",
              "text": "Si un elemento es mutable (lista, diccionario), su contenido sí puede cambiar: la tupla solo fija <em>a qué objetos</em> apunta."
            }
          ],
          "example": {
            "title": "Constructor, acceso e inmutabilidad",
            "statement": "Indique qué imprime y en qué línea falla.<pre><code>import sys\na = (5)\nb = (5,)\nc = 5, 6, 7\nprint(type(a).__name__, type(b).__name__, type(c).__name__)\nprint(c[0], c[-1], c[1:])\nlista = [1, 2, 3]\ntupla = (1, 2, 3)\nprint(sys.getsizeof(tupla) &lt; sys.getsizeof(lista))\nc[0] = 10</code></pre>",
            "steps": [
              "<code>(5)</code> es solo un entero entre paréntesis; <code>(5,)</code> y <code>5, 6, 7</code> son tuplas porque llevan coma.",
              "El acceso por índice y el slicing funcionan como en las listas; <code>c[1:]</code> devuelve la tupla <code>(6, 7)</code>.",
              "<code>sys.getsizeof</code> confirma que la tupla ocupa menos bytes que la lista equivalente (<code>True</code>).",
              "La última línea intenta modificar un elemento: <code>TypeError</code>."
            ],
            "result": "Salida obtenida:<pre><code>int tuple tuple\n5 7 (6, 7)\nTrue\nTypeError: 'tuple' object does not support item assignment</code></pre>"
          },
          "examTip": "Pregunta de parcial: «¿De qué tipo es S?». Si hay comas sin corchetes ni llaves, es tupla aunque no haya paréntesis. Y si una tupla contiene un diccionario, el diccionario sí puede cambiar.",
          "sources": [
            "Clase 2.pdf",
            "Python Parcial1",
            "Parcial+1+Programacion+en+python(1).pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>x = (\"hola\")\ny = \"hola\",\nprint(type(x).__name__, type(y).__name__, len(y))</code></pre>",
              "options": [
                "<code>tuple tuple 1</code>",
                "<code>str tuple 1</code>",
                "<code>str str 4</code>",
                "<code>str tuple 4</code>"
              ],
              "answer": 1,
              "explain": "Los paréntesis de <code>x</code> solo agrupan, así que es <code>str</code>. La coma final convierte a <code>y</code> en una tupla de un único elemento."
            },
            {
              "q": "¿Qué imprime?<pre><code>t = ([1, 2], \"a\")\nt[0].append(3)\nprint(t)</code></pre>",
              "options": [
                "<code>TypeError: 'tuple' object does not support item assignment</code>",
                "<code>([1, 2, 3], 'a')</code>",
                "<code>([1, 2], 'a')</code>",
                "<code>([1, 2], 'a', 3)</code>"
              ],
              "answer": 1,
              "explain": "No se reasigna ningún elemento de la tupla: se modifica la lista que contiene, que es mutable. La tupla sigue apuntando al mismo objeto."
            },
            {
              "q": "¿Qué está mal en este código?<pre><code>t = (1, 2, 3)\nt.append(4)</code></pre>",
              "options": [
                "Nada, imprime <code>(1, 2, 3, 4)</code>",
                "Las tuplas son inmutables y no tienen <code>append</code>: lanza <code>AttributeError: 'tuple' object has no attribute 'append'</code>",
                "Lanza <code>TypeError</code> porque 4 es un entero",
                "Lanza <code>IndexError</code>"
              ],
              "answer": 1,
              "explain": "Al ser inmutable, la tupla no ofrece métodos de modificación. Si hace falta agregar, se usa una lista o se crea una tupla nueva: <code>t = t + (4,)</code>."
            }
          ]
        },
        {
          "id": "n2-c4",
          "code": "C4",
          "title": "Diccionarios",
          "summary": "El <strong>diccionario</strong> (<code>dict</code>) es una matriz asociativa de pares <strong>clave-valor</strong>: se accede directamente por clave, no por posición. <code>D[k]</code> lanza <code>KeyError</code> si la clave no existe; <code>D.get(k, defecto)</code> devuelve un valor por defecto en su lugar.",
          "keyPoints": [
            {
              "term": "Acceso directo",
              "text": "<code>D[k]</code> devuelve el valor asociado a <code>k</code>; <code>D[k] = v</code> agrega o reemplaza. Si <code>k</code> no existe, la lectura <code>D[k]</code> lanza <code>KeyError</code>."
            },
            {
              "term": "Acceso seguro con get",
              "text": "<code>D.get(k)</code> devuelve <code>None</code> si falta la clave; <code>D.get(k, d)</code> devuelve <code>d</code>. No lanza excepción."
            },
            {
              "term": "keys, values, items",
              "text": "Devuelven las claves, los valores y los pares <code>(clave, valor)</code>. En Python 3 son vistas (<code>dict_keys</code>, <code>dict_items</code>); con <code>list()</code> se convierten en lista."
            },
            {
              "term": "Pertenencia y borrado",
              "text": "<code>k in D</code> comprueba si existe la clave (<code>has_key</code> era de Python 2 y ya no existe). <code>D.pop(k[, d])</code> borra la clave y devuelve su valor."
            },
            {
              "term": "Alias vs. copia",
              "text": "<code>b = D</code> es otro nombre para el mismo diccionario; <code>dict(D)</code> crea una copia nueva."
            }
          ],
          "example": {
            "title": "Inventario: acceso directo, seguro y recorrido",
            "statement": "Indique qué imprime cada línea.<pre><code>inventario = {\"trigo\": 3, \"maiz\": 5}\nprint(inventario[\"trigo\"])\nprint(inventario.get(\"papa\"))\nprint(inventario.get(\"papa\", 0))\nprint(\"maiz\" in inventario)\ninventario[\"papa\"] = 2\nprint(list(inventario.keys()))\nprint(list(inventario.values()))\nprint(list(inventario.items()))\nprint(inventario.pop(\"maiz\"), inventario)\nprint(inventario[\"arroz\"])</code></pre>",
            "steps": [
              "<code>inventario[\"trigo\"]</code> devuelve 3. <code>get(\"papa\")</code> devuelve <code>None</code> y <code>get(\"papa\", 0)</code> devuelve 0, sin error.",
              "Tras agregar <code>\"papa\"</code>, <code>keys()</code>, <code>values()</code> e <code>items()</code> reflejan el orden de inserción.",
              "<code>pop(\"maiz\")</code> devuelve 5 y elimina la clave.",
              "La última línea accede con corchetes a una clave inexistente: <code>KeyError: 'arroz'</code>."
            ],
            "result": "Salida obtenida:<pre><code>3\nNone\n0\nTrue\n['trigo', 'maiz', 'papa']\n[3, 5, 2]\n[('trigo', 3), ('maiz', 5), ('papa', 2)]\n5 {'trigo': 3, 'papa': 2}\nKeyError: 'arroz'</code></pre>Sin <code>list()</code>, las vistas se imprimen así:<pre><code>d = {\"trigo\": 3, \"maiz\": 5}\nprint(d.keys())\nprint(d.items())</code></pre><pre><code>dict_keys(['trigo', 'maiz'])\ndict_items([('trigo', 3), ('maiz', 5)])</code></pre>"
          },
          "examTip": "Si el enunciado pide consultar una clave que puede no existir, use <code>.get(clave, defecto)</code>. Y en ejercicios de referencias: <code>cosecha = inventario</code> es alias, <code>dict(inventario)</code> es copia.",
          "sources": [
            "Clase 2.pdf",
            "Parcial+1+Programacion+en+python(1).pdf",
            "Parcial 1 Programacion en python(1).docx"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime? (variante del T1 del primer parcial, con D = 4)<pre><code>inventario = {\"trigo\": 3, \"maiz\": 5}\ncosecha = inventario\nreserva = dict(inventario)\ncosecha[\"trigo\"] += 4\nreserva[\"maiz\"] = 0\nt = (inventario, reserva)\nt[0][\"papa\"] = 1\nprint(inventario)\nprint(reserva)\nprint(len(t[0]), len(t[1]))</code></pre>",
              "options": [
                "<code>{'trigo': 3, 'maiz': 5, 'papa': 1}<br>{'trigo': 7, 'maiz': 0}<br>3 2</code>",
                "<code>{'trigo': 7, 'maiz': 5, 'papa': 1}<br>{'trigo': 3, 'maiz': 0}<br>3 2</code>",
                "<code>{'trigo': 7, 'maiz': 0, 'papa': 1}<br>{'trigo': 7, 'maiz': 0}<br>3 3</code>",
                "<code>TypeError</code> porque las tuplas son inmutables"
              ],
              "answer": 1,
              "explain": "<code>cosecha</code> es alias de <code>inventario</code> (suma 4 al trigo), <code>reserva</code> es una copia independiente. <code>t[0]</code> es el mismo diccionario <code>inventario</code>: se modifica su contenido, no la tupla."
            },
            {
              "q": "¿Qué imprime?<pre><code>stock = {\"lapiz\": 10}\nprint(stock.get(\"goma\", \"sin stock\"), stock.get(\"lapiz\", \"sin stock\"))</code></pre>",
              "options": [
                "<code>None 10</code>",
                "<code>sin stock 10</code>",
                "<code>KeyError: 'goma'</code>",
                "<code>sin stock sin stock</code>"
              ],
              "answer": 1,
              "explain": "<code>\"goma\"</code> no existe, así que <code>get</code> devuelve el valor por defecto. <code>\"lapiz\"</code> existe y devuelve su valor real, 10."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>d = {\"a\": 1}\nprint(d.has_key(\"a\"))</code></pre>",
              "options": [
                "Nada, imprime <code>True</code>",
                "<code>has_key</code> no existe en Python 3 (<code>AttributeError</code>); se usa <code>\"a\" in d</code>",
                "Falta el valor por defecto: <code>d.has_key(\"a\", False)</code>",
                "Lanza <code>KeyError</code>"
              ],
              "answer": 1,
              "explain": "El método <code>has_key</code> era de Python 2. En Python 3 lanza <code>AttributeError: 'dict' object has no attribute 'has_key'</code>; el equivalente es el operador <code>in</code>."
            }
          ]
        },
        {
          "id": "n2-c5",
          "code": "C5",
          "title": "Control de flujo",
          "summary": "Python ofrece condicionales <code>if/elif/else</code>, el <strong>condicional ternario</strong> <code>A if C else B</code> para elegir un valor en una sola línea, y los bucles <code>for</code> (sobre cualquier iterable o sobre <code>range()</code>) y <code>while</code>. Los bloques se delimitan por la <strong>indentación</strong>.",
          "keyPoints": [
            {
              "term": "if / elif / else",
              "text": "Se evalúan en orden y se ejecuta solo la primera rama verdadera; <code>else</code> es la rama por defecto. La indentación indica qué instrucciones pertenecen a cada bloque."
            },
            {
              "term": "Ternario",
              "text": "<code>valor_si_verdadero if condicion else valor_si_falso</code> es una <em>expresión</em>: produce un valor que se puede asignar o imprimir. El <code>else</code> es obligatorio."
            },
            {
              "term": "for",
              "text": "Bucle definido que recorre los elementos de un iterable (listas, cadenas, tuplas, rangos). <code>range(start, stop, step)</code>: <code>start</code> es opcional (0), <code>stop</code> queda excluido, <code>step</code> es opcional (1)."
            },
            {
              "term": "while",
              "text": "Bucle indefinido que se repite mientras la condición sea <code>True</code>. Python no tiene <code>do-while</code>."
            },
            {
              "term": "break, continue y else",
              "text": "<code>break</code> corta el bucle, <code>continue</code> pasa a la siguiente vuelta, y el <code>else</code> de un bucle se ejecuta solo si terminó sin <code>break</code>."
            },
            {
              "term": "Entrada",
              "text": "<code>input()</code> devuelve siempre <code>str</code>; para enteros se aconseja <code>int(input(...))</code> en lugar de <code>eval</code>, que podría ejecutar código malicioso."
            }
          ],
          "example": {
            "title": "Todas las estructuras en un programa",
            "statement": "Indique qué imprime (el conteo de vocales adapta el ejemplo de la Clase 3 con una palabra fija).<pre><code>nota = 7\nif nota &gt;= 9:\n    print(\"Excelente\")\nelif nota &gt;= 4:\n    print(\"Aprobado\")\nelse:\n    print(\"Desaprobado\")\n\nestado = \"par\" if nota % 2 == 0 else \"impar\"\nprint(estado)\n\nfor i in range(1, 20, 4):\n    print(i, end=\" \")\nprint()\n\nword = \"programacion\"\nfor vocal in [\"a\", \"o\"]:\n    times = 0\n    for letter in word:\n        if letter == vocal:\n            times += 1\n    print(\"La vocal \" + vocal + \" aparece \" + str(times) + \" veces\")\n\nn = 3\nwhile n &gt; 0:\n    print(\"Cuenta:\", n)\n    n -= 1</code></pre>",
            "steps": [
              "Con <code>nota = 7</code> falla <code>&gt;= 9</code> y se cumple <code>&gt;= 4</code>: <code>Aprobado</code>.",
              "El ternario elige <code>\"impar\"</code> porque <code>7 % 2</code> es 1.",
              "<code>range(1, 20, 4)</code> genera 1, 5, 9, 13, 17 (el 20 queda excluido).",
              "El <code>for</code> anidado cuenta cada vocal en <code>\"programacion\"</code>: 2 veces la a y 2 la o.",
              "El <code>while</code> se repite mientras <code>n &gt; 0</code>, descontando de a uno."
            ],
            "result": "Salida obtenida:<pre><code>Aprobado\nimpar\n1 5 9 13 17\nLa vocal a aparece 2 veces\nLa vocal o aparece 2 veces\nCuenta: 3\nCuenta: 2\nCuenta: 1</code></pre>"
          },
          "examTip": "En un <code>range</code> el <code>stop</code> nunca se incluye, ni siquiera con paso negativo. En el ternario, lo que va <em>antes</em> del <code>if</code> es el valor si la condición es verdadera.",
          "sources": [
            "Clase 2.pdf",
            "Clase 3.pdf",
            "Guia PY",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>for i in range(10, 0, -3):\n    print(i, end=\" \")</code></pre>",
              "options": [
                "<code>10 7 4 1 0</code>",
                "<code>10 7 4 1</code>",
                "<code>10 7 4</code>",
                "<code>9 6 3 0</code>"
              ],
              "answer": 1,
              "explain": "Arranca en 10 y resta 3: 10, 7, 4, 1. El siguiente sería −2, que ya pasó el límite 0 (excluido)."
            },
            {
              "q": "¿Qué imprime?<pre><code>x = 0\nwhile x &lt; 10:\n    x += 4\nprint(x)</code></pre>",
              "options": [
                "<code>8</code>",
                "<code>10</code>",
                "<code>12</code>",
                "<code>16</code>"
              ],
              "answer": 2,
              "explain": "x toma 4, 8 y 12. Con 8 la condición <code>8 &lt; 10</code> sigue siendo verdadera y suma otra vez; con 12 sale del bucle."
            },
            {
              "q": "¿Qué imprime?<pre><code>for n in [3, 5, 8]:\n    if n % 2 == 0:\n        print(\"par encontrado\")\n        break\nelse:\n    print(\"sin pares\")</code></pre>",
              "options": [
                "<code>par encontrado</code>",
                "<code>sin pares</code>",
                "<code>par encontrado</code> y luego <code>sin pares</code>",
                "Nada"
              ],
              "answer": 0,
              "explain": "Al llegar al 8 se imprime el mensaje y <code>break</code> corta el bucle; por eso el <code>else</code> del <code>for</code> no se ejecuta."
            }
          ]
        }
      ]
    },
    {
      "id": "n2-p",
      "number": "B",
      "title": "Sub-rama Práctica",
      "topics": [
        {
          "id": "n2-p1",
          "code": "P1",
          "title": "Ejercicio de slicing",
          "summary": "Ejercicio tipo: extraer sublistas de posiciones específicas y modificar tramos de una lista mediante asignación por slicing, sin alterar la lista original (trabajando sobre una copia con <code>[:]</code>).",
          "keyPoints": [
            {
              "term": "Rango de posiciones",
              "text": "«De la posición a hasta la b inclusive» se escribe <code>l[a:b+1]</code>, porque el fin está excluido."
            },
            {
              "term": "Desde el final",
              "text": "Los últimos n elementos son <code>l[-n:]</code>."
            },
            {
              "term": "Reemplazar un tramo",
              "text": "<code>l[a:b] = [...]</code> sustituye ese tramo por los nuevos elementos; la cantidad puede ser distinta, así que la lista puede crecer o achicarse."
            },
            {
              "term": "Borrar un tramo",
              "text": "<code>l[a:b] = []</code> elimina los elementos de ese tramo."
            },
            {
              "term": "Proteger el original",
              "text": "Antes de modificar, se copia con <code>copia = l[:]</code>; con <code>copia = l</code> los cambios afectarían a la lista original."
            }
          ],
          "example": {
            "title": "Ejercicio tipo final",
            "statement": "Dada <code>numeros = [3, 8, 15, 4, 23, 42, 16, 7]</code>, imprima: a) los elementos de las posiciones 2 a 5 inclusive; b) los tres últimos; c) los de posiciones pares; d) la lista invertida; e) sobre una copia, reemplace las posiciones 1 y 2 por tres ceros; f) elimine de esa copia los dos últimos; g) muestre que la original no cambió. Cada línea empieza con <code>[JP]</code>.<pre><code>numeros = [3, 8, 15, 4, 23, 42, 16, 7]\nprint(\"[JP] a)\", numeros[2:6])\nprint(\"[JP] b)\", numeros[-3:])\nprint(\"[JP] c)\", numeros[::2])\nprint(\"[JP] d)\", numeros[::-1])\ncopia = numeros[:]\ncopia[1:3] = [0, 0, 0]\nprint(\"[JP] e)\", copia)\ncopia[-2:] = []\nprint(\"[JP] f)\", copia)\nprint(\"[JP] g)\", numeros)</code></pre>",
            "steps": [
              "a) Posiciones 2 a 5 inclusive: <code>[2:6]</code>. b) <code>[-3:]</code>. c) <code>[::2]</code> (índices 0, 2, 4, 6). d) <code>[::-1]</code>.",
              "e) <code>copia[1:3] = [0, 0, 0]</code> reemplaza dos elementos por tres: la copia pasa a tener 9 elementos.",
              "f) <code>copia[-2:] = []</code> borra el tramo final.",
              "<strong>Justificación (46 palabras):</strong> El slicing incluye el inicio y excluye el fin, por eso las posiciones 2 a 5 se piden con 2:6. Las modificaciones se hicieron sobre una copia creada con [:], que es una lista nueva; por eso la original se imprime intacta en el inciso g."
            ],
            "result": "Salida obtenida:<pre><code>[JP] a) [15, 4, 23, 42]\n[JP] b) [42, 16, 7]\n[JP] c) [3, 15, 23, 16]\n[JP] d) [7, 16, 42, 23, 4, 15, 8, 3]\n[JP] e) [3, 0, 0, 0, 4, 23, 42, 16, 7]\n[JP] f) [3, 0, 0, 0, 4, 23, 42]\n[JP] g) [3, 8, 15, 4, 23, 42, 16, 7]</code></pre>"
          },
          "examTip": "Si el enunciado dice «inclusive», sume 1 al fin. Y lea si pide modificar la original o una copia: con <code>copia = numeros</code> el inciso g fallaría.",
          "sources": [
            "Clase 2.pdf",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>l = [1, 2, 3, 4, 5]\nl[1:4] = [\"x\"]\nprint(l)</code></pre>",
              "options": [
                "<code>[1, 'x', 4, 5]</code>",
                "<code>[1, 'x', 5]</code>",
                "<code>[1, ['x'], 5]</code>",
                "<code>[1, 'x', 'x', 'x', 5]</code>"
              ],
              "answer": 1,
              "explain": "El tramo de índices 1 a 3 (valores 2, 3 y 4) se reemplaza por un solo elemento <code>'x'</code>: la lista se achica a 3 elementos."
            },
            {
              "q": "Se quería guardar un respaldo antes de modificar la lista. ¿Qué está mal?<pre><code>original = [10, 20, 30]\nrespaldo = original\noriginal[0] = 0\nprint(respaldo)</code></pre>",
              "options": [
                "Nada, imprime <code>[10, 20, 30]</code>",
                "Imprime <code>[0, 20, 30]</code>: <code>respaldo</code> es un alias; se arregla con <code>respaldo = original[:]</code>",
                "Lanza <code>TypeError</code>",
                "Imprime <code>[0, 20, 30]</code> y se arregla con <code>respaldo = original[0:]</code> después del cambio"
              ],
              "answer": 1,
              "explain": "La asignación no copia: ambos nombres apuntan a la misma lista. Copiar con <code>[:]</code> <em>antes</em> de modificar crea una lista independiente."
            },
            {
              "q": "¿Qué imprime?<pre><code>texto = \"abcdefgh\"\nprint(texto[1::3], texto[-1:-4:-1])</code></pre>",
              "options": [
                "<code>bdf hgf</code>",
                "<code>beh hgf</code>",
                "<code>beh hgfe</code>",
                "<code>adg fgh</code>"
              ],
              "answer": 1,
              "explain": "<code>[1::3]</code> toma los índices 1, 4 y 7 (b, e, h). <code>[-1:-4:-1]</code> va del último hacia atrás y excluye el índice −4: h, g, f."
            }
          ]
        },
        {
          "id": "n2-p2",
          "code": "P2",
          "title": "Ejercicio de diccionarios",
          "summary": "Ejercicio tipo: convertir una lista de tuplas <code>(clave, valor)</code> en diccionario (con un bucle o con <code>dict()</code>), recorrerlo con <code>items()</code> y consultar claves inexistentes de forma segura con <code>.get()</code>.",
          "keyPoints": [
            {
              "term": "Con un bucle",
              "text": "<code>for nombre, nota in lista: d[nombre] = nota</code> desempaqueta cada tupla y carga el par."
            },
            {
              "term": "Con dict()",
              "text": "<code>dict(lista_de_tuplas)</code> construye el diccionario directamente."
            },
            {
              "term": "Claves repetidas",
              "text": "Si una clave aparece dos veces, el último valor reemplaza al anterior."
            },
            {
              "term": "Consulta segura",
              "text": "<code>d.get(\"Pedro\", \"sin nota\")</code> devuelve el valor por defecto si la clave no existe; <code>d[\"Pedro\"]</code> lanzaría <code>KeyError</code>."
            },
            {
              "term": "Recorrido",
              "text": "<code>for clave, valor in d.items():</code> recorre los pares en orden de inserción."
            }
          ],
          "example": {
            "title": "Ejercicio tipo final",
            "statement": "Dada <code>alumnos = [(\"Ana\", 8), (\"Luis\", 5), (\"Sofia\", 9)]</code>: a) conviértala en diccionario con un bucle y verifique que <code>dict()</code> da el mismo resultado; b) muestre cada alumno con su nota; c) consulte la nota de <code>\"Pedro\"</code> sin que el programa falle; d) explique qué pasa si se usa <code>notas[\"Pedro\"]</code>.<pre><code>alumnos = [(\"Ana\", 8), (\"Luis\", 5), (\"Sofia\", 9)]\n\n# Opción 1: recorrer la lista de tuplas\nnotas = {}\nfor nombre, nota in alumnos:\n    notas[nombre] = nota\nprint(\"[JP]\", notas)\n\n# Opción 2: constructor dict()\nnotas2 = dict(alumnos)\nprint(\"[JP]\", notas2 == notas)\n\nfor nombre, nota in notas.items():\n    print(\"[JP]\", nombre, \"-&gt;\", nota)\n\nprint(\"[JP] Pedro:\", notas.get(\"Pedro\", \"sin nota\"))\nprint(\"[JP] Ana:\", notas.get(\"Ana\", \"sin nota\"))\nprint(\"[JP] Pedro:\", notas[\"Pedro\"])</code></pre>",
            "steps": [
              "a) El bucle desempaqueta cada tupla en <code>nombre</code> y <code>nota</code>; <code>dict(alumnos)</code> produce un diccionario igual (<code>True</code>).",
              "b) <code>items()</code> entrega los pares en el orden en que se insertaron.",
              "c) <code>get</code> devuelve <code>\"sin nota\"</code> para Pedro y la nota real para Ana.",
              "d) La última línea usa corchetes con una clave inexistente y corta el programa con <code>KeyError: 'Pedro'</code>.",
              "<strong>Justificación (40 palabras):</strong> El acceso con corchetes exige que la clave exista y, si no, lanza KeyError interrumpiendo el programa. El método get recibe un valor por defecto que se devuelve cuando la clave falta, por eso permite consultar alumnos inexistentes sin error."
            ],
            "result": "Salida obtenida:<pre><code>[JP] {'Ana': 8, 'Luis': 5, 'Sofia': 9}\n[JP] True\n[JP] Ana -&gt; 8\n[JP] Luis -&gt; 5\n[JP] Sofia -&gt; 9\n[JP] Pedro: sin nota\n[JP] Ana: 8\nKeyError: 'Pedro'</code></pre>"
          },
          "examTip": "Si la consigna dice «sin que el programa falle», la respuesta esperada es <code>.get(clave, defecto)</code>. Recuerde que <code>get</code> sin segundo argumento devuelve <code>None</code>.",
          "sources": [
            "Clase 2.pdf",
            "Parcial+1+Programacion+en+python(1).pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>pares = [(\"a\", 1), (\"b\", 2), (\"a\", 3)]\nd = dict(pares)\nprint(d, len(d))</code></pre>",
              "options": [
                "<code>{'a': 1, 'b': 2} 2</code>",
                "<code>{'a': 3, 'b': 2} 2</code>",
                "<code>{'a': 1, 'b': 2, 'a': 3} 3</code>",
                "<code>KeyError</code>"
              ],
              "answer": 1,
              "explain": "Las claves son únicas: la segunda aparición de <code>'a'</code> reemplaza el valor 1 por 3, y el diccionario queda con 2 claves."
            },
            {
              "q": "¿Qué imprime?<pre><code>precios = {\"pan\": 900, \"leche\": 1200}\nprint(precios.get(\"queso\"))\nprint(precios.get(\"queso\", 0) + precios.get(\"pan\", 0))</code></pre>",
              "options": [
                "<code>KeyError: 'queso'</code>",
                "<code>None<br>900</code>",
                "<code>0<br>900</code>",
                "<code>None<br>TypeError</code>"
              ],
              "answer": 1,
              "explain": "Sin valor por defecto, <code>get</code> devuelve <code>None</code>. En la segunda línea el defecto 0 permite sumar: 0 + 900."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>stock = dict([(\"lapiz\", 10), (\"goma\", 4)])\nprint(stock[\"regla\"])</code></pre>",
              "options": [
                "Nada, imprime 0",
                "Lanza <code>KeyError: 'regla'</code>; se arregla con <code>stock.get(\"regla\", 0)</code>",
                "<code>dict()</code> no acepta listas de tuplas",
                "Lanza <code>IndexError</code> porque la lista tiene 2 elementos"
              ],
              "answer": 1,
              "explain": "La conversión con <code>dict()</code> es correcta; el error está en leer con corchetes una clave inexistente. <code>get</code> con valor por defecto evita la excepción."
            }
          ]
        },
        {
          "id": "n2-p3",
          "code": "P3",
          "title": "Ejercicio de ternarios",
          "summary": "Ejercicio tipo: dentro de un bucle, decidir en una sola línea un estado (aprobado/desaprobado) o un importe (con o sin descuento) usando el condicional ternario <code>A if C else B</code>.",
          "keyPoints": [
            {
              "term": "Forma",
              "text": "<code>resultado = valor_si_verdadero if condicion else valor_si_falso</code>. Primero se evalúa la condición y luego solo una de las dos ramas."
            },
            {
              "term": "Dentro de un bucle",
              "text": "Reemplaza un <code>if/else</code> de cuatro líneas que solo asigna un valor; el ternario queda en una línea por iteración."
            },
            {
              "term": "Precedencia",
              "text": "El ternario tiene la menor precedencia: en <code>total += p * 2 if p &lt; 100 else p</code> se suma el resultado completo del ternario."
            },
            {
              "term": "Encadenado",
              "text": "<code>\"alto\" if n &gt; 7 else \"medio\" if n &gt; 3 else \"bajo\"</code> es válido, pero pierde legibilidad: con más de dos casos conviene <code>if/elif/else</code>."
            },
            {
              "term": "else obligatorio",
              "text": "Sin <code>else</code> no es una expresión válida: <code>SyntaxError</code>."
            }
          ],
          "example": {
            "title": "Ejercicio tipo final",
            "statement": "a) Dada <code>notas = [7, 3, 4, 10]</code>, imprima para cada una <code>\"Aprobado\"</code> si es mayor o igual a 4 y <code>\"Desaprobado\"</code> en caso contrario. b) Dados <code>montos = [8000, 15000, 10000]</code>, aplique un 10 % de descuento solo a los montos mayores a 10000. Use un ternario por bucle y comience cada línea con <code>[JP]</code>.<pre><code>notas = [7, 3, 4, 10]\nfor nota in notas:\n    estado = \"Aprobado\" if nota &gt;= 4 else \"Desaprobado\"\n    print(\"[JP]\", nota, \"-&gt;\", estado)\n\nmontos = [8000, 15000, 10000]\nfor monto in montos:\n    total = monto * 0.9 if monto &gt; 10000 else monto\n    print(\"[JP] Monto:\", monto, \"| Total:\", total)</code></pre>",
            "steps": [
              "a) La condición <code>nota &gt;= 4</code> incluye el 4, por eso se imprime Aprobado para la nota 4.",
              "b) <code>10000 &gt; 10000</code> es falso: el monto 10000 no recibe descuento. Solo 15000 pasa a <code>13500.0</code> (<code>float</code>, porque se multiplicó por <code>0.9</code>).",
              "<strong>Justificación (45 palabras):</strong> El ternario es una expresión que devuelve un valor según una condición, por lo que puede asignarse en una sola línea dentro del bucle. Se evalúa la condición y solo se calcula la rama correspondiente; el límite exacto depende del operador elegido, aquí mayor estricto."
            ],
            "result": "Salida obtenida:<pre><code>[JP] 7 -&gt; Aprobado\n[JP] 3 -&gt; Desaprobado\n[JP] 4 -&gt; Aprobado\n[JP] 10 -&gt; Aprobado\n[JP] Monto: 8000 | Total: 8000\n[JP] Monto: 15000 | Total: 13500.0\n[JP] Monto: 10000 | Total: 10000</code></pre>"
          },
          "examTip": "Revise los límites del enunciado (<code>&gt;</code> vs. <code>&gt;=</code>): el caso borde (nota 4, monto 10000) es el que suele evaluarse. El orden es <em>valor si verdadero</em>, <code>if</code>, condición, <code>else</code>, <em>valor si falso</em>.",
          "sources": [
            "Clase 2.pdf",
            "Clase 3.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>for n in [2, 7, 10]:\n    print(\"alto\" if n &gt; 7 else \"medio\" if n &gt; 3 else \"bajo\")</code></pre>",
              "options": [
                "<code>bajo<br>medio<br>alto</code>",
                "<code>bajo<br>medio<br>medio</code>",
                "<code>medio<br>medio<br>alto</code>",
                "<code>SyntaxError</code>"
              ],
              "answer": 0,
              "explain": "2 no supera 7 ni 3: bajo. 7 no supera 7 pero sí 3: medio. 10 supera 7: alto."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>nota = 8\nprint(\"Aprobado\" if nota &gt;= 4)</code></pre>",
              "options": [
                "Nada, imprime <code>Aprobado</code>",
                "Falta el <code>else</code>: <code>SyntaxError: expected 'else' after 'if' expression</code>; se arregla con <code>\"Aprobado\" if nota &gt;= 4 else \"Desaprobado\"</code>",
                "Lanza <code>TypeError</code> porque <code>nota</code> es entero",
                "Falta poner la condición entre paréntesis"
              ],
              "answer": 1,
              "explain": "El ternario necesita ambas ramas para producir siempre un valor. Sin <code>else</code> el intérprete rechaza el código antes de ejecutarlo."
            },
            {
              "q": "¿Qué imprime?<pre><code>total = 0\nfor precio in [100, 250, 50]:\n    total += precio * 2 if precio &lt; 100 else precio\nprint(total)</code></pre>",
              "options": [
                "<code>400</code>",
                "<code>450</code>",
                "<code>800</code>",
                "<code>700</code>"
              ],
              "answer": 1,
              "explain": "Se suma el resultado del ternario: 100 (no es menor a 100), 250 y 50 × 2 = 100. Total 450."
            }
          ]
        }
      ]
    }
  ]
});
