window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  "id": "n6",
  "number": 6,
  "title": "Flask y Persistencia",
  "source": "Flask Clases 1 y 2",
  "sections": [
    {
      "id": "n6-c",
      "number": "A",
      "title": "Sub-rama Conceptual",
      "topics": [
        {
          "id": "n6-c1",
          "code": "C1",
          "title": "Microframework Flask y venv",
          "summary": "Flask es un microframework web para Python: trae lo mínimo para recibir pedidos y devolver respuestas, y el resto se agrega según la necesidad. Se instala dentro de un entorno virtual (<code>venv</code>) y la aplicación se crea con <code>app = Flask(__name__)</code>.",
          "keyPoints": [
            {
              "term": "Microframework",
              "text": "Pocas piezas y fácil de entender. A diferencia de Django (\"con baterías incluidas\": usuarios, panel de administración, ORM), Flask arranca vacío, por eso permite entender cada parte de una aplicación web."
            },
            {
              "term": "Entorno virtual",
              "text": "<code>python -m venv venv</code> crea un entorno propio del proyecto: las librerías quedan dentro de él y no se mezclan con otros proyectos. Al activarlo, la consola muestra <code>(venv)</code>; recién entonces se ejecuta <code>pip install flask</code>."
            },
            {
              "term": "Flask(__name__)",
              "text": "Crea la aplicación. <code>__name__</code> le indica a Flask dónde está el módulo, para encontrar las carpetas <code>templates/</code> y <code>static/</code>."
            },
            {
              "term": "Rutas = funciones",
              "text": "Cada URL se asocia a una función con el decorador <code>@app.route</code>. Lo que la función devuelve es la respuesta."
            },
            {
              "term": "Ejecución y prueba",
              "text": "<code>app.run(debug=True)</code> levanta el servidor en <code>http://127.0.0.1:5000</code> y recarga al guardar. Sin levantar el servidor, <code>app.test_client()</code> permite probar rutas, como pide el parcial."
            }
          ],
          "example": {
            "title": "Hola, Flask",
            "statement": "Prepare el entorno, cree una aplicación con una ruta <code>/</code> y pruébela con el cliente de prueba.",
            "steps": [
              "Preparar el entorno (terminal):<pre><code>$ python -m venv venv\n$ venv\\Scripts\\activate        # Windows\n$ source venv/bin/activate     # Linux o Mac\n(venv) $ pip install flask\n(venv) $ pip freeze &gt; requirements.txt</code></pre>",
              "Código de la aplicación con la prueba al final:<pre><code>from flask import Flask\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef inicio():\n    return \"&lt;h1&gt;¡Hola, Flask!&lt;/h1&gt;\"\n\ncliente = app.test_client()\nr = cliente.get(\"/\")\nprint(r.status_code, r.get_data(as_text=True))\nprint(cliente.get(\"/otra\").status_code)\nprint(app.name)</code></pre>",
              "<code>@app.route(\"/\")</code> asocia la URL <code>/</code> a <code>inicio()</code>. Una URL que no tiene ruta definida responde 404.",
              "Salida:<pre><code>200 &lt;h1&gt;¡Hola, Flask!&lt;/h1&gt;\n404\nf1</code></pre>",
              "Para usar el servidor real se agrega <code>if __name__ == \"__main__\": app.run(debug=True)</code> al final del archivo."
            ],
            "result": "La ruta <code>/</code> responde 200 con el HTML; <code>/otra</code> responde 404 porque no existe. La última línea muestra el nombre que Flask tomó del módulo."
          },
          "examTip": "El <code>pip install</code> se hace con el entorno activado, si no la librería se instala fuera del proyecto. <code>pip freeze &gt; requirements.txt</code> guarda las dependencias para reinstalarlas con <code>pip install -r requirements.txt</code>.",
          "sources": [
            "Flask_Clase1(1).pptx",
            "Flask_Clase2.pptx",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Para qué se crea un entorno virtual con <code>python -m venv venv</code>?",
              "options": [
                "Para que Flask funcione sin instalar Python",
                "Para que las librerías del proyecto queden aisladas y no se mezclen con las de otros proyectos",
                "Para ejecutar la aplicación en modo debug",
                "Para crear automáticamente las carpetas <code>templates/</code> y <code>static/</code>"
              ],
              "answer": 1,
              "explain": "<code>venv</code> crea un entorno propio: lo que se instala con <code>pip</code> queda dentro del proyecto. No reemplaza a Python ni crea carpetas de Flask."
            },
            {
              "q": "¿Qué hace la línea <code>app = Flask(__name__)</code>?",
              "options": [
                "Levanta el servidor en el puerto 5000",
                "Define la ruta <code>/</code>",
                "Crea la aplicación; <code>__name__</code> le indica dónde buscar plantillas y archivos estáticos",
                "Activa el entorno virtual"
              ],
              "answer": 2,
              "explain": "Solo crea el objeto aplicación. El servidor se levanta con <code>app.run()</code> y las rutas se definen con <code>@app.route</code>."
            },
            {
              "q": "Con la aplicación del ejemplo, ¿qué imprime <code>print(cliente.get(\"/inicio\").status_code)</code>?",
              "options": [
                "<code>200</code>",
                "<code>404</code>",
                "<code>405</code>",
                "<code>500</code>"
              ],
              "answer": 1,
              "explain": "La ruta definida es <code>/</code>; el nombre de la función (<code>inicio</code>) no es una URL. Una URL sin ruta asociada responde 404."
            }
          ]
        },
        {
          "id": "n6-c2",
          "code": "C2",
          "title": "Rutas y métodos HTTP",
          "summary": "El decorador <code>@app.route('/path', methods=['GET', 'POST'])</code> asocia una URL y sus métodos HTTP a una función. GET pide algo (los datos viajan en la URL) y POST envía algo (los datos viajan en el cuerpo del pedido).",
          "keyPoints": [
            {
              "term": "Parámetros de URL",
              "text": "<code>/saludo/&lt;nombre&gt;</code> captura una parte de la URL y la pasa como argumento (cadena). Con convertidor, <code>/libro/&lt;int:id&gt;</code> solo acepta enteros: <code>/libro/abc</code> da 404."
            },
            {
              "term": "methods",
              "text": "Por defecto una ruta acepta solo GET. Con <code>methods=[\"GET\", \"POST\"]</code> la misma ruta muestra y recibe datos; si llega un método no permitido, Flask responde 405 Method Not Allowed."
            },
            {
              "term": "request",
              "text": "<code>request.method</code> indica si el pedido fue GET o POST; <code>request.args.get(\"q\", \"\")</code> lee parámetros de la URL (<code>?q=borges</code>); <code>request.form[\"titulo\"]</code> lee un campo de formulario."
            },
            {
              "term": "Diseño CRUD",
              "text": "Leer: <code>/</code> GET. Crear: <code>/nuevo</code> GET + POST. Actualizar: <code>/editar/&lt;int:id&gt;</code> GET + POST. Eliminar: <code>/eliminar/&lt;int:id&gt;</code> solo POST (nunca borrar datos con un enlace GET)."
            }
          ],
          "table": {
            "title": "Pedidos al ejemplo y su respuesta",
            "headers": [
              "Pedido",
              "Código",
              "Motivo"
            ],
            "rows": [
              [
                "<code>GET /saludo/Ana</code>",
                "200",
                "<code>nombre = 'Ana'</code>"
              ],
              [
                "<code>GET /libro/7</code>",
                "200",
                "<code>id = 7</code> (entero)"
              ],
              [
                "<code>GET /libro/abc</code>",
                "404",
                "<code>abc</code> no es entero"
              ],
              [
                "<code>GET /buscar?q=borges</code>",
                "200",
                "<code>request.args</code>"
              ],
              [
                "<code>POST /contacto</code>",
                "200",
                "la ruta acepta POST"
              ],
              [
                "<code>POST /libro/7</code>",
                "405",
                "la ruta solo acepta GET"
              ]
            ]
          },
          "example": {
            "title": "Rutas con parámetros y métodos",
            "statement": "Defina rutas con parámetro de texto, con convertidor entero, con parámetros de consulta y una ruta que acepte GET y POST. Pruébelas con el cliente de prueba.",
            "steps": [
              "<pre><code>from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.route(\"/saludo/&lt;nombre&gt;\")\ndef saludo(nombre):\n    return f\"Hola, {nombre}\"\n\n@app.route(\"/libro/&lt;int:id&gt;\")\ndef libro(id):\n    return f\"Pediste el libro número {id}\"\n\n@app.route(\"/buscar\")\ndef buscar():\n    q = request.args.get(\"q\", \"\")\n    return f\"Buscando: {q}\"\n\n@app.route(\"/contacto\", methods=[\"GET\", \"POST\"])\ndef contacto():\n    if request.method == \"POST\":\n        return \"Recibimos tu mensaje\"\n    return \"Acá iría el formulario\"\n\nc = app.test_client()\nfor metodo, ruta in [(\"GET\", \"/saludo/Ana\"), (\"GET\", \"/libro/7\"),\n                     (\"GET\", \"/libro/abc\"), (\"GET\", \"/buscar?q=borges\"),\n                     (\"POST\", \"/contacto\"), (\"POST\", \"/libro/7\")]:\n    r = c.open(ruta, method=metodo)\n    print(metodo, ruta, r.status_code, r.get_data(as_text=True)[:40] if r.status_code == 200 else \"\")</code></pre>",
              "<code>c.open(ruta, method=metodo)</code> envía el pedido con el método indicado; se muestra el texto solo cuando la respuesta es 200.",
              "Salida:<pre><code>GET /saludo/Ana 200 Hola, Ana\nGET /libro/7 200 Pediste el libro número 7\nGET /libro/abc 404 \nGET /buscar?q=borges 200 Buscando: borges\nPOST /contacto 200 Recibimos tu mensaje\nPOST /libro/7 405 </code></pre>"
            ],
            "result": "404 cuando la URL no coincide con ninguna ruta (incluido un convertidor que no se cumple) y 405 cuando la URL existe pero el método no está en <code>methods</code>."
          },
          "examTip": "Distinga 404 (no existe la ruta) de 405 (la ruta existe pero no acepta ese método). Sin convertidor, el parámetro llega como cadena: <code>n * 2</code> repite el texto.",
          "sources": [
            "Flask_Clase1(1).pptx",
            "Flask_Clase2.pptx"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>from flask import Flask\napp = Flask(__name__)\n\n@app.route(\"/eliminar/&lt;int:id&gt;\", methods=[\"POST\"])\ndef eliminar(id):\n    return f\"Eliminado {id}\"\n\nc = app.test_client()\nprint(c.get(\"/eliminar/1\").status_code, c.post(\"/eliminar/1\").get_data(as_text=True))</code></pre>",
              "options": [
                "<code>200 Eliminado 1</code>",
                "<code>405 Eliminado 1</code>",
                "<code>404 Eliminado 1</code>",
                "<code>405 405</code>"
              ],
              "answer": 1,
              "explain": "La ruta solo acepta POST: el GET responde 405. El POST ejecuta la función y devuelve <code>Eliminado 1</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>from flask import Flask\napp = Flask(__name__)\n\n@app.route(\"/doble/&lt;n&gt;\")\ndef doble(n):\n    return str(n * 2)\n\nc = app.test_client()\nprint(c.get(\"/doble/21\").get_data(as_text=True))</code></pre>",
              "options": [
                "<code>42</code>",
                "<code>2121</code>",
                "<code>404</code>",
                "<code>TypeError</code>"
              ],
              "answer": 1,
              "explain": "Sin convertidor, <code>n</code> es la cadena <code>'21'</code> y <code>n * 2</code> la repite: <code>2121</code>. Con <code>&lt;int:n&gt;</code> devolvería <code>42</code>."
            },
            {
              "q": "Para la URL <code>/buscar?q=borges</code>, ¿cómo se lee el valor <code>borges</code> dentro de la función?",
              "options": [
                "<code>request.form[\"q\"]</code>",
                "<code>request.args.get(\"q\", \"\")</code>",
                "Como parámetro de la función: <code>def buscar(q)</code>",
                "<code>request.get_json()[\"q\"]</code>"
              ],
              "answer": 1,
              "explain": "Los parámetros después de <code>?</code> viajan en la URL y se leen con <code>request.args</code>. <code>request.form</code> es para formularios enviados por POST."
            }
          ]
        },
        {
          "id": "n6-c3",
          "code": "C3",
          "title": "jsonify() y request.get_json()",
          "summary": "Una API responde datos, no páginas: <code>jsonify()</code> convierte un diccionario o una lista en una respuesta JSON (<code>application/json</code>), y <code>request.get_json()</code> lee el JSON que envía el cliente en el cuerpo de un POST (por ejemplo, con <code>fetch</code>).",
          "keyPoints": [
            {
              "term": "jsonify()",
              "text": "Acepta un diccionario (<code>jsonify({\"total\": 7})</code>) o argumentos con nombre (<code>jsonify(respuesta=\"...\")</code>). Devuelve una respuesta con tipo <code>application/json</code>."
            },
            {
              "term": "Código de estado",
              "text": "Se devuelve una tupla <code>(respuesta, código)</code>: <code>return jsonify(respuesta=\"Escriba una pregunta.\"), 400</code>. Sin código, Flask responde 200."
            },
            {
              "term": "request.get_json()",
              "text": "Convierte el cuerpo JSON del pedido en diccionario. El cliente debe enviar <code>Content-Type: application/json</code> (en <code>fetch</code>: <code>headers</code> y <code>JSON.stringify</code>). En Flask 3, si el cuerpo no es JSON responde 415."
            },
            {
              "term": "Datos faltantes",
              "text": "La cátedra usa <code>(request.get_json() or {}).get(\"pregunta\", \"\")</code> para no fallar si falta un dato. Acceder con <code>datos[\"x\"]</code> a una clave ausente lanza <code>KeyError</code> y el servidor responde 500."
            },
            {
              "term": "Prueba",
              "text": "Con el cliente de prueba: <code>c.post(ruta, json={...})</code> envía JSON y <code>r.get_json()</code> decodifica la respuesta."
            }
          ],
          "example": {
            "title": "Endpoint /api/preguntar (clase 2 de Flask)",
            "statement": "Implemente una ruta POST que lea <code>pregunta</code> del JSON recibido, responda 400 si viene vacía y, si no, devuelva la respuesta en JSON.",
            "steps": [
              "<pre><code>from flask import Flask, request, jsonify\n\napp = Flask(__name__)\n\n@app.route(\"/api/preguntar\", methods=[\"POST\"])\ndef preguntar():\n    pregunta = (request.get_json() or {}).get(\"pregunta\", \"\").strip()\n    if not pregunta:\n        return jsonify(respuesta=\"Escriba una pregunta.\"), 400\n    return jsonify(respuesta=\"Recibí: \" + pregunta)\n\nc = app.test_client()\nr = c.post(\"/api/preguntar\", json={\"pregunta\": \" ¿Hay libros de Borges? \"})\nprint(r.status_code, r.get_json())\nr = c.post(\"/api/preguntar\", json={})\nprint(r.status_code, r.get_json())\nprint(r.content_type)\nr = c.get(\"/api/preguntar\")\nprint(r.status_code)</code></pre>",
              "<code>json={...}</code> envía el cuerpo como JSON; <code>strip()</code> quita los espacios de la pregunta.",
              "Con <code>{}</code>, <code>.get(\"pregunta\", \"\")</code> da <code>\"\"</code> y la ruta devuelve 400.",
              "La ruta acepta solo POST, por eso abrirla desde el navegador (GET) da 405.",
              "Salida:<pre><code>200 {'respuesta': 'Recibí: ¿Hay libros de Borges?'}\n400 {'respuesta': 'Escriba una pregunta.'}\napplication/json\n405</code></pre>"
            ],
            "result": "La respuesta siempre es JSON; el código de estado indica si el pedido fue válido."
          },
          "examTip": "<code>jsonify</code> arma la respuesta y <code>get_json</code> lee el pedido: no los confunda. Para devolver un error con JSON, use la tupla <code>jsonify(...), código</code>.",
          "sources": [
            "Flask_Clase2.pptx",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "Con la ruta <code>/total</code> que devuelve <code>jsonify({\"total\": 3 + 4})</code>, ¿qué imprime <code>print(c.get(\"/total\").get_data(as_text=True).strip())</code>?",
              "options": [
                "<code>{'total': 7}</code>",
                "<code>{\"total\":7}</code>",
                "<code>total=7</code>",
                "<code>7</code>"
              ],
              "answer": 1,
              "explain": "El cuerpo de la respuesta es texto JSON, con comillas dobles: <code>{\"total\":7}</code>. <code>{'total': 7}</code> sería la representación de un diccionario Python."
            },
            {
              "q": "¿Qué códigos imprime?<pre><code>@app.route(\"/eco\", methods=[\"POST\"])\ndef eco():\n    datos = request.get_json()\n    return jsonify(recibido=datos[\"x\"] * 2)\n\nprint(c.post(\"/eco\", data=\"x=5\").status_code)\nprint(c.post(\"/eco\", json={\"y\": 1}).status_code)</code></pre>",
              "options": [
                "<code>200</code> y <code>200</code>",
                "<code>415</code> y <code>500</code>",
                "<code>400</code> y <code>404</code>",
                "<code>405</code> y <code>500</code>"
              ],
              "answer": 1,
              "explain": "El primero no envía JSON: Flask 3 responde 415. El segundo es JSON pero sin la clave <code>x</code>: <code>KeyError</code> dentro de la función y respuesta 500."
            },
            {
              "q": "¿Qué imprime?<pre><code>from flask import Flask, jsonify\napp = Flask(__name__)\n\n@app.route(\"/err\")\ndef err():\n    return jsonify(error=\"no encontrado\"), 404\n\nc = app.test_client()\nr = c.get(\"/err\")\nprint(r.status_code, r.get_json())</code></pre>",
              "options": [
                "<code>200 {'error': 'no encontrado'}</code>",
                "<code>404 {'error': 'no encontrado'}</code>",
                "<code>404 None</code>",
                "<code>500</code>"
              ],
              "answer": 1,
              "explain": "La tupla fija el código 404 y el cuerpo sigue siendo JSON, que <code>get_json()</code> convierte en diccionario."
            }
          ]
        },
        {
          "id": "n6-c4",
          "code": "C4",
          "title": "Arquitectura: repositorio y BD",
          "summary": "Separación de responsabilidades: <code>app.py</code> solo define rutas y <code>repositorio.py</code> concentra el acceso a datos (SQL Server con <code>pyodbc</code>). Las rutas llaman a <code>repositorio.listar()</code>, <code>crear()</code>, etc., así que cambiar la lista en memoria por una base de datos casi no modifica las rutas ni las plantillas.",
          "keyPoints": [
            {
              "term": "Una responsabilidad por archivo",
              "text": "Navegador → <code>app.py</code> (rutas Flask) → <code>repositorio.py</code> (pyodbc + SQL) → SQL Server. El repositorio devuelve diccionarios con las mismas claves que la lista de la clase 1."
            },
            {
              "term": "pyodbc en cinco pasos",
              "text": "Conectar (<code>pyodbc.connect()</code>), ejecutar (<code>cn.execute(sql, v)</code>), leer (<code>cur.fetchall()</code>), confirmar (<code>cn.commit()</code>) y cerrar (<code>cn.close()</code>, en un <code>finally</code>). SELECT no necesita commit; INSERT, UPDATE y DELETE sí."
            },
            {
              "term": "Filas a diccionarios",
              "text": "<code>columnas = [c[0] for c in cursor.description]</code> y luego <code>dict(zip(columnas, fila))</code> por cada fila."
            },
            {
              "term": "Consultas parametrizadas",
              "text": "Los valores van como <code>?</code> y se pasan aparte: <code>consultar(\"... WHERE id = ?\", id)</code>. Armar el SQL con f-strings permite inyección SQL."
            },
            {
              "term": "Configuración",
              "text": "Servidor, base y claves van en <code>.env</code> (fuera de GitHub con <code>.gitignore</code>); <code>load_dotenv()</code> lo lee y <code>os.getenv()</code> obtiene cada valor."
            },
            {
              "term": "SQLAlchemy",
              "text": "Alternativa a pyodbc: herramienta SQL y ORM que permite manipular tablas y registros como clases y objetos Python, sobre PostgreSQL, MySQL, SQLite o SQL Server."
            }
          ],
          "example": {
            "title": "Del repositorio en memoria al de SQL Server",
            "statement": "Muestre que la ruta no cambia si el repositorio en memoria se reemplaza por uno con pyodbc que mantiene la misma interfaz (<code>obtener(id)</code> devuelve un diccionario o <code>None</code>).",
            "steps": [
              "Repositorio en memoria y ruta que lo usa (ejecutado):<pre><code>from flask import Flask, jsonify\n\n# repositorio en memoria: misma interfaz que el de pyodbc\n_libros = [{\"id\": 1, \"titulo\": \"Ficciones\"}, {\"id\": 2, \"titulo\": \"Rayuela\"}]\n\ndef listar():\n    return list(_libros)\n\ndef obtener(id):\n    filas = [l for l in _libros if l[\"id\"] == id]\n    return filas[0] if filas else None\n\napp = Flask(__name__)\n\n@app.route(\"/api/libros/&lt;int:id&gt;\")\ndef ver(id):\n    libro = obtener(id)\n    if libro is None:\n        return jsonify(error=\"no existe\"), 404\n    return jsonify(libro)\n\nc = app.test_client()\nprint(c.get(\"/api/libros/2\").get_json())\nprint(c.get(\"/api/libros/9\").status_code)</code></pre>",
              "Salida:<pre><code>{'id': 2, 'titulo': 'Rayuela'}\n404</code></pre>",
              "Versión de la cátedra con pyodbc (código de las diapositivas, revisado pero no ejecutado porque requiere SQL Server y el driver ODBC):<pre><code>def consultar(sql, *parametros):   # SELECT -&gt; lista de diccionarios\n    cn = conectar()\n    try:\n        cursor = cn.execute(sql, *parametros)\n        columnas = [c[0] for c in cursor.description]\n        return [dict(zip(columnas, fila)) for fila in cursor.fetchall()]\n    finally:\n        cn.close()\n\ndef obtener(id):\n    filas = consultar(\"SELECT id, titulo, autor, anio, disponible \"\n                      \"FROM Libros WHERE id = ?\", id)\n    return filas[0] if filas else None</code></pre>",
              "Como las dos versiones de <code>obtener</code> devuelven un diccionario o <code>None</code>, la función <code>ver(id)</code> sigue igual: solo cambia de dónde salen los datos."
            ],
            "result": "El repositorio aísla el acceso a datos; las rutas dependen de su interfaz, no de la tecnología de almacenamiento."
          },
          "examTip": "Sin <code>commit()</code> los INSERT/UPDATE/DELETE se pierden al cerrar, y la conexión se cierra en <code>finally</code> para que no quede abierta si hay un error. Nunca arme SQL con f-strings: use <code>?</code>.",
          "sources": [
            "Flask_Clase2.pptx",
            "Flask_Clase1(1).pptx",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "Un usuario escribe <code>' OR 1=1 --</code> como título. ¿Qué imprime?<pre><code>titulo = \"' OR 1=1 --\"\nsql = f\"SELECT * FROM Libros WHERE titulo = '{titulo}'\"\nprint(sql)</code></pre>",
              "options": [
                "<code>SELECT * FROM Libros WHERE titulo = '' OR 1=1 --'</code>",
                "<code>SELECT * FROM Libros WHERE titulo = ?</code>",
                "<code>SELECT * FROM Libros WHERE titulo = '\\' OR 1=1 --'</code>",
                "<code>SyntaxError</code>"
              ],
              "answer": 0,
              "explain": "El texto se pega dentro del SQL: la condición <code>OR 1=1</code> es siempre verdadera y <code>--</code> comenta el resto, así que la consulta devolvería todos los libros. Con <code>?</code> el valor viaja por separado."
            },
            {
              "q": "¿Qué imprime?<pre><code>def crear(*parametros):\n    print(len(parametros), parametros)\n\ndatos = (\"Rayuela\", \"Cortázar\", 1963, False)\ncrear(*datos)\ncrear(datos)</code></pre>",
              "options": [
                "<code>4 (...)</code> en ambas llamadas",
                "<code>4 ('Rayuela', 'Cortázar', 1963, False)</code> y luego <code>1 (('Rayuela', 'Cortázar', 1963, False),)</code>",
                "<code>1 (...)</code> en ambas llamadas",
                "<code>TypeError</code>"
              ],
              "answer": 1,
              "explain": "<code>*datos</code> desarma la tupla en 4 argumentos; sin el asterisco se pasa la tupla entera como un solo argumento. Por eso la cátedra usa <code>repositorio.crear(*datos_del_formulario())</code>."
            },
            {
              "q": "En <code>repositorio.py</code>, ¿qué pasa si <code>ejecutar()</code> hace <code>cn.execute(\"INSERT ...\", ...)</code> y <code>cn.close()</code> pero omite <code>cn.commit()</code>?",
              "options": [
                "Nada: pyodbc confirma automáticamente al cerrar",
                "El INSERT se pierde al cerrar la conexión",
                "Se lanza <code>SyntaxError</code>",
                "La fila se guarda pero sin id"
              ],
              "answer": 1,
              "explain": "Según la clase, INSERT, UPDATE y DELETE necesitan <code>commit()</code>; sin él los cambios se pierden al cerrar. Un SELECT, en cambio, no lo necesita."
            }
          ]
        }
      ]
    },
    {
      "id": "n6-p",
      "number": "B",
      "title": "Sub-rama Práctica",
      "topics": [
        {
          "id": "n6-p1",
          "code": "P1",
          "title": "API REST: GET y POST",
          "summary": "Ejercicio tipo: una API con un endpoint GET que lista objetos convertidos a diccionarios con <code>jsonify</code> y un endpoint POST que lee el JSON recibido con <code>request.get_json()</code>, valida los datos y registra el nuevo recurso.",
          "keyPoints": [
            {
              "term": "Objetos a diccionarios",
              "text": "<code>jsonify</code> no sabe serializar objetos propios: se agrega un método (por ejemplo <code>a_dict()</code>) y se devuelve <code>jsonify([a.a_dict() for a in alumnos])</code>."
            },
            {
              "term": "Misma URL, dos métodos",
              "text": "Se puede usar una función por método (<code>methods=[\"GET\"]</code> y <code>methods=[\"POST\"]</code>) o una sola con <code>methods=[\"GET\", \"POST\"]</code> que pregunte por <code>request.method</code>."
            },
            {
              "term": "Validar el POST",
              "text": "Leer con <code>request.get_json() or {}</code>, comprobar las claves obligatorias y, si faltan, devolver <code>jsonify(error=...), 400</code>."
            },
            {
              "term": "Respuesta de alta",
              "text": "Devolver el recurso creado en JSON. El código 201 (Created) indica que se registró un recurso nuevo; 200 también es aceptado si el enunciado no pide otro."
            }
          ],
          "example": {
            "title": "API de alumnos",
            "statement": "Con la clase <code>Alumno(legajo, nombre, nota)</code>, escriba <code>GET /api/alumnos</code> que liste todos como diccionarios y <code>POST /api/alumnos</code> que registre uno nuevo desde el JSON recibido (400 si falta <code>legajo</code> o <code>nombre</code>). Pruebe las rutas con <code>app.test_client()</code>.",
            "steps": [
              "<pre><code>from flask import Flask, request, jsonify\n\nclass Alumno:\n    def __init__(self, legajo, nombre, nota):\n        self.legajo = legajo\n        self.nombre = nombre\n        self.nota = nota\n\n    def a_dict(self):\n        return {\"legajo\": self.legajo, \"nombre\": self.nombre, \"nota\": self.nota}\n\nalumnos = [Alumno(101, \"Ana\", 8), Alumno(102, \"Luis\", 6)]\n\napp = Flask(__name__)\n\n@app.route(\"/api/alumnos\", methods=[\"GET\"])\ndef listar():\n    return jsonify([a.a_dict() for a in alumnos])\n\n@app.route(\"/api/alumnos\", methods=[\"POST\"])\ndef registrar():\n    datos = request.get_json() or {}\n    if \"legajo\" not in datos or \"nombre\" not in datos:\n        return jsonify(error=\"Faltan datos\"), 400\n    nuevo = Alumno(datos[\"legajo\"], datos[\"nombre\"], datos.get(\"nota\", 0))\n    alumnos.append(nuevo)\n    return jsonify(nuevo.a_dict()), 201\n\nc = app.test_client()\nr = c.get(\"/api/alumnos\")\nprint(r.status_code, r.get_json())\nr = c.post(\"/api/alumnos\", json={\"legajo\": 103, \"nombre\": \"Sofía\", \"nota\": 9})\nprint(r.status_code, r.get_json())\nr = c.post(\"/api/alumnos\", json={\"nombre\": \"Sin legajo\"})\nprint(r.status_code, r.get_json())\nprint(len(c.get(\"/api/alumnos\").get_json()))</code></pre>",
              "El GET convierte cada objeto con <code>a_dict()</code> antes de pasarlo a <code>jsonify</code>.",
              "El POST valida las claves, crea el objeto, lo agrega a la lista y responde con el nuevo alumno y 201.",
              "Sin <code>legajo</code> responde 400; la lista final tiene 3 alumnos porque el pedido inválido no agregó nada.",
              "Salida:<pre><code>200 [{'legajo': 101, 'nombre': 'Ana', 'nota': 8}, {'legajo': 102, 'nombre': 'Luis', 'nota': 6}]\n201 {'legajo': 103, 'nombre': 'Sofía', 'nota': 9}\n400 {'error': 'Faltan datos'}\n3</code></pre>"
            ],
            "result": "GET devuelve la lista en JSON y POST registra el recurso solo si los datos son válidos."
          },
          "examTip": "Los errores típicos son pasar objetos sin convertir a <code>jsonify</code> (<code>TypeError</code>, respuesta 500) y olvidar <code>methods=[\"POST\"]</code> (405).",
          "sources": [
            "Flask_Clase1(1).pptx",
            "Flask_Clase2.pptx",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué está mal? El cliente recibe un 500.<pre><code>from flask import Flask, jsonify\nclass Alumno:\n    def __init__(self, nombre):\n        self.nombre = nombre\nalumnos = [Alumno(\"Ana\")]\napp = Flask(__name__)\n\n@app.route(\"/api/alumnos\")\ndef listar():\n    return jsonify(alumnos)\n\nc = app.test_client()\nprint(c.get(\"/api/alumnos\").status_code)</code></pre>",
              "options": [
                "Falta <code>methods=[\"GET\"]</code>",
                "<code>jsonify</code> no puede serializar objetos <code>Alumno</code> (<code>TypeError: Object of type Alumno is not JSON serializable</code>); hay que convertirlos a diccionarios",
                "La lista debería ser una tupla",
                "Falta <code>request.get_json()</code>"
              ],
              "answer": 1,
              "explain": "<code>jsonify</code> acepta diccionarios, listas, cadenas y números, no objetos propios. Se corrige con <code>jsonify([{\"nombre\": a.nombre} for a in alumnos])</code> o un método <code>a_dict()</code>."
            },
            {
              "q": "¿Qué imprime y cuál es el error?<pre><code>from flask import Flask, request, jsonify\napp = Flask(__name__)\nitems = []\n\n@app.route(\"/api/items\")\ndef listar():\n    return jsonify(items)\n\n@app.route(\"/api/items\")\ndef crear():\n    items.append(request.get_json())\n    return jsonify(ok=True), 201\n\nc = app.test_client()\nprint(c.post(\"/api/items\", json={\"id\": 1}).status_code)</code></pre>",
              "options": [
                "<code>201</code>; no hay error",
                "<code>405</code>: a la segunda ruta le falta <code>methods=[\"POST\"]</code>",
                "<code>404</code>: la URL está repetida",
                "<code>500</code>: <code>get_json()</code> devuelve <code>None</code>"
              ],
              "answer": 1,
              "explain": "Ninguna de las dos rutas declara POST, así que la URL existe pero solo acepta GET: 405. Agregando <code>methods=[\"POST\"]</code> a <code>crear</code> responde 201."
            },
            {
              "q": "¿Qué imprime?<pre><code>from flask import Flask, request, jsonify\napp = Flask(__name__)\nitems = [{\"id\": 1}]\n\n@app.route(\"/api/items\", methods=[\"GET\", \"POST\"])\ndef items_api():\n    if request.method == \"POST\":\n        items.append(request.get_json())\n        return jsonify(total=len(items)), 201\n    return jsonify(items)\n\nc = app.test_client()\nr1 = c.post(\"/api/items\", json={\"id\": 2})\nr2 = c.get(\"/api/items\")\nprint(r1.status_code, r1.get_json(), r2.get_json())</code></pre>",
              "options": [
                "<code>201 {'total': 2} [{'id': 1}, {'id': 2}]</code>",
                "<code>200 {'total': 2} [{'id': 1}]</code>",
                "<code>201 {'total': 1} [{'id': 1}, {'id': 2}]</code>",
                "<code>405 None [{'id': 1}]</code>"
              ],
              "answer": 0,
              "explain": "El POST agrega <code>{'id': 2}</code> a la lista y responde 201 con el total 2; el GET posterior ya ve los dos elementos."
            }
          ]
        }
      ]
    }
  ]
});
