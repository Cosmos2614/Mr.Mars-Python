const lessonExplanations = [
 ["Python ejecuta cada línea en orden. Primero n apunta al número 4. int convierte el texto \"3\" en el entero 3, así que + ahora suma dos números.", "n = 4\ntexto = \"3\"\nprint(n + int(texto))", "7", "Si sumas un entero y una cadena directamente, Python da TypeError. Dos cadenas sí se pueden unir, pero \"4\" + \"3\" da \"43\"."],
 ["Un archivo .py guarda instrucciones que puedes volver a ejecutar. En la primera línea se asigna un valor y en la segunda print muestra ese valor. Las comillas marcan dónde empieza y termina el texto.", "saludo = \"Hola, Marte\"\nprint(saludo)", "Hola, Marte", "Si copias un ejemplo de una consola, omite el indicador >>>. Para ver un resultado en un archivo, usa print."],
 ["Piensa en repartir 17 piezas en grupos de 5. // cuenta los grupos completos y % dice cuántas piezas sobran. / da el cociente, incluida la parte decimal.", "piezas = 17\nprint(piezas // 5, piezas % 5)", "3 2", "** calcula una potencia. Usa paréntesis para indicar qué quieres calcular primero, como (2 + 3) * 4."],
 ["+ une cadenas. == pregunta si dos valores son iguales y devuelve True o False. Python considera distintas una mayúscula y su minúscula.", "nombre = \"Marte\"\nprint(\"Hola, \" + nombre)\nprint(nombre == \"marte\")", "Hola, Marte\nFalse", "and exige que se cumplan ambas condiciones. or acepta que se cumpla al menos una. not invierte un valor lógico."],
 ["Una lista guarda valores en orden. El índice 0 es la primera posición. Un corte como [1:3] empieza en 1 y termina antes de 3.", "colores = [\"rojo\", \"verde\", \"azul\"]\nprint(colores[0])\nprint(colores[1:3])", "rojo\n['verde', 'azul']", "Puedes añadir elementos con append. Una tupla mantiene sus posiciones. Para una tupla de un elemento escribe (\"rojo\",), con coma."],
 ["Un diccionario permite buscar un dato por nombre. En el ejemplo, \"agua\" identifica el número 2. get devuelve el valor indicado como alternativa cuando la clave falta.", "cajas = {\"agua\": 2}\ncajas[\"agua\"] = 3\nprint(cajas.get(\"agua\"), cajas.get(\"pan\", 0))", "3 0", "Con cajas[\"pan\"] obtendrías KeyError. Asignar a una clave que ya existe cambia su valor."],
 ["Python comprueba primero if. Si no se cumple, mira elif y luego else. Ejecuta solo el primer bloque que corresponda. En el ejemplo, 20 sí cumple >= 20.", "temperatura = 20\nif temperatura >= 20:\n    print(\"Calor\")\nelse:\n    print(\"Fresco\")", "Calor", "Pon dos puntos después de la condición y cuatro espacios delante de las instrucciones del bloque. Usa == para comparar y = para asignar."],
 ["range(3, 0, -1) empieza en 3, resta 1 en cada vuelta y se detiene antes del 0. for asigna cada número a cuenta y ejecuta el bloque.", "for cuenta in range(3, 0, -1):\n    print(cuenta)", "3\n2\n1", "while repite mientras su condición sea verdadera. Si usas un contador, actualízalo dentro del bloque. break sale del bucle y continue pasa a la siguiente vuelta."],
 ["def prepara las instrucciones. Al llamar a sumar(3), a recibe 3 y b usa su valor por defecto, 2. return entrega 5 a la línea que llamó a la función.", "def sumar(a, b=2):\n    return a + b\n\ntotal = sumar(3)\nprint(total)", "5", "print muestra un resultado. Si quieres guardarlo y seguir calculando con él, devuélvelo con return."],
 ["Una clase define qué datos y métodos tendrá cada objeto. Al crear un Rover, __init__ guarda el nombre. self se refiere al rover que está inicializándose.", "class Rover:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nuno = Rover(\"Aurora\")\ndos = Rover(\"Brisa\")\nprint(uno.nombre, dos.nombre)", "Aurora Brisa", "Cada rover tiene su propio nombre. Para llamar a un método de uno, escribe uno.metodo() y Python pasa self automáticamente."],
 ["split separa el texto y devuelve una lista. join se llama sobre el separador y reúne las partes. strip quita espacios del principio y del final.", "datos = \"  rojo,verde  \"\npartes = datos.strip().split(\",\")\nprint(\" / \".join(partes))", "rojo / verde", "Los métodos de cadenas devuelven un resultado nuevo. Guárdalo en una variable si quieres conservarlo. find devuelve -1 si no encuentra el texto."],
 ["Lee una comprensión en este orden: recorre los números, conserva solo los pares y multiplica cada uno por sí mismo. El resultado tiene un valor por cada número que pasa el filtro.", "numeros = [1, 2, 3, 4]\ncuadrados = [n * n for n in numeros if n % 2 == 0]\nprint(cuadrados)", "[4, 16]", "Si el orden te confunde, escribe primero un for con un if dentro y añade los resultados a una lista con append."],
 ["int intenta convertir el texto a un entero. Si el texto no representa un entero, aparece ValueError y Python entra en el bloque except.", "try:\n    numero = int(\"luna\")\nexcept ValueError:\n    print(\"Escribe un número entero\")", "Escribe un número entero", "Pon dentro de try la operación que puede fallar. Un IndexError tiene otra causa: es una señal de que una posición no existe."],
 ["import math trae el módulo. El punto indica que floor pertenece a math. Con from math import floor podrías llamar directamente a floor.", "import math\nprint(math.floor(3.9))", "3", "Un paquete agrupa módulos. Evita llamar math.py a tu propio archivo, porque Python podría cargar ese archivo al ejecutar import math."],
 ["with mantiene el archivo abierto durante el bloque y lo cierra al salir. En este ejemplo escribimos un texto y después leemos el mismo archivo.", "with open(\"saludo.txt\", \"w\", encoding=\"utf-8\") as archivo:\n    archivo.write(\"Hola\")\nwith open(\"saludo.txt\", \"r\", encoding=\"utf-8\") as archivo:\n    print(archivo.read())", "Hola", "El modo \"w\" reemplaza lo que hubiera en el archivo. \"a\" añade al final. input devuelve texto, así que usa int(input()) si esperas un entero."],
 ["Una expresión regular describe un patrón. En este ejemplo, \\d significa un dígito y + pide uno o más seguidos. findall devuelve todas las coincidencias.", "import re\nprint(re.findall(r\"\\d+\", \"Caja 7, caja 12\"))", "['7', '12']", "El prefijo r deja la barra invertida intacta para que re interprete el patrón. finditer devuelve coincidencias con su posición."],
 ["Para enviar un mensaje por un socket primero lo conviertes a bytes. Cuando lo recibes, lo conviertes de vuelta a texto con la misma codificación. Puedes practicar la conversión sin abrir una conexión.", "mensaje = \"Marte\"\ndatos = mensaje.encode(\"utf-8\")\nprint(datos)\nprint(datos.decode(\"utf-8\"))", "b'Marte'\nMarte", "La dirección identifica el equipo y el puerto, el servicio. recv(64) pide hasta 64 bytes. Puede devolver menos y dejar parte del mensaje para otra lectura."],
 ["Una URL tiene varias piezas. El servidor aparece en hostname, la ruta en path y lo que sigue a ? en query. Puedes analizarlas sin conectarte al sitio.", "from urllib.parse import urlparse\nurl = urlparse(\"https://example.org/mapa?nivel=2\")\nprint(url.hostname, url.path)", "example.org /mapa", "Usa urllib.parse para separar una dirección. Para abrir un recurso HTTP se usa urllib.request y hace falta conexión."],
 ["Thread recibe la función que ejecutará. start inicia un hilo y el programa puede seguir. join hace que el programa espere hasta que termine.", "from threading import Thread\n\ndef saludar():\n    print(\"Hola desde el hilo\")\n\nhilo = Thread(target=saludar)\nhilo.start()\nhilo.join()\nprint(\"Terminado\")", "Hola desde el hilo\nTerminado", "Pasa target=saludar sin paréntesis. Con target=saludar() ejecutarías la función al preparar el hilo. Prueba este ejemplo con Python 3 en tu equipo si la consola web no admite hilos."],
 ["dumps transforma un objeto de Python en texto JSON. loads interpreta ese texto y reconstruye los datos para que puedas consultarlos.", "import json\ntexto = json.dumps({\"agua\": 3})\nprint(texto)\nprint(json.loads(texto)[\"agua\"])", "{\"agua\": 3}\n3", "Usa dump y load cuando trabajes directamente con un archivo. JSON sirve para datos como listas y diccionarios, y se puede leer desde otros lenguajes."],
 ["Una consulta SELECT pide datos a una base de datos. Cada ? recibe un valor de la tupla que pasas a execute. fetchone devuelve una fila como tupla, o None si no queda ninguna.", "import sqlite3\nconexion = sqlite3.connect(\":memory:\")\nfila = conexion.execute(\"SELECT ? + ?\", (3, 4)).fetchone()\nprint(fila[0])\nconexion.close()", "7", "Para enviar un solo valor, escribe (3,) con coma. Los parámetros guardan los valores separados del texto de la consulta."],
 ["Escribe la documentación como primera instrucción de la función. Ahí puedes decir qué espera y qué devuelve. __doc__ permite leerla sin llamar a la función.", "def doble(n):\n    \"\"\"Devuelve el doble de n.\"\"\"\n    return n * 2\n\nprint(doble.__doc__)", "Devuelve el doble de n.", "Un comentario con # ayuda a quien lee el código. help(doble) muestra la documentación de la función."],
 ["Elige datos de entrada y decide primero qué resultado esperas. assert comprueba esa expectativa. Si el resultado cambia por un error, Python levanta AssertionError.", "def doble(n):\n    return n * 2\n\nassert doble(3) == 6\nassert doble(0) == 0\nprint(\"Pruebas superadas\")", "Pruebas superadas", "Prueba también casos límite, como 0 o una lista vacía. doctest comprueba ejemplos de la documentación y unittest permite agrupar pruebas."],
 ["Separa una función reutilizable del código de arranque. Cuando ejecutas el archivo directamente, __name__ vale \"__main__\" y se ejecuta el bloque final.", "def mensaje():\n    return \"Curso listo\"\n\nif __name__ == \"__main__\":\n    print(mensaje())", "Curso listo", "Si otro archivo importa el módulo, puede usar mensaje sin mostrar nada. En pyproject.toml puedes indicar el nombre del proyecto, su versión y sus dependencias."],
 ["Cada ventana toma dos lecturas seguidas. La primera toma 8 y 4. La segunda reutiliza el 4 y toma el siguiente valor, 6.", "lecturas = [8, 4, 6]\nfor i in range(len(lecturas) - 1):\n    print(sum(lecturas[i:i + 2]))", "12\n10", "Para ventanas completas de tamaño k, el último inicio válido es len(lecturas) - k. Si la lista es más corta que k, no hay ventanas completas."],
 ["Primero limpia cada etiqueta con strip y lower. Luego consulta cuántas veces apareció. Si aún no existe, get devuelve 0 y puedes sumar 1.", "conteo = {}\nfor etiqueta in [\" Agua \", \"sal\", \"agua\"]:\n    clave = etiqueta.strip().lower()\n    conteo[clave] = conteo.get(clave, 0) + 1\nprint(conteo)", "{'agua': 2, 'sal': 1}", "Si asignas 1 en cada vuelta, pierdes lo que ya contaste. Comprueba que la suma de las frecuencias coincida con el total de etiquetas procesadas."],
 ["Haz dos comprobaciones. int decide si el texto representa un entero. Si puede convertirlo, la comparación comprueba si el valor entra en el intervalo.", "for dato in [\"0\", \"ruido\", \"120\"]:\n    try:\n        valor = int(dato)\n    except ValueError:\n        continue\n    if 0 <= valor <= 100:\n        print(valor)", "0", "El cero es válido aquí. En un programa que recibe datos de varios tipos, int(None) da TypeError. Cuenta los descartes si necesitas detectar pérdidas."],
 ["En mapa[f][c] eliges primero la fila y luego la columna. Para sumar la segunda columna, deja fijo el índice 1 y recorre todas las filas.", "mapa = [[1, 2, 3], [4, 5, 6]]\nprint(mapa[1][0])\nprint(sum(fila[1] for fila in mapa))", "4\n7", "Este mapa tiene dos filas y tres columnas. Antes de recorrer columnas, comprueba que las filas tengan la longitud que esperas."],
 ["actual cuenta la racha que termina en la lectura presente. Si la señal cae bajo el umbral, actual vuelve a 0 y record conserva el mejor valor visto.", "actual = record = 0\nfor nivel in [7, 3, 8, 9]:\n    actual = actual + 1 if nivel >= 7 else 0\n    record = max(record, actual)\nprint(record)", "2", "Actualiza el récord en cada paso. Si solo lo comparas cuando falla la señal, podrías perder la racha del final."],
 ["El saldo cuenta cuántas aperturas quedan pendientes. Un cierre con saldo negativo falla de inmediato, incluso si al terminar el texto el saldo volvería a cero.", "def valido(texto):\n    saldo = 0\n    for signo in texto:\n        saldo += 1 if signo == \"(\" else -1\n        if saldo < 0:\n            return False\n    return saldo == 0\n\nprint(valido(\"(())\"), valido(\")(\"))", "True False", "Este ejemplo recibe solo paréntesis. Si también aceptas corchetes, usa una pila para recordar qué símbolo debe cerrarse primero."],
 ["Compara el objetivo con el centro de una lista ordenada. Si el centro es menor, descarta el centro y todo lo que queda a su izquierda. Si es mayor, descarta el centro y su derecha.", "def buscar(datos, objetivo):\n    bajo, alto = 0, len(datos) - 1\n    while bajo <= alto:\n        medio = (bajo + alto) // 2\n        if datos[medio] == objetivo:\n            return medio\n        if datos[medio] < objetivo:\n            bajo = medio + 1\n        else:\n            alto = medio - 1\n    return -1\n\nprint(buscar([2, 5, 9, 14], 9))", "2", "Los límites incluyen sus posiciones. Usa medio + 1 o medio - 1 para sacar del intervalo el centro que acabas de comprobar."],
 ["En cada casilla compara los dos lugares desde los que puedes llegar. Elige el que ya tenga menor coste y suma la energía de la casilla actual. Así puedes calcular el resultado de izquierda a derecha.", "coste = [0, 5, 2, 4]\ndp = [0, coste[1]]\nfor i in range(2, len(coste)):\n    dp.append(coste[i] + min(dp[i - 1], dp[i - 2]))\nprint(dp)", "[0, 5, 2, 6]", "Empiezas gratis en 0. Llegar a 1 cuesta 5, y puedes saltar de 0 a 2 por 2. Para llegar a 3, la mejor ruta pasa por 2 y cuesta 2 + 4."]
]

