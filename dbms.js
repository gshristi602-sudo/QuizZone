export const dbmsQuestions = [
    {
id:1,
difficulty:"Easy",
question:"What is DBMS?",
options:[
"Database Management System",
"Data Backup Management System",
"Digital Base Management System",
"Data Binary Management System"
],
answer:0,
explanation:"DBMS stands for Database Management System."
},

{
id:2,
difficulty:"Easy",
question:"Which language is used to interact with databases?",
options:[
"HTML",
"CSS",
"SQL",
"Java"
],
answer:2,
explanation:"SQL is the standard language for database operations."
},

{
id:3,
difficulty:"Easy",
question:"Which command is used to retrieve data?",
options:[
"INSERT",
"UPDATE",
"SELECT",
"DELETE"
],
answer:2,
explanation:"SELECT retrieves records from a table."
},

{
id:4,
difficulty:"Easy",
question:"Which SQL command adds new records?",
options:[
"ADD",
"INSERT",
"CREATE",
"UPDATE"
],
answer:1,
explanation:"INSERT is used to add new records."
},

{
id:5,
difficulty:"Easy",
question:"Which key uniquely identifies a record?",
options:[
"Foreign Key",
"Candidate Key",
"Primary Key",
"Composite Key"
],
answer:2,
explanation:"A Primary Key uniquely identifies each row."
},

{
id:6,
difficulty:"Easy",
question:"Which SQL statement removes a table?",
options:[
"REMOVE TABLE",
"DELETE TABLE",
"DROP TABLE",
"CLEAR TABLE"
],
answer:2,
explanation:"DROP TABLE permanently removes a table."
},

{
id:7,
difficulty:"Easy",
question:"Which SQL clause filters records?",
options:[
"ORDER BY",
"GROUP BY",
"WHERE",
"HAVING"
],
answer:2,
explanation:"WHERE filters rows based on conditions."
},

{
id:8,
difficulty:"Easy",
question:"Which SQL command changes existing data?",
options:[
"UPDATE",
"MODIFY",
"CHANGE",
"ALTER"
],
answer:0,
explanation:"UPDATE modifies existing records."
},

{
id:9,
difficulty:"Easy",
question:"Which normal form removes partial dependency?",
options:[
"1NF",
"2NF",
"3NF",
"BCNF"
],
answer:1,
explanation:"Second Normal."},
{
id:11,
difficulty:"Easy",
question:"Which SQL command deletes specific records from a table?",
options:[
"DROP",
"DELETE",
"REMOVE",
"TRUNCATE"
],
answer:1,
explanation:"DELETE removes selected rows based on a condition."
},

{
id:12,
difficulty:"Easy",
question:"Which SQL clause sorts records?",
options:[
"GROUP BY",
"HAVING",
"ORDER BY",
"WHERE"
],
answer:2,
explanation:"ORDER BY sorts the result set in ascending or descending order."
},

{
id:13,
difficulty:"Medium",
question:"Which JOIN returns only matching records from both tables?",
options:[
"LEFT JOIN",
"RIGHT JOIN",
"FULL JOIN",
"INNER JOIN"
],
answer:3,
explanation:"INNER JOIN returns only rows with matching values in both tables."
},

{
id:14,
difficulty:"Medium",
question:"Which JOIN returns all rows from the left table and matching rows from the right table?",
options:[
"RIGHT JOIN",
"FULL JOIN",
"LEFT JOIN",
"CROSS JOIN"
],
answer:2,
explanation:"LEFT JOIN returns all rows from the left table and matching rows from the right table."
},

{
id:15,
difficulty:"Medium",
question:"Which SQL function counts the number of rows?",
options:[
"SUM()",
"COUNT()",
"AVG()",
"MAX()"
],
answer:1,
explanation:"COUNT() returns the total number of rows."
},

{
id:16,
difficulty:"Easy",
question:"Which SQL function returns the highest value?",
options:[
"MIN()",
"TOP()",
"MAX()",
"HIGH()"
],
answer:2,
explanation:"MAX() returns the maximum value from a column."
},

{
id:17,
difficulty:"Easy",
question:"Which SQL function returns the lowest value?",
options:[
"MAX()",
"MIN()",
"LOW()",
"FIRST()"
],
answer:1,
explanation:"MIN() returns the minimum value from a column."
},

{
id:18,
difficulty:"Medium",
question:"Which SQL function calculates the average value?",
options:[
"AVG()",
"MEAN()",
"SUM()",
"COUNT()"
],
answer:0,
explanation:"AVG() calculates the average of numeric values."
},

{
id:19,
difficulty:"Medium",
question:"What does ACID stand for?",
options:[
"Atomicity, Consistency, Isolation, Durability",
"Accuracy, Consistency, Integrity, Durability",
"Atomicity, Control, Isolation, Data",
"Access, Consistency, Integrity, Durability"
],
answer:0,
explanation:"ACID ensures reliable database transactions."
},

{
id:20,
difficulty:"Medium",
question:"Which command permanently removes all rows while keeping the table structure?",
options:[
"DELETE",
"DROP",
"TRUNCATE",
"REMOVE"
],
answer:2,
explanation:"TRUNCATE removes all rows but keeps the table structure."
},
{
id:21,
difficulty:"Medium",
question:"Which SQL clause groups rows with the same values?",
options:[
"ORDER BY",
"WHERE",
"GROUP BY",
"HAVING"
],
answer:2,
explanation:"GROUP BY groups rows having the same values."
},

{
id:22,
difficulty:"Medium",
question:"Which clause filters grouped records?",
options:[
"HAVING",
"WHERE",
"GROUP BY",
"ORDER BY"
],
answer:0,
explanation:"HAVING filters groups after GROUP BY."
},

{
id:23,
difficulty:"Medium",
question:"Which normal form removes transitive dependency?",
options:[
"1NF",
"2NF",
"3NF",
"BCNF"
],
answer:2,
explanation:"Third Normal Form removes transitive dependencies."
},

{
id:24,
difficulty:"Hard",
question:"Which normal form is stricter than 3NF?",
options:[
"1NF",
"2NF",
"BCNF",
"4NF"
],
answer:2,
explanation:"Boyce-Codd Normal Form (BCNF) is stricter than 3NF."
},

{
id:25,
difficulty:"Medium",
question:"Which key references the primary key of another table?",
options:[
"Candidate Key",
"Composite Key",
"Foreign Key",
"Alternate Key"
],
answer:2,
explanation:"A Foreign Key establishes relationships between tables."
},

{
id:26,
difficulty:"Medium",
question:"Which SQL statement creates a new table?",
options:[
"CREATE TABLE",
"NEW TABLE",
"MAKE TABLE",
"BUILD TABLE"
],
answer:0,
explanation:"CREATE TABLE creates a new table in the database."
},

{
id:27,
difficulty:"Medium",
question:"Which command changes the structure of an existing table?",
options:[
"UPDATE",
"MODIFY",
"ALTER",
"CHANGE"
],
answer:2,
explanation:"ALTER modifies the structure of an existing table."
},

{
id:28,
difficulty:"Hard",
question:"Which index allows duplicate values?",
options:[
"Primary Index",
"Unique Index",
"Non-Unique Index",
"Cluster Index"
],
answer:2,
explanation:"A Non-Unique Index allows duplicate values."
},

{
id:29,
difficulty:"Hard",
question:"Which property of ACID ensures completed transactions are permanent?",
options:[
"Atomicity",
"Consistency",
"Isolation",
"Durability"
],
answer:3,
explanation:"Durability guarantees committed transactions remain even after a system failure."
},

{
id:30,
difficulty:"Hard",
question:"Which property of ACID ensures a transaction is fully completed or fully rolled back?",
options:[
"Consistency",
"Atomicity",
"Isolation",
"Durability"
],
answer:1,
explanation:"Atomicity means 'all or nothing' execution."
},

{
id:31,
difficulty:"Hard",
question:"Which SQL object stores a predefined SQL query?",
options:[
"Procedure",
"View",
"Trigger",
"Cursor"
],
answer:1,
explanation:"A View is a virtual table created from a SQL query."
},

{
id:32,
difficulty:"Hard",
question:"Which SQL object automatically executes when an event occurs?",
options:[
"View",
"Index",
"Trigger",
"Function"
],
answer:2,
explanation:"Triggers execute automatically after INSERT, UPDATE, or DELETE events."
},

{
id:33,
difficulty:"Hard",
question:"Which concurrency problem occurs when two transactions update the same data simultaneously?",
options:[
"Dirty Read",
"Lost Update",
"Phantom Read",
"Non-repeatable Read"
],
answer:1,
explanation:"Lost Update occurs when one transaction overwrites another transaction's update."
},

{
id:34,
difficulty:"Hard",
question:"Which data structure is commonly used for database indexing?",
options:[
"Stack",
"Queue",
"B+ Tree",
"Linked List"
],
answer:2,
explanation:"B+ Trees are widely used in database indexing because they provide efficient search and range queries."
},

{
id:35,
difficulty:"Hard",
question:"Which SQL command removes both a table and its structure?",
options:[
"DELETE",
"TRUNCATE",
"DROP",
"REMOVE"
],
answer:2,
explanation:"DROP permanently removes the table along with its structure."
}

];
