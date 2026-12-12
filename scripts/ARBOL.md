# Árbol de contenidos — Programación en Python (Clases 1 a 13, Flask, Parciales y Guía de Estudio)

Cada nodo tiene dos sub-ramas:
1. Sub-rama Teórica/Conceptual: los principios y conceptos clave que evalúa la cátedra (definiciones, justificaciones de hasta 60 palabras, diferencias sustanciales).
2. Sub-rama Práctica/Ejercicios: el tipo exacto de ejercicio de código, análisis de salida "qué imprime" o resolución de errores "qué está mal y cómo se arregla".

```
ESTRUCTURA GENERAL DEL ÁRBOL
├── 1. Fundamentos y Paradigmas
├── 2. Secuencias, Colecciones y Estructuras de Control
├── 3. Programación Orientada a Objetos (POO)
├── 4. Paradigma Funcional, Excepciones y Módulos
├── 5. Entrada/Salida, Archivos y Expresiones Regulares
├── 6. Desarrollo Web con Flask y Persistencia
├── 7. Ecosistema de Librerías e Introducción a IA / Machine Learning
└── 8. Nodo Integrador Examen (Formatos Parcial / Final)
```

## NODO 1: Fundamentos y Paradigmas del Lenguaje

* Sub-rama Conceptual:
   * Características del lenguaje: Tipado dinámico y fuerte, naturaleza semi-interpretada (compilación intermedia a bytecode `.pyc`).
   * Entornos de Desarrollo: IDEs (VS Code, PyCharm, IDLE), estructura de proyectos vs. programas.
   * Comparativa de Paradigmas: Imperativo vs. Declarativo; Paradigma Estructurado (funciones y datos separados) vs. Orientado a Objetos (atributos y métodos integrados).
* Sub-rama Práctica (Ejercicios):
   * Ejercicio Tipo 1: Justificación teórica de por qué Python es semi-interpretado.
   * Ejercicio Tipo 2: Cuadro comparativo de 3 diferencias sustanciales entre el paradigma estructurado y POO.

## NODO 2: Secuencias, Colecciones y Estructuras de Control

* Sub-rama Conceptual:
   * Secuencias y Slicing: Mecánica de `[inicio:fin:salto]` (creación de copias independientes `l[:]`).
   * Listas (list): Colecciones mutables y dinámicas. Métodos principales (`append`, `extend`, `insert`, `pop`, `remove`, `index`, `count`, `reverse`, `sort`).
   * Tuplas (tuple): Secuencias inmutables, livianas (ahorro de memoria). El verdadero constructor es la coma (,) (ej. `t = (5,)`).
   * Diccionarios (dict): Matrices asociativas clave-valor. Búsqueda directa y acceso seguro mediante .get(clave, defecto) para evitar `KeyError`. Métodos `.keys()`, `.values()`, `.items()`.
   * Control de Flujo: `if/elif/else`, condicional ternario compacto (`A if C else B`), bucles `for`, `for range()` y `while`.
* Sub-rama Práctica (Ejercicios):
   * Ejercicio Tipo 1 (Slicing): Extraer sublistas de posiciones específicas y modificar tramos.
   * Ejercicio Tipo 2 (Diccionarios): Convertir listas de tuplas a diccionarios y consultar claves inexistentes con `.get()`.
   * Ejercicio Tipo 3 (Ternarios): Evaluar estados de aprobación o descuento en una sola línea dentro de un bucle.

## NODO 3: Programación Orientada a Objetos (POO)

* Sub-rama Conceptual:
   * Ciclo de Vida: __new__(cls) (constructor real que instancia en memoria) vs. __init__(self) (inicializador de atributos) vs. __del__ (destructor).
   * Encapsulamiento y Propiedades: Atributos privados (`__atributo`), Name Mangling (`_Clase__atributo`) y vinculación transparente con property(get_metodo, set_metodo).
   * Herencia y Reutilización: Herencia simple y múltiple, uso obligatorio de super().__init__(), orden de resolución MRO.
   * Polimorfismo y Duck Typing: Tipificación de pato (evaluación de comportamientos y firmas de métodos sin requerir herencia común).
   * Métodos Especiales: Representación textual (`__str__`), medición (`__len__`), comparación (`__cmp__`).
* Sub-rama Práctica (Ejercicios):
   * Ejercicio Tipo 1 (Encapsulamiento): Diseñar clases de cuentas o productos con validación de saldo/precio mediante `property()`.
   * Ejercicio Tipo 2 (Herencia): Crear jerarquías (`Empleado` → `Vendedor` o `Personaje` → `Soldado`) invocando `super()`.
   * Ejercicio Tipo 3 (Duck Typing): Crear clases independientes que compartan la misma firma de método para ser procesadas por una función polimórfica.

## NODO 4: Paradigma Funcional, Excepciones y Módulos

