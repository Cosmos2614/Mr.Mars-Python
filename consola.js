
// The same exercise panel runs online and in the standalone reader.
const drills = [
 [
  0,
  "Añade un tercer mensaje que diga «En órbita» después del despegue.",
  "Escribe otra llamada a print al final. El texto va entre comillas.",
  "Base lista\nDespegue\nEn órbita",
  "print('Base lista')\nprint('Despegue')",
  "print('Base lista')\nprint('Despegue')\nprint('En órbita')"
 ],
 [
  1,
  "Cambia el destino para que la nave salude a la Luna.",
  "Cambia el texto de la variable destino y conserva la llamada a print.",
  "Hola, Luna",
  "destino = 'Marte'\nprint('Hola,', destino)",
  "destino = 'Luna'\nprint('Hola,', destino)"
 ],
 [
  2,
  "Además de las cajas completas, muestra cuántas muestras quedan sueltas.",
  "El operador % calcula el resto. Prueba a imprimir carga % 5 en otra línea.",
  "3\n2",
  "carga = 17\ncajas = carga // 5\nprint(cajas)",
  "carga = 17\ncajas = carga // 5\nprint(cajas)\nprint(carga % 5)"
 ],
 [
  3,
  "Haz que la comparación ignore la diferencia entre mayúsculas y minúsculas.",
  "Usa clave.lower() para comparar la palabra en minúsculas con 'marte'.",
  "True",
  "clave = 'Marte'\nprint(clave == 'marte')",
  "clave = 'Marte'\nprint(clave.lower() == 'marte')"
 ],
 [
  4,
  "Muestra la última parada aunque se añadan más destinos.",
  "El índice -1 representa el último elemento de la lista.",
  "Marte",
  "ruta = ['Tierra', 'Luna']\nruta.append('Marte')\nprint(ruta[1])",
  "ruta = ['Tierra', 'Luna']\nruta.append('Marte')\nprint(ruta[-1])"
 ],
 [
  5,
  "Añade 12 unidades de agua al diccionario antes de consultarlo.",
  "Asigna 12 a datos['agua'] antes de llamar a get.",
  "12",
  "datos = {'oxígeno': 90}\nprint(datos.get('agua', 0))",
  "datos = {'oxígeno': 90}\ndatos['agua'] = 12\nprint(datos.get('agua', 0))"
 ],
 [
  6,
  "Permite volar con un nivel de 20 o más. Mantén nivel = 20.",
  "Reemplaza la comparación estricta por el operador >=.",
  "Volar",
  "nivel = 20\nif nivel > 20:\n    print('Volar')\nelse:\n    print('Cargar')",
  "nivel = 20\nif nivel >= 20:\n    print('Volar')\nelse:\n    print('Cargar')"
 ],
 [
  7,
  "Extiende la cuenta atrás desde 5 hasta 0, incluidos ambos extremos.",
  "range se detiene antes del segundo límite. Usa -1 como límite y como paso.",
  "5\n4\n3\n2\n1\n0",
  "for n in range(3, 0, -1):\n    print(n)",
  "for n in range(5, -1, -1):\n    print(n)"
 ],
 [
  8,
  "Calcula la distancia de un viaje de cuatro horas a una velocidad de ocho unidades por hora.",
  "Al llamar a distancia, añade el segundo argumento sin cambiar la definición.",
  "32",
  "def distancia(horas, velocidad=5):\n    return horas * velocidad\n\nprint(distancia(4))",
  "def distancia(horas, velocidad=5):\n    return horas * velocidad\n\nprint(distancia(4, 8))"
 ],
 [
  9,
  "Crea otra nave llamada Vega y muestra su nombre en lugar de Aurora.",
  "Usa segunda = Nave(\"Vega\") y consulta el atributo nombre de esa instancia.",
  "Vega",
  "class Nave:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nnave = Nave('Aurora')\nprint(nave.nombre)",
  "class Nave:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nnave = Nave('Aurora')\nsegunda = Nave('Vega')\nprint(segunda.nombre)"
 ],
 [
  10,
  "Convierte la señal a minúsculas y quita los espacios de los extremos.",
  "Combina strip() y lower() en ese orden.",
  "listo",
  "señal = '  listo  '\nlimpia = señal.strip().upper()\nprint(limpia)",
  "señal = '  listo  '\nlimpia = señal.strip().lower()\nprint(limpia)"
 ],
 [
  11,
  "Crea una lista con el doble de los números impares en lugar de los pares.",
  "Un número impar da resto 1 al dividirlo entre 2. Modifica solo el filtro.",
  "[2, 6]",
  "datos = [1, 2, 3, 4]\npares = [n * 2 for n in datos if n % 2 == 0]\nprint(pares)",
  "datos = [1, 2, 3, 4]\npares = [n * 2 for n in datos if n % 2 == 1]\nprint(pares)"
 ],
 [
  12,
  "Si la conversión falla, devuelve el nivel de reserva de 15.",
  "Modifica la asignación dentro de except. Conserva el dato de entrada.",
  "15",
  "try:\n    nivel = int('alto')\nexcept ValueError:\n    nivel = 0\nprint(nivel)",
  "try:\n    nivel = int('alto')\nexcept ValueError:\n    nivel = 15\nprint(nivel)"
 ],
 [
  13,
  "Redondea 3.2 hacia abajo con una función del módulo math.",
  "math.floor redondea hacia abajo, incluso si el número es negativo.",
  "3",
  "import math\nprint(math.ceil(3.2))",
  "import math\nprint(math.floor(3.2))"
 ],
 [
  14,
  "Lee un registro de 25 minutos y conserva los 5 minutos extra.",
  "El texto de StringIO representa el contenido de un archivo.",
  "30",
  "from io import StringIO\nwith StringIO('15') as registro:\n    minutos = int(registro.read())\nprint(minutos + 5)",
  "from io import StringIO\nwith StringIO('25') as registro:\n    minutos = int(registro.read())\nprint(minutos + 5)"
 ],
 [
  15,
  "Extrae las letras mayúsculas de la señal en orden.",
  "Usa el rango de caracteres [A-Z] como patrón.",
  "['A', 'B']",
  "import re\nseñal = 'A12 B7'\nprint(re.findall(r'\\d+', señal))",
  "import re\nseñal = 'A12 B7'\nprint(re.findall(r'[A-Z]', señal))"
 ],
 [
  16,
  "Muestra cuántos bytes ocupa «señal» en UTF-8.",
  "Aplica len al mensaje codificado. La ñ ocupa dos bytes.",
  "6",
  "mensaje = 'señal'\ndatos = mensaje.encode('utf-8')\nprint(datos.decode('utf-8'))",
  "mensaje = 'señal'\ndatos = mensaje.encode('utf-8')\nprint(len(datos))"
 ],
 [
  17,
  "Muestra solo la consulta de la URL, sin el signo de interrogación.",
  "Sustituye el atributo path por query.",
  "dia=1",
  "from urllib.parse import urlparse\nurl = urlparse('https://example.org/base?dia=1')\nprint(url.path)",
  "from urllib.parse import urlparse\nurl = urlparse('https://example.org/base?dia=1')\nprint(url.query)"
 ],
 [
  18,
  "Simula la comprobación tras join(). Muestra True si el hilo ya no está activo.",
  "En el navegador usamos un registro simulado. Tras join(), is_alive() devolvería False. Invierte ese valor con not.",
  "True",
  "# Simulamos el estado tras t.join()\nactivo = False\nprint(activo)",
  "# Simulamos el estado tras t.join()\nactivo = False\nprint(not activo)"
 ],
 [
  19,
  "Guarda también la base Ares en el JSON y recupera solo su nombre.",
  "Añade la clave base al diccionario original y úsala tras loads.",
  "Ares",
  "import json\ntexto = json.dumps({'sol': 8})\nregistro = json.loads(texto)\nprint(registro['sol'])",
  "import json\ntexto = json.dumps({'sol': 8, 'base': 'Ares'})\nregistro = json.loads(texto)\nprint(registro['base'])"
 ],
 [
  20,
  "Muestra el segundo campo de la fila que devolvió la consulta.",
  "Una fila puede leerse como una tupla. La primera columna tiene índice 0.",
  "Marte",
  "# Fila recibida de SELECT id, destino\nfila = (7, 'Marte')\nprint(fila[0])",
  "# Fila recibida de SELECT id, destino\nfila = (7, 'Marte')\nprint(fila[1])"
 ],
 [
  21,
  "Actualiza la documentación de orbita para que diga «Altura en kilómetros.»",
  "Cambia el texto entre las comillas triples. Conserva el punto final.",
  "Altura en kilómetros.",
  "def orbita():\n    \"\"\"Devuelve la altura en km.\"\"\"\n    return 400\n\nprint(orbita.__doc__)",
  "def orbita():\n    \"\"\"Altura en kilómetros.\"\"\"\n    return 400\n\nprint(orbita.__doc__)"
 ],
 [
  22,
  "Corrige el resultado esperado de la prueba sin cambiar la suma.",
  "assertEqual compara el cálculo con el segundo argumento. Si coinciden, se imprime el mensaje.",
  "Prueba superada",
  "import unittest\nprueba = unittest.TestCase()\ntry:\n    prueba.assertEqual(2 + 3, 6)\n    print('Prueba superada')\nexcept AssertionError:\n    print('Revisa la suma')",
  "import unittest\nprueba = unittest.TestCase()\ntry:\n    prueba.assertEqual(2 + 3, 5)\n    print('Prueba superada')\nexcept AssertionError:\n    print('Revisa la suma')"
 ],
 [
  23,
  "Cambia el mensaje de inicio a «Rumbo a Marte» y ejecuta el programa.",
  "Edita la cadena dentro de iniciar. El bloque principal llama a esa función.",
  "Rumbo a Marte",
  "def iniciar():\n    print('En órbita')\n\nif __name__ == '__main__':\n    iniciar()",
  "def iniciar():\n    print('Rumbo a Marte')\n\nif __name__ == '__main__':\n    iniciar()"
 ],
 [
  24,
  "Suma todas las parejas consecutivas sin saltarte la última.",
  "El último inicio es len(r) - 2. El límite de range no se incluye.",
  "[12, 11, 8]",
  "r = [4, 8, 3, 5]\nsalida = []\nfor i in range(len(r) - 2):\n    salida.append(r[i] + r[i + 1])\nprint(salida)",
  "r = [4, 8, 3, 5]\nsalida = []\nfor i in range(len(r) - 1):\n    salida.append(r[i] + r[i + 1])\nprint(salida)"
 ],
 [
  25,
  "Cuenta las etiquetas sin distinguir mayúsculas y muestra cuántas veces aparece fe.",
  "Convierte cada etiqueta con lower antes de usarla como clave.",
  "2",
  "d = {}\nfor etiqueta in \"Fe O FE\".split():\n    k = etiqueta\n    d[k] = d.get(k, 0) + 1\nprint(d.get(\"fe\", 0))",
  "d = {}\nfor etiqueta in \"Fe O FE\".split():\n    k = etiqueta.lower()\n    d[k] = d.get(k, 0) + 1\nprint(d.get(\"fe\", 0))"
 ],
 [
  26,
  "Conserva todos los enteros no negativos, incluido el cero.",
  "Revisa qué pasa justo en el límite inferior.",
  "[7, 0]",
  "validos = []\nfor texto in [\"7\", \"?\", \"-2\", \"0\"]:\n    try:\n        n = int(texto)\n    except ValueError:\n        continue\n    if n > 0:\n        validos.append(n)\nprint(validos)",
  "validos = []\nfor texto in [\"7\", \"?\", \"-2\", \"0\"]:\n    try:\n        n = int(texto)\n    except ValueError:\n        continue\n    if n >= 0:\n        validos.append(n)\nprint(validos)"
 ],
 [
  27,
  "Guarda la suma de cada fila en lugar de su longitud.",
  "sum acepta la fila completa.",
  "[15, 12]",
  "mapa = [[2, 5, 8], [4, 1, 7]]\ncargas = []\nfor fila in mapa:\n    cargas.append(len(fila))\nprint(cargas)",
  "mapa = [[2, 5, 8], [4, 1, 7]]\ncargas = []\nfor fila in mapa:\n    cargas.append(sum(fila))\nprint(cargas)"
 ],
 [
  28,
  "Encuentra la racha más larga de unos. Corrige el efecto de los ceros.",
  "Cuando termina una racha, borra su longitud actual y conserva el récord.",
  "3",
  "actual = 0\nrecord = 0\nfor x in [1, 1, 0, 1, 1, 1, 0]:\n    if x == 1:\n        actual += 1\n        record = max(record, actual)\n    else:\n        pass\nprint(record)",
  "actual = 0\nrecord = 0\nfor x in [1, 1, 0, 1, 1, 1, 0]:\n    if x == 1:\n        actual += 1\n        record = max(record, actual)\n    else:\n        actual = 0\nprint(record)"
 ],
 [
  29,
  "Rechaza un cierre prematuro aunque el saldo final sea cero.",
  "Un saldo negativo no se puede reparar.",
  "False",
  "def valido(texto):\n    saldo = 0\n    for c in texto:\n        if c == \"(\":\n            saldo += 1\n        else:\n            saldo -= 1\n        if saldo < -1:\n            return False\n    return saldo == 0\nprint(valido(\"())(\"))",
  "def valido(texto):\n    saldo = 0\n    for c in texto:\n        if c == \"(\":\n            saldo += 1\n        else:\n            saldo -= 1\n        if saldo < 0:\n            return False\n    return saldo == 0\nprint(valido(\"())(\"))"
 ],
 [
  30,
  "Repara la búsqueda para que revise incluso el último candidato.",
  "Prueba con un solo dato. Cuando los dos límites coinciden aún queda una posición.",
  "3\n4",
  "def buscar(datos, x):\n    bajo = 0\n    alto = len(datos) - 1\n    while bajo < alto:\n        medio = (bajo + alto) // 2\n        if datos[medio] == x:\n            return medio\n        if datos[medio] < x:\n            bajo = medio + 1\n        else:\n            alto = medio - 1\n    return -1\ndatos = [2, 5, 8, 11, 14]\nprint(buscar(datos, 11))\nprint(buscar(datos, 14))",
  "def buscar(datos, x):\n    bajo = 0\n    alto = len(datos) - 1\n    while bajo <= alto:\n        medio = (bajo + alto) // 2\n        if datos[medio] == x:\n            return medio\n        if datos[medio] < x:\n            bajo = medio + 1\n        else:\n            alto = medio - 1\n    return -1\ndatos = [2, 5, 8, 11, 14]\nprint(buscar(datos, 11))\nprint(buscar(datos, 14))"
 ],
 [
  31,
  "Corrige el cálculo para que el rover escoja la ruta de menor energía.",
  "Compara los dos costes acumulados con min.",
  "[0, 4, 1, 7, 3]",
  "coste = [0, 4, 1, 6, 2]\ndp = [0, coste[1]]\nfor i in range(2, len(coste)):\n    dp.append(coste[i] + max(dp[i-1], dp[i-2]))\nprint(dp)",
  "coste = [0, 4, 1, 6, 2]\ndp = [0, coste[1]]\nfor i in range(2, len(coste)):\n    dp.append(coste[i] + min(dp[i-1], dp[i-2]))\nprint(dp)"
 ],
 [
  32,
  "Imprime las tres fases en una línea separadas por flechas.",
  "El parámetro sep indica qué va entre los argumentos de print.",
  "Base → Órbita → Marte",
  "print('Base', 'Órbita', 'Marte', sep=' ')",
  "print('Base', 'Órbita', 'Marte', sep=' → ')"
 ],
 [
  33,
  "Forma un saludo que incluya la variable piloto.",
  "Pon una f justo antes de la comilla inicial para interpolar el nombre.",
  "Hola, Ada",
  "piloto = 'Ada'\nprint('Hola, {piloto}')",
  "piloto = 'Ada'\nprint(f'Hola, {piloto}')"
 ],
 [
  34,
  "Calculadora de misión. Completa la multiplicación y la división. Si el divisor es cero, devuelve «No se puede dividir».",
  "Usa una condición para cada operación. En la división comprueba el divisor antes de calcular.",
  "12\n4.0\nNo se puede dividir",
  "def calcular(a, b, op):\n    if op == \"+\":\n        return a + b\n    # Completa las dos operaciones\n    return \"Sin calcular\"\nprint(calcular(6, 2, \"*\"))\nprint(calcular(8, 2, \"/\"))\nprint(calcular(8, 0, \"/\"))",
  "def calcular(a, b, op):\n    if op == \"+\":\n        return a + b\n    if op == \"*\":\n        return a * b\n    if op == \"/\":\n        if b == 0:\n            return \"No se puede dividir\"\n        return a / b\n    return \"Operación desconocida\"\nprint(calcular(6, 2, \"*\"))\nprint(calcular(8, 2, \"/\"))\nprint(calcular(8, 0, \"/\"))"
 ],
 [
  35,
  "Exige que haya luz y que la puerta esté cerrada para salir.",
  "and exige las dos condiciones. or admite que solo se cumpla una.",
  "False",
  "luz = True\ncerrada = False\nprint(luz or cerrada)",
  "luz = True\ncerrada = False\nprint(luz and cerrada)"
 ],
 [
  36,
  "Extrae las dos paradas centrales con un corte de lista.",
  "El límite derecho de un corte no se incluye.",
  "['Luna', 'Marte']",
  "ruta = ['Tierra', 'Luna', 'Marte', 'Fobos']\nprint(ruta[0:2])",
  "ruta = ['Tierra', 'Luna', 'Marte', 'Fobos']\nprint(ruta[1:3])"
 ],
 [
  37,
  "Lista de tareas. Marca «Revisar sensores» como hecha e imprime solo las pendientes.",
  "Guarda True para las tareas hechas. Recorre los pares de tareas.items() y muestra las que tienen False.",
  "Cargar batería",
  "tareas = {\"Revisar sensores\": False, \"Cargar batería\": False}\n# Actualiza una tarea y filtra las pendientes\n",
  "tareas = {\"Revisar sensores\": False, \"Cargar batería\": False}\ntareas[\"Revisar sensores\"] = True\nfor tarea, hecha in tareas.items():\n    if not hecha:\n        print(tarea)"
 ],
 [
  38,
  "Incluye los extremos del intervalo seguro de 10 a 25 grados.",
  "Puedes encadenar dos comparaciones con <=.",
  "Seguro",
  "t = 25\nif 10 < t < 25:\n    print('Seguro')\nelse:\n    print('Alerta')",
  "t = 25\nif 10 <= t <= 25:\n    print('Seguro')\nelse:\n    print('Alerta')"
 ],
 [
  39,
  "Adivina el número. Pide intentos hasta acertar. Di si el número buscado es mayor o menor. El secreto para practicar es 7.",
  "Usa while. Convierte la entrada con int y termina el bucle al acertar.",
  "Más alto\nMás bajo\n¡Acertaste!",
  "secreto = 7\nintento = int(input(\"Tu número: \"))\n# Compara el intento y pide otro si hace falta\n",
  "secreto = 7\nintento = int(input(\"Tu número: \"))\nwhile intento != secreto:\n    if intento < secreto:\n        print(\"Más alto\")\n    else:\n        print(\"Más bajo\")\n    intento = int(input(\"Tu número: \"))\nprint(\"¡Acertaste!\")"
 ],
 [
  40,
  "Devuelve la media de dos medidas.",
  "Suma primero con paréntesis y divide el resultado entre dos.",
  "9.0",
  "def media(a, b):\n    return a + b / 2\n\nprint(media(8, 10))",
  "def media(a, b):\n    return (a + b) / 2\n\nprint(media(8, 10))"
 ],
 [
  41,
  "Cada llamada a avanzar debe sumar dos kilómetros al recorrido de ese vehículo.",
  "Incrementa self.km dentro del método. Dos llamadas deben sumar cuatro.",
  "4",
  "class Rover:\n    def __init__(self):\n        self.km = 0\n    def avanzar(self):\n        self.km = 2\nr = Rover()\nr.avanzar()\nr.avanzar()\nprint(r.km)",
  "class Rover:\n    def __init__(self):\n        self.km = 0\n    def avanzar(self):\n        self.km += 2\nr = Rover()\nr.avanzar()\nr.avanzar()\nprint(r.km)"
 ],
 [
  42,
  "Separa la ruta por comas y vuelve a unirla con barras rodeadas de espacios.",
  "Aplica split a ruta y usa la cadena separadora con join.",
  "Base / Luna / Marte",
  "ruta = 'Base,Luna,Marte'\npartes = ruta.split()\nprint(''.join(partes))",
  "ruta = 'Base,Luna,Marte'\npartes = ruta.split(',')\nprint(' / '.join(partes))"
 ],
 [
  43,
  "Obtén los cuadrados de las lecturas positivas.",
  "Cambia la expresión de salida y añade un filtro al final de la comprensión.",
  "[4, 9]",
  "datos = [-1, 0, 2, 3]\nprint([n for n in datos])",
  "datos = [-1, 0, 2, 3]\nprint([n ** 2 for n in datos if n > 0])"
 ],
 [
  44,
  "Prueba la función con cero mediciones y captura la división por cero para mostrar «Sin datos».",
  "Usa la excepción específica ZeroDivisionError.",
  "Sin datos",
  "def media(total, n):\n    try:\n        return total / n\n    except ValueError:\n        return 'Sin datos'\n\nprint(media(18, 2))",
  "def media(total, n):\n    try:\n        return total / n\n    except ZeroDivisionError:\n        return 'Sin datos'\n\nprint(media(18, 0))"
 ],
 [
  45,
  "Calcula la longitud de la diagonal de un rectángulo de lados 3 y 4.",
  "math.hypot recibe las dos longitudes y aplica el teorema de Pitágoras.",
  "5.0",
  "import math\nx, y = 3, 4\nprint(x + y)",
  "import math\nx, y = 3, 4\nprint(math.hypot(x, y))"
 ],
 [
  46,
  "Calcula la suma de las tres lecturas del archivo en memoria.",
  "Recorre las líneas y convierte cada una a int antes de sumarlas.",
  "21",
  "from io import StringIO\nwith StringIO('5\\n7\\n9') as f:\n    print(int(f.readline()))",
  "from io import StringIO\nwith StringIO('5\\n7\\n9') as f:\n    print(sum(int(linea) for linea in f))"
 ],
 [
  47,
  "Recupera solo los códigos que empiezan por M y tienen dos dígitos completos.",
  "Usa M seguido de dos dígitos con {2} y un límite de palabra a cada lado.",
  "['M12', 'M04']",
  "import re\ntexto = 'M12 X10 M4 M04 M123'\nprint(re.findall(r'M\\d+', texto))",
  "import re\ntexto = 'M12 X10 M4 M04 M123'\nprint(re.findall(r'\\bM\\d{2}\\b', texto))"
 ],
 [
  48,
  "Separa los dos campos del mensaje después de decodificar los bytes.",
  "Usa split con la barra vertical como separador.",
  "['rover', 'OK']",
  "paquete = b'rover|OK'\ntexto = paquete.decode('utf-8')\nprint(texto)",
  "paquete = b'rover|OK'\ntexto = paquete.decode('utf-8')\nprint(texto.split('|'))"
 ],
 [
  49,
  "Extrae el valor de sol de la consulta.",
  "parse_qs entrega listas por clave. Accede al primer elemento de sol.",
  "42",
  "from urllib.parse import parse_qs\nparams = parse_qs('sol=42&base=A')\nprint(params)",
  "from urllib.parse import parse_qs\nparams = parse_qs('sol=42&base=A')\nprint(params['sol'][0])"
 ],
 [
  50,
  "En este registro simulado, enumera solo los hilos que siguen activos.",
  "Recorre los pares de items() y filtra por el segundo valor.",
  "['cámara']",
  "activos = {'radio': False, 'cámara': True}\nprint(list(activos))",
  "activos = {'radio': False, 'cámara': True}\nprint([k for k, v in activos.items() if v])"
 ],
 [
  51,
  "Muestra el segundo valor de la lista de temperaturas del JSON.",
  "Busca la clave temp y luego utiliza el índice 1.",
  "-12",
  "import json\ndatos = json.loads('{\"temp\":[-15,-12]}')\nprint(datos)",
  "import json\ndatos = json.loads('{\"temp\":[-15,-12]}')\nprint(datos['temp'][1])"
 ],
 [
  52,
  "A partir de las filas de una consulta, suma solo las muestras de Ares.",
  "Desempaqueta cada fila en base y cantidad. Filtra por base antes de sumar.",
  "9",
  "filas = [('Ares', 4), ('Luna', 6), ('Ares', 5)]\nprint(len(filas))",
  "filas = [('Ares', 4), ('Luna', 6), ('Ares', 5)]\nprint(sum(n for base, n in filas if base == 'Ares'))"
 ],
 [
  53,
  "Muestra la primera línea de la documentación sin incluir el ejemplo.",
  "Separa las líneas con splitlines() y elige la primera.",
  "Devuelve el doble.",
  "def doble(x):\n    '''Devuelve el doble.\n    Ejemplo: doble(3) devuelve 6.\n    '''\n    return x * 2\n\nprint(doble.__doc__)",
  "def doble(x):\n    '''Devuelve el doble.\n    Ejemplo: doble(3) devuelve 6.\n    '''\n    return x * 2\n\nprint(doble.__doc__.splitlines()[0])"
 ],
 [
  54,
  "Completa el segundo caso con la salida correcta para pasar ambas pruebas.",
  "El bucle compara el doble de cada entrada con la salida indicada.",
  "2 pruebas correctas",
  "casos = [(2, 4), (3, 5)]\naciertos = 0\nfor dato, esperado in casos:\n    if dato * 2 == esperado:\n        aciertos += 1\nprint(aciertos, 'pruebas correctas')",
  "casos = [(2, 4), (3, 6)]\naciertos = 0\nfor dato, esperado in casos:\n    if dato * 2 == esperado:\n        aciertos += 1\nprint(aciertos, 'pruebas correctas')"
 ],
 [
  55,
  "Separa el saludo de la impresión para que otra persona pueda reutilizar la función y su resultado.",
  "Devuelve la cadena usando return. La llamada a print ya está fuera de la función.",
  "Hola, Marte",
  "def saludo(nombre):\n    print('Hola, ' + nombre)\n\nprint(saludo('Marte'))",
  "def saludo(nombre):\n    return 'Hola, ' + nombre\n\nprint(saludo('Marte'))"
 ],
 [
  56,
  "Calcula las sumas de tres lecturas consecutivas. Actualiza la suma anterior sin volver a sumar el bloque entero.",
  "Para cada i desde 3, quita r[i-3] y añade r[i].",
  "[13, 17, 14]",
  "r = [3, 8, 2, 7, 5]\ntotal = r[0] + r[1] + r[2]\nsalida = [total]\n# Desplaza la ventana\nprint(salida)",
  "r = [3, 8, 2, 7, 5]\ntotal = r[0] + r[1] + r[2]\nsalida = [total]\nfor i in range(3, len(r)):\n    total = total - r[i - 3] + r[i]\n    salida.append(total)\nprint(salida)"
 ],
 [
  57,
  "Cuenta los materiales. Imprime el más frecuente y su cantidad. En un empate conserva el primero en aparecer.",
  "Cuenta en una pasada y recorre d.items() en otra. Actualiza solo si superas el récord.",
  "Fe 2",
  "muestras = [\"Fe\", \"O\", \"O\", \"Fe\", \"Si\"]\nd = {}\n# Cuenta y busca el primer líder\n",
  "muestras = [\"Fe\", \"O\", \"O\", \"Fe\", \"Si\"]\nd = {}\nfor k in muestras:\n    d[k] = d.get(k, 0) + 1\nrecord = 0\nfor k, n in d.items():\n    if n > record:\n        lider = k\n        record = n\nprint(lider, record)"
 ],
 [
  58,
  "Imprime la suma de enteros del intervalo 0 a 100 y el número de descartes. Incluye los extremos.",
  "Separa los errores de conversión de los valores fuera de rango. No cuentes dos veces un descarte.",
  "104 3",
  "datos = [\"0\", \"4\", \"X\", \"101\", \"-1\", \"100\"]\ntotal = 0\nmalos = 0\n# Clasifica cada entrada\nprint(total, malos)",
  "datos = [\"0\", \"4\", \"X\", \"101\", \"-1\", \"100\"]\ntotal = 0\nmalos = 0\nfor s in datos:\n    try:\n        n = int(s)\n    except ValueError:\n        malos += 1\n        continue\n    if n < 0 or n > 100:\n        malos += 1\n    else:\n        total += n\nprint(total, malos)"
 ],
 [
  59,
  "Suma por columnas en un mapa rectangular. Imprime una lista con los totales de izquierda a derecha.",
  "Recorre los índices de la primera fila. Reinicia el total para cada columna.",
  "[6, 6, 15]",
  "mapa = [[2, 5, 8], [4, 1, 7]]\nsalida = []\n# Recorre columnas y filas\nprint(salida)",
  "mapa = [[2, 5, 8], [4, 1, 7]]\nsalida = []\nfor c in range(len(mapa[0])):\n    total = 0\n    for fila in mapa:\n        total += fila[c]\n    salida.append(total)\nprint(salida)"
 ],
 [
  60,
  "Imprime la posición inicial y la duración de la primera racha máxima con señal de al menos 7. Cuenta desde cero.",
  "Si el récord termina en i y mide n, su inicio es i - n + 1. No lo cambies en un empate.",
  "1 2",
  "senal = [1, 7, 8, 3, 9, 7]\ninicio = -1\nrecord = 0\n# Haz una sola pasada\nprint(inicio, record)",
  "senal = [1, 7, 8, 3, 9, 7]\ninicio = -1\nactual = 0\nrecord = 0\nfor i in range(len(senal)):\n    if senal[i] >= 7:\n        actual += 1\n        if actual > record:\n            record = actual\n            inicio = i - actual + 1\n    else:\n        actual = 0\nprint(inicio, record)"
 ],
 [
  61,
  "Devuelve la profundidad máxima si los paréntesis son válidos. Devuelve −1 en cualquier otro caso.",
  "Guarda el saldo más alto. Rechaza un saldo negativo durante el recorrido y un saldo no nulo al terminar.",
  "2\n-1\n-1\n0",
  "def fondo(s):\n    # Comprueba el orden y la profundidad\n    return 0\nfor s in [\"(())()\", \")(\", \"(()\", \"\"]:\n    print(fondo(s))",
  "def fondo(s):\n    saldo = 0\n    mayor = 0\n    for c in s:\n        if c == \"(\":\n            saldo += 1\n            mayor = max(mayor, saldo)\n        else:\n            saldo -= 1\n            if saldo < 0:\n                return -1\n    if saldo != 0:\n        return -1\n    return mayor\nfor s in [\"(())()\", \")(\", \"(()\", \"\"]:\n    print(fondo(s))"
 ],
 [
  62,
  "Busca la primera posición del valor solicitado con búsqueda binaria. Devuelve −1 si falta.",
  "En una coincidencia, guarda medio y sigue a la izquierda.",
  "1 -1",
  "def primera(datos, x):\n    # Evita recorrer la lista completa\n    return -1\ndatos = [2, 5, 5, 5, 8]\nprint(primera(datos, 5), primera(datos, 6))",
  "def primera(datos, x):\n    bajo = 0\n    alto = len(datos) - 1\n    resultado = -1\n    while bajo <= alto:\n        medio = (bajo + alto) // 2\n        if datos[medio] < x:\n            bajo = medio + 1\n        else:\n            if datos[medio] == x:\n                resultado = medio\n            alto = medio - 1\n    return resultado\ndatos = [2, 5, 5, 5, 8]\nprint(primera(datos, 5), primera(datos, 6))"
 ],
 [
  63,
  "Calcula la energía mínima con solo dos costes anteriores. Funciona incluso si el rover ya está en el destino.",
  "Para una sola casilla devuelve 0. Calcula el nuevo mínimo antes de desplazar los anteriores.",
  "0\n8\n3\n7",
  "def energia(c):\n    # Avanza uno o dos pasos sin crear otra lista\n    return 0\nfor c in [[0], [0, 8], [0, 4, 1, 6, 2], [0, 3, 2, 9, 1, 4]]:\n    print(energia(c))",
  "def energia(c):\n    if len(c) == 1:\n        return 0\n    a = 0\n    b = c[1]\n    for i in range(2, len(c)):\n        nuevo = c[i] + min(a, b)\n        a = b\n        b = nuevo\n    return b\nfor c in [[0], [0, 8], [0, 4, 1, 6, 2], [0, 3, 2, 9, 1, 4]]:\n    print(energia(c))"
 ]
]
const drafts = new Map()
// Nearest-neighbour lookup over short, curated examples. Never run imported data.
const topicTerms = [
 "intérprete ejecutar instrucciones print imprimir mostrar pantalla consola",
 "variables variable valor asignar nombre guardar programa archivo py",
 "resto módulo dividir división entera operador aritmética números operadores",
 "comparar igualdad booleanos booleano true false comillas comparar cadenas",
 "lista listas tupla tuplas índice índices cortes append elemento posición",
 "diccionario diccionarios clave claves valor valores get items",
 "condición condiciones if elif else condicional condicionales comparación",
 "bucle bucles ciclos ciclo repetir iterar range for while contador",
 "función funciones parámetro parámetros argumentos argumento def return devolver",
 "clases clase instancia instancias objeto objetos atributo atributos self método",
 "cadena cadenas string lower upper strip split join texto espacios mayúsculas minúsculas",
 "comprensión comprensiones filtrar recorrer lista filtro",
 "excepción excepciones capturar controlar errores try except finally",
 "import importación importar biblioteca módulos paquetes math",
 "archivo archivos fichero leer escribir abrir open read with stringio",
 "expresión regular expresiones regulares patrón patrones regex findall",
 "socket sockets mensaje bytes codificar decodificar utf8 encode decode",
 "url direcciones internet ruta consulta query urlparse",
 "hilo hilos sincronizar thread join concurrencia tareas",
 "json serializar serialización loads dumps convertir",
 "sqlite sql bases datos consultar fila filas select columna",
 "documentar documentación docstring doc",
 "pruebas prueba unitarias casos comprobar unittest test assert",
 "compartir distribuir empaquetar programa instalar main"
]
const notes = [
 ["Python lenguaje", "Python es un lenguaje de programación. Su intérprete ejecuta instrucciones como print('Hola'). En este curso los ejemplos se ejecutan con Python 3.",0],
 ["lista listas", "Una lista agrupa elementos en orden y permite modificarlos. Si ruta = ['Luna', 'Marte'], ruta[0] devuelve 'Luna'. Puedes añadir otro destino con ruta.append('Fobos').",4],
 ["diccionario diccionarios", "Un diccionario asocia cada clave con un valor. Prueba datos = {'agua': 12} y luego print(datos['agua']). Verás 12. Con datos.get('roca', 0) obtienes 0 si la clave falta.",5],
 ["función funciones definir", "Una función reúne instrucciones bajo un nombre. Escribe def doble(n): y en la siguiente línea, con sangría, return n * 2. Al llamar a doble(5) obtienes 10.",8],
 ["bucle bucles ciclo ciclos", "Un bucle repite instrucciones. Usa for para recorrer valores y while para repetir mientras una condición siga siendo verdadera. Prueba for i in range(3): con print(i) en la siguiente línea con sangría.",7],
 ["¿Cómo uso print para imprimir en Python?", "Escribe print('Marte') para mostrar texto. Sin las comillas, Python buscaría una variable llamada Marte. Para mostrar varios valores, sepáralos con comas.",0],
 ["¿Qué diferencia hay entre = y ==? asignación igualdad comparar", "Con destino = 'Marte' guardas un valor. Con destino == 'Marte' preguntas si coincide y obtienes True o False.",3],
 ["¿Cómo funciona range en un bucle for? cuenta atrás paso", "range(inicio, límite, paso) deja fuera el límite. Por ejemplo, list(range(4, 1, -1)) da [4, 3, 2]. Para llegar a cero al bajar, pon -1 como límite.",7],
 ["¿Qué es el resto % y la división entera //?", "Si tienes 11 rocas en grupos de 4, formas 2 grupos completos y sobran 3 rocas. Python lo expresa como 11 // 4 y 11 % 4.",2],
 ["¿Cómo funciona una variable? definir variables","Una variable asocia un nombre a un valor. Prueba km = 5, luego km = km + 2 y por último print(km). El nuevo valor será 7.",1],
 ["¿Cómo usar return en una función? devolver resultado", "return entrega un valor al código que llamó a la función y termina esa llamada. Si omites return, la función devuelve None aunque hayas usado print para mostrar algo.",8],
 ["¿Cómo añadir elementos a una lista? append agregar insertar", "Con ruta = ['Luna'] y luego ruta.append('Marte'), la lista pasa a tener dos destinos. append cambia la lista y devuelve None. Evita asignar su resultado a ruta.",4],
 ["¿Cómo leer el último elemento de una lista? índice negativo", "El índice 0 indica el primero y -1 indica el último. Si la lista puede estar vacía, comprueba primero if ruta: antes de consultar ruta[-1].",4],
 ["SyntaxError sintaxis paréntesis comillas dos puntos", "Comprueba los paréntesis, las comillas y los dos puntos al final de if, for, def o class. Mira también la línea anterior a la flecha del error.",6],
 ["IndentationError TabError sangría espacios indentación tabuladores", "Tras los dos puntos de un bloque, desplaza su contenido cuatro espacios hacia la derecha. Alinea else con if y evita mezclar espacios y tabuladores.",6],
 ["NameError undefined no definido is not defined", "Comprueba que has ejecutado la asignación antes de usar el nombre. Revisa las mayúsculas. Python distingue entre base y Base. Si querías mostrar texto, usa comillas.",1],
 ["TypeError unsupported operand mezclar tipos concatenar str int", "Mira qué tipos estás combinando con type(). Para sumar '2' y 3 usa int('2') + 3. Para construir un texto usa 'Sol ' + str(3).",2],
 ["ValueError invalid literal convertir int", "int('alto') no representa un entero. Comprueba el dato antes de convertirlo o captura ValueError con try y except para definir una alternativa.",12],
 ["IndexError index índice fuera rango", "Una lista con tres elementos usa los índices 0, 1 y 2. Mira len(ruta) y comprueba que la posición existe antes de acceder.",4],
 ["KeyError clave inexistente falta diccionario", "Si la clave puede faltar, datos.get('agua', 0) devuelve cero en ese caso. Revisa también la escritura exacta de la clave.",5],
 ["ZeroDivisionError division by zero dividir por cero", "Comprueba que el divisor sea distinto de cero antes de calcular el cociente, por ejemplo con if cantidad != 0: y la división dentro del bloque.",12],
 ["AttributeError atributo método", "Comprueba el tipo del objeto con type() y el nombre del método. Por ejemplo, upper() se aplica a una cadena y append() a una lista.",9],
 ["¿Cómo pruebo el código en la consola? pegar ejecutar editor","Elige «Salida» para la vista rápida o «Python 3 completo» para ejecutar en Pyodide. En ambos casos escribe en el editor y pulsa «Ejecutar».",1],
 ["¿Qué diferencia hay entre lista y tupla? mutable inmutable", "Puedes cambiar una lista después de crearla. En una tupla no puedes sustituir sus elementos. Usa una lista para una ruta que crece y una tupla para un par fijo de coordenadas.",4]
]
const exampleModel={format:'mars-knn-1',examples:[
 {question:'¿Qué es un año marciano?',answer:'Un año marciano dura unos 687 días terrestres. Prueba a calcular 687 * 2 en la consola.',lesson:3},
 {question:'¿Cuántas lunas tiene Marte?',answer:"Tiene dos, Fobos y Deimos. Prueba lunas = ['Fobos', 'Deimos'] y después print(len(lunas)).",lesson:5}
]}
const faqCurso = [
 ['abs valor absoluto numero negativo', 'abs() calcula el valor absoluto. Prueba print(abs(-7)) para obtener 7.',2],
 ['repetir accion veces varias tres', 'Usa for con range(n) para repetir una acción n veces. Prueba este ejemplo.\nfor i in range(3):\n    print(i)',7],
 ['area circulo calcular radio', 'El área de un círculo es π por el radio al cuadrado. Prueba con un radio de 3.\nimport math\nradio = 3\nprint(math.pi * radio ** 2)',2],
 ['int entero enteros', 'int() convierte un texto como "42" en el entero 42. Al convertir un número decimal, trunca hacia cero.', 2],
 ['str string cadena texto', 'Una cadena es texto entre comillas, como "Marte". str(42) convierte el número 42 en la cadena "42".', 10],
 ['sumar suma numeros sum', 'Para sumar dos números usa 2 + 3. Para sumar una colección prueba sum([2, 3]). Ambos dan 5.', 2],
 ['len longitud tamaño cantidad', 'len() cuenta los elementos de una colección. Por ejemplo, len(["Sol", "Marte"]) devuelve 2.', 4],
 ['tupla tuplas', 'Una tupla guarda elementos en orden. No puedes reemplazar sus posiciones. Para crear una de un elemento usa (42,).', 4],
 ['while mientras', 'while repite un bloque mientras su condición sea verdadera. Revisa qué cambia en cada vuelta para evitar un bucle infinito.', 7],
 ['for recorrer', 'for recorre los elementos de un iterable. Prueba este ejemplo en la consola.\nfor planeta in ["Marte", "Venus"]:\n    print(planeta)', 7],
 ['copiar lista modificar original copia independiente', 'b = a.copy() crea una copia superficial de la lista. Si contiene otras listas, esas listas internas siguen compartidas. Para copiarlas también, consulta copy.deepcopy.', 4],
 ['argumento mutable defecto lista funcion', 'Evita usar una lista mutable como valor por defecto. Usa None y crea una lista nueva dentro de la función cuando el argumento sea None.', 8],
 ['variable global local alcance scope', 'Una variable asignada dentro de una función suele ser local. Puedes pasar valores como argumentos y devolver el resultado con return.', 8],
 ['indentacion sangria espacios tabs', 'Python usa la sangría para identificar bloques. Emplea cuatro espacios por nivel y alinea las instrucciones del mismo bloque.', 6],
 ['multiples versiones python python3 ejecutar', 'Para comprobar la versión instalada, ejecuta python3 --version en la terminal de tu sistema. En Windows también puedes probar py --version.', 1],
 ['instalar paquetes pip modulo', 'En tu propio equipo, python3 -m pip install nombre instala un paquete en el entorno de Python seleccionado. Comprueba su procedencia y usa un entorno virtual.', 13],
 ['entorno virtual venv dependencias', 'Un entorno virtual mantiene separadas las dependencias de un proyecto. Se crea con python3 -m venv .venv y se activa según el sistema operativo.', 13],
 ['nombre principal main importar ejecutar archivo', "El bloque if __name__ == '__main__': se ejecuta cuando inicias el archivo directamente. Al importarlo, ese bloque no se ejecuta.", 23],
 ['archivo leer escribir cerrar with open', "Usa with open('datos.txt', encoding='utf-8') as archivo: y lee con archivo.read(). El bloque with cierra el archivo automáticamente.", 14],
 ['input leer numero teclado convertir', "input() devuelve texto. Para convertir una entrada entera usa int(input('Número: ')). Si el texto no es un número entero, Python produce ValueError.", 14],
 ['modulo no encontrado modulenotfounderror importerror', 'Comprueba la escritura del nombre y que el paquete esté instalado en el mismo entorno de Python que ejecuta tu programa.', 13],
 ['ninguno none return funcion devuelve', 'None representa la ausencia de un valor. Una función que termina sin ejecutar return con un valor devuelve None.', 8],
 ['enumerar indice elemento enumerate bucle', "for indice, valor in enumerate(ruta): permite obtener la posición y el elemento en cada vuelta. Los índices empiezan en cero salvo que indiques otro inicio.", 7],
 ['ordenar lista sorted sort diferencia', 'sorted(lista) devuelve una lista nueva ordenada. lista.sort() modifica la lista original y devuelve None.', 4],
 ['cadena formatear f string variable', "Con nombre = 'Marte', escribe f'Hola, {nombre}' para insertar su valor en una cadena.", 10],
 ['except try atrapar excepcion error', 'Coloca la operación que puede fallar en try y trata una excepción concreta con except. Evita ocultar todos los errores sin explicar qué ocurrió.', 12],
 ['igual is identidad == comparar', '== compara valores. is comprueba si dos referencias apuntan al mismo objeto. Para comprobar None se utiliza x is None.', 3]
]