// One guide per lesson. The experiment is optional and does not change quiz progress.
const lessonPracticeGuides=[
 {
  es:['Distinguir texto y números','Sigue el valor en cada paso: n vale 4, int(texto) produce 3 y la suma produce 7. Las comillas del código indican que texto empieza como cadena.','Cambia texto a "12". ¿Qué imprime?','16. int convierte "12" al número 12 antes de sumarlo a 4.'],
  en:['Tell strings and numbers apart','Track the values: n is 4, int(texto) produces 3, and the sum is 7. The quotes show that texto starts out as a string.','Change texto to "12". What prints?','16. int converts "12" to the number 12 before adding it to 4.'],
 },
 {
  es:['Escribir y ejecutar un primer programa','La primera línea guarda el saludo con el nombre saludo. En la segunda, print busca el valor de ese nombre y lo muestra.','Añade print("saludo") al final. ¿Se repite el mensaje?','Aparece una segunda línea con la palabra saludo. Las comillas hacen que print reciba texto literal.'],
  en:['Write and run a first program','The first line associates the greeting with the name saludo. On the second line, print looks up that name and displays its value.','Add print("saludo") at the end. Does it repeat the message?','A second line shows the word saludo. The quotes pass literal text to print.'],
 },
 {
  es:['Calcular cociente y resto','Tres grupos de cinco usan 15 piezas. De las 17 iniciales sobran 2. Puedes comprobarlo con 17 = 3 × 5 + 2.','Cambia piezas a 20. ¿Qué muestran // y %?','3 cambia a 4 y 2 cambia a 0. La salida completa es 4 0.'],
  en:['Find a quotient and remainder','Three groups of five use 15 pieces. That leaves 2 out of the original 17. Check it with 17 = 3 × 5 + 2.','Change piezas to 20. What do // and % show?','The complete output is 4 0. There are four full groups and no remainder.'],
 },
 {
  es:['Unir texto y comparar cadenas','La primera impresión une el saludo y el nombre. La segunda compara letra a letra. La M de "Marte" difiere de la m de "marte".','Usa nombre.lower() == "marte". ¿Qué cambia?','La segunda línea muestra True porque lower() produce una copia en minúsculas.'],
  en:['Join and compare strings','The first print joins the greeting and name. The second compares the letters. The M in "Marte" differs from the m in "marte".','Try nombre.lower() == "marte". What changes?','The second line prints True because lower() returns a lowercase copy.'],
 },
 {
  es:['Leer elementos y cortes','Los índices son 0, 1 y 2. El corte [1:3] visita 1 y 2. El límite derecho marca el primer índice que se omite.','Cambia el corte a [0:2]. ¿Qué colores devuelve?',"Devuelve ['rojo', 'verde']. Toma los índices 0 y 1."],
  en:['Read items and slices','The indexes are 0, 1 and 2. The slice [1:3] visits 1 and 2. The right boundary is the first index left out.','Change the slice to [0:2]. Which colors does it return?',"It returns ['rojo', 'verde'], the items at indexes 0 and 1."],
 },
 {
  es:['Consultar y actualizar valores por clave','El valor de "agua" pasa de 2 a 3. No hay una entrada para "pan", así que get usa el valor alternativo 0.','Antes de print, añade cajas["pan"] = 4. ¿Qué sale?','3 4. get encuentra las dos claves y ya no necesita devolver 0.'],
  en:['Look up and update values by key','The value of "agua" goes from 2 to 3. There is no "pan" entry, so get returns the fallback 0.','Add cajas["pan"] = 4 before print. What is the output?','3 4. get finds both keys and does not need the fallback.'],
 },
 {
  es:['Elegir un bloque con if y else','Compara 20 con el umbral. Como >= incluye la igualdad, se ejecuta la línea sangrada debajo de if y se salta else.','Cambia temperatura a 19. ¿Qué rama se ejecuta?','La de else, que imprime Fresco. La condición 19 >= 20 es falsa.'],
  en:['Choose a block with if and else','Compare 20 with the threshold. Since >= includes equality, the indented if line runs and the else block is skipped.','Change temperatura to 19. Which branch runs?','The else branch prints Fresco because 19 >= 20 is false.'],
 },
 {
  es:['Predecir las vueltas de un bucle','Empieza en 3. El paso −1 baja a 2 y después a 1. La siguiente vuelta llegaría al límite 0, así que se detiene antes.','Cambia range(3, 0, -1) a range(4, 0, -2). ¿Qué valores imprime?','4 y 2, en líneas separadas. El paso resta dos en cada vuelta.'],
  en:['Predict the iterations of a loop','Start at 3. The step −1 gives 2 and then 1. The next value would hit the boundary 0, so the loop stops before it.','Change range(3, 0, -1) to range(4, 0, -2). Which values print?','4 and 2 on separate lines. The step subtracts two each time.'],
 },
 {
  es:['Usar parámetros y devolver un resultado','sumar(3) pasa 3 a a. Como la llamada deja b sin indicar, b toma el valor por defecto 2. return entrega 5 a total.','Cambia la llamada a sumar(3, 4). ¿Qué valor queda en total?','7. El segundo argumento reemplaza el valor por defecto de b.'],
  en:['Pass arguments and return a result','sumar(3) passes 3 to a. With no second argument, b uses its default value of 2. return hands 5 back to total.','Change the call to sumar(3, 4). What does total hold?','7. The second argument replaces the default for b.'],
 },
 {
  es:['Crear objetos con datos independientes','Cada llamada a Rover crea un objeto nuevo. __init__ escribe el nombre en el objeto al que apunta self en esa llamada.','Antes de print, prueba uno.nombre = "Sol". ¿Qué pasa con dos.nombre?','Sigue siendo Brisa. Solo cambiaste el nombre del primer rover.'],
  en:['Create objects with separate data','Each call to Rover creates a new object. __init__ sets the name on the object self refers to in that call.','Add uno.nombre = "Sol" before print. What happens to dos.nombre?','It stays Brisa. You changed only the first rover.'],
 },
 {
  es:['Limpiar, dividir y unir texto','strip quita espacios en los extremos. split separa por comas. join coloca el texto " / " entre los dos elementos que quedan.','Usa "-".join(partes). ¿Qué cambia?','La salida pasa a rojo-verde. Solo cambia el separador.'],
  en:['Clean, split and join strings','strip removes whitespace from the ends. split separates at commas. join places " / " between the two remaining items.','Use "-".join(partes). What changes?','The output becomes rojo-verde. Only the separator changes.'],
 },
 {
  es:['Filtrar y transformar en una comprensión','Mira primero for n in numeros. El filtro conserva 2 y 4. Aplica n * n a esos dos valores para formar la nueva lista.','Cambia el filtro a n % 2 == 1. ¿Qué lista resulta?','[1, 9]. Conservas 1 y 3 y calculas sus cuadrados.'],
  en:['Filter and transform with a comprehension','Start with for n in numeros. The filter keeps 2 and 4. Apply n * n to those two values to build the new list.','Change the filter to n % 2 == 1. What is the resulting list?','[1, 9]. The filter keeps 1 and 3, then the expression squares them.'],
 },
 {
  es:['Capturar un error de conversión','int("luna") falla antes de asignar valor a numero. Python busca un except que coincida con ValueError y ejecuta la instrucción de ese bloque.','Cambia "luna" por "12". ¿Aparece el mensaje?','No. La conversión funciona y Python salta el except. Para ver 12 tendrías que imprimir numero.'],
  en:['Catch a conversion error','int("luna") fails before assigning anything to numero. Python finds the except block that matches ValueError and runs its instruction.','Change "luna" to "12". Does the message appear?','No. The conversion succeeds and Python skips except. Print numero if you want to see 12.'],
 },
 {
  es:['Importar y llamar a una función','import pone math a tu alcance. El punto busca floor dentro de math. floor toma 3.9 y devuelve el entero inferior, 3.','Prueba math.floor(-3.2). ¿Devuelve -3 o -4?','-4. Redondear hacia abajo significa acercarse a menos infinito.'],
  en:['Import and call a function','import makes math available. The dot looks up floor in math. floor takes 3.9 and returns the lower integer, 3.','Try math.floor(-3.2). Does it return -3 or -4?','-4. Rounding down means moving toward negative infinity.'],
 },
 {
  es:['Abrir, escribir y leer un archivo','El primer with abre el archivo y escribe Hola. Al salir del bloque queda cerrado. El segundo with lo abre de nuevo para leer el texto desde el principio.','En el primer bloque, sustituye "Hola" por "Marte". ¿Qué se lee?','Marte. El modo "w" reemplaza lo que contenía saludo.txt. Prueba solo con ese archivo de ejemplo.'],
  en:['Open, write and read a file','The first with opens the file and writes Hola. It closes when the block ends. The second with opens it again to read from the beginning.','Replace "Hola" with "Marte" in the first block. What gets read?','Marte. Mode "w" replaces the contents of saludo.txt. Try it only with this example file.'],
 },
 {
  es:['Encontrar dígitos con un patrón','En el texto hay un grupo de un dígito y otro de dos. El + permite que 12 se capture como una sola coincidencia.','Quita el + del patrón. ¿Qué lista devuelve findall?',"['7', '1', '2']. Ahora cada coincidencia puede tener un único dígito."],
  en:['Find digits with a pattern','The text contains one group of one digit and another of two digits. The + lets the pattern match 12 as a single piece.','Remove + from the pattern. What does findall return?',"['7', '1', '2']. Each match now contains just one digit."],
 },
 {
  es:['Convertir texto en bytes y recuperarlo','encode crea un objeto bytes. Por eso Python presenta la primera salida con el prefijo b. decode interpreta esos bytes y vuelve a formar la cadena.','Cambia el mensaje a "Sol". ¿Qué representa cada línea?',"La primera muestra b'Sol', que son los bytes. La segunda muestra Sol, el texto recuperado."],
  en:['Encode text as bytes and decode it','encode creates a bytes object. That is why the first output has a b prefix. decode interprets those bytes and reconstructs the string.','Change the message to "Sol". What does each line represent?', "The first shows b'Sol', the bytes. The second shows Sol, the decoded text."],
 },
 {
  es:['Separar los componentes de una URL','urlparse analiza el texto de la dirección. hostname devuelve el nombre del servidor y path conserva la ruta, incluida la barra inicial.','Añade print(url.query). ¿Qué parte del ejemplo muestra?','nivel=2. query es el texto después del signo de interrogación, sin incluir ese signo.'],
  en:['Split a URL into its components','urlparse analyzes the address string. hostname returns the server name and path includes the leading slash.','Add print(url.query). Which part of the example appears?','nivel=2. query holds the text after the question mark, without the mark itself.'],
 },
 {
  es:['Iniciar un hilo y esperar a que termine','Thread recibe la función saludar. start empieza su ejecución y join bloquea el hilo principal hasta que saludar termina.','Imagina que quitas hilo.join(). ¿Qué orden queda garantizado?','El programa ya no espera a saludar antes de llegar al print final. El orden de esas dos impresiones puede variar.'],
  en:['Start a thread and wait for it','Thread receives the saludar function. start begins executing it, and join blocks the main thread until saludar finishes.','Imagine leaving out hilo.join(). Which output order is guaranteed?','The main thread no longer waits for saludar before the final print. The two messages may appear in either order.'],
 },
 {
  es:['Pasar de un diccionario a JSON y volver','dumps convierte el diccionario en una cadena con formato JSON. loads analiza esa cadena y reconstruye un diccionario que puedes consultar con la clave "agua".','Cambia el valor 3 por 8 en el diccionario inicial. ¿Qué muestra el último print?','8. El valor se conserva en el viaje de diccionario a texto y vuelta.'],
  en:['Convert a dictionary to JSON and back','dumps turns the dictionary into a JSON string. loads parses that string into a dictionary you can look up with the key "agua".','Change 3 to 8 in the initial dictionary. What does the last print show?','8. The value survives the round trip from dictionary to text and back.'],
 },
 {
  es:['Pasar parámetros a SQLite y leer una fila','El primer ? recibe 3 y el segundo recibe 4. SQLite suma los valores y fetchone devuelve una fila con una columna, la tupla (7,).','Cambia los parámetros a (10, 5). ¿Qué contiene fila[0]?','15. Es la primera y única columna de la fila.'],
  en:['Bind SQLite parameters and read a row','The first ? gets 3 and the second gets 4. SQLite adds them, and fetchone returns a one-column row, the tuple (7,).','Change the parameters to (10, 5). What does fila[0] contain?','15. It is the first and only column in the row.'],
 },
 {
  es:['Describir lo que hace una función','La primera cadena dentro de doble es su docstring. Python la guarda en __doc__ para que puedas consultarla sin pasar valores a la función.','¿Qué muestra print(doble(3)) en vez de print(doble.__doc__)?','6. Ahora sí llamas a la función con 3 y muestras el resultado.'],
  en:['Describe what a function does','The first string in doble is its docstring. Python stores it in __doc__ so you can read it without passing inputs to the function.','What does print(doble(3)) show in place of print(doble.__doc__)?','6. This time you call the function with 3 and display its result.'],
 },
 {
  es:['Comprobar el resultado con una prueba','Cada assert compara lo que devuelve doble con lo que debería devolver. Solo se imprime el mensaje final si pasan las dos pruebas.','Cambia la primera prueba a assert doble(3) == 7. ¿Qué ocurre?','Python levanta AssertionError porque 6 no es igual a 7. El mensaje final no llega a imprimirse.'],
  en:['Check a result with a test','Each assert compares the actual result from doble with an expected value. The final message prints only if both assertions pass.','Change the first test to assert doble(3) == 7. What happens?','Python raises AssertionError because 6 is not equal to 7. The final message never prints.'],
 },
 {
  es:['Separar las funciones del arranque','def deja preparada la función mensaje. La comprobación de __name__ decide si se ejecuta automáticamente el print del final.','Guarda el código como ejemplo.py e impórtalo desde otro archivo. ¿Se imprime Curso listo?','No se imprime al importar. Puedes ejecutarlo con print(ejemplo.mensaje()).'],
  en:['Separate reusable functions from startup','def defines mensaje. The __name__ guard decides whether the print at the end runs automatically.','Save it as ejemplo.py and import it from another file. Does Curso listo print?','It does not print on import. You can run print(ejemplo.mensaje()) yourself.'],
 },
 {
  es:['Recorrer parejas de lecturas consecutivas','El primer corte toma [8, 4] y suma 12. El segundo toma [4, 6] y suma 10. Ambas ventanas comparten la lectura 4.','Añade 2 al final de lecturas. ¿Qué suma aparece al final?','8. La nueva ventana es [6, 2]. Las sumas anteriores se conservan.'],
  en:['Walk through adjacent readings','The first slice takes [8, 4] and sums to 12. The second takes [4, 6] and sums to 10. The windows share the reading 4.','Add 2 to the end of lecturas. What sum appears last?','8. The new window is [6, 2]. The previous sums stay the same.'],
 },
 {
  es:['Contar etiquetas en un diccionario','La primera etiqueta se limpia a "agua" y empieza en 1. Al llegar al último "agua", get devuelve 1 y el contador pasa a 2.','Añade " SAL " a la lista. ¿Qué cuenta tendrá sal?','2. strip y lower hacen que ambas variantes de la etiqueta usen la misma clave.'],
  en:['Count labels in a dictionary','The first label is normalized to "agua" and gets count 1. On the last "agua", get returns 1 and the count rises to 2.','Add " SAL " to the list. What count does sal get?','2. strip and lower make both spellings share a key.'],
 },
 {
  es:['Separar datos ilegibles de valores fuera de rango','"ruido" falla en int y continue salta a la vuelta siguiente. "120" se convierte bien, pero falla la comprobación del rango.','Añade "100" y "101". ¿Cuál se imprime?','100 se imprime porque el límite está incluido. 101 queda fuera.'],
  en:['Separate invalid text from out-of-range values','"ruido" fails at int, and continue starts the next iteration. "120" converts successfully but fails the range check.','Add "100" and "101". Which one prints?','100 prints because the upper limit is inclusive. 101 is out of range.'],
 },
 {
  es:['Localizar una celda y sumar una columna','mapa[1][0] toma la primera columna de la segunda fila. Después, fila[1] mantiene fija la segunda columna y suma 2 + 5.','Cambia fila[1] a fila[2] dentro de sum. ¿Qué devuelve?','9. La tercera columna contiene 3 y 6.'],
  en:['Locate a cell and sum a column','mapa[1][0] takes the first column of the second row. Then fila[1] fixes the second column and adds 2 + 5.','Change fila[1] to fila[2] inside sum. What does it return?','9. The third column contains 3 and 6.'],
 },
 {
  es:['Guardar la racha actual y la mejor','actual toma los valores 1, 0, 1 y 2. record nunca disminuye. Al final conserva la longitud máxima, 2.','Cambia 3 por 7 en la lista. ¿Cuál es la racha más larga?','4. Las cuatro lecturas cumplen el umbral.'],
  en:['Keep the current streak and the record','actual takes the values 1, 0, 1 and 2. record never decreases. It finishes at the longest length, 2.','Replace 3 with 7 in the list. What is the longest streak?','4. All four readings meet the threshold.'],
 },
 {
  es:['Detectar cierres sin apertura','Con (()), el saldo pasa por 1, 2, 1 y 0. Con )(, el primer cierre lleva el saldo a −1 y el programa devuelve False en ese momento.','¿Qué devuelve valido("(()")?','False. El saldo acaba en 1, así que todavía queda una apertura sin cerrar.'],
  en:['Detect a closing parenthesis with no opener','For (()), the balance goes through 1, 2, 1 and 0. For )(, the first closing mark drops it to −1 and the function returns False immediately.','What does valido("(()") return?','False. The balance ends at 1, leaving one opening parenthesis unmatched.'],
 },
 {
  es:['Reducir el intervalo en la búsqueda binaria','Con la lista de ejemplo, el primer centro es el índice 1 y su valor es 5. Como buscas 9, bajas el límite izquierdo a 2 y encuentras 9 en la vuelta siguiente.','Busca 6 en la misma lista. ¿Qué índice devuelve?','−1. Después de descartar 5 y 9, el límite inferior supera al superior y no quedan candidatos.'],
  en:['Narrow the interval in binary search','The first midpoint is at index 1 and holds 5. Looking for 9 moves the lower bound to 2. The next comparison finds 9.','Look for 6 in the same list. Which index is returned?','−1. After discarding 5 and 9, the lower bound passes the upper bound and no candidates remain.'],
 },
 {
  es:['Calcular la ruta de menor coste','En la casilla 2, saltar desde 0 cuesta 2. En la casilla 3 puedes llegar desde 1 con coste previo 5 o desde 2 con coste previo 2. Elige 2 y suma 4.','Si el coste de la última casilla baja de 4 a 1, ¿qué cuesta llegar a ella?','3. La mejor ruta sigue pasando por la casilla 2, con coste previo 2, y añade 1 al llegar.'],
  en:['Compute the minimum-cost route','Jumping from 0 to space 2 costs 2. On space 3, the previous cost is 5 from space 1 or 2 from space 2. Take 2 and add 4.','If the last space costs 1 instead of 4, what does it cost to reach it?','3. The cheapest route still comes through space 2 at cost 2 and adds 1 on arrival.'],
 },
]
