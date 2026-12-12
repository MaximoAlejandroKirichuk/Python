window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  "id": "n5",
  "number": 5,
  "title": "E/S, Archivos y Regex",
  "source": "Clases 10 y 11",
  "sections": [
    {
      "id": "n5-c",
      "number": "A",
      "title": "Sub-rama Conceptual",
      "topics": [
        {
          "id": "n5-c1",
          "code": "C1",
          "title": "Entrada/Salida y sys.argv",
          "summary": "La entrada estándar se lee con <code>input()</code>, que siempre devuelve una cadena (<code>str</code>), y la salida estándar se escribe con <code>print()</code>. Además, un programa puede recibir parámetros al invocarse desde la línea de comandos; se leen en la lista <code>sys.argv</code> después de <code>import sys</code>.",
          "keyPoints": [
            {
              "term": "Flujos estándar",
              "text": "<code>sys.stdin</code> es la entrada estándar (la usa <code>input()</code>), <code>sys.stdout</code> la salida estándar (la usa <code>print()</code>) y <code>sys.stderr</code> la salida de errores."
            },
            {
              "term": "input() devuelve str",
              "text": "Lo que escribe el usuario llega como texto. Para operar con números hay que convertir con <code>int()</code> o <code>float()</code>; si no, <code>\"20\" + 1</code> lanza <code>TypeError</code>."
            },
            {
              "term": "sys.argv",
              "text": "Lista con los parámetros de la invocación: <code>sys.argv[0]</code> es siempre el nombre del programa tal como se ejecutó, <code>sys.argv[1]</code> el primer parámetro, etc. <code>sys.argv[1:]</code> son solo los argumentos. Todos son cadenas."
            },
            {
              "term": "Formateo con %",
              "text": "Similar al <code>sprintf</code> de C: <code>%s</code> cadena, <code>%d</code> entero, <code>%.2f</code> real con 2 decimales, <code>%.3s</code> solo los primeros 3 caracteres. También se usan f-strings: <code>f\"Hola {nombre}\"</code>."
            },
            {
              "term": "Alternativa",
              "text": "Para parámetros más complejos existe el módulo <code>argparse</code>, pero en la cátedra se trabaja con <code>sys.argv</code>."
            }
          ],
          "table": {
            "title": "Especificadores de formato con %",
            "headers": [
              "Especificador",
              "Significado",
              "Ejemplo",
              "Resultado"
            ],
            "rows": [
              [
                "<code>%s</code>",
                "cadena",
                "<code>\"%s\" % \"Ana\"</code>",
                "<code>Ana</code>"
              ],
              [
                "<code>%d</code>",
                "entero (trunca reales)",
                "<code>\"%d\" % 7.9</code>",
                "<code>7</code>"
              ],
              [
                "<code>%.2f</code>",
                "real con 2 decimales",
                "<code>\"%.2f\" % 3.14159</code>",
                "<code>3.14</code>"
              ],
              [
                "<code>%.3s</code>",
                "primeros 3 caracteres",
                "<code>\"%.3s\" % \"python\"</code>",
                "<code>pyt</code>"
              ]
            ]
          },
          "example": {
            "title": "Sumar los parámetros de la línea de comandos",
            "statement": "Escriba <code>suma.py</code> que muestre el nombre del programa, la lista de argumentos y la suma de todos ellos. Se ejecuta como <code>python3 suma.py 3 4 5</code>.",
            "steps": [
              "<pre><code>import sys\nprint(\"Programa:\", sys.argv[0])\nprint(\"Argumentos:\", sys.argv[1:])\ntotal = sum(int(x) for x in sys.argv[1:])\nprint(\"Total: %d\" % total)</code></pre>",
              "<code>sys.argv</code> vale <code>['suma.py', '3', '4', '5']</code>: el primer elemento es el nombre del script.",
              "Los argumentos son cadenas, por eso se convierte cada uno con <code>int(x)</code> antes de sumar.",
              "Salida:<pre><code>Programa: suma.py\nArgumentos: ['3', '4', '5']\nTotal: 12</code></pre>"
            ],
            "result": "Total: 12. Sin <code>int()</code>, <code>sum()</code> fallaría con <code>TypeError</code> porque no se pueden sumar cadenas a enteros."
          },
          "examTip": "<code>len(sys.argv)</code> cuenta también el nombre del programa, y cada argumento es <code>str</code>: <code>sys.argv[2] * 2</code> con el argumento <code>5</code> da <code>'55'</code>, no <code>10</code>.",
          "sources": [
            "Clase 10.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "Se ejecuta <code>python3 q1.py hola 5</code>. ¿Qué imprime?<pre><code>import sys\nprint(len(sys.argv), sys.argv[2] * 2)</code></pre>",
              "options": [
                "<code>2 10</code>",
                "<code>3 55</code>",
                "<code>3 10</code>",
                "<code>2 55</code>"
              ],
              "answer": 1,
              "explain": "<code>sys.argv</code> es <code>['q1.py', 'hola', '5']</code> (3 elementos). <code>sys.argv[2]</code> es la cadena <code>'5'</code> y repetirla dos veces da <code>55</code>."
            },
            {
              "q": "El usuario escribe <code>20</code>. ¿Qué ocurre?<pre><code>edad = input(\"Edad: \")\nprint(edad + 1)</code></pre>",
              "options": [
                "Imprime <code>21</code>",
                "Imprime <code>201</code>",
                "<code>TypeError: can only concatenate str (not \"int\") to str</code>",
                "<code>ValueError: invalid literal for int()</code>"
              ],
              "answer": 2,
              "explain": "<code>input()</code> devuelve la cadena <code>'20'</code>; sumar una cadena con un entero lanza <code>TypeError</code>. Se corrige con <code>int(input(...))</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>print(\"%.2f|%.3s|%d\" % (3.14159, \"python\", 7.9))</code></pre>",
              "options": [
                "<code>3.14|pyt|7</code>",
                "<code>3.14|python|7.9</code>",
                "<code>3.1|pyt|8</code>",
                "<code>3.14159|pyt|7</code>"
              ],
              "answer": 0,
              "explain": "<code>%.2f</code> deja 2 decimales, <code>%.3s</code> recorta la cadena a 3 caracteres y <code>%d</code> convierte el real a entero truncando: <code>7</code>."
            }
          ]
        },
        {
          "id": "n5-c2",
          "code": "C2",
          "title": "Gestión de archivos",
          "summary": "Los archivos se abren con <code>open(ruta, modo, encoding=\"utf-8\")</code>, que devuelve un objeto archivo. El modo indica si se lee (<code>'r'</code>, por defecto), se escribe sobrescribiendo (<code>'w'</code>) o se agrega al final (<code>'a'</code>). El gestor de contexto <code>with open(...) as f:</code> garantiza el cierre automático, incluso si ocurre un error.",
          "keyPoints": [
            {
              "term": "open()",
              "text": "Recibe la ruta (relativa o absoluta), el modo opcional (si se omite, lectura) y opcionalmente <code>encoding</code>. Devuelve un objeto archivo (<code>file object</code>)."
            },
            {
              "term": "Modos",
              "text": "<code>'r'</code> exige que el archivo exista; <code>'w'</code> lo crea o borra su contenido; <code>'a'</code> lo crea o escribe al final sin borrar; <code>'x'</code> crea y falla si ya existe. Se combinan con <code>'b'</code> (binario), <code>'t'</code> (texto, por defecto) y <code>'+'</code> (lectura y escritura)."
            },
            {
              "term": "Lectura",
              "text": "<code>read()</code> devuelve todo el contenido; <code>readline()</code> una línea (con su <code>\\n</code>); <code>readlines()</code> una lista de líneas. También se puede recorrer el archivo con <code>for linea in f</code>."
            },
            {
              "term": "Escritura",
              "text": "<code>write(cadena)</code> escribe una cadena; <code>writelines(lista)</code> escribe una lista de cadenas. Ninguno agrega saltos de línea: hay que incluir <code>\\n</code>."
            },
            {
              "term": "with y errores",
              "text": "Al salir del bloque <code>with</code> el archivo queda cerrado (<code>f.closed</code> es <code>True</code>). Se combina con <code>try/except</code> para capturar <code>FileNotFoundError</code>, <code>PermissionError</code>, <code>IsADirectoryError</code> o <code>UnicodeDecodeError</code>, todas derivadas de <code>OSError</code> (antes <code>IOError</code>)."
            }
          ],
          "table": {
            "title": "Comportamiento de cada modo",
            "headers": [
              "Modo",
              "Si no existe",
              "Si existe",
              "Puntero inicial"
            ],
            "rows": [
              [
                "<code>'r'</code>",
                "<code>FileNotFoundError</code>",
                "solo lectura",
                "inicio"
              ],
              [
                "<code>'w'</code>",
                "lo crea",
                "borra el contenido",
                "inicio"
              ],
              [
                "<code>'a'</code>",
                "lo crea",
                "conserva y escribe al final",
                "final"
              ],
              [
                "<code>'x'</code>",
                "lo crea",
                "<code>FileExistsError</code>",
                "inicio"
              ],
              [
                "<code>'r+'</code>",
                "<code>FileNotFoundError</code>",
                "lee y escribe sin borrar",
                "inicio"
              ],
              [
                "<code>'w+'</code>",
                "lo crea",
                "borra; lee y escribe",
                "inicio"
              ]
            ]
          },
          "example": {
            "title": "Escribir, agregar y leer registros",
            "statement": "Cree <code>notas.txt</code> con tres registros <code>nombre;nota</code>, agregue un cuarto sin borrar los anteriores y luego lea el archivo mostrando nombre y nota como entero.",
            "steps": [
              "<pre><code>with open(\"notas.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Ana;8\\n\")\n    f.writelines([\"Luis;6\\n\", \"Sofía;9\\n\"])\n\nwith open(\"notas.txt\", \"a\", encoding=\"utf-8\") as f:\n    f.write(\"Tomás;7\\n\")\n\nwith open(\"notas.txt\", encoding=\"utf-8\") as f:\n    for linea in f:\n        nombre, nota = linea.strip().split(\";\")\n        print(nombre, int(nota))\n\nprint(f.closed)</code></pre>",
              "El primer <code>with</code> usa <code>'w'</code>: crea el archivo (o lo vacía) y escribe 3 líneas; <code>writelines</code> recibe una lista y no agrega <code>\\n</code> por su cuenta.",
              "El segundo usa <code>'a'</code>: el puntero empieza al final y la línea nueva se agrega sin borrar nada.",
              "En la lectura, <code>strip()</code> quita el <code>\\n</code> y <code>split(\";\")</code> separa los campos.",
              "Salida:<pre><code>Ana 8\nLuis 6\nSofía 9\nTomás 7\nTrue</code></pre>"
            ],
            "result": "Se leen los 4 registros y <code>f.closed</code> imprime <code>True</code>: el <code>with</code> cerró el archivo al salir del bloque."
          },
          "examTip": "Abrir con <code>'w'</code> borra el contenido en el mismo momento de abrir, aunque después no se escriba nada. Escribir sobre un archivo ya cerrado lanza <code>ValueError: I/O operation on closed file.</code>.",
          "sources": [
            "Clase 10.pdf",
            "Guia PY",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>with open(\"log.txt\", \"w\") as f:\n    f.write(\"uno\\n\")\nwith open(\"log.txt\", \"w\") as f:\n    f.write(\"dos\\n\")\nwith open(\"log.txt\", \"a\") as f:\n    f.write(\"tres\\n\")\nwith open(\"log.txt\") as f:\n    print(f.readlines())</code></pre>",
              "options": [
                "<code>['uno\\n', 'dos\\n', 'tres\\n']</code>",
                "<code>['tres\\n']</code>",
                "<code>['dos\\n', 'tres\\n']</code>",
                "<code>['uno\\n', 'tres\\n']</code>"
              ],
              "answer": 2,
              "explain": "El segundo <code>open</code> con <code>'w'</code> borra <code>uno</code> y escribe <code>dos</code>; el modo <code>'a'</code> agrega <code>tres</code> al final sin borrar."
            },
            {
              "q": "¿Qué imprime?<pre><code>with open(\"a.txt\", \"w\") as f:\n    f.write(\"x\\ny\\n\")\nwith open(\"a.txt\") as f:\n    print(repr(f.readline()))\n    print(f.read().split())</code></pre>",
              "options": [
                "<code>'x'</code> y <code>['y']</code>",
                "<code>'x\\n'</code> y <code>['y']</code>",
                "<code>'x\\n'</code> y <code>['x', 'y']</code>",
                "<code>'x\\ny\\n'</code> y <code>[]</code>"
              ],
              "answer": 1,
              "explain": "<code>readline()</code> devuelve la primera línea con su salto de línea. El puntero queda después de ella, así que <code>read()</code> solo devuelve <code>'y\\n'</code>."
            },
            {
              "q": "¿Qué ocurre al ejecutar este código?<pre><code>f = open(\"b.txt\", \"w\")\nf.write(\"hola\")\nf.close()\nf.write(\"chau\")</code></pre>",
              "options": [
                "El archivo queda con <code>holachau</code>",
                "<code>ValueError: I/O operation on closed file.</code>",
                "<code>FileNotFoundError</code>",
                "El archivo queda con <code>chau</code>"
              ],
              "answer": 1,
              "explain": "Después de <code>close()</code> el objeto archivo ya no admite operaciones. Usar <code>with</code> evita olvidar el cierre y este tipo de errores."
            }
          ]
        },
        {
          "id": "n5-c3",
          "code": "C3",
          "title": "Punteros: seek() y tell()",
          "summary": "Python mantiene un puntero interno con la posición actual dentro del archivo. <code>tell()</code> devuelve esa posición y <code>seek(offset, whence)</code> la desplaza <code>offset</code> bytes respecto de un punto de referencia. Cada lectura o escritura avanza el puntero.",
          "keyPoints": [
            {
              "term": "tell()",
              "text": "Devuelve un entero con la posición actual. Se mide en bytes: en UTF-8 la <code>ñ</code> ocupa 2, así que tras escribir <code>\"año\"</code> <code>tell()</code> da <code>4</code>."
            },
            {
              "term": "seek(offset, whence)",
              "text": "<code>whence</code> vale 0 (inicio, por defecto), 1 (posición actual) o 2 (final del archivo). <code>f.seek(0)</code> vuelve al principio; <code>f.seek(0, 2)</code> va al final."
            },
            {
              "term": "Leer después de escribir",
              "text": "Tras <code>write()</code> el puntero queda al final de lo escrito; para leer lo escrito en modo <code>'w+'</code> o <code>'r+'</code> hay que hacer antes <code>seek(0)</code>."
            },
            {
              "term": "Modo texto vs binario",
              "text": "En modo texto solo se admiten desplazamientos desde el inicio (o <code>seek(0, 2)</code>). Un <code>seek(-3, 2)</code> en texto lanza <code>io.UnsupportedOperation</code>; en binario (<code>'rb'</code>) sí funciona."
            }
          ],
          "table": {
            "title": "Valores de whence",
            "headers": [
              "whence",
              "Referencia",
              "Ejemplo"
            ],
            "rows": [
              [
                "0",
                "inicio del archivo (por defecto)",
                "<code>f.seek(5)</code> va al byte 5"
              ],
              [
                "1",
                "posición actual",
                "<code>f.seek(0, 1)</code> no se mueve"
              ],
              [
                "2",
                "final del archivo",
                "<code>f.seek(0, 2)</code> va al final"
              ]
            ]
          },
          "example": {
            "title": "Moverse dentro de un archivo",
            "statement": "Escriba <code>\"Hola Mundo\"</code> en <code>datos.txt</code> con modo <code>'w+'</code> y muestre las posiciones del puntero mientras se relee.",
            "steps": [
              "<pre><code>with open(\"datos.txt\", \"w+\", encoding=\"utf-8\") as f:\n    f.write(\"Hola Mundo\")\n    print(f.tell())\n    f.seek(0)\n    print(f.read(4))\n    print(f.tell())\n    f.seek(5)\n    print(f.read())</code></pre>",
              "Después de escribir 10 caracteres (10 bytes) <code>tell()</code> da <code>10</code>.",
              "<code>seek(0)</code> vuelve al inicio; <code>read(4)</code> lee <code>Hola</code> y deja el puntero en 4.",
              "<code>seek(5)</code> salta al byte 5 (después del espacio) y <code>read()</code> lee hasta el final.",
              "Salida:<pre><code>10\nHola\n4\nMundo</code></pre>"
            ],
            "result": "El puntero determina desde dónde lee o escribe la siguiente operación."
          },
          "examTip": "Trampa clásica: escribir y luego leer sin <code>seek(0)</code> devuelve <code>''</code> porque el puntero está al final. Recuerde que <code>tell()</code> cuenta bytes, no caracteres.",
          "sources": [
            "Guia PY",
            "Clase 10.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>with open(\"d.txt\", \"w+\") as f:\n    f.write(\"abc\")\n    print(repr(f.read()))\n    f.seek(0)\n    print(repr(f.read()))</code></pre>",
              "options": [
                "<code>'abc'</code> y <code>'abc'</code>",
                "<code>''</code> y <code>'abc'</code>",
                "<code>''</code> y <code>''</code>",
                "<code>io.UnsupportedOperation</code>"
              ],
              "answer": 1,
              "explain": "Tras <code>write</code> el puntero queda en la posición 3, al final; <code>read()</code> no encuentra nada. Después de <code>seek(0)</code> se lee todo."
            },
            {
              "q": "¿Qué imprime?<pre><code>with open(\"e.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"año\")\n    print(f.tell())</code></pre>",
              "options": [
                "<code>3</code>",
                "<code>4</code>",
                "<code>6</code>",
                "<code>2</code>"
              ],
              "answer": 1,
              "explain": "<code>tell()</code> mide bytes. En UTF-8 <code>a</code> y <code>o</code> ocupan 1 byte cada una y <code>ñ</code> ocupa 2: total 4."
            },
            {
              "q": "¿Qué imprime?<pre><code>with open(\"f.bin\", \"wb\") as f:\n    f.write(b\"PYTHON\")\nwith open(\"f.bin\", \"rb\") as f:\n    f.seek(-3, 2)\n    print(f.read())\n    print(f.tell())</code></pre>",
              "options": [
                "<code>b'HON'</code> y <code>6</code>",
                "<code>b'PYT'</code> y <code>3</code>",
                "<code>b'HON'</code> y <code>3</code>",
                "<code>io.UnsupportedOperation</code>"
              ],
              "answer": 0,
              "explain": "En binario se permite <code>seek(-3, 2)</code>: 3 bytes antes del final (posición 3). <code>read()</code> lee <code>HON</code> y deja el puntero en 6."
            }
          ]
        },
        {
          "id": "n5-c4",
          "code": "C4",
          "title": "Expresiones regulares (re)",
          "summary": "Una expresión regular es un patrón que describe un conjunto de cadenas. El módulo <code>re</code> permite comprobar si una cadena se ajusta al patrón desde el inicio (<code>match</code>), buscarlo en cualquier parte (<code>search</code>), obtener todas las coincidencias (<code>findall</code>), dividir (<code>split</code>) y reemplazar (<code>sub</code>).",
          "keyPoints": [
            {
              "term": "Metacaracteres",
              "text": "<code>.</code> cualquier carácter, <code>|</code> alternativa, <code>( )</code> grupo, <code>[ ]</code> clase de caracteres (con rangos <code>[a-d]</code>, <code>[0-9]</code> y negación <code>[^0-9]</code>), <code>^</code> inicio y <code>$</code> final de la cadena."
            },
            {
              "term": "Secuencias y cuantificadores",
              "text": "<code>\\d</code> dígito, <code>\\w</code> alfanumérico, <code>\\s</code> blanco (y sus negaciones <code>\\D</code>, <code>\\W</code>, <code>\\S</code>). <code>+</code> una o más veces, <code>*</code> cero o más, <code>?</code> opcional, <code>{3}</code> exactamente 3, <code>{3,8}</code> de 3 a 8."
            },
            {
              "term": "match vs search",
              "text": "<code>re.match()</code> exige que el patrón coincida desde el primer carácter; <code>re.search()</code> escanea toda la cadena. Ambas devuelven <code>None</code> o un MatchObject (<code>re.Match</code>) con <code>group()</code>, <code>groups()</code>, <code>start()</code> y <code>end()</code>."
            },
            {
              "term": "findall y sub",
              "text": "<code>re.findall()</code> devuelve una lista: las coincidencias completas si no hay grupos, el contenido del grupo si hay uno, y tuplas si hay varios. <code>re.sub(patron, reemplazo, cadena)</code> reemplaza todas las coincidencias."
            },
            {
              "term": "Banderas",
              "text": "Tercer parámetro opcional: <code>re.IGNORECASE</code> ignora mayúsculas/minúsculas, <code>re.VERBOSE</code> permite espacios y comentarios en el patrón, <code>re.MULTILINE</code> hace que <code>^</code> y <code>$</code> actúen por línea."
            },
            {
              "term": "RegexObject (re.Pattern)",
              "text": "<code>re.compile(patron, flags)</code> crea un objeto de expresión regular precompilado; la cátedra lo llama RegexObject y en Python 3 su clase es <code>re.Pattern</code>. Expone los mismos métodos: <code>patron.search()</code>, <code>patron.findall()</code>, <code>patron.sub()</code>. Conviene escribir los patrones como cadenas crudas <code>r\"...\"</code>."
            }
          ],
          "table": {
            "title": "Patrones de la clase y su resultado",
            "headers": [
              "Llamada",
              "Resultado",
              "Por qué"
            ],
            "rows": [
              [
                "<code>re.match(\".ython\", \"jython\")</code>",
                "coincide",
                "<code>.</code> es cualquier carácter"
              ],
              [
                "<code>re.match(\"(p|j|c)ython\", \"cython\")</code>",
                "coincide",
                "grupo con alternativa"
              ],
              [
                "<code>re.match(\"python[^0-9a-z]\", \"python7\")</code>",
                "<code>None</code>",
                "la clase negada excluye dígitos"
              ],
              [
                "<code>re.match(\"python+\", \"pythonnn\")</code>",
                "coincide",
                "<code>+</code> admite una o más <code>n</code>"
              ],
              [
                "<code>re.search(\"^http\", \"El protocolo es http\")</code>",
                "<code>None</code>",
                "<code>^</code> exige el inicio de la cadena"
              ]
            ]
          },
          "example": {
            "title": "Ejercicio T4 del segundo parcial (con D = 8)",
            "statement": "Indique qué imprime y justifique por qué <code>re.match</code> y <code>re.search</code> dan resultados distintos.",
            "steps": [
              "<pre><code>import re\nD = 8\ntexto = f\"Legajo {D}0{D}, nota 8; Legajo 77, nota 10\"\nprint(re.findall(r\"Legajo (\\d+)\", texto))\nprint(re.match(r\"nota\", texto))\nprint(re.search(r\"nota (\\d+)\", texto).group(1))\nprint(re.sub(r\"\\d\", \"#\", \"A1B22\"))</code></pre>",
              "La cadena evaluada es <code>\"Legajo 808, nota 8; Legajo 77, nota 10\"</code>.",
              "<code>findall</code> con un grupo devuelve solo lo capturado por <code>(\\d+)</code>: <code>['808', '77']</code>.",
              "<code>re.match(r\"nota\", ...)</code> devuelve <code>None</code> porque el texto empieza con <code>Legajo</code>.",
              "<code>re.search</code> encuentra la primera aparición de <code>nota (\\d+)</code> y <code>group(1)</code> da <code>8</code>; <code>re.sub</code> reemplaza cada dígito por <code>#</code>.",
              "Salida:<pre><code>['808', '77']\nNone\n8\nA#B##</code></pre>"
            ],
            "result": "<code>match</code> solo busca desde el primer carácter; <code>search</code> recorre toda la cadena y encuentra la primera coincidencia en cualquier posición."
          },
          "examTip": "Si <code>search</code> o <code>match</code> no encuentran nada devuelven <code>None</code>, y llamar a <code>.group()</code> sobre <code>None</code> lanza <code>AttributeError</code>. Con grupos, <code>findall</code> no devuelve la coincidencia completa sino lo capturado.",
          "sources": [
            "Clase 11.pdf",
            "Guia PY",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>import re\nprint(re.findall(r\"(\\w)(\\d)\", \"a1 b2 c\"))</code></pre>",
              "options": [
                "<code>['a1', 'b2']</code>",
                "<code>[('a', '1'), ('b', '2')]</code>",
                "<code>['a', 'b']</code>",
                "<code>[('a', '1'), ('b', '2'), ('c', '')]</code>"
              ],
              "answer": 1,
              "explain": "Con dos grupos, <code>findall</code> devuelve una tupla por coincidencia con el contenido de cada grupo. <code>c</code> no va seguido de dígito, así que no coincide."
            },
            {
              "q": "¿Qué imprime?<pre><code>import re\npatron = re.compile(r\"py\", re.IGNORECASE)\nprint(type(patron))\nprint(patron.findall(\"Python, PY y py\"))\nprint(re.match(r\"py\", \"Python\"))\nprint(re.match(r\"py\", \"Python\", re.IGNORECASE))</code></pre>",
              "options": [
                "<code>&lt;class 're.Pattern'&gt;</code>, <code>['py']</code>, <code>None</code>, <code>None</code>",
                "<code>&lt;class 're.Pattern'&gt;</code>, <code>['Py', 'PY', 'py']</code>, <code>None</code> y un <code>re.Match</code> con <code>match='Py'</code>",
                "<code>&lt;class 'str'&gt;</code>, <code>['Py', 'PY', 'py']</code>, un <code>re.Match</code> y otro <code>re.Match</code>",
                "<code>&lt;class 're.Pattern'&gt;</code>, <code>['Py', 'PY', 'py']</code>, <code>None</code>, <code>None</code>"
              ],
              "answer": 1,
              "explain": "<code>re.compile</code> devuelve un <code>re.Pattern</code> (RegexObject). Con <code>IGNORECASE</code> coinciden las tres variantes. Sin la bandera, <code>\"py\"</code> no coincide con <code>\"Py\"</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>import re\nprint(re.findall(r\"\\d{2,3}\", \"1 22 4444\"))</code></pre>",
              "options": [
                "<code>['22', '4444']</code>",
                "<code>['1', '22', '444', '4']</code>",
                "<code>['22', '444']</code>",
                "<code>['22', '444', '4']</code>"
              ],
              "answer": 2,
              "explain": "<code>{2,3}</code> exige de 2 a 3 dígitos seguidos. <code>1</code> es corto; en <code>4444</code> toma <code>444</code> y el <code>4</code> restante no alcanza el mínimo."
            }
          ]
        }
      ]
    },
    {
      "id": "n5-p",
      "number": "B",
      "title": "Sub-rama Práctica",
      "topics": [
        {
          "id": "n5-p1",
          "code": "P1",
          "title": "Regex: extraer legajos/códigos",
          "summary": "Ejercicio tipo: dada una cadena con datos mezclados, extraer legajos o códigos con <code>re.findall()</code> (todas las coincidencias) o con los grupos de <code>re.search()</code> (la primera, separada en partes), y validar formatos completos con <code>re.fullmatch()</code>.",
          "keyPoints": [
            {
              "term": "Elegir la función",
              "text": "<code>findall</code> cuando se piden todas las coincidencias; <code>search</code> + <code>group(n)</code> cuando interesa la primera y sus partes; <code>fullmatch</code> para validar que toda la cadena tenga el formato (como <code>re.fullmatch(r\"T\\d+\", ...)</code> del parcial)."
            },
            {
              "term": "Grupos para recortar",
              "text": "Encerrar entre paréntesis solo la parte que se quiere devolver: <code>r\"L-(\\d{5})\"</code> devuelve los dígitos sin el prefijo <code>L-</code>."
            },
            {
              "term": "Controlar None",
              "text": "Antes de usar <code>.group()</code> verificar <code>if m:</code>; si no hubo coincidencia, <code>m</code> es <code>None</code>."
            },
            {
              "term": "Cantidad exacta",
              "text": "<code>{5}</code> fija la cantidad de dígitos, así <code>L-12</code> queda afuera. <code>re.IGNORECASE</code> acepta también <code>l-30555</code>."
            }
          ],
          "example": {
            "title": "Legajos y código de materia",
            "statement": "En el texto de inscripción, extraiga los legajos válidos (formato <code>L-</code> seguido de 5 dígitos), repita la búsqueda ignorando mayúsculas, separe la materia y la comisión del código <code>PY-301</code> y escriba <code>es_legajo(cadena)</code> que valide el formato completo.",
            "steps": [
              "<pre><code>import re\n\ntexto = (\"Inscriptos PY-301: L-10234 Ana, L-20981 Luis, \"\n         \"L-12 (incompleto), l-30555 Sofía\")\n\nlegajos = re.findall(r\"L-(\\d{5})\", texto)\nprint(\"Legajos:\", legajos)\n\ntodos = re.findall(r\"L-(\\d{5})\", texto, re.IGNORECASE)\nprint(\"Con IGNORECASE:\", todos)\n\nm = re.search(r\"([A-Z]{2})-(\\d{3})\", texto)\nif m:\n    print(\"Materia:\", m.group(1), \"Comisión:\", m.group(2))\n    print(m.groups())\n\ndef es_legajo(cadena):\n    return re.fullmatch(r\"L-\\d{5}\", cadena) is not None\n\nprint(es_legajo(\"L-10234\"), es_legajo(\"L-10234x\"))</code></pre>",
              "<code>findall</code> con un grupo devuelve solo los 5 dígitos. <code>L-12</code> no tiene 5 dígitos y <code>l-30555</code> está en minúscula, por eso quedan afuera.",
              "Con <code>re.IGNORECASE</code> la <code>l</code> minúscula también coincide.",
              "<code>search</code> devuelve la primera coincidencia de <code>[A-Z]{2}-\\d{3}</code>; <code>group(1)</code> y <code>group(2)</code> separan las partes y <code>groups()</code> las devuelve en una tupla.",
              "<code>fullmatch</code> exige que toda la cadena cumpla el patrón: <code>L-10234x</code> falla por el carácter extra.",
              "Salida:<pre><code>Legajos: ['10234', '20981']\nCon IGNORECASE: ['10234', '20981', '30555']\nMateria: PY Comisión: 301\n('PY', '301')\nTrue False</code></pre>"
            ],
            "result": "Los grupos definen qué se devuelve y los cuantificadores fijan el formato exacto."
          },
          "examTip": "Un patrón sin límite de longitud puede capturar parte de un código más largo: <code>r\"[A-Z]\\d{2}\"</code> sobre <code>C345</code> devuelve <code>C34</code>. Para validar un dato completo use <code>fullmatch</code>.",
          "sources": [
            "Clase 11.pdf",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>import re\ntexto = \"Códigos: A12, B7, C345\"\nprint(re.findall(r\"[A-Z]\\d{2}\", texto))</code></pre>",
              "options": [
                "<code>['A12']</code>",
                "<code>['A12', 'B7', 'C345']</code>",
                "<code>['A12', 'C34']</code>",
                "<code>['A12', 'C345']</code>"
              ],
              "answer": 2,
              "explain": "<code>\\d{2}</code> pide exactamente 2 dígitos: <code>B7</code> tiene uno solo y de <code>C345</code> se toman solo <code>C34</code>."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>import re\ntexto = \"Alumno sin legajo\"\nlegajo = re.search(r\"L-(\\d+)\", texto).group(1)\nprint(legajo)</code></pre>",
              "options": [
                "El patrón necesita <code>re.IGNORECASE</code>",
                "<code>search</code> devuelve <code>None</code> y <code>.group(1)</code> lanza <code>AttributeError</code>; se guarda el resultado en <code>m</code> y se verifica <code>if m:</code> antes de usarlo",
                "<code>group(1)</code> debe ser <code>group(0)</code>",
                "Falta compilar el patrón con <code>re.compile</code>"
              ],
              "answer": 1,
              "explain": "El texto no contiene <code>L-</code>, así que no hay coincidencia. Se produce <code>AttributeError: 'NoneType' object has no attribute 'group'</code>. Hay que comprobar el resultado antes de pedir el grupo."
            },
            {
              "q": "¿Qué imprime?<pre><code>import re\nprint(re.match(r\"\\d+\", \"Legajo 4512\"))\nprint(re.search(r\"\\d+\", \"Legajo 4512\").group())</code></pre>",
              "options": [
                "<code>4512</code> y <code>4512</code>",
                "<code>None</code> y <code>4512</code>",
                "<code>None</code> y <code>None</code>",
                "<code>AttributeError</code>"
              ],
              "answer": 1,
              "explain": "<code>match</code> exige que el número esté al comienzo y el texto empieza con <code>Legajo</code>: <code>None</code>. <code>search</code> lo encuentra en cualquier posición."
            }
          ]
        },
        {
          "id": "n5-p2",
          "code": "P2",
          "title": "Archivos: leer, seek() y reescribir",
          "summary": "Ejercicio tipo: leer registros de un archivo de texto, modificar alguno y reescribir el contenido de forma segura, usando <code>with</code>, el puntero (<code>seek</code>/<code>tell</code>) y <code>try/except FileNotFoundError</code> para cuando el archivo no existe.",
          "keyPoints": [
            {
              "term": "Modo r+",
              "text": "Lee y escribe sin borrar al abrir. Tras leer todo, el puntero queda al final: hay que hacer <code>seek(0)</code> antes de reescribir."
            },
            {
              "term": "truncate()",
              "text": "Si el contenido nuevo es más corto, los bytes viejos quedan al final. <code>f.truncate()</code> corta el archivo en la posición actual del puntero."
            },
            {
              "term": "Alternativa simple",
              "text": "Leer todo con <code>'r'</code>, cerrar y volver a abrir con <code>'w'</code> para escribir el contenido nuevo. Evita restos pero abre el archivo dos veces."
            },
            {
              "term": "Archivo inexistente",
              "text": "Envolver el <code>with open(...)</code> en <code>try/except FileNotFoundError</code> e informar con un mensaje, como pide el parcial (<code>No existe el archivo &lt;ruta&gt;</code>), sin que el programa se detenga."
            },
            {
              "term": "Parseo de líneas",
              "text": "<code>linea.strip().split(\";\")</code> quita el salto de línea y separa los campos; al reescribir hay que volver a agregar <code>\\n</code>."
            }
          ],
          "example": {
            "title": "Descontar stock en un archivo",
            "statement": "El archivo <code>stock.txt</code> tiene líneas <code>codigo;cantidad</code>. Escriba <code>descontar(ruta, codigo, cantidad)</code> que reste la cantidad al código indicado y reescriba el archivo. Si no existe, debe imprimir <code>No existe el archivo &lt;ruta&gt;</code>.",
            "steps": [
              "<pre><code>def crear(ruta):\n    with open(ruta, \"w\", encoding=\"utf-8\") as f:\n        f.write(\"A1;10\\nB2;0\\nC3;5\\n\")\n\ndef descontar(ruta, codigo, cantidad):\n    try:\n        with open(ruta, \"r+\", encoding=\"utf-8\") as f:\n            lineas = f.readlines()\n            print(\"Puntero tras leer:\", f.tell())\n            nuevas = []\n            for linea in lineas:\n                cod, stock = linea.strip().split(\";\")\n                if cod == codigo:\n                    stock = str(int(stock) - cantidad)\n                nuevas.append(cod + \";\" + stock + \"\\n\")\n            f.seek(0)\n            f.writelines(nuevas)\n            f.truncate()\n            print(\"Puntero tras escribir:\", f.tell())\n    except FileNotFoundError:\n        print(\"No existe el archivo\", ruta)\n\ncrear(\"stock.txt\")\ndescontar(\"stock.txt\", \"A1\", 3)\nwith open(\"stock.txt\", encoding=\"utf-8\") as f:\n    print(f.read(), end=\"\")\ndescontar(\"otro.txt\", \"A1\", 1)</code></pre>",
              "El contenido inicial ocupa 16 bytes (<code>A1;10\\n</code> = 6, <code>B2;0\\n</code> = 5, <code>C3;5\\n</code> = 5): tras <code>readlines()</code> el puntero está en 16.",
              "<code>seek(0)</code> vuelve al inicio y <code>writelines</code> escribe 15 bytes, porque <code>10</code> pasó a <code>7</code>.",
              "<code>truncate()</code> elimina el byte sobrante; sin él quedaría una línea extra con un <code>\\n</code> residual.",
              "Para <code>otro.txt</code> se captura <code>FileNotFoundError</code> y se imprime el mensaje.",
              "Salida:<pre><code>Puntero tras leer: 16\nPuntero tras escribir: 15\nA1;7\nB2;0\nC3;5\nNo existe el archivo otro.txt</code></pre>"
            ],
            "result": "El archivo queda con <code>A1;7</code> y sin restos del contenido anterior."
          },
          "examTip": "Reescribir con <code>'r+'</code> sin <code>seek(0)</code> agrega al final, y sin <code>truncate()</code> deja restos si el texto nuevo es más corto. Abrir con <code>'r'</code> e intentar escribir lanza <code>io.UnsupportedOperation: not writable</code>.",
          "sources": [
            "Guia PY",
            "Clase 10.pdf",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>with open(\"r.txt\", \"w+\") as f:\n    f.write(\"abcdef\")\n    f.seek(2)\n    print(f.read(2), f.tell())</code></pre>",
              "options": [
                "<code>ab 2</code>",
                "<code>cd 4</code>",
                "<code>cd 2</code>",
                "<code>cdef 6</code>"
              ],
              "answer": 1,
              "explain": "<code>seek(2)</code> ubica el puntero después de <code>ab</code>; <code>read(2)</code> lee <code>cd</code> y el puntero avanza a 4."
            },
            {
              "q": "¿Qué está mal? Se esperaba que el archivo quedara con <code>'5\\n'</code>.<pre><code>with open(\"c.txt\", \"w\") as f:\n    f.write(\"100\\n\")\nwith open(\"c.txt\", \"r+\") as f:\n    valor = int(f.read()) // 20\n    f.seek(0)\n    f.write(str(valor) + \"\\n\")\nwith open(\"c.txt\") as f:\n    print(repr(f.read()))</code></pre>",
              "options": [
                "Imprime <code>'5\\n'</code>; no hay error",
                "Imprime <code>'5\\n0\\n'</code>: falta <code>f.truncate()</code> después de escribir",
                "Lanza <code>io.UnsupportedOperation</code> porque <code>'r+'</code> no permite escribir",
                "Imprime <code>'100\\n5\\n'</code>: falta <code>seek(0)</code>"
              ],
              "answer": 1,
              "explain": "Se sobrescriben solo los 2 primeros bytes de <code>'100\\n'</code> con <code>'5\\n'</code>; quedan <code>'0\\n'</code> del contenido viejo. <code>f.truncate()</code> tras escribir corta el sobrante."
            },
            {
              "q": "¿Qué ocurre al ejecutar este código?<pre><code>with open(\"m.txt\", \"w\") as f:\n    f.write(\"T1;Ana\\n\")\nwith open(\"m.txt\", \"r\") as f:\n    f.seek(0)\n    f.write(\"T2;Luis\\n\")</code></pre>",
              "options": [
                "El archivo queda con <code>T2;Luis</code>",
                "<code>io.UnsupportedOperation: not writable</code>",
                "<code>FileNotFoundError</code>",
                "El archivo queda con <code>T1;Ana</code> y <code>T2;Luis</code>"
              ],
              "answer": 1,
              "explain": "El modo <code>'r'</code> es solo de lectura: <code>write</code> lanza <code>io.UnsupportedOperation</code>. Para leer y escribir se usa <code>'r+'</code>."
            }
          ]
        }
      ]
    }
  ]
});
