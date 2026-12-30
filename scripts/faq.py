"""Build the bilingual FAQ cards with links to the official documentation."""
from html import escape
from pathlib import Path
import re

# Anchor, ES question and answer, EN question and answer, example and result.
CARDS = [
    ("how-do-i-convert-a-string-to-a-number",
     "¿Cómo convierto texto a número?", "Usa int() para un entero y float() para un número decimal. Si el texto no tiene el formato esperado, Python genera ValueError.",
     "How do I turn text into a number?", "Use int() for an integer and float() for a decimal number. Text that does not match the expected format raises ValueError.",
     'print(int("12") + 3)', '15'),
    ("how-do-i-convert-a-number-to-a-string",
     "¿Cómo convierto un número a texto?", "str() devuelve una cadena. Así puedes unir el número con otro texto usando +.",
     "How do I turn a number into text?", "str() returns a string. You can then join it to other text with +.",
     'print("Sol " + str(5))', 'Sol 5'),
    ("why-does-22-10-return-3",
     "¿Por qué -22 // 10 da -3?", "La división entera con // redondea el cociente hacia abajo. Como -2.2 está entre -3 y -2, el resultado es -3.",
     "Why does -22 // 10 give -3?", "Floor division with // rounds the quotient down. Since -2.2 is between -3 and -2, the result is -3.",
     'print(-22 // 10)', '-3'),
    ("how-do-i-modify-a-string-in-place",
     "¿Puedo cambiar una letra de una cadena?", "Las cadenas son inmutables. Crea una cadena nueva con cortes o con un método como replace().",
     "Can I change one character in a string?", "Strings are immutable. Build a new string using slices or a method such as replace().",
     'word = "Mars"\nprint("C" + word[1:])', 'Cars'),
    ("what-s-a-negative-index",
     "¿Qué significa un índice negativo?", "El índice -1 señala el último elemento. El índice -2 señala el penúltimo.",
     "What does a negative index mean?", "Index -1 points to the last element. Index -2 points to the next-to-last element.",
     'print([10, 20, 30][-1])', '30'),
    ("how-do-i-convert-between-tuples-and-lists",
     "¿Cómo convierto entre listas y tuplas?", "Usa tuple() para agrupar los elementos en una tupla y list() para obtener una lista que puedes modificar.",
     "How do I convert between lists and tuples?", "Use tuple() to gather the items into a tuple and list() to get a mutable list.",
     'print(tuple([1, 2]))\nprint(list((1, 2)))', '(1, 2)\n[1, 2]'),
    ("how-do-i-iterate-over-a-sequence-in-reverse-order",
     "¿Cómo recorro una lista al revés?", "Usa reversed() en un bucle. Así recorres los elementos desde el final y conservas el orden de la lista original.",
     "How do I loop over a list backwards?", "Use reversed() in a loop. It visits items from the end and preserves the original list order.",
     'for n in reversed([2, 4, 6]):\n    print(n)', '6\n4\n2'),
    ("how-do-you-remove-duplicates-from-a-list",
     "¿Cómo quito duplicados conservando el orden?", "Para elementos que pueden ser claves de un diccionario, dict.fromkeys() conserva la primera aparición de cada uno. Convierte sus claves en una lista.",
     "How do I remove duplicates and keep the order?", "For items that can be dictionary keys, dict.fromkeys() keeps each first occurrence. Convert those keys to a list.",
     'print(list(dict.fromkeys([3, 1, 3, 2])))', '[3, 1, 2]'),
    ("why-did-changing-list-y-also-change-list-x",
     "¿Por qué cambian dos variables al modificar una lista?", "La asignación y = x hace que ambos nombres apunten a la misma lista. Usa x.copy() si necesitas una copia superficial.",
     "Why did changing one list affect both variables?", "The assignment y = x makes both names refer to the same list. Use x.copy() if you need a shallow copy.",
     'x = [1]\ny = x\ny.append(2)\nprint(x)', '[1, 2]'),
    ("how-do-i-copy-an-object-in-python",
     "¿Cuándo necesito una copia profunda?", "Una copia superficial conserva las referencias a elementos anidados. Para copiar también las listas internas, en este ejemplo puedes usar copy.deepcopy().",
     "When do I need a deep copy?", "A shallow copy keeps references to nested items. In this example, copy.deepcopy() also copies the inner lists.",
     'from copy import deepcopy\nx = [[1]]\ny = deepcopy(x)\ny[0].append(2)\nprint(x)', '[[1]]'),
    ("what-is-the-difference-between-arguments-and-parameters",
     "¿En qué se diferencian los parámetros y los argumentos?", "Un parámetro es un nombre en la definición de una función. Un argumento es el valor que le pasas al llamarla. Aquí, n es el parámetro y 5 es el argumento.",
     "What is the difference between parameters and arguments?", "A parameter is a name in a function definition. An argument is a value supplied in a call. Here n is the parameter and 5 is the argument.",
     'def double(n):\n    return n * 2\n\nprint(double(5))', '10'),
    ("why-are-default-values-shared-between-objects",
     "¿Por qué un parámetro con [] por defecto recuerda valores?", "Python evalúa el valor por defecto al definir la función. Usa None como valor por defecto y crea una lista nueva dentro cuando haga falta.",
     "Why does a default [] remember values?", "Python evaluates the default when it defines the function. Use None as the default and create a fresh list inside when needed.",
     'def build(value, items=None):\n    if items is None:\n        items = []\n    items.append(value)\n    return items\n\nprint(build(1), build(2))', '[1] [2]'),
    ("is-there-an-equivalent-of-c-s-ternary-operator",
     "¿Cómo elijo un valor con una condición?", "La expresión a if condición else b produce a si la condición es verdadera y b en caso contrario.",
     "How do I choose a value based on a condition?", "The expression a if condition else b produces a when the condition is true, or b otherwise.",
     'n = 8\nprint(1 if n > 5 else 0)', '1'),
    ("what-is-self",
     "¿Para qué sirve self?", "En un método de instancia, self es el nombre habitual del primer parámetro. Identifica el objeto que recibe la llamada y permite acceder a sus atributos.",
     "What is self for?", "In an instance method, self is the conventional name for the first parameter. It refers to the object receiving the call and gives access to its attributes.",
     'class Rover:\n    def __init__(self, number):\n        self.number = number\n\nprint(Rover(7).number)', '7'),
    ("how-do-i-create-a-multidimensional-list",
     "¿Cómo creo una tabla con filas independientes?", "Crea una lista nueva por cada fila. Repetir una misma fila con * haría que varias posiciones compartan esa lista.",
     "How do I build a grid with independent rows?", "Create a fresh list for each row. Repeating one row with * would make multiple positions share that list.",
     'grid = [[0] * 2 for _ in range(2)]\ngrid[0][0] = 9\nprint(grid)', '[[9, 0], [0, 0]]'),
]

