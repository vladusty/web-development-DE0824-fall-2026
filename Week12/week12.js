// Week 12 - Functions and event handling
console.log("Hello!");

// Until now whatever code we wrote executred immediately
// but now we will write code that executes when something happens
// such as clicks a button or moves the mouse over someting

// how about a function that prints a greeting?

function greet() {
    console.log("Hello, welcome to week 12 from a function!")
    console.log("This is a function that prints a greeting to the console")
}

// we used curly braces to define the function

// once I have defined a function I can call it as many times as I want

// greet(); // this will call the function
// greet(); // this will call the function
// greet(); // this will call the function

// let's greet ourselves 10 times with a loop
// for (let i = 0; i < 10; i++) {
//     greet();
// }

// name of the function: use a verb (because function does something)
// don't use function names (functions can be used as variables)

// let's make a function that takes a number of times to greet
function greetTimes(times) {
    console.log("Greeting " + times + " times");
    for (let i = 0; i < times; i++) {
        greet(); 
    }
}

// let's 5 times
greetTimes(5);

// we can also return things (return value)

function addNumbers(num1, num2) {
    return num1 + num2;
}

// 

let sum = addNumbers(5, 10); // add numbers (two parameters)
console.log("The sum is: " + sum);

// let's do an area of circle
function areaOfCircle(radius, debug=false) {
    const result = Math.PI * radius * radius; // result
    if (debug) {
        console.log("Calculating area of circle with radius " + radius);
        // value of pi
        console.log("Value of pi: " + Math.Pi);
        // Result
        console.log("Area of circle: " + result);
    }
    return result; // return Math.Pi * radius * radius; // this will return area of circle
}

// crucially result ceases to exist by its name after the function ends, so you can't access them

const area = areaOfCircle(5);
console.log("The area of circle: " + area);
const roundedArea = Math.round(area, 4);
console.log("The rounded area of the circle is: " + roundedArea)

const message = document.querySelector("#message");
message.textContent = "Archive is ready";

const button = document.querySelector("#change-button");

function changeMessage(text) {
    message.textContent = text;
}

// Let's create a wrapper function
function handleButtonClick() {
    changeMessage("Archive is REALLY ready!");
}

button.addEventListener("click", handleButtonClick);
