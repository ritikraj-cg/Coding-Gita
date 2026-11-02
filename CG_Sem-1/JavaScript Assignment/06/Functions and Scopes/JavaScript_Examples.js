// Section 1: What Is a Function?
function sayHello() {
    console.log("Hello Student");
}
sayHello();
sayHello();
sayHello();
sayHello();
sayHello();

function welcomeMessage() {
    console.log("Welcome to JavaScript!");
}
welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage();

console.log("Welcome to JavaScript!");
console.log("Welcome to JavaScript!");

function welcome() {
    console.log("Welcome to JavaScript!");
}
welcome();
welcome();

// Section 2: Function Declaration

function displayCourse() {
    return "JavaScript Fundamentals";
}
console.log(displayCourse());

function getStudentStatus() {
    return "Active Learner";
}
let status = getStudentStatus();
console.log(status);

// Calling a function declaration before its definition:
sayHelloBeforeDefinition();
function sayHelloBeforeDefinition() {
    console.log("Hello, Welcome!");
}

// Section 3: Function Expression
const showMotto = function() {
    return "Code. Learn. Grow.";
};
console.log(showMotto());

const getSemester = function() {
    return 3;
};
console.log(getSemester());

// because showMessage is a const variable that has not been initialized.
// showMessage();
// const showMessage = function() {
//     console.log("Hello Student!");
// };

// Section 4: Function Calling (Invocation)
function greetStudent() {
    return "All the best for your coding journey!";
}
console.log(greetStudent());
console.log(greetStudent());
console.log(greetStudent());
console.log(greetStudent());

const todayFocus = function() {
    return "Focus on functions today";
};
let result = todayFocus();
console.log(result);

function firstMessage() {
    return "Welcome to JavaScript!";
}

const secondMessage = function() {
    return "Keep Learning and Practicing!";
};

console.log(firstMessage());
console.log(firstMessage());
console.log(secondMessage());
console.log(secondMessage());
