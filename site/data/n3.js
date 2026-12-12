window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  "id": "n3",
  "number": 3,
  "title": "Programación Orientada a Objetos",
  "source": "Clases 4, 5 y 6",
  "sections": [
    {
      "id": "n3-c",
      "number": "A",
      "title": "Sub-rama Conceptual",
      "topics": [
        {
          "id": "n3-c1",
          "code": "C1",
          "title": "Ciclo de vida (__new__/__init__/__del__)",
          "summary": "Instanciar una clase recorre tres momentos: <code>__new__(cls)</code> construye y devuelve el objeto en memoria (el constructor real), <code>__init__(self)</code> inicializa sus atributos y <code>__del__(self)</code> se ejecuta cuando el objeto va a ser borrado, para tareas de limpieza.",
          "keyPoints": [
            {
              "term": "<code>__new__(cls, args)</code>",
              "text": "Se ejecuta <em>antes</em> que <code>__init__</code> y se encarga de construir y devolver el objeto. Es un método de clase, no de objeto: su primer parámetro no es <code>self</code> sino la propia clase, <code>cls</code>. La cátedra lo equipara a los constructores de C++ o Java."
            },
            {
              "term": "<code>__init__(self, args)</code>",
              "text": "Es el <strong>inicializador</strong>: se invoca automáticamente después de <code>__new__</code>, recibe en <code>self</code> el objeto recién creado y asigna el estado inicial. Coloquialmente se lo llama constructor y es el que se usa en la mayoría de los casos. Debe devolver <code>None</code>."
            },
            {
              "term": "<code>__del__(self)</code>",
              "text": "Destructor: se llama cuando el objeto va a ser borrado, es decir, cuando su contador de referencias llega a cero y el recolector de basura lo elimina. Sirve para liberar recursos externos, aunque se prefieren los gestores de contexto (<code>with</code>)."
            },
            {
              "term": "Si <code>__new__</code> no retorna",
              "text": "Si se omite el <code>return</code> de <code>__new__</code>, la instancia no llega a existir: la variable queda en <code>None</code> y <code>__init__</code> nunca se ejecuta."
            },
            {
              "term": "Uso típico de <code>__new__</code>",
              "text": "Controlar la creación de instancias, por ejemplo el patrón <strong>singleton</strong>: <code>__new__</code> devuelve siempre la misma instancia guardada en un atributo de clase, y <code>Config() is Config()</code> da <code>True</code>."
            }
          ],
          "table": {
            "title": "Los tres métodos del ciclo de vida",
            "headers": [
              "Método",
              "Primer parámetro",
              "Cuándo se ejecuta",
              "Qué devuelve"
            ],
            "rows": [
              [
                "<code>__new__</code>",
                "<code>cls</code> (la clase)",
                "Primero, al instanciar",
                "La nueva instancia"
              ],
              [
                "<code>__init__</code>",
                "<code>self</code> (el objeto)",
                "Inmediatamente después de <code>__new__</code>",
                "<code>None</code>"
              ],
              [
                "<code>__del__</code>",
                "<code>self</code>",
                "Cuando el objeto va a ser borrado",
                "Nada relevante"
              ]
            ]
          },
          "example": {
            "title": "Trazar el orden de ejecución",
            "statement": "Indique qué imprime el siguiente programa y en qué orden se ejecutan los métodos especiales.<pre><code>class Coche:\n    def __new__(cls, *args):\n        print(\"1) __new__: creo la instancia de\", cls.__name__)\n        instancia = super().__new__(cls)\n        return instancia\n\n    def __init__(self, gasolina):\n        print(\"2) __init__: inicializo atributos\")\n        self.gasolina = gasolina\n\n    def __del__(self):\n        print(\"3) __del__: limpieza antes de liberar\")\n\nmi_auto = Coche(5)\nprint(\"Litros:\", mi_auto.gasolina)\ndel mi_auto\nprint(\"Fin del programa\")</code></pre>",
            "steps": [
              "<code>Coche(5)</code> llama primero a <code>__new__(cls, 5)</code>: imprime la línea 1 y crea el objeto con <code>super().__new__(cls)</code>, que lo devuelve.",
              "Como <code>__new__</code> devolvió una instancia de <code>Coche</code>, Python llama a <code>__init__(self, 5)</code>, que imprime la línea 2 y crea el atributo <code>gasolina</code>.",
              "<code>print(\"Litros:\", ...)</code> muestra el atributo ya inicializado.",
              "<code>del mi_auto</code> elimina la única referencia: el contador llega a cero y se ejecuta <code>__del__</code> antes de que el programa siga."
            ],
            "result": "Salida obtenida:<pre><code>1) __new__: creo la instancia de Coche\n2) __init__: inicializo atributos\nLitros: 5\n3) __del__: limpieza antes de liberar\nFin del programa</code></pre>"
          },
          "examTip": "Pregunta clásica de parcial: «¿diferencia entre <code>__init__</code> y <code>__new__</code>?». Respuesta: <code>__new__</code> recibe <code>cls</code>, se ejecuta antes y construye y devuelve el objeto; <code>__init__</code> recibe <code>self</code>, se ejecuta después y solo inicializa atributos.",
          "sources": [
            "Clase 6.pdf",
            "Clase 4.pdf",
            "Clase 3.pdf",
            "Guia PY",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>class A:\n    def __new__(cls):\n        print(\"new\")\n        obj = super().__new__(cls)\n\n    def __init__(self):\n        print(\"init\")\n\na = A()\nprint(a)</code></pre>",
              "options": [
                "<code>new</code>, <code>init</code> y la dirección del objeto",
                "<code>new</code> y <code>None</code>",
                "<code>init</code> y <code>None</code>",
                "Se lanza <code>TypeError</code> sin imprimir nada"
              ],
              "answer": 1,
              "explain": "<code>__new__</code> imprime <code>new</code> pero no retorna el objeto, así que devuelve <code>None</code>. Como no devolvió una instancia de <code>A</code>, Python no llama a <code>__init__</code> y <code>a</code> queda en <code>None</code>."
            },
            {
              "q": "¿Qué método especial es un método de clase, recibe <code>cls</code> como primer parámetro y se encarga de construir y devolver el objeto?",
              "options": [
                "<code>__init__</code>",
                "<code>__new__</code>",
                "<code>__del__</code>",
                "<code>__str__</code>"
              ],
              "answer": 1,
              "explain": "<code>__new__</code> se ejecuta antes que <code>__init__</code>, recibe la clase (<code>cls</code>) y devuelve la instancia. <code>__init__</code> recibe <code>self</code> e inicializa; <code>__del__</code> es el destructor."
            },
            {
              "q": "¿Qué ocurre al ejecutar este código?<pre><code>class Punto:\n    def __init__(self, x):\n        self.x = x\n        return x\n\np = Punto(3)\nprint(p.x)</code></pre>",
              "options": [
                "Imprime <code>3</code>",
                "Imprime <code>None</code>",
                "<code>TypeError: __init__() should return None, not 'int'</code>",
                "<code>AttributeError</code> porque <code>x</code> no existe"
              ],
              "answer": 2,
              "explain": "El inicializador no construye el objeto (eso lo hace <code>__new__</code>), por eso debe devolver <code>None</code>. Retornar un entero produce <code>TypeError</code> al instanciar, antes de llegar al <code>print</code>."
            }
          ]
        },
        {
          "id": "n3-c2",
          "code": "C2",
          "title": "Encapsulamiento y propiedades",
          "summary": "Python no tiene modificadores de acceso estrictos: usa convenciones de nombre. Un atributo con dos guiones bajos (<code>__atributo</code>) activa el <strong>name mangling</strong> y se renombra a <code>_Clase__atributo</code>; para controlar lectura y escritura se lo expone mediante una propiedad: <code>property(get_metodo, set_metodo)</code>.",
          "keyPoints": [
            {
              "term": "Público, protegido, privado",
              "text": "<code>atributo</code> es accesible desde cualquier parte; <code>_atributo</code> indica por convención uso interno; <code>__atributo</code> activa el name mangling. Ninguno es privado de verdad."
            },
            {
              "term": "Name mangling",
              "text": "Dentro de la clase <code>Cuenta</code>, <code>self.__saldo</code> se guarda como <code>_Cuenta__saldo</code>. Desde afuera <code>c.__saldo</code> da <code>AttributeError</code>, pero <code>c._Cuenta__saldo</code> funciona: «los miembros privados no son verdaderamente privados». El objetivo es evitar colisiones en subclases."
            },
            {
              "term": "<code>property(get, set)</code>",
              "text": "Vincula de forma transparente un nombre público con un getter y un setter: <code>saldo = property(get_saldo, set_saldo)</code>. Leer <code>c.saldo</code> llama al getter y asignar <code>c.saldo = x</code> llama al setter, donde va la validación."
            },
            {
              "term": "Decoradores equivalentes",
              "text": "<code>@property</code> sobre el getter y <code>@nombre.setter</code> sobre el setter producen lo mismo que <code>property()</code>. Ambas formas están permitidas en el parcial."
            },
            {
              "term": "Validar también en el constructor",
              "text": "Si <code>__init__</code> asigna <code>self.saldo = saldo</code> (el nombre de la propiedad) el valor inicial pasa por el setter; si asigna <code>self.__saldo</code> directamente, la validación se saltea."
            }
          ],
          "table": {
            "title": "Convenciones de visibilidad",
            "headers": [
              "Forma",
              "Significado",
              "Acceso desde afuera"
            ],
            "rows": [
              [
                "<code>nombre</code>",
                "Público",
                "<code>obj.nombre</code>"
              ],
              [
                "<code>_nombre</code>",
                "Protegido (solo convención)",
                "<code>obj._nombre</code> funciona igual"
              ],
              [
                "<code>__nombre</code>",
                "Privado (name mangling)",
                "<code>obj.__nombre</code> falla; <code>obj._Clase__nombre</code> funciona"
              ]
            ]
          },
          "example": {
            "title": "Cuenta con saldo encapsulado",
            "statement": "Prediga la salida línea por línea.<pre><code>class Cuenta:\n    def __init__(self, titular, saldo):\n        self.titular = titular\n        self.__saldo = saldo\n\n    def get_saldo(self):\n        return self.__saldo\n\n    def set_saldo(self, valor):\n        if valor &lt; 0:\n            print(\"Saldo inválido:\", valor)\n        else:\n            self.__saldo = valor\n\n    saldo = property(get_saldo, set_saldo)\n\nc = Cuenta(\"Ana\", 100)\nprint(c.saldo)\nc.saldo = -50\nprint(c.saldo)\nc.saldo = 250\nprint(c.saldo)\nprint(c._Cuenta__saldo)\nprint(c.__saldo)</code></pre>",
            "steps": [
              "<code>c.saldo</code> se resuelve con <code>get_saldo</code>, que devuelve <code>self.__saldo</code>: imprime <code>100</code>.",
              "<code>c.saldo = -50</code> invoca <code>set_saldo(-50)</code>: el valor es negativo, imprime el aviso y no modifica nada; el siguiente <code>print</code> sigue mostrando <code>100</code>.",
              "<code>c.saldo = 250</code> pasa la validación y actualiza el atributo.",
              "<code>c._Cuenta__saldo</code> es el nombre real tras el name mangling: imprime <code>250</code> y demuestra que el atributo no es inaccesible.",
              "<code>c.__saldo</code> no existe con ese nombre fuera de la clase: <code>AttributeError</code>. Python 3.14 agrega la sugerencia <em>Did you mean: 'saldo'?</em>"
            ],
            "result": "Salida obtenida:<pre><code>100\nSaldo inválido: -50\n100\n250\n250\nAttributeError: 'Cuenta' object has no attribute '__saldo'. Did you mean: 'saldo'?</code></pre>"
          },
          "examTip": "En el parcial se pregunta qué dice el acceso directo sobre la «privacidad»: el guion bajo es una convención y el doble guion bajo solo renombra el atributo; Python no impide modificarlo desde afuera. La validación real vive en el setter de la propiedad.",
          "sources": [
            "Clase 4.pdf",
            "Clase 5.pdf",
            "Guia PY",
            "Parcial 1 Programacion en python(1).docx",
            "Parcial+1+Programacion+en+python(1).pdf",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>class Caja:\n    def __init__(self):\n        self.__clave = 1234\n\nc = Caja()\nc.__clave = 0\nprint(c.__clave)\nprint(c._Caja__clave)</code></pre>",
              "options": [
                "<code>0</code> y <code>0</code>",
                "<code>0</code> y <code>1234</code>",
                "<code>AttributeError</code> en la asignación",
                "<code>1234</code> y <code>1234</code>"
              ],
              "answer": 1,
              "explain": "Fuera de la clase no hay name mangling: <code>c.__clave = 0</code> crea un atributo <em>nuevo</em> literalmente llamado <code>__clave</code>. El original sigue guardado como <code>_Caja__clave</code> con <code>1234</code>."
            },
            {
              "q": "Ejercicio T3 del 1er parcial. ¿Qué imprime?<pre><code>class Personaje:\n    def __init__(self, vida):\n        self.vida = vida\n\n    @property\n    def vida(self):\n        return self._vida\n\n    @vida.setter\n    def vida(self, valor):\n        if valor &lt; 0:\n            valor = 0\n        self._vida = valor\n\np = Personaje(-10)\nprint(p.vida)\np.vida = 25\np._vida = -99\nprint(p.vida)</code></pre>",
              "options": [
                "<code>-10</code> y <code>25</code>",
                "<code>0</code> y <code>25</code>",
                "<code>0</code> y <code>-99</code>",
                "<code>-10</code> y <code>-99</code>"
              ],
              "answer": 2,
              "explain": "El constructor asigna <code>self.vida</code>, que pasa por el setter: <code>-10</code> se corrige a <code>0</code>. Luego <code>p._vida = -99</code> escribe el atributo interno sin pasar por el setter, y el getter lo devuelve tal cual: <code>-99</code>."
            },
            {
              "q": "¿Qué ocurre al ejecutar este código?<pre><code>class Base:\n    def __init__(self):\n        self.__secreto = 42\n\nclass Hija(Base):\n    def revelar(self):\n        return self.__secreto\n\nh = Hija()\nprint(h.revelar())</code></pre>",
              "options": [
                "Imprime <code>42</code>",
                "Imprime <code>None</code>",
                "<code>AttributeError: 'Hija' object has no attribute '_Hija__secreto'</code>",
                "<code>NameError</code> porque <code>__secreto</code> no está definido"
              ],
              "answer": 2,
              "explain": "El mangling usa la clase donde está escrito el código: en <code>Base</code> se guardó <code>_Base__secreto</code>, pero en <code>Hija</code> se busca <code>_Hija__secreto</code>. Justamente evita colisiones entre clases de una jerarquía."
            }
          ]
        },
        {
          "id": "n3-c3",
          "code": "C3",
          "title": "Herencia, super() y MRO",
          "summary": "La herencia crea una clase hija a partir de una existente (relación «es un»), reutilizando y extendiendo sus atributos y métodos. Puede ser simple (<code>class Estudiante(Persona)</code>) o múltiple (<code>class EstudianteTrabajador(Estudiante, Empleado)</code>). Si la hija redefine <code>__init__</code>, debe llamar a <code>super().__init__()</code>; ante métodos repetidos, Python decide con el <strong>MRO</strong>.",
          "keyPoints": [
            {
              "term": "Ventajas",
              "text": "Evitar duplicidad y reutilizar código, facilitar el mantenimiento y facilitar la extensión creando clases nuevas a partir de otras existentes."
            },
            {
              "term": "Sobrescribir el constructor",
              "text": "Si la hija define su propio <code>__init__</code>, el del padre <strong>no</strong> se ejecuta solo. Se invoca con <code>super().__init__(args)</code> o con el nombre del padre: <code>Persona.__init__(self, args)</code>, que exige pasar <code>self</code> explícitamente."
            },
            {
              "term": "Olvidar <code>super().__init__()</code>",
              "text": "Los atributos que crea el padre nunca se crean; al usarlos aparece <code>AttributeError: 'Soldado' object has no attribute 'vida'</code>, aunque el método que los usa sí se herede."
            },
            {
              "term": "MRO (Method Resolution Order)",
              "text": "Orden en que Python busca un atributo o método: primero la clase, luego sus padres de izquierda a derecha, y <code>object</code> al final (linealización C3). Se consulta con <code>Clase.__mro__</code> o <code>Clase.mro()</code>; <code>super()</code> sigue ese orden."
            },
            {
              "term": "<code>issubclass</code> e <code>isinstance</code>",
              "text": "<code>issubclass(Hija, Padre)</code> indica si una clase es subclase de otra; <code>isinstance(obj, Clase)</code> si un objeto es instancia de la clase o de alguna subclase."
            },
            {
              "term": "Herencia de <code>object</code>",
              "text": "En Python 3 toda clase hereda implícitamente de <code>object</code> (son clases de «nuevo estilo»); escribir <code>class A(object):</code> ya no es necesario."
            }
          ],
          "example": {
            "title": "Herencia múltiple y orden de resolución",
            "statement": "Prediga la salida y explique el recorrido de <code>super()</code>.<pre><code>class Persona:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def presentarse(self):\n        return \"Soy \" + self.nombre\n\nclass Estudiante(Persona):\n    def presentarse(self):\n        return \"Estudiante / \" + super().presentarse()\n\nclass Empleado(Persona):\n    def presentarse(self):\n        return \"Empleado / \" + super().presentarse()\n\nclass EstudianteTrabajador(Estudiante, Empleado):\n    pass\n\net = EstudianteTrabajador(\"Luz\")\nprint(et.presentarse())\nprint([c.__name__ for c in EstudianteTrabajador.__mro__])\nprint(issubclass(EstudianteTrabajador, Persona))\nprint(isinstance(et, Empleado))</code></pre>",
            "steps": [
              "El MRO de <code>EstudianteTrabajador</code> es <code>EstudianteTrabajador → Estudiante → Empleado → Persona → object</code>: los padres se recorren de izquierda a derecha y el ancestro común va al final.",
              "<code>et.presentarse()</code> no está en <code>EstudianteTrabajador</code>; el primero en el MRO que lo define es <code>Estudiante</code>.",
              "En <code>Estudiante</code>, <code>super().presentarse()</code> no salta a <code>Persona</code> sino a la <em>siguiente clase del MRO</em>: <code>Empleado</code>.",
              "<code>Empleado</code> llama a su vez a <code>super()</code>, que ahora es <code>Persona</code>, y se arma <code>\"Estudiante / Empleado / Soy Luz\"</code>.",
              "<code>__init__</code> se heredó de <code>Persona</code> (ninguna hija lo redefine), por eso <code>nombre</code> existe."
            ],
            "result": "Salida obtenida:<pre><code>Estudiante / Empleado / Soy Luz\n['EstudianteTrabajador', 'Estudiante', 'Empleado', 'Persona', 'object']\nTrue\nTrue</code></pre>"
          },
          "examTip": "Trampa del 1er parcial (T2): una subclase con <code>__init__</code> propio sin <code>super().__init__(...)</code>. Sus métodos heredados fallan con <code>AttributeError</code>. La corrección es una sola línea dentro del <code>__init__</code> de la hija.",
          "sources": [
            "Clase 5.pdf",
            "Clase 3.pdf",
            "Clase 6.pdf",
            "Guia PY",
            "Parcial 1 Programacion en python(1).docx",
            "Parcial+1+Programacion+en+python(1).pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime?<pre><code>class Personaje:\n    def __init__(self, vida, velocidad):\n        self.vida = vida\n        self.velocidad = velocidad\n\n    def presentarse(self):\n        return \"Personaje con \" + str(self.vida)\n\nclass Soldado(Personaje):\n    def __init__(self, vida, ataque):\n        self.ataque = ataque\n\ns = Soldado(40, 7)\nprint(s.ataque)\nprint(s.presentarse())</code></pre>",
              "options": [
                "<code>7</code> y <code>Personaje con 40</code>",
                "<code>7</code> y luego <code>AttributeError: 'Soldado' object has no attribute 'vida'</code>",
                "<code>AttributeError</code> al crear <code>s</code>",
                "<code>7</code> y <code>Personaje con None</code>"
              ],
              "answer": 1,
              "explain": "<code>Soldado</code> redefine <code>__init__</code> sin llamar al del padre, así que <code>self.vida</code> nunca se crea. <code>presentarse</code> sí se hereda, pero falla al leer <code>self.vida</code>. Se corrige con <code>super().__init__(vida, velocidad)</code> en el constructor de <code>Soldado</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>class A:\n    def saludar(self):\n        return \"A\"\n\nclass B:\n    def saludar(self):\n        return \"B\"\n\nclass C(B, A):\n    pass\n\nprint(C().saludar())</code></pre>",
              "options": [
                "<code>A</code>",
                "<code>B</code>",
                "<code>AB</code>",
                "<code>TypeError</code> por ambigüedad"
              ],
              "answer": 1,
              "explain": "El MRO de <code>C</code> es <code>C → B → A → object</code>: los padres se recorren en el orden en que se escriben. El primer <code>saludar</code> encontrado es el de <code>B</code>."
            },
            {
              "q": "Dentro del <code>__init__</code> de <code>Estudiante(Persona)</code>, ¿cuál es una alternativa válida a <code>super().__init__(nombre)</code>?",
              "options": [
                "<code>Persona.__init__(nombre)</code>",
                "<code>Persona.__init__(self, nombre)</code>",
                "<code>self.__init__(nombre)</code>",
                "<code>Persona(nombre)</code>"
              ],
              "answer": 1,
              "explain": "Al invocar el constructor con el nombre de la clase padre hay que pasar <code>self</code> explícitamente. <code>Persona(nombre)</code> crea otro objeto y <code>self.__init__</code> se llamaría a sí mismo."
            }
          ]
        },
        {
          "id": "n3-c4",
          "code": "C4",
          "title": "Polimorfismo y duck typing",
          "summary": "Polimorfismo es la capacidad de que objetos de distintas clases respondan de manera diferente a un mismo mensaje. Como Python no declara el tipo de los parámetros, las funciones son naturalmente polimórficas: con <strong>duck typing</strong> basta con que el objeto tenga el método invocado, con una firma compatible, sin necesidad de herencia común.",
          "keyPoints": [
            {
              "term": "Duck typing",
              "text": "Una operación no especifica formalmente qué deben cumplir sus operandos: simplemente lo prueba con lo que recibe. Importa el comportamiento, no la jerarquía de herencia."
            },
            {
              "term": "La firma también cuenta",
              "text": "Para el duck typing la interfaz es el nombre del método <em>y</em> sus parámetros. Si una clase define <code>accion(self, turno)</code> y el código llama <code>accion()</code>, falla con <code>TypeError</code> aunque el método exista."
            },
            {
              "term": "Sobrescritura (overriding)",
              "text": "Una subclase redefine un método heredado manteniendo la firma. Es la otra forma de polimorfismo en Python, basada en herencia."
            },
            {
              "term": "Sobrecarga de métodos",
              "text": "Python no elige entre dos métodos del mismo nombre según sus parámetros: la última definición reemplaza a la anterior. Se emula con parámetros por defecto o <code>*args</code>."
            },
            {
              "term": "Sobrecarga de operadores",
              "text": "Definir métodos especiales como <code>__add__</code> permite usar <code>+</code> con objetos propios; así <code>len</code>, <code>+</code> o <code>print</code> funcionan con tipos distintos."
            }
          ],
          "example": {
            "title": "Una función, muchos tipos",
            "statement": "Las clases no comparten un padre (fuera de <code>object</code>). Prediga la salida.<pre><code>class Pato:\n    def hablar(self):\n        return \"Cuac\"\n\nclass Perro:\n    def hablar(self):\n        return \"Guau\"\n\nclass Robot:\n    def hablar(self):\n        return \"Bip\"\n\nclass Piedra:\n    pass\n\ndef hacer_hablar(x):\n    return x.hablar()\n\nfor obj in [Pato(), Perro(), Robot()]:\n    print(hacer_hablar(obj))\nprint(hacer_hablar(Piedra()))</code></pre>",
            "steps": [
              "<code>hacer_hablar</code> no pregunta el tipo de <code>x</code>: solo envía el mensaje <code>hablar()</code>.",
              "<code>Pato</code>, <code>Perro</code> y <code>Robot</code> responden cada uno a su manera: <code>Cuac</code>, <code>Guau</code>, <code>Bip</code>. Esto es polimorfismo sin herencia.",
              "<code>Piedra</code> no tiene <code>hablar</code>: el duck typing «prueba» y falla en tiempo de ejecución con <code>AttributeError</code>."
            ],
            "result": "Salida obtenida:<pre><code>Cuac\nGuau\nBip\nAttributeError: 'Piedra' object has no attribute 'hablar'</code></pre>"
          },
          "examTip": "Si preguntan «¿hay polimorfismo sin padre común?», la respuesta es sí: a Python le importa que el objeto responda al mensaje. Y si un objeto falla teniendo el método, revise la firma: faltan o sobran argumentos.",
          "sources": [
            "Clase 5.pdf",
            "Clase 6.pdf",
            "Guia PY",
            "Parcial 1 Programacion en python(1).docx",
            "Parcial+1+Programacion+en+python(1).pdf",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "Ejercicio T4 del 1er parcial. ¿Qué imprime?<pre><code>class Soldado:\n    def accion(self):\n        return \"ataca\"\n\nclass Campesino:\n    def accion(self):\n        return \"cosecha\"\n\nclass Espantapajaros:\n    def accion(self, turno):\n        return \"asusta en turno \" + str(turno)\n\ngrupo = [Soldado(), Campesino(), Espantapajaros()]\nfor p in grupo:\n    print(p.accion())</code></pre>",
              "options": [
                "<code>ataca</code>, <code>cosecha</code>, <code>asusta en turno None</code>",
                "<code>ataca</code>, <code>cosecha</code> y luego <code>TypeError: Espantapajaros.accion() missing 1 required positional argument: 'turno'</code>",
                "<code>AttributeError</code> en la primera vuelta porque no hay clase padre",
                "<code>ataca</code>, <code>cosecha</code> y luego <code>AttributeError</code>"
              ],
              "answer": 1,
              "explain": "Las dos primeras clases responden al mensaje sin padre común: hay polimorfismo. <code>Espantapajaros</code> tiene <code>accion</code>, pero exige <code>turno</code> y el <code>for</code> no lo pasa: <code>TypeError</code>. La firma forma parte de la interfaz."
            },
            {
              "q": "¿Qué imprime?<pre><code>class Calculadora:\n    def sumar(self, a, b):\n        return a + b\n\n    def sumar(self, a, b, c):\n        return a + b + c\n\ncalc = Calculadora()\nprint(calc.sumar(1, 2))</code></pre>",
              "options": [
                "<code>3</code>",
                "<code>TypeError: Calculadora.sumar() missing 1 required positional argument: 'c'</code>",
                "<code>None</code>",
                "<code>SyntaxError</code> por método duplicado"
              ],
              "answer": 1,
              "explain": "No hay sobrecarga por cantidad de parámetros: la segunda definición de <code>sumar</code> reemplaza a la primera. Solo existe la versión de tres números y la llamada con dos falla."
            },
            {
              "q": "¿Qué imprime?<pre><code>class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, otro):\n        return Vector(self.x + otro.x, self.y + otro.y)\n\nv = Vector(1, 2) + Vector(3, 4)\nprint(v.x, v.y)\nprint(len(\"hola\"), len([1, 2]))</code></pre>",
              "options": [
                "<code>4 6</code> y <code>4 2</code>",
                "<code>(1, 2, 3, 4)</code> y <code>4 2</code>",
                "<code>TypeError</code>: no se pueden sumar objetos",
                "<code>4 6</code> y <code>TypeError</code>"
              ],
              "answer": 0,
              "explain": "<code>__add__</code> sobrecarga <code>+</code> y devuelve un nuevo <code>Vector(4, 6)</code>. <code>len</code> es polimórfica: funciona con una cadena (4 caracteres) y con una lista (2 elementos)."
            }
          ]
        },
        {
          "id": "n3-c5",
          "code": "C5",
          "title": "Métodos especiales",
          "summary": "Los métodos especiales (<em>dunder</em>) permiten que los objetos propios se integren con el lenguaje: <code>__str__</code> define el texto que muestra <code>print</code> o <code>str(obj)</code>, <code>__len__</code> lo que devuelve <code>len(obj)</code>, y la comparación se define con métodos como <code>__cmp__</code> (según la clase) o, en Python 3, con las comparaciones ricas <code>__eq__</code>, <code>__lt__</code>, etc.",
          "keyPoints": [
            {
              "term": "<code>__str__(self)</code>",
              "text": "Crea una cadena que representa al objeto; se usa al hacer <code>print(obj)</code> o <code>str(obj)</code>. Debe devolver un <code>str</code>; si no se define, se muestra algo como <code>&lt;__main__.Mazo object at 0x...&gt;</code>. <code>__repr__</code> es la representación técnica para depuración."
            },
            {
              "term": "<code>__len__(self)</code>",
              "text": "Se llama al usar <code>len(obj)</code> y debe devolver la longitud del objeto como entero no negativo."
            },
            {
              "term": "<code>__cmp__</code> según la clase",
              "text": "La clase lo presenta como el método de comparación: devuelve negativo si el objeto es menor, cero si son iguales y positivo si es mayor. Si no está definido, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> o <code>&gt;=</code> lanzan una excepción y <code>==</code>/<code>!=</code> comparan identidad (mismo <code>id</code>)."
            },
            {
              "term": "Python 3: comparaciones ricas",
              "text": "<code>__cmp__</code> pertenece a Python 2 y en Python 3 se ignora. Se definen <code>__eq__</code> (<code>==</code>), <code>__ne__</code>, <code>__lt__</code> (<code>&lt;</code>), <code>__le__</code>, <code>__gt__</code> y <code>__ge__</code>. Con <code>__lt__</code> ya funcionan <code>sorted</code>, <code>max</code> y <code>min</code>; si falta la comparación de orden, <code>&lt;</code> lanza <code>TypeError</code>, mientras que <code>==</code> vuelve a comparar identidad."
            },
            {
              "term": "Otros dunder",
              "text": "<code>__init__</code>, <code>__new__</code> y <code>__del__</code> (ciclo de vida), <code>__add__</code>/<code>__sub__</code> (aritmética), <code>__getitem__</code>/<code>__setitem__</code> (indexar con <code>obj[clave]</code>)."
            }
          ],
          "table": {
            "title": "Qué llamada dispara cada método",
            "headers": [
              "Expresión",
              "Método invocado"
            ],
            "rows": [
              [
                "<code>print(obj)</code>, <code>str(obj)</code>",
                "<code>__str__</code>"
              ],
              [
                "<code>len(obj)</code>",
                "<code>__len__</code>"
              ],
              [
                "<code>a == b</code>",
                "<code>__eq__</code> (por defecto, identidad)"
              ],
              [
                "<code>a &lt; b</code>, <code>sorted</code>, <code>max</code>",
                "<code>__lt__</code> (o su reflejo <code>__gt__</code>)"
              ],
              [
                "<code>a + b</code>",
                "<code>__add__</code>"
              ]
            ]
          },
          "example": {
            "title": "Canciones y playlist con métodos especiales",
            "statement": "Prediga la salida.<pre><code>class Cancion:\n    def __init__(self, titulo, duracion):\n        self.titulo = titulo\n        self.duracion = duracion\n\n    def __str__(self):\n        return self.titulo + \" (\" + str(self.duracion) + \" s)\"\n\n    def __eq__(self, otro):\n        return self.duracion == otro.duracion\n\n    def __lt__(self, otro):\n        return self.duracion &lt; otro.duracion\n\nclass Playlist:\n    def __init__(self, nombre):\n        self.nombre = nombre\n        self.canciones = []\n\n    def agregar(self, cancion):\n        self.canciones.append(cancion)\n\n    def __len__(self):\n        return len(self.canciones)\n\n    def __str__(self):\n        return \"Playlist \" + self.nombre + \" con \" + str(len(self)) + \" canciones\"\n\na = Cancion(\"Intro\", 90)\nb = Cancion(\"Tema\", 200)\np = Playlist(\"Estudio\")\np.agregar(a)\np.agregar(b)\nprint(p)\nprint(len(p))\nprint(a &lt; b, a == b)\nprint(max(p.canciones))</code></pre>",
            "steps": [
              "<code>print(p)</code> llama a <code>Playlist.__str__</code>, que a su vez usa <code>len(self)</code> y por lo tanto <code>__len__</code>.",
              "<code>len(p)</code> devuelve la cantidad de canciones guardadas: <code>2</code>.",
              "<code>a &lt; b</code> usa <code>__lt__</code> (90 &lt; 200, <code>True</code>) y <code>a == b</code> usa <code>__eq__</code> (duraciones distintas, <code>False</code>).",
              "<code>max</code> compara con las comparaciones ricas definidas y <code>print</code> muestra el resultado con <code>Cancion.__str__</code>."
            ],
            "result": "Salida obtenida:<pre><code>Playlist Estudio con 2 canciones\n2\nTrue False\nTema (200 s)</code></pre>"
          },
          "examTip": "Si en el final aparece <code>__cmp__</code>, explique lo que dice la clase (negativo/cero/positivo) y aclare que en Python 3 no se usa: hay que implementar <code>__eq__</code>, <code>__lt__</code> y demás. Recuerde también que <code>__str__</code> debe devolver una cadena.",
          "sources": [
            "Clase 6.pdf",
            "Clase 5.pdf",
            "Guia PY",
            "Parcial+2+Programacion+en+python+Kirichuk+Maximo.pdf"
          ],
          "quiz": [
            {
              "q": "En Python 3, ¿qué imprime?<pre><code>class Nota:\n    def __init__(self, valor):\n        self.valor = valor\n\n    def __cmp__(self, otra):\n        return self.valor - otra.valor\n\nx = Nota(7)\ny = Nota(7)\nprint(x == y)\nprint(x &lt; y)</code></pre>",
              "options": [
                "<code>True</code> y <code>False</code>",
                "<code>False</code> y luego <code>TypeError: '&lt;' not supported between instances of 'Nota' and 'Nota'</code>",
                "<code>True</code> y luego <code>TypeError</code>",
                "<code>0</code> y <code>False</code>"
              ],
              "answer": 1,
              "explain": "Python 3 ignora <code>__cmp__</code>. <code>==</code> compara identidad y son dos objetos distintos: <code>False</code>. Sin <code>__lt__</code>, el operador <code>&lt;</code> lanza <code>TypeError</code>, tal como la clase describe para un objeto sin comparación definida."
            },
            {
              "q": "¿Qué está mal en este código?<pre><code>class Alumno:\n    def __init__(self, nombre, nota):\n        self.nombre = nombre\n        self.nota = nota\n\n    def __str__(self):\n        return self.nota\n\nprint(Alumno(\"Ana\", 9))</code></pre>",
              "options": [
                "Falta definir <code>__repr__</code>; imprime la dirección del objeto",
                "<code>__str__</code> devuelve un entero: <code>TypeError: __str__ returned non-string (type int)</code>; se arregla con <code>return str(self.nota)</code>",
                "<code>print</code> no usa <code>__str__</code>; imprime <code>9</code>",
                "<code>__str__</code> debe recibir el objeto como segundo parámetro"
              ],
              "answer": 1,
              "explain": "<code>print</code> invoca <code>__str__</code> y exige que devuelva una cadena. Devolver el entero <code>9</code> produce <code>TypeError</code>; convertirlo con <code>str()</code> lo corrige."
            },
            {
              "q": "<code>Mazo</code> define <code>__len__</code> pero no <code>__str__</code>. ¿Qué imprime?<pre><code>class Mazo:\n    def __init__(self):\n        self.cartas = [\"A\", \"K\", \"Q\"]\n\n    def __len__(self):\n        return len(self.cartas)\n\nm = Mazo()\nm.cartas.append(\"J\")\nprint(len(m))\nprint(m)</code></pre>",
              "options": [
                "<code>3</code> y <code>['A', 'K', 'Q', 'J']</code>",
                "<code>4</code> y algo como <code>&lt;__main__.Mazo object at 0x...&gt;</code>",
                "<code>4</code> y <code>['A', 'K', 'Q', 'J']</code>",
                "<code>TypeError</code> en <code>len(m)</code>"
              ],
              "answer": 1,
              "explain": "<code>len(m)</code> delega en <code>__len__</code>, que mide la lista actual: 4. Sin <code>__str__</code> ni <code>__repr__</code> propios, <code>print</code> usa la representación por defecto con la dirección de memoria (varía en cada ejecución)."
            }
          ]
        }
      ]
    },
    {
      "id": "n3-p",
      "number": "B",
      "title": "Sub-rama Práctica",
      "topics": [
        {
          "id": "n3-p1",
          "code": "P1",
          "title": "Encapsulamiento con property()",
          "summary": "Ejercicio tipo 1: diseñar una clase (cuenta, producto) con atributos privados y validación de saldo o precio mediante <code>property(get, set)</code>. El constructor debe asignar a través de la propiedad para que el valor inicial también se valide.",
          "keyPoints": [
            {
              "term": "Receta",
              "text": "1) Atributo privado <code>self.__precio</code>. 2) <code>get_precio</code> lo devuelve. 3) <code>set_precio</code> valida y solo entonces asigna. 4) <code>precio = property(get_precio, set_precio)</code> a nivel de clase."
            },
            {
              "term": "Constructor",
              "text": "Asignar <code>self.precio = precio</code> (nombre de la propiedad) para pasar por el setter. Conviene inicializar antes <code>self.__precio</code> con un valor por defecto, así el atributo existe aunque el valor inicial sea inválido."
            },
            {
              "term": "Solo lectura",
              "text": "<code>stock = property(get_stock)</code> sin setter impide asignar desde afuera: <code>AttributeError: property 'stock' of 'Producto' object has no setter</code>. El stock cambia solo mediante métodos como <code>vender</code>."
            },
            {
              "term": "Nombres distintos",
              "text": "La propiedad (<code>precio</code>) y el dato guardado (<code>__precio</code>) deben llamarse distinto; si el getter devuelve <code>self.precio</code>, se llama a sí mismo hasta <code>RecursionError</code>."
            },
            {
              "term": "Reutilizar la validación",
              "text": "Los métodos internos que cambian el precio (por ejemplo un descuento) también asignan <code>self.precio</code>, de modo que la regla se aplica siempre."
            }
          ],
          "example": {
            "title": "Clase Producto con precio validado y stock de solo lectura",
            "statement": "Escriba la clase <code>Producto(nombre, precio, stock)</code>. El precio debe ser mayor que 0: si no, imprimir <code>Precio inválido: &lt;valor&gt;</code> y no modificarlo. El stock es de solo lectura. <code>vender(cantidad)</code> descuenta stock y devuelve el importe, o imprime <code>Stock insuficiente para &lt;nombre&gt;</code> y devuelve 0. <code>aplicar_descuento(porcentaje)</code> reduce el precio. Pruebe la clase.",
            "steps": [
              "Solución:<pre><code>class Producto:\n    def __init__(self, nombre, precio, stock):\n        self.nombre = nombre\n        self.__precio = 0\n        self.__stock = stock\n        self.precio = precio\n\n    def get_precio(self):\n        return self.__precio\n\n    def set_precio(self, valor):\n        if valor &lt;= 0:\n            print(\"Precio inválido:\", valor)\n        else:\n            self.__precio = valor\n\n    def get_stock(self):\n        return self.__stock\n\n    precio = property(get_precio, set_precio)\n    stock = property(get_stock)\n\n    def vender(self, cantidad):\n        if cantidad &gt; self.__stock:\n            print(\"Stock insuficiente para\", self.nombre)\n            return 0\n        self.__stock -= cantidad\n        return cantidad * self.__precio\n\n    def aplicar_descuento(self, porcentaje):\n        self.precio = self.precio * (100 - porcentaje) / 100\n\np = Producto(\"Mouse\", 5000, 10)\nprint(p.nombre, p.precio, p.stock)\np.precio = -100\nprint(p.precio)\nprint(p.vender(3))\nprint(p.vender(20))\np.aplicar_descuento(20)\nprint(p.precio, p.stock)\nq = Producto(\"Cable\", 0, 5)\nprint(q.precio)</code></pre>",
              "El constructor inicializa <code>self.__precio = 0</code> y luego asigna <code>self.precio = precio</code>: el valor inicial pasa por <code>set_precio</code>. Por eso <code>Producto(\"Cable\", 0, 5)</code> avisa y deja el precio en <code>0</code> sin romper.",
              "<code>p.precio = -100</code> es rechazado por el setter: el precio sigue en <code>5000</code>.",
              "<code>vender(3)</code> devuelve <code>3 * 5000 = 15000</code> y deja el stock en 7; <code>vender(20)</code> supera el stock, avisa y devuelve <code>0</code>.",
              "<code>aplicar_descuento(20)</code> calcula <code>5000 * 80 / 100 = 4000.0</code> (la división <code>/</code> da <code>float</code>) y lo asigna mediante la propiedad."
            ],
            "result": "Salida obtenida:<pre><code>Mouse 5000 10\nPrecio inválido: -100\n5000\n15000\nStock insuficiente para Mouse\n0\n4000.0 7\nPrecio inválido: 0\n0</code></pre>"
          },
          "examTip": "Lea el enunciado: si pide <code>property()</code>, use la función y no solo el decorador. Asigne siempre la propiedad en el constructor, y respete al pie de la letra los textos de los mensajes, que se corrigen literalmente.",
          "sources": [
            "Clase 4.pdf",
            "Guia PY",
            "Parcial 1 Programacion en python(1).docx",
            "Parcial+1+Programacion+en+python(1).pdf",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime? ¿Qué está mal?<pre><code>class Producto:\n    def __init__(self, precio):\n        self.__precio = precio\n\n    def get_precio(self):\n        return self.__precio\n\n    def set_precio(self, valor):\n        if valor &gt; 0:\n            self.__precio = valor\n\n    precio = property(get_precio, set_precio)\n\np = Producto(-300)\nprint(p.precio)\np.precio = -1\nprint(p.precio)</code></pre>",
              "options": [
                "<code>-300</code> y <code>-300</code>: el constructor asigna <code>self.__precio</code> directamente y saltea la validación; debe usar <code>self.precio = precio</code>",
                "<code>None</code> y <code>None</code>: el setter no devuelve nada",
                "<code>-300</code> y <code>-1</code>: el setter no valida",
                "<code>AttributeError</code>: <code>__precio</code> es privado"
              ],
              "answer": 0,
              "explain": "El constructor escribe el atributo privado sin pasar por <code>set_precio</code>, así que <code>-300</code> queda guardado. Después, <code>p.precio = -1</code> sí pasa por el setter, que lo ignora. Asignar <code>self.precio</code> en <code>__init__</code> valida desde el inicio."
            },
            {
              "q": "¿Qué ocurre y cómo se arregla?<pre><code>class Cuenta:\n    def __init__(self, saldo):\n        self.saldo = saldo\n\n    def get_saldo(self):\n        return self.saldo\n\n    def set_saldo(self, valor):\n        if valor &gt;= 0:\n            self.saldo = valor\n\n    saldo = property(get_saldo, set_saldo)\n\nc = Cuenta(100)\nprint(c.saldo)</code></pre>",
              "options": [
                "Imprime <code>100</code>",
                "<code>RecursionError: maximum recursion depth exceeded</code>; hay que guardar el dato en otro nombre, por ejemplo <code>self.__saldo</code>",
                "<code>AttributeError</code>: la propiedad no tiene setter",
                "<code>TypeError</code>: <code>property</code> recibe un solo argumento"
              ],
              "answer": 1,
              "explain": "La propiedad se llama <code>saldo</code> y el setter asigna <code>self.saldo</code>, que vuelve a invocar al setter indefinidamente. El valor real debe guardarse en un atributo distinto, como <code>self.__saldo</code>, tanto en el getter como en el setter."
            },
            {
              "q": "¿Qué imprime?<pre><code>class Cuenta:\n    def __init__(self, saldo):\n        self.__saldo = saldo\n\n    def get_saldo(self):\n        return self.__saldo\n\n    saldo = property(get_saldo)\n\nc = Cuenta(100)\nprint(c.saldo)\nc.saldo = 500\nprint(c.saldo)</code></pre>",
              "options": [
                "<code>100</code> y <code>500</code>",
                "<code>100</code> y <code>100</code>",
                "<code>100</code> y luego <code>AttributeError: property 'saldo' of 'Cuenta' object has no setter</code>",
                "<code>AttributeError</code> en el primer <code>print</code>"
              ],
              "answer": 2,
              "explain": "<code>property(get_saldo)</code> solo define el getter: la lectura funciona, pero la asignación falla con <code>AttributeError</code>. Es la forma de crear un atributo de solo lectura."
            }
          ]
        },
        {
          "id": "n3-p2",
          "code": "P2",
          "title": "Herencia con super()",
          "summary": "Ejercicio tipo 2: crear una jerarquía (<code>Empleado → Vendedor</code>, <code>Personaje → Soldado</code>) donde la hija agrega atributos y métodos, invoca <code>super().__init__(...)</code> y, al sobrescribir métodos, puede reutilizar la versión del padre con <code>super().metodo()</code>.",
          "keyPoints": [
            {
              "term": "Constructor de la hija",
              "text": "Recibe los parámetros del padre y los suyos, llama a <code>super().__init__(param_padre...)</code> <strong>sin</strong> <code>self</code> y después crea sus atributos propios."
            },
            {
              "term": "Extender un método",
              "text": "<code>return super().sueldo() + extra</code> reutiliza el cálculo del padre en lugar de duplicarlo."
            },
            {
              "term": "Despacho dinámico",
              "text": "Si un método del padre llama a <code>self.sueldo()</code>, se ejecuta la versión de la clase real del objeto: un <code>Vendedor</code> usa su propio <code>sueldo</code> aunque el método llamador esté en <code>Empleado</code>."
            },
            {
              "term": "El orden importa",
              "text": "<code>super().__init__</code> asigna los atributos del padre; si la hija los modificó antes, quedan sobrescritos. Por eso se lo llama como primera línea del constructor."
            },
            {
              "term": "Verificar tipos",
              "text": "<code>isinstance(otro, Personaje)</code> es <code>True</code> también para subclases; útil para validar, como en «Si otro no es un Personaje, imprime Objetivo inválido»."
            }
          ],
          "example": {
            "title": "Empleado y Vendedor",
            "statement": "Escriba <code>Empleado(nombre, sueldo_base)</code> con <code>sueldo()</code> y <code>ficha()</code> (que devuelve <code>&lt;nombre&gt; cobra &lt;sueldo&gt;</code>). <code>Vendedor</code> hereda de <code>Empleado</code>, agrega <code>ventas</code> y una comisión del 10 % sobre ellas, que se suma al sueldo. Pruebe con una lista de empleados.",
            "steps": [
              "Solución:<pre><code>class Empleado:\n    def __init__(self, nombre, sueldo_base):\n        self.nombre = nombre\n        self.sueldo_base = sueldo_base\n\n    def sueldo(self):\n        return self.sueldo_base\n\n    def ficha(self):\n        return self.nombre + \" cobra \" + str(self.sueldo())\n\nclass Vendedor(Empleado):\n    def __init__(self, nombre, sueldo_base, ventas):\n        super().__init__(nombre, sueldo_base)\n        self.ventas = ventas\n        self.comision = 0.10\n\n    def sueldo(self):\n        return super().sueldo() + self.ventas * self.comision\n\nempleados = [Empleado(\"Ana\", 1000), Vendedor(\"Luis\", 800, 3000)]\nfor e in empleados:\n    print(e.ficha())\nprint(isinstance(empleados[1], Empleado))\nprint(issubclass(Empleado, Vendedor))</code></pre>",
              "<code>Vendedor.__init__</code> delega en <code>super().__init__(nombre, sueldo_base)</code> los atributos comunes y luego agrega <code>ventas</code> y <code>comision</code>.",
              "<code>Vendedor.sueldo</code> reutiliza el del padre: <code>800 + 3000 * 0.10 = 1100.0</code> (<code>float</code> por la multiplicación con <code>0.10</code>).",
              "<code>ficha</code> se hereda sin cambios, pero al llamar <code>self.sueldo()</code> sobre <code>Luis</code> ejecuta la versión de <code>Vendedor</code>: polimorfismo por sobrescritura.",
              "Un <code>Vendedor</code> es un <code>Empleado</code> (<code>True</code>), pero <code>Empleado</code> no es subclase de <code>Vendedor</code> (<code>False</code>)."
            ],
            "result": "Salida obtenida:<pre><code>Ana cobra 1000\nLuis cobra 1100.0\nTrue\nFalse</code></pre>"
          },
          "examTip": "En la corrección se busca exactamente la línea <code>super().__init__(...)</code> en cada subclase con constructor propio. Pásele los argumentos que el padre necesita, sin <code>self</code>, y no repita en la hija la asignación de los atributos del padre.",
          "sources": [
            "Clase 5.pdf",
            "Clase 3.pdf",
            "Guia PY",
            "Parcial 1 Programacion en python(1).docx",
            "Parcial+1+Programacion+en+python(1).pdf",
            "Python Parcial1"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime? ¿Qué está mal?<pre><code>class Empleado:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nclass Vendedor(Empleado):\n    def __init__(self, nombre, ventas):\n        self.ventas = ventas\n\nv = Vendedor(\"Luis\", 3000)\nprint(v.ventas)\nprint(v.nombre)</code></pre>",
              "options": [
                "<code>3000</code> y <code>Luis</code>",
                "<code>3000</code> y luego <code>AttributeError: 'Vendedor' object has no attribute 'nombre'</code>; falta <code>super().__init__(nombre)</code>",
                "<code>TypeError</code> al crear <code>v</code>",
                "<code>3000</code> y <code>None</code>"
              ],
              "answer": 1,
              "explain": "Al redefinir <code>__init__</code> sin llamar al del padre, <code>self.nombre</code> nunca se crea. Se arregla agregando <code>super().__init__(nombre)</code> como primera línea del constructor de <code>Vendedor</code>."
            },
            {
              "q": "¿Qué imprime?<pre><code>class Personaje:\n    def __init__(self, nombre, vida):\n        self.nombre = nombre\n        self.vida = vida\n\nclass Soldado(Personaje):\n    def __init__(self, nombre, vida):\n        self.vida = 99\n        super().__init__(nombre, vida)\n        self.ataque = 10 + self.vida\n\ns = Soldado(\"Aquiles\", 30)\nprint(s.vida, s.ataque)</code></pre>",
              "options": [
                "<code>99 109</code>",
                "<code>30 40</code>",
                "<code>99 40</code>",
                "<code>30 109</code>"
              ],
              "answer": 1,
              "explain": "<code>self.vida = 99</code> se pierde porque <code>super().__init__</code> vuelve a asignar <code>vida = 30</code>. Recién después se calcula <code>ataque = 10 + 30 = 40</code>. Por eso <code>super().__init__</code> va primero."
            },
            {
              "q": "¿Qué está mal y cómo se arregla?<pre><code>class Empleado:\n    def __init__(self, nombre, sueldo_base):\n        self.nombre = nombre\n        self.sueldo_base = sueldo_base\n\nclass Vendedor(Empleado):\n    def __init__(self, nombre, sueldo_base, ventas):\n        super().__init__(self, nombre, sueldo_base)\n        self.ventas = ventas\n\nv = Vendedor(\"Luis\", 800, 3000)</code></pre>",
              "options": [
                "Falta <code>return</code> en <code>__init__</code>",
                "Se pasa <code>self</code> de más a <code>super().__init__</code>: <code>TypeError: Empleado.__init__() takes 3 positional arguments but 4 were given</code>; se corrige con <code>super().__init__(nombre, sueldo_base)</code>",
                "<code>super()</code> necesita el nombre de la clase: <code>super(Empleado)</code>",
                "No hay error; el programa no imprime nada"
              ],
              "answer": 1,
              "explain": "<code>super()</code> ya enlaza el objeto actual, así que <code>self</code> no se pasa. Python recibe cuatro argumentos posicionales (self implícito más tres) donde espera tres. <code>self</code> explícito solo va con <code>Empleado.__init__(self, ...)</code>."
            }
          ]
        },
        {
          "id": "n3-p3",
          "code": "P3",
          "title": "Duck typing polimórfico",
          "summary": "Ejercicio tipo 3: definir clases independientes, sin padre común, que compartan la misma firma de método, y una función que las procese a todas invocando ese método sin preguntar su tipo.",
          "keyPoints": [
            {
              "term": "Contrato implícito",
              "text": "Todas las clases implementan el mismo nombre de método con los mismos parámetros (por ejemplo <code>calcular_area(self)</code>). No hace falta heredar ni usar <code>isinstance</code>."
            },
            {
              "term": "Función polimórfica",
              "text": "Recorre la colección y envía el mismo mensaje a cada objeto (<code>f.calcular_area()</code>); cada clase responde con su propia implementación."
            },
            {
              "term": "Errores típicos",
              "text": "Un nombre distinto (<code>calcularArea</code>) produce <code>AttributeError</code>; una firma distinta (un parámetro de más) produce <code>TypeError</code>. Ambos aparecen en ejecución, recién al llegar a ese objeto."
            },
            {
              "term": "Por qué definir el método aunque no haga nada",
              "text": "En el parcial, <code>Campesino.atacar(otro)</code> solo imprime «Los campesinos no atacan»: así cualquier personaje puede recibir el mensaje <code>atacar</code> en un mismo bucle sin romper el duck typing."
            }
          ],
          "example": {
            "title": "Figuras independientes con calcular_area()",
            "statement": "Defina <code>Circulo(radio)</code>, <code>Rectangulo(base, altura)</code> y <code>Triangulo(base, altura)</code>, sin clase padre común, cada una con <code>calcular_area()</code> (use 3.14 para π). Escriba <code>informe(figuras)</code>, que imprima el nombre de la clase y el área de cada figura y devuelva el total.",
            "steps": [
              "Solución:<pre><code>class Circulo:\n    def __init__(self, radio):\n        self.radio = radio\n\n    def calcular_area(self):\n        return 3.14 * self.radio ** 2\n\nclass Rectangulo:\n    def __init__(self, base, altura):\n        self.base = base\n        self.altura = altura\n\n    def calcular_area(self):\n        return self.base * self.altura\n\nclass Triangulo:\n    def __init__(self, base, altura):\n        self.base = base\n        self.altura = altura\n\n    def calcular_area(self):\n        return self.base * self.altura / 2\n\ndef informe(figuras):\n    total = 0\n    for f in figuras:\n        area = f.calcular_area()\n        print(type(f).__name__, \"-&gt;\", area)\n        total += area\n    return total\n\nprint(\"Total:\", informe([Circulo(1), Rectangulo(2, 3), Triangulo(4, 5)]))</code></pre>",
              "<code>informe</code> no sabe qué figura recibe: solo confía en que tenga <code>calcular_area()</code> sin argumentos.",
              "Áreas: <code>3.14 * 1 ** 2 = 3.14</code>, <code>2 * 3 = 6</code> (entero) y <code>4 * 5 / 2 = 10.0</code> (la división <code>/</code> devuelve <code>float</code>).",
              "<code>type(f).__name__</code> da el nombre de la clase de cada objeto; el total acumulado es <code>3.14 + 6 + 10.0 = 19.14</code>.",
              "Agregar una figura nueva (por ejemplo <code>Cuadrado</code>) solo requiere otra clase con el mismo método: <code>informe</code> no cambia."
            ],
            "result": "Salida obtenida:<pre><code>Circulo -&gt; 3.14\nRectangulo -&gt; 6\nTriangulo -&gt; 10.0\nTotal: 19.14</code></pre>"
          },
          "examTip": "Justifique en prosa: hay polimorfismo porque todas responden al mismo mensaje con igual firma, aunque no compartan herencia. Si la consigna fija el nombre del método, cópielo exacto: un nombre distinto rompe el duck typing.",
          "sources": [
            "Clase 6.pdf",
            "Clase 5.pdf",
            "Guia PY",
            "Parcial 1 Programacion en python(1).docx",
            "Parcial+1+Programacion+en+python(1).pdf"
          ],
          "quiz": [
            {
              "q": "¿Qué imprime? ¿Qué está mal?<pre><code>class Cuadrado:\n    def __init__(self, lado):\n        self.lado = lado\n\n    def calcularArea(self):\n        return self.lado ** 2\n\nclass Rectangulo:\n    def __init__(self, base, altura):\n        self.base = base\n        self.altura = altura\n\n    def calcular_area(self):\n        return self.base * self.altura\n\nfor f in [Rectangulo(2, 3), Cuadrado(4)]:\n    print(f.calcular_area())</code></pre>",
              "options": [
                "<code>6</code> y <code>16</code>",
                "<code>6</code> y luego <code>AttributeError: 'Cuadrado' object has no attribute 'calcular_area'</code>; hay que renombrar el método a <code>calcular_area</code>",
                "<code>AttributeError</code> antes de imprimir nada",
                "<code>6</code> y luego <code>TypeError</code>"
              ],
              "answer": 1,
              "explain": "El rectángulo responde e imprime <code>6</code>. <code>Cuadrado</code> definió <code>calcularArea</code>, otro nombre, así que no cumple el contrato: <code>AttributeError</code> (Python 3.14 sugiere <em>Did you mean: 'calcularArea'?</em>). Igualar el nombre lo corrige."
            },
            {
              "q": "¿Qué imprime?<pre><code>class Mail:\n    def enviar(self, texto):\n        return \"Mail: \" + texto\n\nclass SMS:\n    def enviar(self, texto):\n        return \"SMS: \" + texto[:5]\n\nclass Paloma:\n    def enviar(self, texto):\n        return \"Paloma lleva \" + str(len(texto)) + \" letras\"\n\ndef notificar(canales, texto):\n    for c in canales:\n        print(c.enviar(texto))\n\nnotificar([Mail(), SMS(), Paloma()], \"Examen mañana\")</code></pre>",
              "options": [
                "<code>Mail: Examen mañana</code>, <code>SMS: Exame</code>, <code>Paloma lleva 13 letras</code>",
                "<code>Mail: Examen mañana</code>, <code>SMS: Examen</code>, <code>Paloma lleva 12 letras</code>",
                "<code>TypeError</code>: las clases no tienen un padre común",
                "<code>Mail: Examen mañana</code>, <code>SMS: Exame</code>, <code>Paloma lleva 14 letras</code>"
              ],
              "answer": 0,
              "explain": "Las tres clases comparten la firma <code>enviar(self, texto)</code>. <code>texto[:5]</code> toma los índices 0 a 4 (<code>Exame</code>) y <code>\"Examen mañana\"</code> tiene 13 caracteres contando el espacio."
            },
            {
              "q": "Para que un objeto nuevo pueda pasarse a <code>informe(figuras)</code> del ejemplo, ¿qué condición es necesaria y suficiente?",
              "options": [
                "Que herede de <code>Circulo</code>, <code>Rectangulo</code> o <code>Triangulo</code>",
                "Que tenga un método <code>calcular_area()</code> invocable sin argumentos que devuelva un número",
                "Que defina <code>__str__</code> y <code>__len__</code>",
                "Que se registre con <code>isinstance</code> antes de llamar a <code>informe</code>"
              ],
              "answer": 1,
              "explain": "Duck typing: <code>informe</code> solo envía <code>calcular_area()</code> y suma el resultado. Cualquier objeto con ese método y esa firma sirve, sin importar su clase ni su herencia."
            }
          ]
        }
      ]
    }
  ]
});
