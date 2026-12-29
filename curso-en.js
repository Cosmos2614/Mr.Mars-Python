'use strict'

// Entries follow the original lesson and question indexes. Code and answer keys are shared.
const englishLessons=[
 ['What is Python?', 'The interpreter runs instructions in order. A variable is a name you can associate with a value. Some operations require converting values to another type.'],
 ['Your first program', 'Try an instruction in the console or save a program as a .py file. In Python 3, print is a function and takes parentheses.'],
 ['Numbers and operations', 'Assign a number with = and reuse it by name. In Python 3, / divides normally and // rounds the quotient down.'],
 ['Strings and Boolean values', 'A string represents text. A comparison produces True or False. Python distinguishes uppercase and lowercase letters.'],
 ['Lists and tuples', 'You can change a list. A tuple does not let you reassign its items. Both start counting at index zero.'],
 ['Dictionaries', 'A dictionary associates keys with values. Use square brackets for a known key or get to supply a fallback.'],
 ['Conditions with if', 'A condition determines which block runs. Add a colon and indent the instructions in the block by four spaces.'],
 ['Loops and countdowns', 'A for loop iterates over a sequence. range(start, stop, step) starts at start and stops before stop. Use a negative step to count down.'],
 ['Functions and parameters', 'Define a function with def to reuse a calculation. Parameters receive inputs and return hands back the result.'],
 ['Classes and objects', 'A class defines how to create objects. __init__ sets the initial state, and self refers to the current object.'],
 ['String methods', 'A method is a function attached to an object. For strings, strip removes whitespace from the ends and upper makes an uppercase copy.'],
 ['List comprehensions', 'A list comprehension can filter and transform data. Follow the for clause, then the if filter, then the expression on the left.'],
 ['Handling exceptions', 'If an operation fails inside try, Python looks for an except clause that matches the error type. Catch errors you know how to handle.'],
 ['Modules and packages', 'A module groups reusable code. With import, you can access functions using the module name followed by a dot. A package groups related modules.'],
 ['Input and files', 'In Python 3, input returns text and replaces raw_input. Convert the text before doing arithmetic. Use with to close a file after reading it.'],
 ['Regular expressions', 'The re module searches for patterns. In a raw string with an r prefix, the pattern \\d matches a digit and + matches one or more occurrences.'],
 ['Messages and sockets', 'A socket lets two programs exchange data. In Python 3, encode turns text into bytes and decode converts it back using the same encoding.'],
 ['Web addresses', 'The book uses urllib2. In Python 3, urllib.request opens resources and urllib.parse breaks down an address. The path attribute identifies the path within the site.'],
 ['Working with threads', 'One thread can work while another waits. start launches the task, and join waits for it to finish before proceeding.'],
 ['JSON serialization', 'Serialization converts data into a format you can save or send. Use JSON for simple data. Avoid opening pickle files from unknown sources.'],
 ['Databases', 'SQLite lets you query data with SQL. Question marks reserve places for values that you pass separately.'],
 ['Documenting functions', 'A string at the start of a function serves as its documentation. Read it through __doc__ without running the function.'],
 ['Automated testing', 'A test compares the actual result with the expected one. doctest checks documentation examples, and unittest organizes tests into classes.'],
 ['Sharing your program', 'Separate the program logic from its entry point so you can reuse it. Modern packages store configuration in pyproject.toml. The book describes earlier tools.'],
 ['Telemetry windows', 'A window holds consecutive readings. Sum adjacent pairs to smooth sensor noise. The windows overlap. For n readings and a window of width k, there are n − k + 1 complete windows when n ≥ k.'],
 ['Counting inventory items', 'A dictionary counts occurrences without a separate variable for each material. Normalize labels before using them as keys. get(key, 0) lets you add one on the first occurrence.'],
 ['Debugging corrupt readings', 'A packet can contain invalid text or an impossible number. Separate conversion with int from the range check. Catch ValueError close to the conversion and count discarded packets.'],
 ['Energy maps', 'Represent the terrain as a list of rows. In mapa[f][c], choose the row first and then the column. To sum a column, keep its index fixed while visiting every row. The dimensions can differ.'],
 ['Signal streaks', 'Compute the longest streak in one pass. The current streak ends at the newest reading, while the record stores the best length so far. Update it even on the last iteration.'],
 ['Validating parentheses', 'Add one for ( and subtract one for ). A negative balance anywhere makes the text invalid, even if it later returns to zero. At the end, check for unmatched opening parentheses.'],
 ['Binary search', 'Search a list sorted in ascending order. The lower and upper indexes both belong to the search interval. Compare the middle item and discard the half that cannot contain the target, including the middle item itself. Return −1 if the interval is empty.'],
 ['Final project · Minimum-cost route', 'The rover moves one or two spaces and pays for each space it lands on. Start at space 0 for free. Store the cheapest cost of reaching i in dp[i]. Starting at i = 2, add the current cost to the smaller of the two previous costs.'],
]