BASE = "https://docs.python.org"


def section(lang):
    es = lang == "es"
    base = BASE + ("/es" if es else "") + "/3/faq/"
    heading = "Fichas en español" if es else "English cards"
    cards = []
    for anchor, es_q, es_a, en_q, en_a, code, result in CARDS:
        question, answer = (es_q, es_a) if es else (en_q, en_a)
        name = "Pregunta original en docs.python.org" if es else "Original question on docs.python.org"
        cards.append(
            f'<details id="{lang}-{anchor}"><summary>{escape(question)}</summary>\n'
            f'<p>{escape(answer)}</p><pre><code>{escape(code)}</code></pre>\n'
            f'<p>{("Salida" if es else "Output")}</p><pre>{escape(result)}</pre>\n'
            f'<p><a href="{base}programming.html#{anchor}">{name}</a></p></details>'
        )
    official = "Ver toda la FAQ oficial" if es else "Browse the official FAQ"
    return f'<section lang="{lang}" id="{lang}"><h2>{heading}</h2><p><a href="{base}">{official}</a></p>\n' + "\n".join(cards) + "</section>"


def render(lang):
    es = lang == "es"
    title = "Preguntas frecuentes de Python" if es else "Python FAQ"
    intro = ("Abre una ficha para ver la explicación, un ejemplo y su resultado." if es else
             "Open a card to read the explanation, see an example and check its output.")
    home = Path("index.html").read_text(encoding="utf-8")
    brand = re.search(r'<a href="#inicio" class="brand".*?</a>', home, re.S)[0]
    brand = brand.replace('href="#inicio"', 'href="./"')
    if not es:
        brand = brand.replace('Mr.Mars, inicio', 'Mr.Mars, home')
    languages = "".join(
        f'<a href="{url}" hreflang="{code}" lang="{code}" aria-label="{label}"'
        f'{" aria-current=\"page\"" if code == lang else ""}>{code.upper()}</a>'
        for code, url, label in [("es", "faq.html", "Español"), ("en", "faq-en.html", "English")]
    )
    credits = ("Fichas adaptadas de la documentación oficial. Mr.Mars resumió las explicaciones, reformuló las preguntas y añadió ejemplos breves. Las fichas se distribuyen bajo la licencia PSF versión 2 y quedan fuera de la CC BY-NC-ND de Mr.Mars. La PSF no avala este sitio." if es else
               "Adapted from the official documentation. Mr.Mars shortened the explanations, rephrased the questions and added short examples. The cards are distributed under the PSF License Version 2 and are excluded from the Mr.Mars CC BY-NC-ND licence. The PSF does not endorse this site.")
    return f"""<!doctype html>
<html lang="{lang}"><head>
<script defer src="privacidad.js"></script>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Mr.Mars Python</title><script src="tema.js"></script><link rel="stylesheet" href="estilos.css"><link rel="stylesheet" href="tema.css"></head>
<body id="arriba"><a class="skip-content" href="#contenido">{'Saltar al contenido' if es else 'Skip to content'}</a><header><div class="wrap bar">{brand}
<nav class="faq-language" aria-label="{'Idiomas' if es else 'Languages'}">{languages}<button type="button" class="theme-toggle" data-theme-toggle aria-label="{'Modo claro' if es else 'Light mode'}" aria-pressed="false"><span aria-hidden="true">☀</span></button></nav></div></header>
<main id="contenido" tabindex="-1" class="wrap faq-main"><h1>{title}</h1>
<p>{intro}</p>
{section(lang)}
<section class="faq-credits"><h2>{'Créditos y licencia' if es else 'Credits and licence'}</h2>
<p>Copyright © 2001 Python Software Foundation.</p>
<p>{credits}</p>
<p><a href="LICENSE-FAQ-PYTHON.txt">{'Texto íntegro de la licencia' if es else 'Full licence text'}</a></p>
</section></main><footer><div class="wrap site-tools"><a href="privacidad.html">{'Privacidad' if es else 'Privacy'}</a><a href="#arriba">{'Volver arriba ↑' if es else 'Back to top ↑'}</a></div></footer></body></html>
"""


if __name__ == "__main__":
    for language, filename in [("es", "faq.html"), ("en", "faq-en.html")]:
        Path(filename).write_text(render(language), encoding="utf-8")
