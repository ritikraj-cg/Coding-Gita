1. We use functions to avoid writing the same code again and again. It saves time and makes our code shorter and easier to understand.
For example, if we want to print "Hello Student" five times, we can create one function and call it whenever we need it.

<!-- javascript -->
<!-- function sayHello() {
    console.log("Hello Student");
}

sayHello();
sayHello();
sayHello();
sayHello();
sayHello(); -->

2.

1. Code Reusability: We can use the same function multiple times without writing the code again.
2. Saves Time: Functions reduce repeated work and make programming faster.
3. Easy Debugging: We can easily find and fix errors inside a particular function.
4. Better Readability: Functions make our code clean, organized, and easy to understand.

3.
I will create one function for displaying the welcome message and call it at all six places. This way, I don't need to write the same code again and again.

<!-- function welcomeMessage() {
    console.log("Welcome to JavaScript!");
}

welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage(); -->

4.
Without using a function:

<!-- javascript -->
<!-- console.log("Welcome to JavaScript!");
console.log("Welcome to JavaScript!"); -->

Using a function:

<!-- function welcome() {
    console.log("Welcome to JavaScript!");
}

welcome();
welcome(); -->

5.
A function is like a washing machine. We put dirty clothes inside, select a washing mode, and press the start button. The machine performs the same task whenever we use it. Similarly, a function performs a particular task whenever we call it.

6.
Functions make debugging easier because we can check each function separately. If an error occurs, we can find and fix it without checking the entire program.


## Section 2: Function Declaration

1.
<!-- function displayCourse() {
    return "JavaScript Fundamentals";
} -->

<!-- console.log(displayCourse()); -->

2.
<!-- function getStudentStatus() {
    return "Active Learner";
}

let status = getStudentStatus();

console.log(status); -->

3.
A function declaration can be called before its definition because JavaScript supports hoisting. Function declarations are available before the code is executed.

<!-- sayHello();

function sayHello() {
    console.log("Hello, Welcome!");
}

Output- Hello, Welcome! -->


## Section 3: Function Expression

1.
<!-- const showMotto = function() {
    return "Code. Learn. Grow.";
};

console.log(showMotto()); -->

2.
<!-- <!-- const getSemester = function() {
    return 3;
}; -->

console.log(getSemester()); -->

3.
If we call a function expression before defining it using const, JavaScript gives a ReferenceError. This happens because a variable declared with const cannot be accessed before initialization.

<!-- showMessage();

const showMessage = function() {
    console.log("Hello Student!");
};
 -->
Output- ReferenceError: Cannot access 'showMessage' before initialization


## Section 4: Function Calling (Invocation)

1.
<!-- function greetStudent() {
    return "All the best for your coding journey!";
}

console.log(greetStudent());
console.log(greetStudent());
console.log(greetStudent());
console.log(greetStudent()); -->

2.
<!-- const todayFocus = function() {
    return "Focus on functions today";
};

let result = todayFocus();

console.log(result); -->

3.
<!-- // Function Declaration
function firstMessage() {
    return "Welcome to JavaScript!";
}

// Function Expression
const secondMessage = function() {
    return "Keep Learning and Practicing!";
};

// Calling both functions twice
console.log(firstMessage());
console.log(firstMessage());

console.log(secondMessage());
console.log(secondMessage());

Output:
Welcome to JavaScript!
Welcome to JavaScript!
Keep Learning and Practicing!
Keep Learning and Practicing! -->