const englishWalkthroughs=[
 ['Python runs one line at a time. First n refers to the number 4. int converts the string "3" to the integer 3, so + can add the two numbers.', 'Adding an integer to a string raises TypeError. Two strings do join, but "4" + "3" produces "43".'],
 ['A .py file stores instructions you can run again. The first line assigns a value and the second displays it with print. The quotes mark the beginning and end of the string.', 'Leave out the >>> prompt when copying code from an interactive console. Use print to display a result from a file.'],
 ['Imagine distributing 17 pieces in groups of 5. // counts the complete groups and % tells you what is left. / gives the quotient, including the fractional part.', '** raises a number to a power. Use parentheses to choose what happens first, as in (2 + 3) * 4.'],
 ['+ joins strings. == checks whether two values are equal and returns True or False. Uppercase and lowercase letters are distinct.', 'and requires both conditions to be true. or requires at least one. not flips a Boolean value.'],
]

const englishQuestions=[
 [
  ['The interpreter','What does the interpreter do when you run a program?',['Chooses the variable names','Reads and runs the instructions','Converts all text to uppercase'],'The interpreter processes the program instructions. The console lets you try them one at a time.'],
  ['Dynamic typing',"After carga = 8 and then carga = 'alta', what does carga refer to?",['The number 8','A list with both values',"The string 'alta'"],'The second assignment binds carga to a new value, this time a string.'],
  ['Type conversion',"How can you add the string '9' and the number 8 to get 17?",["'9' + 8","'9' + '8'","int('9') + 8"],"int converts the string to an integer. Adding two strings would join them into '98'."],
  ['Python 3 practice','Which message appears first?',['Despegue','Base lista','print'],'The first print() displays Base lista. The second displays Despegue on the next line.'],
  ['Types at runtime',"After x = 5 and x = '5', what does type(x).__name__ return?",['str','int','float'],'The second assignment binds x to a string, even though its content is a digit.'],
  ['Joining strings',"What does '2' + '3' return?",['5',"'5'","'23'"],'The + operator joins the strings. Convert their values before adding them as numbers.'],
  ['Portability','What usually helps a Python program run on different systems?',['Using libraries available on all of them','Using hard-coded Windows paths','Changing the extension to .exe'],'The Python interpreter and libraries must be available on the target system.'],
  ['Diagnosing an error',"Adding 2 + '3' raises TypeError. Which change produces a numerical total?",["str(2) + '3'","2 + int('3')","2 + '3'"],"int('3') turns the string into the integer 3, so the sum is 5. str(2) would give you the string '23'.",'Check the type of each value. The second number is in quotes.'],
 ],
 [
  ['Console and files','Where can you try an instruction and see the result as soon as you press Enter?',['An interactive session','A comment','A file name'],'In an interactive session, the interpreter waits for an instruction and shows the result before continuing.'],
  ['Saving a program','Which file name identifies Python source code?',['despegue.pdf','despegue.jpg','despegue.py'],'The .py extension identifies a source file you can edit and run again.'],
  ['From the book to Python 3','The book uses print "Hola Mundo". How would you write it in Python 3?',['print("Hola Mundo")','print "Hola Mundo"','print(Hola Mundo)'],'In Python 3, print is a function. Parentheses make the call and quotes enclose the message.'],
  ['Python 3 practice','What appears on the screen?',['Hola, destino','Hola,Marte','Hola, Marte'],'print separates its arguments with a space. The second argument is the value of destino.'],
  ['Trying an expression','What does the interactive interpreter show when you type 6 * 7 and press Enter?',['6 * 7','Nothing','42'],'An interactive console shows the result of the expression.'],
  ['Console and script','A file contains only 6 * 7. What will you see when you run it as a program?',['42','Nothing','A syntax error'],'In a script, you need print(6 * 7) to display the result.'],
  ['The prompt',"When copying >>> print('Hola') from an interactive session, what goes in your file?",["print('Hola')","Hola",">>> print('Hola')"],'The three signs are the prompt indicating the console is waiting for input. Leave them out of the program.'],
  ['Execution order',"A beacon runs print('Base', end=' ') and then print('lista'). How does the message appear?",['Base lista on one line','Baselista on one line','Base and lista on separate lines'],"end=' ' puts a space after the first print. The second prints lista and adds a newline.",'Look at what the first print writes after Base.'],
 ],
 [
  ['Integers','Which value is an integer in Python?',['12.0','12',"'12'"],"12 is an int. The decimal point makes 12.0 a float; the quotes make '12' a string."],
  ['Powers','If you double the capacity three times, what does 2 ** 3 calculate?',['6','8','9'],'The ** operator raises the base to the exponent. Here it multiplies 2 by 2 by 2.'],
  ['Remainders','You divide 17 samples equally among 5 boxes. Which expression gives the leftovers?',['17 % 5','17 // 5','17 / 5'],'The % operator returns the remainder. Two samples remain after putting three into each box.'],
  ['Python 3 practice','How many full boxes can you fill?',['3','3.4','2'],'There are three complete groups of five. The remainder, 17 % 5, is 2.'],
  ['Floor division','What is 23 // 6 in Python 3?',['3','3.83','5'],'There are three complete groups of six. Five units remain.'],
  ['Operator precedence','What does 2 + 3 * 4 evaluate to?',['24','20','14'],'Python multiplies before it adds.'],
  ['Division in Python 3','What does 7 / 2 return in Python 3?',['3.5','3','1'],'In Python 3, / performs true division. Use // for floor division.'],
  ['Checking parity','You want to pack 17 samples in pairs. Which expression checks whether there are no leftovers?',['n // 2 == 0','n % 2 == 1','n % 2 == 0'],'The remainder of 17 divided by 2 is 1. If it were 0, every sample would have a partner.','Use % for the remainder and n for the total.'],
 ],
 [
  ['Concatenation',"What does 'Base' + '1' produce?",["'Base 1'","'Base1'",'A numerical sum'],'The + operator joins strings without adding spaces. Both operands are in quotes.'],
  ['Repetition',"What is the value of 'SOS' * 2?",["'SOS2'","'SOSSOS'","'SOS SOS'"],'Multiplying a string by an integer repeats its exact contents, including any spaces.'],
  ['Boolean logic','If hay_agua is True and hay_luz is False, what is hay_agua and hay_luz?',['False','True','None'],'Both Boolean operands must be true for and to return True.'],
  ['Python 3 practice','What does the comparison display?',['True','False','Marte'],"The initial M is different. You can compare clave.lower() with 'marte' to ignore case."],
  ['Newlines','In a normal string, which sequence starts a new line?',['\\n','\\t','/n'],'A backslash introduces an escape sequence. The letter n stands for newline.'],
  ['Empty strings',"What does 'Sol' * 0 produce?",['An empty string',"'Sol0'",'The number 0'],'Repeating a string zero times produces a string of length zero.'],
  ['Logical alternatives','What does False or True return?',['True','None','False'],'With two Booleans, or returns True when at least one is true.'],
  ['Negation','The sensor is active when temperatura > 20. If temperatura is 22, what does not (temperatura > 20) return?',['True','False','22'],'22 > 20 returns True. not reverses the Boolean and returns False.','Evaluate the comparison inside the parentheses first.'],
 ],
]

const englishWrittenPrompts=[
 {5:'Write the string produced by adding "2" and "3".'},
 {7:'What text appears when you run print("Base", end=" ") followed by print("lista")?'},
]