* Sub-rama Conceptual:
   * Programación Funcional: Funciones de orden superior, expresiones lambda (para funciones de clave en `sorted()`), funciones map(), filter() y reduce().
   * Comprensiones y Generadores: List comprehensions vs. Expresiones generadoras (evaluación bajo demanda o lazy evaluation). Consumo progresivo mediante `next()` y `sum()`.
   * Decoradores: Clausuras (closures), funciones como objetos de primera clase, modificación de conducta y preservación/reemplazo de `__name__`.
   * Tratamiento de Excepciones: Bloques `try/except/else/finally`, jerarquía de captura, excepciones personalizadas (`class MiError(Exception)`).
   * Modularización: Diferencia entre módulo (archivo `.py`) y paquete (directorio con `__init__.py`).
* Sub-rama Práctica (Ejercicios):
   * Ejercicio Tipo 1 (Trazabilidad de Generadores): Determinar qué imprime `next()` y `sum()` tras consumir parcialmente un generador.
   * Ejercicio Tipo 2 (Decoradores): Crear decoradores contadores de llamadas o medidores.
   * Ejercicio Tipo 3 (Excepciones): Manejar errores de conversión o de archivos garantizando la ejecución de `finally`.

## NODO 5: Entrada/Salida, Archivos y Expresiones Regulares

* Sub-rama Conceptual:
   * Entrada/Salida: `input()`, `print()`, parámetros de línea de comandos mediante sys.argv.
   * Gestión de Archivos: Apertura con `open()`, modos (`'r'`, `'w'`, `'a'`), gestor de contexto seguro with open(...).
   * Punteros de Archivo: Métodos seek(offset) (desplazamiento) y tell() (obtención de posición actual).
   * Expresiones Regulares (re): Metacaracteres, clases de caracteres y cuantificadores. Diferencia entre re.match() (busca sólo al inicio) y re.search() (escanea todo el texto). Funciones `re.findall()`, `re.sub()`, banderas (`re.IGNORECASE`) y objetos `RegexObject`.
* Sub-rama Práctica (Ejercicios):
   * Ejercicio Tipo 1 (Regex): Extraer legajos o códigos de una cadena de texto usando `re.findall()` o grupos de `re.search()`.
   * Ejercicio Tipo 2 (Archivos): Leer registros de texto, manipular el puntero con `seek()` y reescribir contenido de forma segura.

## NODO 6: Desarrollo Web con Flask y Persistencia

* Sub-rama Conceptual:
   * Microframework Flask: Configuración de entorno virtual (`venv`), definición de la aplicación `app = Flask(__name__)`.
   * Rutas y Métodos HTTP: Enrutamiento `@app.route('/path', methods=['GET', 'POST'])`.
   * Manejo de Datos Web: Retorno de respuestas JSON mediante jsonify(), lectura de payloads en POST con request.get_json().
   * Arquitectura: Separación de responsabilidades mediante patrón repositorio e integración con bases de datos relacionales (`pyodbc` / SQLAlchemy).
* Sub-rama Práctica (Ejercicios):
   * Ejercicio Tipo 1 (API REST): Escribir un endpoint GET para listar objetos convertidos a diccionarios y un POST para registrar un nuevo recurso.

## NODO 7: Ecosistema de Librerías e Introducción a IA / Machine Learning

* Sub-rama Conceptual:
   * Librerías del Programa:
      * Pygame: Desarrollo de videojuegos 2D y multimedia.
      * NumPy / Pandas: Cálculo matricial y procesamiento de estructuras de datos.
      * Pillow (PIL): Procesamiento y manipulación de imágenes.
      * Requests: Peticiones HTTP e interacción con servicios REST externos.
      * SQLAlchemy: ORM para mapear tablas relacionales a clases.
      * Collections: Estructuras de datos especializadas.
   * Entornos: Diferencia entre Anaconda (suite completa preinstalada) y Miniconda (instalador ligero).
   * Fundamentos de IA y Redes Neuronales:
      * Perceptrón: Entradas, pesos ponderados, sesgo (bias) y función de activación (sigmoide).
      * Redes Multicapa: Separabilidad no lineal (problema XOR), capas ocultas (hidden layers) y algoritmo Backpropagation.
* Sub-rama Práctica (Ejercicios):
   * Ejercicio Tipo 1: Cuadro de correspondencia entre necesidades de software y la librería Python adecuada.
   * Ejercicio Tipo 2: Definición teórica de los componentes del perceptrón y el proceso de aprendizaje.

## NODO 8: Nodo Integrador Examen (Parciales y Final)

* Sub-rama Conceptual (Reglas de Evaluación):
   * Regla de Formato en Justificaciones: Máximo 60 palabras, en prosa, sin listas ni viñetas.
   * Valor Personal D e Iniciales: Personalización de código con el último dígito del DNI (`D`) y formato `[XX]` en impresiones por consola.
* Sub-rama Práctica (Simulacros):
   * Ejercicio Tipo 1 ("¿Qué imprime?"): Evaluar fragmentos teóricos paso a paso identificando errores de ejecución (`AttributeError`, `TypeError`) o salidas exactas.
   * Ejercicio Tipo 2 ("¿Qué está mal y cómo se arregla?"): Encontrar fallas de constructores incompletos (`super().__init__`) o desajustes de firmas en Duck Typing y escribir el código corregido.
