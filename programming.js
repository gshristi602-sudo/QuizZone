export const programmingQuestions = [

{
id:1,
question:"What does JVM stand for?",
options:[
"Java Virtual Machine",
"Java Variable Method",
"Java Visual Model",
"Java Vendor Machine"
],
answer:0,
explanation:"JVM stands for Java Virtual Machine."
},

{
id:2,
question:"Which language is used for styling web pages?",
options:[
"HTML",
"CSS",
"Java",
"Python"
],
answer:1,
explanation:"CSS is used to style web pages."
},

{
id:3,
question:"Which HTML tag is used to create a hyperlink?",
options:[
"<a>",
"<link>",
"<href>",
"<url>"
],
answer:0,
explanation:"The <a> tag creates hyperlinks."
},

{
id:4,
question:"Which keyword is used to create a class in Java?",
options:[
"class",
"Class",
"new",
"object"
],
answer:0,
explanation:"The class keyword defines a class."
},

{
id:5,
question:"Which symbol is used for single-line comments in Java?",
options:[
"//",
"/*",
"#",
"<!--"
],
answer:0,
explanation:"// is used for single-line comments."
},

// ... Questions 6 to 40
{
id:6,
question:"Which of the following is not a programming language?",
options:[
"Python",
"Java",
"HTML",
"C++"
],
answer:2,
explanation:"HTML is a markup language, not a programming language."
},

{
id:7,
question:"Which data type stores true or false values in Java?",
options:[
"int",
"char",
"boolean",
"float"
],
answer:2,
explanation:"The boolean data type stores only true or false."
},

{
id:8,
question:"Which loop is guaranteed to execute at least once?",
options:[
"for",
"while",
"do-while",
"foreach"
],
answer:2,
explanation:"A do-while loop executes its body before checking the condition."
},

{
id:9,
question:"Which operator is used to compare two values in Java?",
options:[
"=",
"==",
":=",
"==="
],
answer:1,
explanation:"The == operator compares two values for equality."
},

{
id:10,
question:"Which keyword is used to inherit a class in Java?",
options:[
"implement",
"inherits",
"extends",
"super"
],
answer:2,
explanation:"The extends keyword is used for inheritance."
},

{
id:11,
question:"Which method is the entry point of a Java program?",
options:[
"run()",
"main()",
"start()",
"init()"
],
answer:1,
explanation:"Execution starts from the main() method."
},

{
id:12,
question:"Which collection stores unique elements only?",
options:[
"ArrayList",
"LinkedList",
"HashSet",
"Vector"
],
answer:2,
explanation:"HashSet stores only unique elements."
},

{
id:13,
question:"Which keyword creates an object in Java?",
options:[
"this",
"super",
"new",
"class"
],
answer:2,
explanation:"The new keyword creates an object."
},

{
id:14,
question:"Which access modifier allows access from anywhere?",
options:[
"private",
"protected",
"default",
"public"
],
answer:3,
explanation:"Public members can be accessed from anywhere."
},

{
id:15,
question:"Which exception occurs when dividing by zero in Java?",
options:[
"IOException",
"ArithmeticException",
"NullPointerException",
"SQLException"
],
answer:1,
explanation:"Dividing an integer by zero throws ArithmeticException."
},
{
id:16,
question:"Which of these is not an OOP principle?",
options:[
"Encapsulation",
"Inheritance",
"Compilation",
"Polymorphism"
],
answer:2,
explanation:"Compilation is not an Object-Oriented Programming principle."
},

{
id:17,
question:"Which symbol is used to end a statement in Java?",
options:[
":",
".",
";",
","
],
answer:2,
explanation:"Every Java statement ends with a semicolon (;)."
},

{
id:18,
question:"Which keyword is used to stop a loop?",
options:[
"stop",
"break",
"exit",
"return"
],
answer:1,
explanation:"The break keyword immediately exits the loop."
},

{
id:19,
question:"Which loop is best when the number of iterations is known?",
options:[
"while",
"do-while",
"for",
"foreach"
],
answer:2,
explanation:"The for loop is preferred when the iteration count is known."
},

{
id:20,
question:"Which method is used to print output in Java?",
options:[
"System.out.print()",
"Console.write()",
"print()",
"echo()"
],
answer:0,
explanation:"System.out.print() and System.out.println() display output."
},

{
id:21,
question:"Which keyword prevents a variable from being modified?",
options:[
"static",
"const",
"final",
"private"
],
answer:2,
explanation:"The final keyword makes a variable constant."
},

{
id:22,
question:"Which of the following is a primitive data type in Java?",
options:[
"String",
"Array",
"int",
"Object"
],
answer:2,
explanation:"int is one of Java's primitive data types."
},

{
id:23,
question:"Which keyword refers to the current object?",
options:[
"super",
"this",
"self",
"current"
],
answer:1,
explanation:"The this keyword refers to the current object."
},

{
id:24,
question:"Which collection maintains insertion order?",
options:[
"HashSet",
"TreeSet",
"LinkedHashSet",
"PriorityQueue"
],
answer:2,
explanation:"LinkedHashSet maintains insertion order while storing unique elements."
},

{
id:25,
question:"Which package is imported automatically in every Java program?",
options:[
"java.io",
"java.lang",
"java.util",
"java.sql"
],
answer:1,
explanation:"The java.lang package is automatically imported."
},
{
id:26,
question:"Which interface is implemented by ArrayList?",
options:[
"Set",
"Queue",
"List",
"Map"
],
answer:2,
explanation:"ArrayList implements the List interface."
},

{
id:27,
question:"Which keyword is used to handle exceptions?",
options:[
"catch",
"try",
"throw",
"All of the above"
],
answer:3,
explanation:"Java uses try, catch, throw, throws and finally for exception handling."
},

{
id:28,
question:"Which keyword is used to inherit an interface?",
options:[
"extends",
"implements",
"inherits",
"interface"
],
answer:1,
explanation:"A class implements an interface using the implements keyword."
},

{
id:29,
question:"Which operator is used for logical AND?",
options:[
"&",
"&&",
"|",
"||"
],
answer:1,
explanation:"&& is the logical AND operator."
},

{
id:30,
question:"Which keyword exits a method immediately?",
options:[
"break",
"continue",
"exit",
"return"
],
answer:3,
explanation:"The return statement exits a method."
},

{
id:31,
question:"Which method finds the length of a String?",
options:[
"size()",
"length()",
"count()",
"getLength()"
],
answer:1,
explanation:"The length() method returns the number of characters in a String."
},

{
id:32,
question:"Which loop skips the current iteration?",
options:[
"skip",
"continue",
"break",
"pass"
],
answer:1,
explanation:"continue skips the remaining statements of the current iteration."
},

{
id:33,
question:"Which keyword creates a subclass constructor call?",
options:[
"this",
"super",
"parent",
"base"
],
answer:1,
explanation:"super() calls the parent class constructor."
},

{
id:34,
question:"Which Java collection allows duplicate elements?",
options:[
"HashSet",
"TreeSet",
"ArrayList",
"LinkedHashSet"
],
answer:2,
explanation:"ArrayList allows duplicate values."
},

{
id:35,
question:"Which company originally developed Java?",
options:[
"Google",
"Oracle",
"Sun Microsystems",
"Microsoft"
],
answer:2,
explanation:"Java was originally developed by Sun Microsystems."
},
{
id:36,
difficulty:"Easy",
question:"Which symbol is used to access object members in Java?",
options:[
".",
"->",
"::",
"#"
],
answer:0,
explanation:"The dot (.) operator is used to access methods and variables of an object."
},

{
id:37,
difficulty:"Medium",
question:"Which Java keyword is used to define a constant variable?",
options:[
"const",
"static",
"final",
"fixed"
],
answer:2,
explanation:"The final keyword is used to declare constants in Java."
},

{
id:38,
difficulty:"Easy",
question:"Which of the following is a valid Java identifier?",
options:[
"1student",
"student_name",
"class",
"my-name"
],
answer:1,
explanation:"Identifiers cannot start with a number, contain hyphens, or use reserved keywords."
},

{
id:39,
difficulty:"Medium",
question:"Which method converts a String to an integer?",
options:[
"Integer.parseInt()",
"String.toInt()",
"parseInteger()",
"Integer.value()"
],
answer:0,
explanation:"Integer.parseInt() converts a numeric String into an int."
},

{
id:40,
difficulty:"Medium",
question:"Which exception is thrown when accessing an invalid array index?",
options:[
"NullPointerException",
"ArithmeticException",
"ArrayIndexOutOfBoundsException",
"IOException"
],
answer:2,
explanation:"Accessing an index outside the array size throws ArrayIndexOutOfBoundsException."
}

];