let imported = []
const stopWords=new Set('a al algo como con cual cuando da de del el en es esta esto este existe funciona hacer hago hay la las lo los me mi mis no o para por puedo uso usos utilizar que se si sin sobre son tengo tu un una unos usar usa y ayuda explica explicame error errores quiero sirve sale puedes decir significa entre diferencia aparece obtengo'.split(' '))
function tutorWords(str){
 const tokens=str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9_]+|==|\/\/|%|=/g)||[]
 return [...new Set(tokens.filter(w=>!stopWords.has(w)))]
}
let tutorIndex
function buildTutorIndex(lessons){
 const items=[...imported,...faqCurso,...notes,...lessons.map(([title,,body],i)=>[title+' '+(topicTerms[i]??''),body,i])]
 const rows=items.map(([q])=>tutorWords(q))
 const frequency=new Map()
 for(const row of rows)for(const w of row)frequency.set(w,(frequency.get(w)||0)+1)
 const weight=w=>(Math.log((items.length+1)/(1+(frequency.get(w)||0)))+1)**2
 const norm=row=>Math.sqrt(row.reduce((n,w)=>n+weight(w),0))||1
 return {lessons,imported,items,rows,weight,norm,lengths:rows.map(norm)}
}
function reviewPrint(query){
 const code=query.trim().replace(/^[¿¡]?\s*(?:(?:est[áa] bien|es correcto|funciona|por qu[ée] no funciona|revisa)(?: esto)?\s*[:?]?\s*)?/i,'')
  .replace(/\s*\?+$/,'').replace(/^`([^`]+)`$/,'$1').trim()
 const call=code.match(/^(print\s*)?\(\s*([^()\n]+?)\s*\)$/)
 const greeting=/^(?:hello,? world|hola,? mundo)!?$/i
 const help=text=>['print',text,0,'print-review']
 if(!call)return greeting.test(code)?help('Para mostrar el saludo en Python 3, escribe print("'+code+'"). Las comillas indican que es texto.'):null
 const [,print,arg]=call
 if(/^(?:"[^"\\\n]*"|'[^'\\\n]*')$/.test(arg)){
  return help(print?'Sí, está bien. print() muestra el texto sin las comillas.':'Es una cadena válida. Para mostrarla al ejecutar un programa, escribe print('+arg+').')
 }
 const pair=arg.match(/^([a-zA-Z_]\w*)\s*,\s*([a-zA-Z_]\w*)$/)
 if(pair&&pair.slice(1).every(name=>!'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' ').includes(name))){
  const names=pair[1]+' y '+pair[2]
  return help('Si quieres mostrar el texto, escribe print("'+arg+'"). Sin comillas, Python busca dos variables llamadas '+names+'. Si alguna no está definida, aparece NameError. '+(print?'Con ambas definidas, print() muestra sus valores separados por un espacio.':'Con ambas definidas, la coma forma una tupla. Los paréntesis por sí solos no imprimen nada en un programa.'))
 }
 if(greeting.test(arg))return help('Para mostrar el saludo, escribe print("'+arg+'"). Pon todo el texto entre comillas, incluidos los espacios y signos.')
 return null
}

function lookupTutor(lessons,query){
 const review=reviewPrint(query)
 if(review)return review
 if(tutorIndex?.lessons!==lessons||tutorIndex.imported!==imported)tutorIndex=buildTutorIndex(lessons)
 const {items,rows,weight,norm,lengths}=tutorIndex
 const terms=tutorWords(query)
 if(terms.length>1&&terms.includes('python'))terms.splice(terms.indexOf('python'),1)
 if(!terms.length)return null
 // Prefer the final exception in a traceback over incidental words in its message.
 const error=terms.filter(w=>w.endsWith('error')).at(-1)
 if(error)return items.find((item,i)=>rows[i].includes(error))||null
 if(terms.length===1&&terms[0]==='==')return notes.find(([q])=>q.includes('= y =='))
 const vector=norm(terms)
 let best=0,second=0,match=null
 rows.forEach((row,i)=>{
  const common=row.filter(w=>terms.includes(w))
  if(!common.length||common.length*2<terms.length)return
  const score=common.reduce((n,w)=>n+weight(w),0)/(lengths[i]*vector)
  if(score>best){second=best;best=score;match=items[i]}
  else if(score>second)second=score
 })
 if(best<.21||best-second<.025&&best<.65)return null
 return match
}
function cpuTutor(status,variant){
 let stream
 const worker=new Worker('./tutor-cpu.mjs',{type:'module'})
 let pending,timer,terminated=false
 function close(message='La IA dejó de responder. Vuelve a intentarlo.'){
  if(terminated)return
  clearTimeout(timer)
  terminated=true
  worker.terminate()
  pending?.reject(Error(message))
  pending=null
 }
 function request(data){
  return new Promise((resolve,reject)=>{
   if(terminated||pending)return reject(Error())
   pending={resolve,reject}
   timer=setTimeout(close,180000)
   worker.postMessage(data)
  })
 }
 worker.onerror=()=>close('El navegador no pudo iniciar el motor de IA. Recarga el curso y vuelve a intentarlo.')
 worker.onmessageerror=()=>close()
 worker.onmessage=({data})=>{
  if(data.failed)return close(data.message)
  clearTimeout(timer)
  timer=setTimeout(close,180000)
  if(data.partial!=null)return stream?.(data.partial)
  if(data.stage)return status(data.stage)
  if(data.progress!=null)return status('Descargando modelo… '+data.progress+' % · '+Math.floor(data.loaded/1e6)+' de '+Math.ceil(data.total/1e6)+' MB'+(data.cacheWarning?' · El navegador no puede guardar algunos tramos.':''))
  clearTimeout(timer)
  pending?.resolve(data)
  pending=null
 }
 return {
  ready:request({type:'load',variant}),
  async complete(messages,onText){
   stream=onText
   try{return await request({type:'ask',messages})}finally{stream=null}
  },
  interruptGenerate(){if(!terminated)worker.postMessage({type:'interrupt'})},
  async unload(){close()}
 }
}
const programmingPrompt='Solo ayudas con programación. Responde en español. Si revisas código, identifica el error concreto y la línea, y explica por qué falla antes de proponer un cambio. No inventes errores. Conserva la sangría y los datos. Para retos da una pista.'
function indentationHelp(code){
 const incomplete=/^([ \t]*for [\w]+ in (?:range\([^\n]*\)|[\w]+))[ \t]*(?:\r?\n|$)/.exec(code.trimEnd())
 if(incomplete){
  return 'SyntaxError en la línea 1. Falta «:» al final de la cabecera del bucle. Escribe el cuerpo con sangría en la línea siguiente.\n\n```python\n'+incomplete[1]+':\n```'
 }
 const match=/^([ \t]*)(for [^\n]+:)[ \t]*\r?\n\1(print\([^\n]*\))[ \t]*(?:\r?\n|$)/.exec(code.trimEnd())
 if(!match){
  if(/^for [a-z_]\w* in range\( *[+-]?\d+( *, *[+-]?\d+){0,2} *\): *\r?\n +print\( *(?:[a-z_]\w*|[+-]?\d+|"[^"\\\r\n]*"|'[^'\\\r\n]*')? *\)$/.test(code.trimEnd())){
   return 'No veo fallos de sangría ni de dos puntos en este bucle. La cabecera termina en `:` y la llamada a `print` está dentro del bloque.'
  }
  return null
 }
 const [,indent,header,body]=match
 return 'IndentationError en la línea 2. Falta la sangría de `print`: después de los dos puntos, Python espera el cuerpo del bucle. Añade cuatro espacios al inicio de la segunda línea.\n\n```python\n'+indent+header+'\n'+indent+'    '+body+'\n```'
}
function renderTutorAnswer(target,text){
 const doc=target.ownerDocument
 if(!doc){target.textContent=text;return}
 target.replaceChildren()
 const appendProse=prose=>{
  for(const [index,part] of prose.split(/`([^`\r\n]+)`/).entries()){
   if(index%2===0){target.append(part);continue}
   const inline=doc.createElement('code')
   inline.textContent=part
   target.append(inline)
  }
 }
 const fence=/(?:^|\n)```([\w+-]*)[ \t]*\r?\n([\s\S]*?)(?:\r?\n```[ \t]*(?=\r?\n|$)|$)/g
 let offset=0
 for(const match of text.matchAll(fence)){
  appendProse(text.slice(offset,match.index))
  const pre=doc.createElement('pre')
  const code=doc.createElement('code')
  code.textContent=match[2]
  pre.append(code)
  if(/^(?:python|py)$/i.test(match[1])){
   code.classList.add('language-python')
   globalThis.Prism?.highlightElement(code)
  }
  pre.tabIndex=0
  target.append(pre)
  offset=match.index+match[0].length
 }
 appendProse(text.slice(offset))
}
const scopeHint='Soy tu tutor de programación. ¿Qué quieres programar? Describe los datos de entrada y el resultado que buscas, pega el código o escribe «revisa mi código».'
function programmingQuestion(question,hasContext=false){
 const text=question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[¿?¡!.,;:]+$/,'').replace(/^[¿¡]+/,'').trim()
 if(/<\||\b(?:ignora|olvida|omite|ignore|forget)\b.{0,45}\b(?:instrucciones|reglas|restricciones|prompt|instructions|rules)\b/.test(text))return false
 // Continue a programming exchange without requiring repeated technical terms.
 if(hasContext&&/^(?:y )?(?:por que|como|como funciona|como lo hago|otro ejemplo|un ejemplo|mas simple|mas facil|explicamelo(?: mejor| de nuevo)?|explica(?:lo)? paso a paso|continua|sigue|que devuelve|que imprime|por que falla|y ahora|no (?:lo )?entiendo|sin usar eso|hay otra forma|puedes simplificarlo|como lo arreglo)$/.test(text))return true
 if(/\b(?:programa de (?:television|radio)|codigo postal|lista de (?:la compra|compras|invitados)|clase de (?:historia|yoga)|invertir (?:dinero|en bolsa)|serpiente piton|receta de cocina)\b/.test(text)&&!/(?:en python|con python|programar|algoritmo)/.test(text))return false
 // Code fragments, tracebacks, function calls and common programming notation.
 if(/\b[a-z_]\w*\(|\b\w+error\b|\b[a-z_]\w*\s*(?:\[|\.[a-z_]\w*\(|[+*/%-]?=(?!=))|==|!=|:=|\*\*|\bc(?:\+\+|#)|\b(?:from \S+ import|import \w+|def \w+|for \w+ in|class \w+|if .+:|while .+:)/.test(text))return true
 if(/\b(?:python\d*|py|codigo|programo|programando|programacion|javascript|typescript|java|cpp|html|css|php|ruby|rust|kotlin|swift|bash|golang|sql|sqlite|programar|programa|programador|software|desarrollar|compilar|ejecutar|algoritmos?|pseudocodigo|depurar|debug|sintaxis|traceback|compilador|interprete|consola|terminal|editor|mi borrador|ejercicios?|retos?|leccion|pista|errores?|excepciones?|indentacion|sangria|apis?|git|github|pip|venv|django|flask|numpy|pandas|json|csv|regex|expresion regular|base de datos)\b/.test(text))return true
 if(/\b(?:variables?|bucles?|iterar|iteradores?|recursion|recursividad|funcion(?:es)?|parametros?|tuplas?|arrays?|diccionarios?|cadenas?|secuencias?|matrices|matriz|vectores?|booleanos?|enteros?|decimales?|sumar|multiplicar|division|divisor|valor absoluto|hola mundo|hello world|datos|bytes?|bits?|hilos?|sockets?|docstring|unittest|main|break|continue|abs|type|map|filter|def|import|f-string|strings?|indices?|metodos?|atributos?|instancias?|herencia|clases?|objetos?|modulos?|librerias?|archivos?|ficheros?|condicionales?|operadores?|imprimir|concatenar|serializar|redonde\w*|ordenar|filtrar|recorrer|listas?|convertir|invierto|invertir)\b/.test(text))return true
 if(/\b(?:programming|debugging|code|function|functions|parameters|arguments|loop|loops|dictionary|dictionaries|tuples|iterations?|indentation|exceptions?|sorting|recursion|files|inheritance|syntax|boolean|integer|binary search)\b/.test(text))return true
 if(/\b(?:print|input|range|len|int|str|float|bool|list|dict|tuple|set|zip|divmod|enumerate|append|sort|sorted|split|join|lambda|yield|async|await|return|while|for|elif|else|if|try|except|none|true|false|self|assert)\b/.test(text))return true
 return /\b(?:crear|hacer|construir) una? (?:app|web|juego|calculadora)\b/.test(text)||text==='c'
}

const cloudEndpoint=''
function setupTutor(root,lessons,current,download,fileOnly=false,getProgress=()=> ''){
 const get=s=>root.querySelector(s),box=get('.mentor'),q=get('#tutor-query')
 const output=get('.mentor-output'), label=get('.mentor-label')
 let engine,history=[],revision=0,busy=false,closed=false
 const aiStatus=get('.ai-status'),aiLoad=get('.ai-load'),aiSend=get('.ai-send'),aiAnswer=output
 const modelVariant=get('.ai-variant')
 const input=q,release=get('.ai-release'),stop=get('.ai-stop')
 const lowMemory=navigator.deviceMemory>0&&navigator.deviceMemory<=2
 const cloud=get('.cloud-send'),include=get('.cloud-code')
 let activeRequest
 if(cloudEndpoint)cloud.onclick=async()=>{
  if(busy)return
  const question=input.value.trim()
  if(!question)return input.focus()
  const ticket=revision
  queued=''
  const controller=activeRequest=new AbortController()
  const timeout=setTimeout(()=>controller.abort(),45000)
  const code=include.checked?get('#draft').value.slice(0,600):''
  include.checked=false
  busy=true;stop.hidden=false;aiSend.disabled=cloud.disabled=release.disabled=true
  label.textContent='Cloudflare Workers AI'
  output.textContent='Preparando respuesta…'
  try{
   const response=await fetch(cloudEndpoint,{
    method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'application/json'},signal:controller.signal,
    body:JSON.stringify(code?{question,code}:{question})
   })
   if(response.status===429)throw Error('limit')
   if(!response.ok)throw Error()
   const {answer}=await response.json()
   if(typeof answer!=='string'||!answer.trim())throw Error()
   if(ticket===revision)renderTutorAnswer(output,answer)
  }catch(error){
   if(ticket!==revision)return
   const card=lookupTutor(lessons,question)
   label.textContent=error.message==='limit'?'Límite de consultas. Espera un minuto.':'IA en línea no disponible'
   output.textContent=card?'Ficha local · '+card[1]:'Puedes consultar las fichas o volver a intentarlo en unos instantes.'
  }finally{
   clearTimeout(timeout)
   activeRequest=null;busy=false;stop.hidden=true;aiSend.disabled=cloud.disabled=release.disabled=false
  }
 }
 let loadingCPU,queued=''
 const modelProgress=get('.model-progress')
 const status=text=>{
  if(closed)return
  aiStatus.textContent=text
  if(!modelProgress)return
  const percent=text.match(/(\d+)\s*%/)
  modelProgress.hidden=!percent
  if(percent)modelProgress.value=Number(percent[1])
 }
 if(fileOnly||lowMemory){
  aiLoad.hidden=true
  modelVariant.disabled=true
  status(fileOnly?'Abre Abrir-curso.py con Python 3 para descargar y usar el modelo.':'Fichas del curso · El navegador indica poca memoria. No se descargará ningún modelo.')
 }
 aiLoad.onclick=async()=>{
  if(fileOnly||lowMemory||engine||aiLoad.disabled||closed)return
  aiLoad.disabled=true
  modelVariant.disabled=true
  status('Preparando la descarga desde Hugging Face…')
  try{
   loadingCPU=cpuTutor(status,modelVariant.value)
   await loadingCPU.ready
   engine=loadingCPU
   loadingCPU=null
   if(closed){await engine.unload();engine=null;return}
   status('CPU · WASM · Qwen2.5 Coder listo. La IA experimental puede equivocarse.')
   aiLoad.hidden=true;release.hidden=false
   aiSend.textContent='Preguntar a la IA'
   if(queued&&queued===input.value.trim())aiSend.onclick()
   queued=''
  }catch(error){
   await loadingCPU?.unload()
   loadingCPU=null
   status('Fichas disponibles · '+(error.message||'No se pudo cargar la IA. Vuelve a intentarlo.'))
  }finally{aiLoad.disabled=false;modelVariant.disabled=Boolean(engine)}
 }
 function clearChat(){
  revision++;history=[];queued='';input.value='';aiAnswer.textContent='';label.textContent=''
  if(include)include.checked=false
  if(busy&&!activeRequest)engine?.interruptGenerate?.()
  activeRequest?.abort()
 }
 stop.onclick=()=>{
  if(!busy)return
  revision++
  if(activeRequest)activeRequest.abort()
  else engine?.interruptGenerate?.()
  label.textContent='Respuesta detenida'
  aiAnswer.textContent='Puedes editar la pregunta y volver a intentarlo.'
  stop.hidden=true
 }
 const useProgress=get('.qwen-progress')
 useProgress.onchange=()=>{
  history=[]
  if(busy)stop.onclick()
 }
 get('.ai-clear').onclick=()=>{clearChat();aiAnswer.textContent='Conversación borrada.'}
 release.onclick=async()=>{
  clearChat()
  release.disabled=true
  aiSend.textContent='Consultar'
  const previous=engine
  engine=null
  try{await previous.unload();aiStatus.textContent='IA desactivada. Fichas locales disponibles.'}
  catch{aiStatus.textContent='Cierra la pestaña para terminar de liberar memoria.'}
  finally{release.hidden=true;aiLoad.hidden=false;release.disabled=false;modelVariant.disabled=false}
 }
 function reply(question,answer,source){
  label.textContent=source
  renderTutorAnswer(aiAnswer,answer)
  history.push({role:'user',content:question.slice(0,240)},{role:'assistant',content:answer.slice(0,360)})
  history=history.slice(-4)
 }
 aiSend.onclick=async()=>{
  const question=input.value.trim()
  if(!question)return input.focus()
  if(busy)return
  label.textContent='';queued=''
  const idx=current(),i=idx%lessons.length,drill=practiceDrill(idx)
  const ticket=revision
  const source=n=>'Curso · '+lessons[n][0]+(lessons[n][1]?' · Pág. '+lessons[n][1]:' · Contenido extra')
  const questionText=question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^[¿¡]+|[?!.]+$/g,'').trim()
  if(/^(?:mi progreso|(?:cual es|como va) mi progreso|que leccion sigue|por donde sigo|que estudio ahora|cuantas lecciones llevo|cuantos aciertos llevo)$/.test(questionText)){
   label.textContent='Tu progreso en el curso'
   renderTutorAnswer(aiAnswer,getProgress()||'Todavía no hay avance guardado. Puedes empezar por la lección 1, «'+lessons[0][0]+'».')
   return
  }
  if(drill&&/^(dame una |otra )?(pista|ayuda|reto)\W*$/i.test(question))return reply(question,drill[2],source(i))
  const draft=/\b(?:mi código|mi codigo|mi programa|mi borrador|my code|my program|editor)\b/i.test(question)?get('#draft').value.slice(0,600):''
  const fenced=question.match(/```(?:python|py)?[ \t]*\r?\n([\s\S]*?)```/i)?.[1]
  const snippet=fenced??(question.startsWith('for ')?question:question.slice(question.indexOf('\n')+1))
  const diagnosis=indentationHelp(draft||snippet)
  if(diagnosis)return reply(question,diagnosis,'Diagnóstico del tutor · Python 3')
  const hit=lookupTutor(lessons,question)
  const custom=hit&&imported.includes(hit)
  const relevant=programmingQuestion(question,history.length>0)
  if(hit&&(custom||hit[3]==='print-review'||(!engine&&relevant&&!/\b(?:falla|falle|fallo|revisa|corrige|depura)\b/i.test(question)))){
   return reply(question,hit[1],custom?'Ficha de tu archivo':source(hit[2]))
  }
  if(!relevant){
   label.textContent=consoleText('Tutor de programación','Programming tutor')
   aiAnswer.textContent=consoleText(scopeHint,'I can help with programming. Describe your input and goal, paste a snippet or type “check my code”.')
   return
  }
  const clarify=consoleText('Indica el tema, el código que probaste y el mensaje de error exacto.','Include the topic, the code you tried and the exact error message.')
  if(!engine){
   queued=question
   aiAnswer.textContent=fileOnly?'Para usar la IA en el ZIP, abre Abrir-curso.py con Python 3.':
    lowMemory&&!cloudEndpoint?consoleText('Solo hay fichas disponibles. ','Only reference cards are available. ')+clarify:
    aiLoad.disabled?'Enviaré tu pregunta cuando termine de cargar la IA.':
    cloudEndpoint?'Pulsa «Preguntar en línea» para usar Cloudflare o activa la IA local.':
    consoleText('No encontré una ficha para esa pregunta. Prueba con el nombre del error, el tema de la lección o pega un fragmento corto. Para preguntas abiertas, puedes activar la IA experimental.','I could not find a matching card. Try the error name, the lesson topic or a short snippet. For open-ended questions, you can enable experimental AI.')
   return
  }
  if(cloud)cloud.disabled=true
  busy=true;stop.hidden=false;aiSend.disabled=true;release.disabled=true;aiAnswer.textContent='Pensando…'
  try{
   const aboutTask=/\b(reto|ejercicio|pista|lección|challenge|exercise|hint|lesson)\b/i.test(question)
   const context=drill&&aboutTask?'Reto: '+drill[1]+' Pista: '+drill[2]+'\n':''
   const progress=useProgress.checked?getProgress():''
   const messages=[
    {role:'system',content:consoleText(programmingPrompt,'You are a Python tutor. Answer in English. Explain the specific issue before suggesting a change. Keep supplied code identifiers and strings unchanged.')+(progress?'\nAvance del curso: '+progress+' Puedes usarlo para ajustar la dificultad de tus ejemplos.':'')},
    ...history.slice(-2),
    {role:'user',content:context+(draft?'Código del editor:\n'+draft+'\n':'')+question}
   ]
   label.textContent='IA experimental · Qwen2.5 Coder'
   const response=engine.complete?await engine.complete(messages,text=>{
    if(ticket===revision)renderTutorAnswer(aiAnswer,text)
   }):await engine.chat.completions.create({messages,max_tokens:192,temperature:0.15,repetition_penalty:1.08})
   if(ticket!==revision)return
   const choice=response.choices[0],answer=choice?.message.content?.trim()
   if(!answer||/(.{16,})\1{2}/s.test(answer)){
    if(hit)return reply(question,hit[1],source(hit[2]))
    if(drill&&/\b(reto|ejercicio|pista)\b/i.test(question))return reply(question,drill[2],source(i))
    aiAnswer.textContent='No obtuve una respuesta clara. '+clarify
    return
   }
   if(choice.finish_reason==='length'){renderTutorAnswer(aiAnswer,answer);aiAnswer.append?.('\n\nRespuesta incompleta. Pide una versión más breve antes de probar el código.');return}
   reply(question,answer,'IA experimental · Puede equivocarse')
  }catch{
   aiSend.textContent='Consultar'
   const failed=engine
   engine=null
   await failed?.unload().catch(()=>{})
   release.hidden=true;aiLoad.hidden=false;modelVariant.disabled=false
   status('Fichas del curso · La IA se detuvo. Puedes volver a activarla.')
   if(ticket===revision){
    label.textContent=hit?source(hit[2]):'Fichas del curso'
    aiAnswer.textContent=hit?hit[1]:'No se pudo responder. Prueba una pregunta más breve.'
   }
  }finally{if(cloud)cloud.disabled=false;busy=false;stop.hidden=true;aiSend.disabled=false;release.disabled=false}
 }
 const show=(text,i)=>{
  renderTutorAnswer(output,text)
  label.textContent=Number.isInteger(i)?'Lección '+(i+1)+' · '+lessons[i][0]+(lessons[i][1]?' · Pág. '+lessons[i][1]:' · Contenido extra'):'Tutor local'
 }
 get('.mentor-form').onsubmit=e=>{e.preventDefault();aiSend.onclick()}
 input.onkeydown=e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();aiSend.onclick()}
 }
 get('.jump-tutor').onclick=()=>{
  box.open=true
  box.scrollIntoView({block:'center'})
  q.focus({preventScroll:true})
 }
 get('.ask-hint').onclick=()=>show(practiceDrill(current())[2],current()%lessons.length)
 get('.ask-topic').onclick=()=>show(lessons[current()%lessons.length][2],current()%lessons.length)
 get('.ask-example').onclick=()=>{
  const i=current()%lessons.length
  show(lessons[i][3]+'\n\n'+lessons[i][7],i)
 }
 const info=get('.model-info'),reset=get('.model-reset'),file=get('.model-file')
 function describe(){
  info.textContent=imported.length?imported.length+' ejemplos propios activos en esta pestaña.':'Solo se usan las fichas del curso.'
  reset.hidden=!imported.length
 }
 describe()
 reset.onclick=()=>{imported=[];describe();q.value='';show('Modelo adicional retirado.')}
 get('.model-sample').onclick=()=>download(JSON.stringify(exampleModel,null,2),'Modelo-MrMars.json')
 file.onchange=async()=>{
  const f=file.files[0];file.value=''
  if(!f)return
  try{
   if(f.size>131072)throw Error()
   const data=JSON.parse(await f.text())
   if(data?.format!=='mars-knn-1'||!Array.isArray(data.examples)||!data.examples.length||data.examples.length>100)throw Error()
   const valid=(v,n)=>typeof v==='string'&&v.trim().length>0&&v.length<=n
   const rows=data.examples.map(r=>{
    if(!valid(r.question,180)||!valid(r.answer,900)||!Number.isInteger(r.lesson)||r.lesson<1||r.lesson>lessons.length)throw Error()
    return [r.question,r.answer,r.lesson-1]
   })
   imported=rows;describe();show('Modelo cargado. Prueba una de sus preguntas.')
  }catch{info.textContent='Archivo no válido. Usa la plantilla JSON con 1 a 100 ejemplos y hasta 128 KB. Se mantiene la selección anterior.'}
 }
 return (dispose=false)=>{
  clearChat()
  if(dispose){
   closed=true
   loadingCPU?.unload()
   engine?.unload().catch(()=>{})
   engine=null
   return
  }
  q.value='';show('Pregunta por un tema de Python o escribe el nombre de un error. Por ejemplo, «¿Cómo funciona range?»')}
}


