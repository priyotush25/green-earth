1. Difference between var, let, and const

   var is function-scoped, can be redeclared and reassigned, hoisted with undefined.

   let is block-scoped, cannot be redeclared in the same scope, can be reassigned, hoisted but in Temporal Dead Zone.

   const is block-scoped, cannot be redeclared or reassigned, hoisted but in Temporal Dead Zone. For objects/arrays, content can change.

2. Difference between map(), forEach(), and filter()

   forEach() iterates over an array and executes a function for each element; it returns undefined.

   map() creates a new array by transforming each element of the original array.

   filter() creates a new array containing only elements that pass a specified condition.

3. Arrow Functions (ES6)

   Shorter syntax for writing functions.

   No function keyword is needed.

   this refers to the outer context.

   Single-expression arrow functions can omit {} and return.
   Example: const sum = (a,b) => a + b;

4. Destructuring Assignment (ES6)

   Lets you extract values from arrays or objects into variables easily.

   Array example: let [a,b] = [10,20]; assigns a=10 and b=20.

   Object example: let {name, age} = {name:"Ali", age:25}; assigns name="Ali" and age=25.

   You can also rename variables: let {name: n, age: a} = {name:"Ali", age:25};

5. Template Literals (ES6)

   Use backticks `` to create strings.

   Embed variables or expressions with ${}.

   Supports multi-line strings without \n.
   Example: let str = `My name is ${name} and I am ${age}`;

   Unlike string concatenation with +, template literals are cleaner and more readable.
