window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  "id": "n8",
  "number": 8,
  "title": "Integrador de Examen",
  "source": "Parciales 1 y 2 · Guia PY",
  "sections": [
    {
      "id": "n8-c",
      "number": "A",
      "title": "Reglas de Evaluación",
      "topics": [
        {
          "id": "n8-c1",
          "code": "C1",
          "title": "Justificaciones de máx. 60 palabras",
          "summary": "En la parte teórica de los parciales cada fragmento de código se resuelve <strong>sin ejecutarlo</strong>: primero se indica exactamente qué imprime, línea por línea (o en qué línea falla y con qué tipo de error) y después se responde una pregunta de justificación. Esa justificación se escribe en prosa, con palabras propias, en un máximo de 60 palabras, sin listas, viñetas ni títulos.",
          "keyPoints": [
            {
              "term": "Teoría sin ejecutar",
              "text": "Se razona el código a mano. La consigna pide la salida exacta línea por línea; si se produce un error, hay que indicar en qué línea ocurre y de qué tipo es (por ejemplo, <code>AttributeError</code> o <code>TypeError</code>)."
            },
            {
              "term": "Prosa y palabras propias",
              "text": "La justificación es un párrafo corrido. No se aceptan listas, viñetas ni títulos: incumplir las reglas descuenta puntos."
            },
            {
              "term": "Máximo 60 palabras",
              "text": "El límite es por justificación. Obliga a ir al concepto: nombrar la causa (mutabilidad, constructor no ejecutado, generador consumido, firma distinta) y su consecuencia en una o dos oraciones."
            },
            {
              "term": "Responder todas las preguntas",
              "text": "Las justificaciones suelen tener dos preguntas encadenadas (por ejemplo, \"¿hay polimorfismo?\" y \"¿por qué falla el tercer objeto?\"). Las dos deben quedar respondidas dentro del mismo límite."
            },
            {
              "term": "Comentarios en la práctica",
              "text": "En la parte práctica también hay justificaciones breves, pero como comentario en el código y con un límite de 3 líneas como máximo, ubicado arriba del método indicado."
            }
          ],
          "example": {
            "title": "Ejemplo resuelto: justificar duck typing",
            "statement": "Indique qué imprime y justifique: ¿hay polimorfismo aunque las clases no tengan un padre común? ¿Por qué falla el tercer objeto si el método <code>accion</code> existe? Relaciónelo con duck typing.<pre><code>class Soldado:\n    def accion(self):\n        return \"ataca\"\n\nclass Campesino:\n    def accion(self):\n        return \"cosecha\"\n\nclass Espantapajaros:\n    def accion(self, turno):\n        return \"asusta en turno \" + str(turno)\n\ngrupo = [Soldado(), Campesino(), Espantapajaros()]\nfor p in grupo:\n    print(p.accion())</code></pre>",
            "steps": [
              "Salida: la primera iteración imprime <code>ataca</code> y la segunda <code>cosecha</code>. En la tercera, la línea <code>print(p.accion())</code> lanza <code>TypeError: Espantapajaros.accion() missing 1 required positional argument: 'turno'</code>.",
              "Respuesta incorrecta por formato: escribir \"• Sí hay polimorfismo. • Falla por el parámetro.\" usa viñetas y no explica la causa.",
              "Respuesta correcta (56 palabras, prosa): \"Sí hay polimorfismo, porque Python no exige un padre común: le basta con que cada objeto responda al mensaje accion. El tercer objeto falla con TypeError porque su accion exige el parámetro turno y el for la invoca sin argumentos. En duck typing la interfaz no es solo el nombre del método, sino también su firma.\"",
              "Control final: se responden las dos preguntas, se nombra el tipo de error y se cuenta que no se superen las 60 palabras."
            ],
            "result": "Salida:<br><pre><code>ataca\ncosecha\nTypeError: Espantapajaros.accion() missing 1 required positional argument: 'turno'</code></pre>"
          },
          "examTip": "Escriba primero la causa técnica en una oración y la consecuencia en otra; recién después agregue un matiz si sobran palabras. Una justificación con viñetas o de 80 palabras pierde puntos aunque el contenido sea correcto.",
          "sources": [
            "Parcial 1 Programacion en python(1).docx",
            "Parcial+1+Programacion+en+python(1).pdf",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Cuál de estas respuestas cumple la regla de justificación de los parciales?",
              "options": [
                "Una lista con viñetas que enumera tres causas posibles",
                "Un párrafo en prosa, con palabras propias, de 45 palabras",
                "Un párrafo de 90 palabras que copia la definición de la guía",
                "Un título seguido de dos oraciones"
              ],
              "answer": 1,
              "explain": "La regla exige prosa, palabras propias y un máximo de 60 palabras por justificación, sin listas, viñetas ni títulos."
            },
            {
              "q": "En un fragmento de la parte teórica, la cuarta línea lanza una excepción. ¿Qué debe indicar la respuesta?",
              "options": [
                "Solo que el programa falla",
                "La salida de las líneas anteriores, y en qué línea se produce el error y de qué tipo es",
                "El código corregido, sin indicar la salida",
                "La traza completa copiada tras ejecutar el código"
              ],
              "answer": 1,
              "explain": "La consigna pide indicar exactamente qué imprime línea por línea y, si hay error, en qué línea ocurre y de qué tipo es. La teoría se resuelve sin ejecutar."
            },
            {
              "q": "En la parte práctica se pide explicar en un comentario, arriba de un método, por qué conviene definirlo. ¿Qué límite tiene ese comentario?",
              "options": [
                "60 palabras",
                "3 líneas como máximo",
                "Una sola palabra",
                "No tiene límite"
              ],
              "answer": 1,
              "explain": "Los comentarios de justificación del archivo práctico se limitan a 3 líneas como máximo; el límite de 60 palabras corresponde a las justificaciones de la parte teórica."
            },
            {
              "q": "Pregunta: \"¿Por qué <code>sum(gen)</code> no suma los tres valores?\" (antes se llamó dos veces a <code>next(gen)</code>). ¿Qué justificación es la más adecuada?",
              "options": [
                "Porque <code>sum</code> solo suma números pares.",
                "Porque el generador se consume bajo demanda: los dos <code>next</code> ya entregaron los dos primeros valores y <code>sum</code> solo recibe el que queda. Una lista, en cambio, guarda todos sus elementos.",
                "Porque los generadores no se pueden recorrer con <code>sum</code>.",
                "Porque <code>next</code> borra la lista original."
              ],
              "answer": 1,
              "explain": "Es la única que nombra la causa (consumo perezoso del generador), su efecto en el resultado y la diferencia con una lista, todo en prosa y dentro del límite."
            },
            {
              "q": "¿Por qué se exige resolver la teoría sin ejecutar el código?",
              "options": [
                "Porque el código tiene errores de sintaxis",
                "Porque se evalúa la capacidad de razonar paso a paso qué hace el programa, incluidos sus errores",
                "Porque Python no puede ejecutar clases",
                "Porque la plataforma no admite texto"
              ],
              "answer": 1,
              "explain": "La consigna es responder razonando: se evalúa entender referencias, herencia, generadores o excepciones, no copiar la salida del intérprete."
            }
          ]
        },
        {
          "id": "n8-c2",
          "code": "C2",
          "title": "Valor personal D e iniciales [XX]",
          "summary": "Cada entrega se personaliza con dos datos: el <strong>valor personal D</strong>, que es el último dígito del DNI (si es 0 se usa D = 10), y las <strong>iniciales entre corchetes</strong>, con las que debe empezar todo lo que imprima el programa. Varios ejercicios dependen de D, así que cada examen tiene resultados distintos.",
          "keyPoints": [
            {
              "term": "Valor D",
              "text": "Último dígito del DNI; si es 0, D = 10. En la teoría se reemplaza D por el valor personal antes de razonar la salida (por ejemplo, <code>nums = [D, D + 1, ...]</code>)."
            },
            {
              "term": "D en la práctica",
              "text": "Los enunciados calculan atributos y valores con D, como <code>ataque = 10 + D</code>, una vida de <code>30 + D</code> o líneas de archivo con <code>{2 * D}</code>."
            },
            {
              "term": "Iniciales [XX]",
              "text": "En los mensajes del enunciado, <code>[XX]</code> representa las iniciales. Ejemplo de la cátedra para Juan Pérez: <code>[JP] Aquiles ataca a Ana</code>."
            },
            {
              "term": "Constantes D e INI",
              "text": "En el segundo parcial se pide definir al comienzo del archivo <code>D</code> con el valor personal e <code>INI</code> con las iniciales entre corchetes (por ejemplo, <code>INI = \"[JP]\"</code>) y usarlas en cada <code>print</code>."
            },
            {
              "term": "Al pie de la letra",
              "text": "Nombres de clases, métodos y parámetros, y textos de los mensajes, deben ser exactamente los indicados, sin agregar funcionalidades. La salida obtenida se pega como comentario al final del archivo."
            }
          ],
          "example": {
            "title": "Ejemplo resuelto: personalizar la salida",
            "statement": "Un alumno llamado Juan Pérez tiene un DNI terminado en 0. Escriba las constantes y los mensajes pedidos: el ataque de Aquiles vale <code>10 + D</code>.<pre><code>D = 10  # DNI terminado en 0: se usa D = 10\nINI = \"[JP]\"\nataque = 10 + D\nprint(INI, \"Aquiles ataca a Ana\")\nprint(INI, \"Ataque de Aquiles:\", ataque)\nprint(f\"{INI} Eventos válidos: {D // 2}\")</code></pre>",
            "steps": [
              "Como el último dígito es 0, la regla indica usar <code>D = 10</code>, no 0.",
              "Las iniciales van entre corchetes: <code>INI = \"[JP]\"</code>.",
              "<code>ataque = 10 + D</code> vale 20.",
              "<code>print(INI, ...)</code> separa con un espacio, así que cada línea empieza con <code>[JP]</code> seguido del mensaje. Con f-string hay que escribir el espacio a mano.",
              "<code>D // 2</code> es la división entera: 10 // 2 = 5."
            ],
            "result": "Salida:<br><pre><code>[JP] Aquiles ataca a Ana\n[JP] Ataque de Aquiles: 20\n[JP] Eventos válidos: 5</code></pre>"
          },
          "examTip": "Antes de resolver, escriba D e INI en el margen y reemplácelos en cada fragmento. Dos errores frecuentes: usar D = 0 cuando el DNI termina en 0 y olvidar las iniciales en algún <code>print</code>.",
          "sources": [
            "Parcial 1 Programacion en python(1).docx",
            "Parcial+1+Programacion+en+python(1).pdf"
          ],
          "quiz": [
            {
              "q": "El DNI de un alumno termina en 0. ¿Qué valor de D debe usar?",
              "options": [
                "0",
                "1",
                "10",
                "El penúltimo dígito"
              ],
              "answer": 2,
              "explain": "La regla de los parciales establece que, si el último dígito es 0, se usa D = 10."
            },
            {
              "q": "El DNI termina en 4 y el enunciado pide que <code>ataque</code> valga <code>10 + D</code>. ¿Cuánto vale?",
              "options": [
                "10",
                "14",
                "40",
                "104"
              ],
              "answer": 1,
              "explain": "D = 4, por lo tanto 10 + D = 14."
            },
            {
              "q": "¿Qué línea respeta la regla de iniciales para Juan Pérez?",
              "options": [
                "<code>JP: Aquiles ataca a Ana</code>",
                "<code>Aquiles ataca a Ana [JP]</code>",
                "<code>[JP] Aquiles ataca a Ana</code>",
                "<code>[Juan Pérez] Aquiles ataca a Ana</code>"
              ],
              "answer": 2,
              "explain": "Todo lo que imprime el programa debe empezar con las iniciales entre corchetes, como en el ejemplo de la cátedra."
            },
            {
              "q": "Con D = 3, ¿qué imprime?<pre><code>nums = [D, D + 1, D + 2, D + 3]\npares = list(filter(lambda n: n % 2 == 0, nums))\nprint(pares, sum(n * 10 for n in nums if n &gt; D))</code></pre>",
              "options": [
                "<code>[4, 6] 150</code>",
                "<code>[4, 6] 180</code>",
                "<code>[3, 5] 150</code>",
                "<code>[4, 6] 100</code>"
              ],
              "answer": 0,
              "explain": "nums = [3, 4, 5, 6]. Los pares son 4 y 6. Los mayores que 3 son 4, 5 y 6: 40 + 50 + 60 = 150."
            },
            {
              "q": "Con <code>INI = \"[JP]\"</code>, ¿qué imprime <code>print(INI + \"Eventos válidos:\", 4)</code>?",
              "options": [
                "<code>[JP] Eventos válidos: 4</code>",
                "<code>[JP]Eventos válidos: 4</code>",
                "<code>[JP]Eventos válidos:4</code>",
                "<code>TypeError</code>"
              ],
              "answer": 1,
              "explain": "La concatenación con + no agrega espacio entre las iniciales y el texto; <code>print</code> solo separa con un espacio sus argumentos, aquí la cadena y el 4. Para respetar el formato conviene <code>print(INI, \"Eventos válidos:\", 4)</code>."
            }
          ]
        }
      ]
    },
    {
      "id": "n8-p",
      "number": "B",
      "title": "Simulacros",
      "topics": [
        {
          "id": "n8-p1",
          "code": "P1",
          "title": "Simulacro \"¿Qué imprime?\"",
          "summary": "Ejercicio tipo de la parte teórica: un fragmento que mezcla temas de todo el programa (slicing, diccionarios y referencias, generadores, decoradores, herencia, excepciones). Se reemplaza D, se sigue el código línea por línea y se escribe la salida exacta; si hay un error, se indica la línea y el tipo. Al final se responde la justificación en prosa, con un máximo de 60 palabras.",
          "keyPoints": [
            {
              "term": "Slicing",
              "text": "<code>lista[i:j]</code> incluye i y excluye j; un paso negativo recorre desde el final: <code>[7, 8, 9, 10, 11][::-2]</code> es <code>[11, 9, 7]</code>."
            },
            {
              "term": "Referencias",
              "text": "<code>b = a</code> no copia: ambos nombres apuntan al mismo diccionario. <code>dict(a)</code> sí crea una copia independiente."
            },
            {
              "term": "Generadores",
              "text": "Producen valores bajo demanda y se agotan: después de consumirse, <code>list(gen)</code> devuelve <code>[]</code> y <code>sum(gen)</code> devuelve 0."
            },
            {
              "term": "Decoradores",
              "text": "Reemplazan la función por la envoltura que devuelven; por eso <code>funcion.__name__</code> muestra el nombre de la función interna."
            },
            {
              "term": "Constructores y errores",
              "text": "Si la hija define <code>__init__</code> sin llamar a <code>super().__init__</code>, los atributos del padre no existen y su acceso lanza <code>AttributeError</code>. Llamar a un método sin un argumento obligatorio lanza <code>TypeError</code>. La ejecución se detiene en la línea del error."
            }
          ],
          "example": {
            "title": "Simulacro resuelto (D = 7, iniciales [JP])",
            "statement": "Indique exactamente qué imprime, línea por línea. Si se produce un error, indique en qué línea y de qué tipo es. Justifique: ¿por qué falla la última línea si <code>Soldado</code> hereda de <code>Personaje</code>?<pre><code>D = 7\nINI = \"[JP]\"\nnums = [D, D + 1, D + 2, D + 3, D + 4]\nprint(INI, nums[1:4], nums[::-2])\nstock = {\"trigo\": D}\ncopia = stock\ncopia[\"maiz\"] = 2\nprint(INI, len(stock), stock.get(\"papa\", 0))\ngen = (n * 2 for n in nums if n % 2 == 0)\nprint(INI, next(gen), list(gen), list(gen))\n\nclass Personaje:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nclass Soldado(Personaje):\n    def __init__(self, nombre, ataque):\n        self.ataque = ataque\n\ns = Soldado(\"Aquiles\", 10 + D)\nprint(INI, s.ataque)\nprint(INI, s.nombre)</code></pre>",
            "steps": [
              "nums = [7, 8, 9, 10, 11]. <code>nums[1:4]</code> toma los índices 1, 2 y 3: <code>[8, 9, 10]</code>. <code>nums[::-2]</code> recorre desde el final de a dos: <code>[11, 9, 7]</code>.",
              "<code>copia</code> y <code>stock</code> son el mismo diccionario, así que agregar \"maiz\" en <code>copia</code> deja a <code>stock</code> con 2 claves. <code>get(\"papa\", 0)</code> devuelve el valor por defecto 0.",
              "El generador recorre solo los pares (8 y 10) y produce 16 y 20. <code>next(gen)</code> entrega 16, el primer <code>list(gen)</code> consume el resto <code>[20]</code> y el segundo encuentra el generador agotado: <code>[]</code>.",
              "<code>Soldado.__init__</code> asigna <code>ataque</code> (10 + 7 = 17) pero no llama a <code>super().__init__</code>, así que <code>nombre</code> nunca se crea.",
              "La última línea lanza <code>AttributeError: 'Soldado' object has no attribute 'nombre'</code>.",
              "Justificación (55 palabras): \"Soldado define su propio __init__ y no llama a super().__init__, por lo que el constructor de Personaje nunca se ejecuta y self.nombre no se crea. La herencia aporta los métodos de la clase, pero los atributos solo existen si algún código los asigna. Por eso el acceso a s.nombre lanza AttributeError en la última línea.\""
            ],
            "result": "Salida:<br><pre><code>[JP] [8, 9, 10] [11, 9, 7]\n[JP] 2 0\n[JP] 16 [20] []\n[JP] 17\nAttributeError: 'Soldado' object has no attribute 'nombre'</code></pre>"
          },
          "examTip": "Escriba la salida línea por línea en el orden de los <code>print</code> y deténgase en el primer error: lo que viene después no se ejecuta. Nombre siempre el tipo exacto de excepción.",
          "sources": [
            "Parcial+1+Programacion+en+python(1).pdf",
            "Parcial 1 Programacion en python(1).docx",
            "Python Parcial1",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>s = \"PYTHON\"\nprint(s[1:4], s[-2:], s[::2])</code></pre>",
              "options": [
                "<code>YTH ON PTO</code>",
                "<code>YTHO ON PTO</code>",
                "<code>PYT ON YHN</code>",
                "<code>YTH NO PTO</code>"
              ],
              "answer": 0,
              "explain": "<code>s[1:4]</code> toma los índices 1 a 3 (YTH), <code>s[-2:]</code> los dos últimos (ON) y <code>s[::2]</code> uno de cada dos desde el inicio (P, T, O)."
            },
            {
              "q": "¿Qué imprime?<pre><code>gen = (n for n in range(4))\nprint(sum(gen), sum(gen))</code></pre>",
              "options": [
                "<code>6 6</code>",
                "<code>6 0</code>",
                "<code>0 6</code>",
                "<code>TypeError</code>"
              ],
              "answer": 1,
              "explain": "El primer <code>sum</code> consume el generador (0 + 1 + 2 + 3 = 6). El segundo lo encuentra agotado y la suma de nada es 0."
            },
            {
              "q": "¿Qué imprime?<pre><code>def gritar(f):\n    def envoltura(*args):\n        return f(*args).upper() + \"!\"\n    return envoltura\n\n@gritar\ndef saludar(n):\n    return \"hola \" + n\n\nprint(saludar(\"ana\"), saludar.__name__)</code></pre>",
              "options": [
                "<code>HOLA ANA! saludar</code>",
                "<code>hola ana envoltura</code>",
                "<code>HOLA ANA! envoltura</code>",
                "<code>TypeError</code>"
              ],
              "answer": 2,
              "explain": "El decorador reemplaza <code>saludar</code> por <code>envoltura</code>, que pasa el resultado a mayúsculas y agrega \"!\". Como el nombre ahora apunta a la envoltura, <code>__name__</code> es \"envoltura\"."
            },
            {
              "q": "¿Qué imprime?<pre><code>class Vehiculo:\n    def __init__(self, ruedas):\n        self.ruedas = ruedas\n    def describir(self):\n        return \"Tengo \" + str(self.ruedas) + \" ruedas\"\n\nclass Moto(Vehiculo):\n    def __init__(self, marca):\n        self.marca = marca\n        super().__init__(2)\n\nclass Auto(Vehiculo):\n    def __init__(self, marca):\n        self.marca = marca\n\nprint(Moto(\"Zanella\").describir())\nprint(Auto(\"Fiat\").marca)\nprint(Auto(\"Fiat\").describir())</code></pre>",
              "options": [
                "<code>Tengo 2 ruedas</code>, <code>Fiat</code> y <code>AttributeError: 'Auto' object has no attribute 'ruedas'</code>",
                "<code>Tengo 2 ruedas</code>, <code>Fiat</code> y <code>Tengo 0 ruedas</code>",
                "<code>AttributeError</code> en la primera línea, porque <code>Moto</code> asigna <code>marca</code> antes de llamar a <code>super()</code>",
                "<code>Tengo 2 ruedas</code>, <code>Fiat</code> y <code>TypeError</code>"
              ],
              "answer": 0,
              "explain": "<code>Moto</code> llama a <code>super().__init__(2)</code>, así que tiene <code>ruedas</code>; el orden de asignación no importa. <code>Auto</code> no lo llama: <code>marca</code> existe, pero <code>describir</code> lanza <code>AttributeError</code> al leer <code>self.ruedas</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>def dividir(a, b):\n    try:\n        return a // b\n    except ZeroDivisionError:\n        return \"div0\"\n    finally:\n        print(\"fin\")\n\nprint(dividir(7, 2))\nprint(dividir(1, 0))</code></pre>",
              "options": [
                "<pre><code>3\nfin\ndiv0\nfin</code></pre>",
                "<pre><code>fin\n3\nfin\ndiv0</code></pre>",
                "<pre><code>3\ndiv0</code></pre>",
                "<pre><code>fin\n3\nZeroDivisionError</code></pre>"
              ],
              "answer": 1,
              "explain": "El bloque <code>finally</code> se ejecuta siempre al salir de la función, antes de que <code>print</code> muestre el valor devuelto. En la segunda llamada la excepción se captura y se devuelve \"div0\"."
            }
          ]
        },
        {
          "id": "n8-p2",
          "code": "P2",
          "title": "Simulacro \"¿Qué está mal?\"",
          "summary": "Ejercicio tipo: un programa que parece correcto falla al ejecutarse. Hay que identificar la causa (constructor incompleto sin <code>super().__init__</code>, firma distinta en duck typing, excepción no capturada, generador reutilizado, decorador que no devuelve el resultado), escribir el código corregido y justificar en prosa, en no más de 60 palabras.",
          "keyPoints": [
            {
              "term": "Constructor incompleto",
              "text": "Si la clase hija redefine <code>__init__</code>, debe llamar a <code>super().__init__(...)</code> con los argumentos del padre; si no, los atributos del padre no existen y aparece <code>AttributeError</code>."
            },
            {
              "term": "Firma en duck typing",
              "text": "Para que un mismo bucle llame <code>p.accion()</code> sobre objetos de distintas clases, todos deben aceptar los mismos argumentos. Si uno exige un parámetro extra, aparece <code>TypeError: ... missing 1 required positional argument</code>. Se corrige unificando la firma, por ejemplo con un valor por defecto."
            },
            {
              "term": "Excepciones",
              "text": "Un <code>except ValueError</code> no captura un <code>TypeError</code>. Cada tipo de error que pueda ocurrir necesita su propio <code>except</code> (pueden encadenarse varios)."
            },
            {
              "term": "Generadores y decoradores",
              "text": "Un generador se recorre una sola vez: si hace falta usarlo de nuevo, se guarda <code>list(gen)</code>. Una envoltura que llama a <code>f(*args)</code> sin <code>return</code> hace que la función decorada devuelva <code>None</code>."
            }
          ],
          "example": {
            "title": "Simulacro resuelto: corregir constructor y firma (D = 7, iniciales [JP])",
            "statement": "El siguiente programa debería imprimir una acción por personaje. Indique qué está mal, escriba el código corregido y justifique en no más de 60 palabras.<pre><code>D = 7\nINI = \"[JP]\"\n\nclass Personaje:\n    def __init__(self, nombre, vida):\n        self.nombre = nombre\n        self.vida = vida\n\nclass Soldado(Personaje):\n    def __init__(self, nombre, vida, ataque):\n        self.ataque = ataque\n\n    def accion(self):\n        return self.nombre + \" ataca con \" + str(self.ataque)\n\nclass Espantapajaros:\n    def accion(self, turno):\n        return \"asusta en turno \" + str(turno)\n\ngrupo = [Soldado(\"Aquiles\", 30, 10 + D), Espantapajaros()]\nfor p in grupo:\n    print(INI, p.accion())</code></pre>",
            "steps": [
              "Al ejecutarlo no se imprime nada: en la primera iteración, <code>accion</code> de <code>Soldado</code> lee <code>self.nombre</code> y se produce <code>AttributeError: 'Soldado' object has no attribute 'nombre'</code>.",
              "Causa 1: <code>Soldado.__init__</code> no llama a <code>super().__init__(nombre, vida)</code>. Se agrega esa línea al comienzo del constructor.",
              "Con esa corrección se imprime <code>[JP] Aquiles ataca con 17</code>, pero la segunda iteración lanza <code>TypeError: Espantapajaros.accion() missing 1 required positional argument: 'turno'</code>.",
              "Causa 2: la firma de <code>Espantapajaros.accion</code> no coincide con la que usa el bucle. Se le da un valor por defecto, <code>turno=1</code>, para que responda al mismo mensaje sin argumentos.<pre><code>class Soldado(Personaje):\n    def __init__(self, nombre, vida, ataque):\n        super().__init__(nombre, vida)\n        self.ataque = ataque\n\n    def accion(self):\n        return self.nombre + \" ataca con \" + str(self.ataque)\n\nclass Espantapajaros:\n    def accion(self, turno=1):\n        return \"asusta en turno \" + str(turno)</code></pre>",
              "Justificación (52 palabras): \"Soldado no invoca super().__init__(nombre, vida), así que nombre y vida nunca se asignan y accion lanza AttributeError. Corregido eso, Espantapajaros exige el parámetro turno, que el for no envía, y aparece TypeError. Se agrega la llamada al padre como primera línea del constructor y se da a turno un valor por defecto.\""
            ],
            "result": "Salida del programa corregido:<br><pre><code>[JP] Aquiles ataca con 17\n[JP] asusta en turno 1</code></pre>"
          },
          "examTip": "Corrija un error por vez y vuelva a seguir el código: al arreglar el primero suele aparecer el siguiente. La corrección debe ser mínima; no cambie nombres ni mensajes del enunciado.",
          "sources": [
            "Parcial+1+Programacion+en+python(1).pdf",
            "Parcial 1 Programacion en python(1).docx",
            "Guia PY"
          ],
          "quiz": [
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>class Personaje:\n    def __init__(self, nombre, vida):\n        self.nombre = nombre\n        self.vida = vida\n\nclass Campesino(Personaje):\n    def __init__(self, nombre, vida):\n        self.cosecha = 0\n\nc = Campesino(\"Ana\", 15)\nprint(c.vida)</code></pre>",
              "options": [
                "Falta <code>super().__init__(nombre, vida)</code> en <code>Campesino.__init__</code>; sin eso <code>print(c.vida)</code> lanza <code>AttributeError</code>",
                "<code>cosecha</code> debería llamarse <code>vida</code>",
                "Hay que borrar el <code>__init__</code> de <code>Personaje</code>",
                "Falta <code>return self</code> en el constructor"
              ],
              "answer": 0,
              "explain": "<code>Campesino</code> redefine el constructor sin invocar al del padre, por lo que <code>vida</code> nunca se asigna y su lectura lanza <code>AttributeError: 'Campesino' object has no attribute 'vida'</code>."
            },
            {
              "q": "¿Qué error produce y cuál es la corrección que respeta el duck typing?<pre><code>class Soldado:\n    def accion(self):\n        return \"ataca\"\n\nclass Espantapajaros:\n    def accion(self, turno):\n        return \"asusta en turno \" + str(turno)\n\nfor p in [Soldado(), Espantapajaros()]:\n    print(p.accion())</code></pre>",
              "options": [
                "<code>AttributeError</code>; agregar una clase padre común",
                "<code>TypeError</code> por el argumento <code>turno</code> faltante; unificar la firma, por ejemplo con <code>def accion(self, turno=1)</code>",
                "<code>NameError</code>; definir <code>turno</code> como variable global",
                "No hay error: imprime ataca y asusta en turno"
              ],
              "answer": 1,
              "explain": "Se imprime <code>ataca</code> y luego <code>TypeError: Espantapajaros.accion() missing 1 required positional argument: 'turno'</code>. En duck typing la interfaz incluye los parámetros; no hace falta un padre común."
            },
            {
              "q": "Imprime <code>15</code> y luego el programa se corta. ¿Qué está mal?<pre><code>def retirar(saldo, monto):\n    if monto &gt; saldo:\n        raise ValueError(\"Falta \" + str(monto - saldo))\n    return saldo - monto\n\nfor m in [5, \"10\"]:\n    try:\n        print(retirar(20, m))\n    except ValueError as e:\n        print(\"Error:\", e)</code></pre>",
              "options": [
                "<code>raise</code> debería ser <code>return</code>",
                "<code>monto &gt; saldo</code> con la cadena \"10\" lanza <code>TypeError</code>, que <code>except ValueError</code> no captura; hay que agregar <code>except TypeError</code>",
                "El <code>for</code> no puede recorrer una lista con tipos mezclados",
                "Falta un bloque <code>finally</code>"
              ],
              "answer": 1,
              "explain": "La comparación entre <code>str</code> e <code>int</code> lanza <code>TypeError: '&gt;' not supported between instances of 'str' and 'int'</code> antes de llegar al <code>raise</code>, y ningún <code>except</code> la captura."
            },
            {
              "q": "Imprime <code>2</code> y después <code>0</code>, pero se esperaba 2 dos veces. ¿Cómo se arregla?<pre><code>def leer(lineas):\n    for l in lineas:\n        if l.startswith(\"T\"):\n            yield l\n\neventos = leer([\"T1\", \"x\", \"T2\"])\nprint(len(list(eventos)))\nprint(len(list(eventos)))</code></pre>",
              "options": [
                "Cambiando <code>yield</code> por <code>print</code>",
                "Guardando <code>eventos = list(leer([...]))</code> para poder recorrerlo más de una vez",
                "Llamando a <code>next(eventos)</code> antes del segundo <code>print</code>",
                "Usando <code>len(eventos)</code> directamente"
              ],
              "answer": 1,
              "explain": "Un generador se agota tras el primer recorrido; el segundo <code>list</code> obtiene una lista vacía. Si se necesitan los datos varias veces, hay que materializarlos en una lista."
            },
            {
              "q": "Imprime <code>Llamada a doble</code> y luego <code>None</code>. ¿Qué está mal?<pre><code>def contar(f):\n    def nueva(*args):\n        print(\"Llamada a\", f.__name__)\n        f(*args)\n    return nueva\n\n@contar\ndef doble(n):\n    return n * 2\n\nprint(doble(4))</code></pre>",
              "options": [
                "Falta <code>@</code> delante de <code>contar</code> en la definición",
                "La envoltura llama a <code>f(*args)</code> pero no devuelve su resultado; debe ser <code>return f(*args)</code>",
                "<code>f.__name__</code> no existe",
                "<code>doble</code> debería recibir <code>*args</code>"
              ],
              "answer": 1,
              "explain": "La función decorada pasa a ser <code>nueva</code>; como <code>nueva</code> no tiene <code>return</code>, devuelve <code>None</code> aunque <code>doble</code> calcule 8."
            }
          ]
        }
      ]
    }
  ]
});