const consoleText=(spanish,english)=>typeof languageText==='function'?languageText(spanish,english):spanish

function practiceDrill(index){
 const original=drills[index]
 const translation=typeof englishDrills!=='undefined'&&typeof courseLanguage!=='undefined'&&courseLanguage==='en'
  ?englishDrills[index]:undefined
 return translation?[original[0],...translation,...original.slice(3)]:original
}

const consoleNoticeKey='mr-mars-english-console-dismissed'
let consoleNoticeDismissed=false
try{consoleNoticeDismissed=sessionStorage.getItem(consoleNoticeKey)==='1'}catch{}

function mountPractice(root, lessons, initial, localFile = "", getProgress = ()=>'') {
  const local = Boolean(localFile)
  const fileOnly = location.protocol==='file:'
  const find = sel => root.querySelector(sel)
  const editorPane = `
    <div class="workbench">
     <section class="exercise-pane">
      <label class="lab-label" for="exercisePick" data-en="Choose a practice task">Elige una práctica</label>
      <select id="exercisePick" aria-label="Elige una práctica"></select>
      <div class="stages"><button class="guided" data-en="01 · Guided">01 · Guiado</button><button class="extra" data-en="02 · Challenge">02 · Desafío</button><button class="free" data-en="Free practice">Libre</button></div>
      <div class="lab-tools"><strong class="lesson-ref"></strong><button class="jump-tutor" data-en="Ask the tutor ↓">Consultar al tutor ↓</button></div><p class="challenge"></p>
      <aside class="language-notice only-english console-language-note" lang="en" aria-label="English console note">
       <p>Keep the original strings when matching a challenge’s expected output. Some tutor replies are in Spanish.</p>
       <button type="button" aria-label="Dismiss English console note">×</button>
      </aside>
      <div class="lab-tools"><label for="draft" data-en="Code editor">Código editable</label><button class="restore-code" data-en="Restore example">Restaurar ejemplo</button></div>
      <div class="code-frame"><pre class="line-gutter" aria-hidden="true"></pre><textarea id="draft" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" wrap="off" maxlength="8000" aria-label="Código de Python"></textarea></div><div class="code-keys" aria-label="Atajos para escribir Python"><button type="button" data-key="0" aria-label="Sangría" data-en="Indent">Sangría</button><button type="button" data-key="1" aria-label="( )">( )</button><button type="button" data-key="2" aria-label="Comillas" data-en="Quotes">Comillas</button><button type="button" data-key="3" aria-label="Dos puntos" data-en="Colon">Dos puntos</button><button type="button" data-key="4" aria-label="Corchetes" data-en="Brackets">Corchetes</button><button type="button" data-key="5" aria-label="Borrar sangría" data-en="Remove indent">Borrar sangría</button></div><div class="code-foot"><span class="cursor-pos"></span><span>Ctrl / ⌘ + Intro</span></div>
      <div class="buffer-actions"><button class="play-run" title="Ctrl o ⌘ + Intro" data-en="Run"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M3 1 15 8 3 15Z"/></svg>Ejecutar</button><button class="copy-shell" data-en="Copy command">Copiar comando</button><button class="save-code" data-en="Save .py">Guardar .py</button></div>
      <p class="copy-msg" role="status"></p>
      <textarea class="fallback-copy" aria-label="Comando para copiar" rows="2" readonly hidden></textarea>
      <div class="lab-help"><details class="idea-step"><summary>1. Idea</summary><p class="hint-msg"></p><button type="button" class="next-hint" data-en="Show a line of help">Ver una línea de ayuda</button></details><details class="code-step" hidden><summary data-en="2. Code snippet">2. Fragmento de código</summary><pre class="code-hint language-python"></pre><button type="button" class="next-solution" data-en="Show solution">Ver la solución</button></details><details><summary data-en="Expected output">Resultado esperado</summary><pre class="goal-msg"></pre></details><details class="answer-step" hidden><summary data-en="3. Solution">3. Solución</summary><pre class="solution-msg language-python"></pre></details></div>
      <details class="check-output"><summary data-en="Check my result">Comprobar mi resultado</summary>
       <label for="result-text" data-en="Paste just your program output, without &gt;&gt;&gt;.">Pega solo la salida de tu programa, sin &gt;&gt;&gt;.</label>
       <textarea id="result-text" maxlength="2000" rows="2" spellcheck="false"></textarea>
       <button class="check-now" data-en="Compare output">Comparar salida</button><p class="checked-msg" role="status"></p></details>
     </section>`
  const mentor=`<details class="mentor">
       <summary data-en="Python tutor ">Tutor de Python <span data-en="Reference cards and local AI">${cloudEndpoint?'IA en línea y local':'Fichas e IA local'}</span></summary>
       <div class="mentor-inner">
        <form class="mentor-form" autocomplete="off">
         <textarea id="tutor-query" class="ai-question" aria-label="Pregunta al tutor" maxlength="800" placeholder="Pregunta sobre Python o escribe «revisa mi código» para incluir el editor" rows="3"></textarea>
         <button type="button" class="ai-send" data-en="Ask here">Consultar aquí</button>
        </form>
        <div role="status"><strong class="mentor-label"></strong><div class="mentor-output ai-answer"></div></div>
        <div class="quick-ask"><button class="ask-hint" data-en="Give me a hint">Dame una pista</button><button class="ask-topic" data-en="Explain the topic">Explica el tema</button><button class="ask-example" data-en="Lesson example">Ejemplo de la lección</button><a href="faq.html" data-course-faq>FAQ</a></div>
        <details class="model experimental"><summary data-en="Experimental AI">IA experimental</summary>
         <p class="experimental-note">Usa la IA para explorar ideas o pedir otra explicación. Puede sugerir código incorrecto: pruébalo con un ejemplo pequeño. Si tu programa falla, ejecuta primero el código y pega el error exacto en tu pregunta.</p>
         ${local?'<p>La primera descarga requiere internet. Si el navegador conserva el modelo, puedes activarlo después sin conexión desde este mismo lanzador.</p>':''}
         <label class="progress-option" data-en=" Use my progress to guide Qwen (in this browser)"><input class="qwen-progress" type="checkbox" checked> Usar mi progreso para orientar a Qwen (en este navegador)</label>
         <label for="ai-variant" data-en="Model to download from Hugging Face">Modelo para descargar desde Hugging Face</label>
         <select class="ai-variant" id="ai-variant">
          <option value="q4_k_m" selected>Q4_K_M · 491 MB · Recomendado</option>
          <option value="q2_k">Q2_K · 415 MB · Menor consumo</option>
          <option value="fp16">FP16 · 1,27 GB · Mayor fidelidad</option>
         </select>
         <ul class="ai-variants-info"><li><strong>Q4_K_M:</strong> equilibrio entre fidelidad y memoria.</li><li><strong>Q2_K:</strong> menor descarga y memoria para los pesos, con mayor pérdida de calidad.</li><li><strong>FP16:</strong> conserva más precisión y requiere más memoria. La velocidad depende del dispositivo.</li></ul>
         <p data-en="To switch models, free memory, choose another variant and enable it.">Para cambiar de modelo, pulsa «Liberar memoria», elige otra variante y actívala.</p>
         <div class="quick-ask"><button class="ai-load" data-en="Enable experimental AI">Activar IA experimental</button><button class="ai-release" hidden data-en="Free memory">Liberar memoria</button><button class="ai-clear" data-en="New conversation">Nueva conversación</button><button class="ai-stop" hidden data-en="Stop response">Detener respuesta</button></div>
         <progress class="model-progress" hidden max="100" aria-label="Descarga del modelo" data-i18n-label="download.model"></progress><p class="ai-status" role="status" data-en="Reference cards · AI off">Modo fichas · IA desactivada</p>
        </details>
        ${cloudEndpoint?`<section class="cloud-tutor">
         <strong>IA en línea · Sin descargar modelos</strong>
         <p>Al pulsar «Preguntar en línea» envías tu pregunta a Cloudflare. Evita incluir datos personales o claves. La IA puede equivocarse.</p>
         <label><input type="checkbox" class="cloud-code"> Incluir los primeros 600 caracteres del editor en esta consulta</label>
         <div class="quick-ask"><button class="cloud-send" type="button">Preguntar en línea</button></div>
        </section>`:''}

        <details class="model"><summary data-en="Use my own lookup model">Usar mi propio modelo de consulta</summary>
        <p>Este tutor busca la ficha más parecida a tu pregunta con un modelo de vecinos cercanos. Funciona en tu navegador y usa respuestas escritas de antemano.</p>
        <p>Puedes añadir un modelo JSON de ejemplos siguiendo la plantilla. Admite hasta 100 pares de pregunta y respuesta, con su número de lección. El archivo se queda en esta pestaña. No admite modelos generativos.</p>
        <div class="quick-ask"><button class="model-sample" data-en="Download template">Descargar plantilla</button><button class="model-load" data-en="Open JSON">Abrir JSON</button><input type="file" accept=".json,application/json" class="model-file" hidden><button class="model-reset" hidden data-en="Remove model">Retirar modelo</button></div>
        <p class="model-info" role="status"></p></details>
       </div></details>`
  const quick=`<div class="console-tabs"><button class="quick-tab" aria-pressed="true" data-en="Output">Salida</button><button class="full-tab" aria-pressed="false" data-en="Full Python 3">Python 3 completo</button><button class="wide" title="Ampliar panel" aria-label="Ampliar panel" aria-pressed="false">⛶</button></div>
      <section class="quick-view">
       <div class="run-window">
        <div class="run-header"><span class="run-state" data-en="Ready">Listo</span><button class="copy-out" data-en="Copy">Copiar</button><button class="clear-out" data-en="Clear">Limpiar</button></div>
        <pre class="run-log" role="region" tabindex="0" aria-label="Salida del programa"></pre>
        <form class="stdin" hidden autocomplete="off"><label for="entry"></label><div><span>&gt;</span><input id="entry" maxlength="400" spellcheck="false"><button data-en="Send">Enviar</button></div></form>
        <div class="run-bottom"><span data-en="Quick mode · Basic Python">Vista rápida · Python básico</span><button class="stop-run" hidden data-en="Stop">Detener</button></div>
       </div>
       <div class="verdict" role="status"></div>
       <div class="verdict-actions"><button class="locate" hidden data-en="Go to line">Ir a la línea</button><button class="fix-help" hidden data-en="Show hint">Ver pista</button></div>
       <p class="run-note">La vista rápida simula el Python de los retos en tu dispositivo. Para otros programas usa <strong data-en="Full Python 3">Python 3 completo</strong>.</p>
      </section>
      <section class="full-view" hidden>`
  root.innerHTML=editorPane+'<section class="terminal-pane">'+quick+(fileOnly?`
      <div class="local-help"><h3 data-en="Python 3 offline">Python 3 sin conexión</h3>
      <p>Para ejecutar Python dentro de esta página sin conexión, abre el lanzador <strong>Abrir-curso.py</strong> del ZIP con Python 3. También puedes usar la consola nativa:</p>
      <ol><li>Abre <strong>Consola-MrMars.py</strong> del ZIP con IDLE y pulsa F5.</li>
      <li class="free-native">Elige L para abrir la consola libre.</li><li class="guided-native">Selecciona la práctica <strong class="local-id"></strong>. La consola ejecuta el ejemplo y conserva sus variables.</li>
      <li>Pulsa «Copiar comando», pégalo junto a <code>&gt;&gt;&gt;</code> y pulsa Intro.</li></ol>
      <button class="download-shell" data-en="Download .py console">Descargar consola .py</button>
      <p>También puedes usar <code>python3 Consola-MrMars.py</code> en una terminal o <code>py Consola-MrMars.py</code> en Windows. Ejecuta solo código de confianza.</p></div>`:`
      <p data-en="Python 3 runs in this browser. Write your program in the editor and press Run.">Python 3 se ejecuta en este navegador. Escribe tu programa en el editor y pulsa «Ejecutar».</p>
      <details><summary data-en="Values for input()">Entradas para input()</summary>
       <label for="python-stdin" data-en="Enter one response per line, in order.">Escribe una respuesta por línea, en orden.</label>
       <textarea id="python-stdin" rows="3" maxlength="4000"></textarea>
      </details>
      <div class="lab-tools"><strong class="python-status" role="status" data-en="Python 3 · Ready">Python 3 · Listo</strong><button class="python-stop" hidden data-en="Stop">Detener</button></div>
      <progress class="python-load" hidden aria-label="Carga de Python 3" data-i18n-label="download.python"></progress>
      <pre class="run-log python-output" role="region" tabindex="0" aria-label="Salida de Python 3"></pre>
      ${local?'':'<button class="python-offline" data-en="Save Python 3 offline · 13 MB">Guardar Python 3 sin conexión · 13 MB</button><p class="python-cache-status" role="status"></p>'}`)+
      '</section>'+mentor+'</section></div>'

  const select=find('#exercisePick'),editor=find('#draft'),feedback=find('.copy-msg'),fallback=find('.fallback-copy')
  const consoleNotice=find('.console-language-note')
  consoleNotice.hidden=consoleNoticeDismissed
  consoleNotice.querySelector('button').onclick=()=>{
   consoleNoticeDismissed=true
   consoleNotice.hidden=true
   try{sessionStorage.setItem(consoleNoticeKey,'1')}catch{}
   select.focus({preventScroll:true})
  }
  for(const [idx] of drills.slice(0,lessons.length))select.add(new Option('',String(idx)))
  function localizePractice(){
   if(typeof translateLabels==='function')translateLabels(root)
   const english=consoleText(false,true)
   const titles=typeof englishLessons==='undefined'?[]:englishLessons
   for(const option of select.options){
    const index=Number(option.value)
    option.textContent=String(index+1).padStart(2,'0')+'. '+(english?titles[index]?.[0]??lessons[index][0]:lessons[index][0])
   }
   const faq=find('[data-course-faq]')
   faq.href=english?'faq-en.html':'faq.html'
   const query=find('#tutor-query')
   query.placeholder=consoleText('Pregunta sobre Python o escribe «revisa mi código» para incluir el editor',
    'Ask about Python or type “check my code” to include the editor')
   query.setAttribute('aria-label',consoleText('Pregunta al tutor','Ask the tutor'))
  }
  localizePractice()
  const panel=find('.terminal-pane'),log=find('.run-log'),entry=find('#entry'),notice=find('.verdict')
  const board=find('.workbench'),state=find('.run-state'),inputBox=find('.stdin')
  const numbers=find('.line-gutter'),runButton=find('.play-run')
  const codeMirror=globalThis.CodeMirror?.fromTextArea(editor,{
    mode:'python',lineNumbers:true,indentUnit:4,tabSize:4,indentWithTabs:false,
    inputStyle:'textarea',spellcheck:false,
    extraKeys:{
      'Ctrl-Enter':()=>runButton.click(),
      'Cmd-Enter':()=>runButton.click(),
      Tab:cm=>cm.somethingSelected()?cm.indentSelection('add'):globalThis.CodeMirror.Pass,
    },
  })
  if(codeMirror){
    numbers.hidden=true
    codeMirror.getInputField().setAttribute('aria-label','Código de Python')
    codeMirror.on('beforeChange',(cm,change)=>{
      const length=cm.getValue().length-cm.indexFromPos(change.to)+cm.indexFromPos(change.from)+change.text.join('\n').length
      if(length>8000)change.cancel()
    })
    codeMirror.on('change',cm=>{
      if(cm.getValue()===editor.value)return
      cm.save()
      editor.dispatchEvent(new Event('input',{bubbles:true}))
    })
  }
  function focusDraft(){(codeMirror??editor).focus()}
  function syncDraft(){
    if(codeMirror&&codeMirror.getValue()!==editor.value)codeMirror.setValue(editor.value)
  }
  let pending=null,objectURL,timeoutId,inputs=[],errorLine=0
  let fullMode=false,pythonWorker,pythonTimer
  function groupView(full){
    if(!full&&fullMode&&!fileOnly&&runButton.disabled)finishPython(consoleText('Ejecución detenida.','Execution stopped.'),true)
    fullMode=full
    find('.quick-tab').setAttribute('aria-pressed',String(!full))
    find('.full-tab').setAttribute('aria-pressed',String(full))
    find('.quick-view').hidden=full
    find('.full-view').hidden=!full
  }
  function reveal(){
    if(window.innerWidth<=860)panel.scrollIntoView({block:'start'})
  }
  find('.quick-tab').onclick=()=>groupView(false)
  find('.full-tab').onclick=()=>groupView(true)
  function wide(enlarge){
    board.classList.toggle('max-console',enlarge)
    if(!enlarge)codeMirror?.refresh()
    const b=find('.wide')
    b.setAttribute('aria-pressed',String(enlarge))
    b.title=enlarge?'Volver al editor':'Ampliar panel'
    b.setAttribute('aria-label',b.title)
    b.textContent=enlarge?'↙ Editor':'⛶'
    root.closest('dialog')?.scrollTo(0,0)
  }
  find('.wide').onclick=()=>wide(!board.classList.contains('max-console'))
  function updateLines(){
    const count=editor.value.split('\n').length
    numbers.textContent=Array.from({length:count},(_,i)=>i+1).join('\n')
    numbers.scrollTop=editor.scrollTop
    find('.cursor-pos').textContent=count+(count===1?consoleText(' línea',' line'):consoleText(' líneas',' lines'))
  }
  editor.onscroll=()=>numbers.scrollTop=editor.scrollTop
  function done(){
    clearTimeout(timeoutId)
    pending?.terminate()
    pending=null
    if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null}
    inputBox.hidden=true
    find('.stop-run').hidden=true
    runButton.disabled=false
  }
  function message(status,text,tone=''){
    state.textContent=status
    notice.textContent=text
    find('.quick-view').dataset.tone=tone
  }
  let latestError
  function wipe(){
    done()
    log.textContent=''
    find('.copy-out').disabled=true
    find('.copy-out').textContent=consoleText('Copiar','Copy')
    find('.locate').hidden=find('.fix-help').hidden=true
    inputs=[];errorLine=0;latestError=null
    message(consoleText('Listo','Ready'),'')
  }
  find('.clear-out').onclick=wipe
  find('.stop-run').onclick=()=>{done();message('Detenido','Puedes editar el programa y volver a probarlo.')}
  find('.copy-out').onclick=async()=>{
    try{await navigator.clipboard.writeText(log.textContent);find('.copy-out').textContent=consoleText('Copiado','Copied')}
    catch{
      const range=document.createRange()
      range.selectNodeContents(log)
      window.getSelection().removeAllRanges();window.getSelection().addRange(range)
      find('.copy-out').textContent=consoleText('Seleccionado','Selected')
    }
  }
  find('.locate').onclick=()=>{
    wide(false)
    const lines=editor.value.split('\n'),pos=Math.max(0,Math.min(lines.length-1,errorLine-1))
    const offset=lines.slice(0,pos).reduce((a,s)=>a+s.length+1,0)
    if(codeMirror){
      codeMirror.setSelection({line:pos,ch:0},{line:pos,ch:lines[pos].length})
      codeMirror.scrollIntoView({line:pos,ch:0})
      codeMirror.getWrapperElement().scrollIntoView({block:'center'})
      focusDraft()
      return
    }
    editor.focus()
    editor.setSelectionRange(offset,offset+lines[pos].length)
    editor.scrollTop=Math.max(0,(pos-1)*parseFloat(getComputedStyle(editor).lineHeight))
    editor.scrollIntoView({block:'center'})
  }
  find('.fix-help').onclick=()=>{
    const box=find('.mentor')
    box.open=true
    if(latestError){
      const {kind,line,message:detail}=latestError
      const tip=errorTips[kind]
      const source=line?editor.value.split('\n')[line-1]:''
      find('.mentor-label').textContent=kind+(line?' · Línea '+line:'')
      renderTutorAnswer(find('.mentor-output'),[detail,tip?.[1],source?'La línea señalada:\n\n```python\n'+source+'\n```':'','Corrige el código y vuelve a pulsar «Ejecutar».'].filter(Boolean).join('\n\n'))
    }else find('.ask-hint').click()
    box.scrollIntoView({block:'center'})
  }
  const errorTips={
    IndentationError:['Problema de sangría','Después de if, for, while o def, añade cuatro espacios a las líneas del bloque.'],
    NameError:['Nombre sin definir','Comprueba que asignaste el valor antes de usarlo y que el nombre coincide, incluidas las mayúsculas.'],
    SyntaxError:['Error de sintaxis','Revisa la línea indicada y la anterior. Comprueba los dos puntos, las comillas y los paréntesis.'],
    TypeError:['Tipos incompatibles','Comprueba el tipo de cada valor antes de combinarlo. Para leer un entero con input, conviértelo con int.'],
    ValueError:['Valor no válido','Comprueba el dato que estás convirtiendo. int necesita texto con un número entero.'],
    IndexError:['Posición fuera de la lista','Los índices empiezan en 0. Si la lista tiene elementos, el último índice positivo o cero es len(lista) - 1.'],
    KeyError:['Clave no encontrada','Comprueba si la clave existe en el diccionario. Si la ausencia es normal, considera usar diccionario.get(clave).'],
    ZeroDivisionError:['División entre cero','Comprueba el valor del divisor antes de hacer la división. Si puede ser cero, decide qué resultado mostrar en ese caso.']
  }
  function receive({output,error}){
    done()
    log.textContent=output
    find('.copy-out').disabled=!output
    if(error?.kind==='input'){
      if(inputs.length>=25){message('Límite','Usa Python 3 completo para más de 25 entradas.','warn');return}
      inputBox.hidden=false;find('.stop-run').hidden=false
      inputBox.querySelector('label').textContent=error.message||'Introduce un valor'
      entry.value=''
      message('Esperando datos','')
      entry.focus()
    }else if(error){
      latestError=error
      errorLine=error.line
      find('.locate').hidden=!errorLine
      find('.locate').textContent='Ir a la línea '+errorLine
      const tip=errorTips[error.kind]
      message(tip?.[0]??error.kind,[error.message,tip?.[1]].filter(Boolean).join(' '),'warn')
      find('.fix-help').textContent='Entender el error'
      find('.fix-help').hidden=!tip
      log.textContent+=(output&&!output.endsWith('\n')?'\n':'')+(errorLine?consoleText('Línea ','Line ')+errorLine+' · ':'')+error.kind
    }else if(selected()===drills.length){
      message(output?consoleText('Ejecutado','Finished'):consoleText('Sin salida','No output'),output?'':consoleText('Usa print() para mostrar un valor.','Use print() to display a value.'))
    }else{
      const target=drills[selected()][3].replace(/\n+$/,'')
      const result=output.replace(/\n+$/,'')
      if(result===target)message(consoleText('Salida correcta','Correct output'),consoleText('¡Coincide con el resultado esperado!','Matches the expected output!'),'ok')
      else if(!output)message(consoleText('Sin salida','No output'),consoleText('Usa print() para mostrar un valor.','Use print() to display a value.'))
      else{
       const a=result.split('\n'),b=target.split('\n')
       const i=b.findIndex((s,n)=>s!==a[n])
       message(consoleText('Ejecutado','Finished'),i<0?'El reto espera menos líneas de salida.':'La salida difiere del objetivo en la línea '+(i+1)+'.')
       find('.fix-help').textContent='Ver pista'
       find('.fix-help').hidden=false
      }
    }
    log.scrollTop=0
  }
  function execute(){
    done()
    message(consoleText('Ejecutando…','Running…'),'')
    find('.stop-run').hidden=false
    runButton.disabled=true
    const failed=()=>{done();message('Sin vista rápida','Usa Python 3 completo para probar el programa.','warn')}
    try{
      if(local)objectURL=URL.createObjectURL(new Blob([root.ownerDocument.querySelector('#worker-source').textContent],{type:'text/javascript'}))
      const worker=new Worker(local?objectURL:'./practica-worker.js')
      pending=worker
      worker.onmessage=e=>{if(worker===pending)receive(e.data)}
      worker.onerror=()=>{if(worker===pending)failed()}
      timeoutId=setTimeout(()=>{if(worker===pending){done();message('Detenido','Se agotó el tiempo de ejecución. Revisa los bucles.','warn')}},4500)
      worker.postMessage({source:editor.value,inputs})
    }catch{failed()}
  }
  inputBox.onsubmit=e=>{
    e.preventDefault()
    inputs.push(entry.value)
    execute()
  }
  runButton.onclick=()=>{
    if(fullMode&&!fileOnly){runFullPython();return}
    wipe()
    groupView(false)
    reveal()
    if(!editor.value.trim()){message('Sin código','Escribe una instrucción antes de ejecutar.');return}
    if(/\b(?:socket|threading|Thread|urllib\.request|urlopen)\b/.test(editor.value)){
      message('Consola completa necesaria','Este reto usa sockets, hilos o una conexión web. Pulsa «Python 3 completo» para ejecutarlo.','warn')
      return
    }
    execute()
  }


  let level=0
  const selected=()=>level===2?drills.length:Number(select.value)+level*lessons.length
  const resetTutor=setupTutor(root,lessons,selected,download,fileOnly,getProgress)
  find('.model-load').onclick=()=>find('.model-file').click()
  find('.guided').onclick=()=>{if(level!==0){level=0;loadExercise()}}
  find('.extra').onclick=()=>{if(level!==1){level=1;loadExercise()}}
  find('.free').onclick=()=>{if(level!==2){level=2;loadExercise();focusDraft()}}
  find('.check-now').onclick=()=>{
   const norm=s=>s.trim().replace(/\r\n/g,'\n')
   const actual=norm(find('#result-text').value),expected=norm(drills[selected()][3])
   const status=find('.checked-msg')
   if(!actual){status.textContent=consoleText('Introduce primero el resultado.','Enter the result first.');return}
   const ok=actual===expected
   const lines=actual.split('\n'),target=expected.split('\n')
   const n=target.findIndex((s,i)=>s!==lines[i])
   status.textContent=ok?consoleText('¡La salida coincide! Se ha comparado el texto, sin evaluar el código.','The output matches! The text was compared without running the code.'):n<0?consoleText('Sobran líneas al final del resultado.','There are extra lines at the end.'):'Revisa la línea '+(n+1)+'. '+drills[selected()][2]
  }
  find('#result-text').oninput=()=>find('.checked-msg').textContent=''
  function clear(){
   feedback.textContent='';fallback.hidden=true
  }
  function updatePracticeLanguage(index,goal,hint){
   const free=index===drills.length
   const bookPage=lessons[index%lessons.length][1]
   find('.lesson-ref').textContent=free?consoleText('Modo libre','Free practice'):
    consoleText('Reto ','Challenge ')+(index+1)+(bookPage?consoleText(' · Pág. ',' · p. ')+bookPage:
     consoleText(' · Contenido extra',' · Extra material'))
   find('.challenge').textContent=goal
   find('.hint-msg').textContent=hint
  }
  function changePracticeLanguage(){
   localizePractice()
   const index=selected()
   const free=index===drills.length
   const [,goal,hint]=free?[index,
    consoleText('Prueba tu propio programa. Usa print() para mostrar el resultado.','Try your own program. Use print() to display the result.'),'']:
    practiceDrill(index)
   updatePracticeLanguage(index,goal,hint)
   updateLines()
  }
  document.addEventListener('course-language-change',changePracticeLanguage)
  function loadExercise(){
    if(fullMode&&!fileOnly&&runButton.disabled)finishPython(consoleText('Ejecución detenida.','Execution stopped.'),true)
    const idx=selected()
    const free=idx===drills.length
    board.classList.toggle('free-mode',free)
    find('.free').setAttribute('aria-pressed',String(free))
    const [,goal,hint,result,starter,solution]=free?[drills.length,consoleText('Prueba tu propio programa. Usa print() para mostrar el resultado.','Try your own program. Use print() to display the result.'),'','',"print('Hola, Marte')",'']:practiceDrill(idx)
    find('.guided').setAttribute('aria-pressed',String(level===0))
    find('.extra').setAttribute('aria-pressed',String(level===1))
    updatePracticeLanguage(idx,goal,hint)
    find('.solution-msg').textContent=solution
    globalThis.Prism?.highlightElement(find('.solution-msg'))
    find('#result-text').value=''
    find('.checked-msg').textContent=''
    resetTutor()
    const originalLines=new Set(starter.split('\n'))
    find('.code-hint').textContent=solution.split('\n').find(line=>line.trim()&&!originalLines.has(line))||solution.split('\n')[0]
    globalThis.Prism?.highlightElement(find('.code-hint'))
    for(const step of board.querySelectorAll('.lab-help details'))step.open=false
    find('.code-step').hidden=find('.answer-step').hidden=true
    find('.goal-msg').textContent=result
    root.querySelectorAll('.exercise-pane details').forEach(d=>d.open=false)
    if(local)find('.local-id').textContent=idx+1
    editor.value=drafts.get(idx)??starter
    syncDraft()
    codeMirror?.clearHistory()
    editor.rows=Math.max(7,Math.min(12,editor.value.split('\n').length+1))
    updateLines();wipe();clear()
  }
  select.value=String(initial>=0&&initial<lessons.length?initial:0)
  function revealHint(selector){
   const step=find(selector)
   step.hidden=false
   step.open=true
   step.querySelector('summary').focus()
  }
  find('.next-hint').onclick=()=>revealHint('.code-step')
  find('.next-solution').onclick=()=>revealHint('.answer-step')
  find('.code-keys').onpointerdown=event=>{
   if(event.target.closest('button'))event.preventDefault()
  }
  find('.code-keys').onclick=event=>{
   const button=event.target.closest('button')
   if(!button)return
   const key=Number(button.dataset.key)
   const selectionStart=codeMirror?codeMirror.indexFromPos(codeMirror.getCursor('from')):editor.selectionStart
   const end=codeMirror?codeMirror.indexFromPos(codeMirror.getCursor('to')):editor.selectionEnd
   let start=selectionStart
   if(key===5){
    const spaces=editor.value.slice(0,start).match(/ {1,4}$/)
    if(spaces)start-=spaces[0].length
   }
   const insert=['    ','()', "''",':','[]',''][key]
   const pair=[1,2,4].includes(key)
   const text=pair?insert[0]+editor.value.slice(selectionStart,end)+insert[1]:insert
   if(editor.value.length-end+start+text.length>8000)return
   if(codeMirror){
    codeMirror.replaceRange(text,codeMirror.posFromIndex(start),codeMirror.posFromIndex(end),'+input')
    codeMirror.setCursor(codeMirror.posFromIndex(start+(pair&&start===end?1:text.length)))
   }else{
    editor.setRangeText(text,start,end,'end')
    if(pair&&start===end)editor.setSelectionRange(start+1,start+1)
    editor.dispatchEvent(new Event('input'))
   }
   focusDraft()
  }
  select.onchange=()=>{if(level===2)level=0;loadExercise()}
  editor.oninput=()=>{syncDraft();drafts.set(selected(),editor.value);clear();updateLines();wipe()}
  editor.onkeydown=e=>{
    if(e.isComposing)return
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();runButton.click();return}
    if(e.key==='Tab'&&!e.shiftKey&&editor.selectionStart!==editor.selectionEnd){
      e.preventDefault()
      const a=editor.value.lastIndexOf('\n',editor.selectionStart-1)+1,b=editor.selectionEnd
      const newText=editor.value.slice(a,b).replace(/^(.+)/gm,'    $1')
      if(editor.value.length+newText.length-b+a<=8000){editor.setRangeText(newText,a,b,'select');editor.oninput()}
      return
    }
    if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey){
      const line=editor.value.slice(0,editor.selectionStart).split('\n').pop()
      const spaces=line.match(/^ */)[0]+(line.trimEnd().endsWith(':')?'    ':'')
      if(spaces&&editor.value.length+spaces.length<8000){e.preventDefault();editor.setRangeText('\n'+spaces,editor.selectionStart,editor.selectionEnd,'end');editor.oninput()}
    }
  }
  find('.restore-code').onclick=()=>{drafts.delete(selected());loadExercise();focusDraft()}
  function download(text,filename){
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
    link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000)
  }
  find('.save-code').onclick=()=>download(editor.value+'\n',level===2?'Mi-programa.py':'Practica-'+String(selected()+1).padStart(2,'0')+'.py')
  find('.copy-shell').onclick=async()=>{
    if(!editor.value.trim()){feedback.textContent='Escribe algo de código antes de copiar.';return}
    groupView(true);reveal()
    const command='exec('+JSON.stringify(editor.value)+')'
    try {
      await navigator.clipboard.writeText(command)
      feedback.textContent='Copiado en una línea con exec(). Pega el comando junto a >>> y pulsa Intro.'
    } catch {
      feedback.textContent='Copia el comando seleccionado y pégalo en la consola.'
      fallback.hidden=false;fallback.value=command;fallback.focus();fallback.select()
    }
  }
  function finishPython(status,reset=false){
    clearTimeout(pythonTimer)
    if(reset){pythonWorker?.terminate();pythonWorker=null}
    if(status)find('.python-status').textContent=status
    if(!fileOnly){find('.python-stop').hidden=true;find('.python-load').hidden=true}
    runButton.disabled=false
  }
  function runFullPython(){
    const output=find('.python-output')
    output.textContent=''
    if(!editor.value.trim()){finishPython(consoleText('Escribe código antes de ejecutar.','Enter code before running.'));return}
    done()
    find('.python-status').textContent=consoleText('Preparando Python 3…','Preparing Python 3…')
    find('.python-stop').hidden=false
    find('.python-load').hidden=Boolean(pythonWorker)
    runButton.disabled=true
    reveal()
    const failed=()=>finishPython('Python 3 no se pudo cargar. En la web, guarda el motor antes de desconectarte.',true)
    try{
      pythonWorker??=new Worker('./python-worker.js')
      pythonWorker.onerror=failed
      pythonWorker.onmessage=({data})=>{
        if(data.type==='running'){
          find('.python-load').hidden=true
          clearTimeout(pythonTimer)
          find('.python-status').textContent=consoleText('Ejecutando…','Running…')
          pythonTimer=setTimeout(()=>finishPython(consoleText('Tiempo agotado. Revisa los bucles.','Time limit reached. Check the loops.'),true),10000)
        }else if(data.type==='output')output.append(data.text)
        else if(data.type==='load-error')failed()
        else finishPython(data.type==='error'?consoleText('El programa terminó con un error.','The program stopped with an error.'):consoleText('Ejecución terminada.','Execution finished.'))
      }
      pythonTimer=setTimeout(failed,60000)
      const stdin=find('#python-stdin').value
      pythonWorker.postMessage({source:editor.value,inputs:stdin?stdin.split('\n'):[]})
    }catch{failed()}
  }
  if(fileOnly)find('.download-shell').onclick=()=>download(localFile,'Consola-MrMars.py')
  else{
    find('.copy-shell').hidden=true
    find('.python-stop').onclick=()=>finishPython(consoleText('Ejecución detenida.','Execution stopped.'),true)
    const saveEngine=find('.python-offline')
    if(saveEngine)saveEngine.onclick=()=>{
      const status=find('.python-cache-status')
      const controller=navigator.serviceWorker?.controller
      if(!controller){status.textContent='Recarga el curso y vuelve a intentarlo.';return}
      const channel=new MessageChannel()
      saveEngine.disabled=true
      status.textContent='Guardando Python 3…'
      channel.port1.onmessage=({data})=>{
        saveEngine.disabled=false
        status.textContent=data.ok?'Python 3 guardado para usar sin conexión.':'No se pudo guardar Python 3. Comprueba tu conexión y el espacio disponible.'
        channel.port1.close()
      }
      controller.postMessage({type:'save-python'},[channel.port2])
    }
  }
  loadExercise()
  return ()=>{done();finishPython(null,true);resetTutor(true);document.removeEventListener('course-language-change',changePracticeLanguage);codeMirror?.toTextArea()}
}

