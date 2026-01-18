// Learning Functions in TypeScript
console.log ("We're going to learn Functions in TypeScript");
//what is Functions
console.log("Functions are reusable blocks of code that perform a specific task. They can take inputs, called parameters, and can return an output.");

function addNumbers(a: number, b: number): number {
    return a + b;
}

const sum = addNumbers(5, 10);
console.log("Sum of 5 and 10 is: " + sum);

// Function with optional parameter
function greet(name: string, greeting?: string): string {
    if (greeting) { 
        return `${greeting}, ${name}!`;
    } else {
        return `Hello, ${name}!`;
    } 
}

console.log(greet("Alice"));
console.log(greet("Bob", "Good morning"));

// Function with default parameter
function multiply(a: number, b: number = 2): number {
    return a * b;
}
console.log("Multiplying 5 with default parameter: " + multiply(5));
console.log("Multiplying 5 with 3: " + multiply(5, 3));
// Rest parameters
function concatenateStrings(...strings: string[]): string {
    return strings.join(" ");
}
const result = concatenateStrings("TypeScript", "is", "awesome!");
console.log(result);

// fuctions using taking inputs from user 
// let person: string = prompt("Enter your name: ") || "Guest";
// function welcomeUser(name: string): void {
//     console.log(`Welcome, ${name}!`);
// }
// welcomeUser(person);
console.log("------------------------------");
// Arrays in TypeScript
// What is an Array
console.log("Arrays are used to store multiple values in a single variable. They can hold values of a specific type or multiple types using Union Types.");
let numbers: number[] = [1, 2, 3, 4, 5];
console.log("Numbers Array: " + numbers);
let mixedArray: (number | string)[] = [1, "two", 3, "four"];
console.log("Mixed Array: " + mixedArray);
// Do we have to declare array using const or let?
console.log("Generally Arrays are declared using const to avoid re-assignment of the array variable, but the contents of the array can still be modified.");
const fruits: string[] = ["Apple", "Banana", "Cherry"]; 

// Array of objects
type Person = {
    name: string;
    age: number;
};
const people: Person[] = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 }
];
console.log("People Array: ", people);

// Readonly arrays
const readonlyNumbers: ReadonlyArray<number> = [10, 20, 30];
console.log("Readonly Numbers Array: " + readonlyNumbers);
// readonlyNumbers.push(40); // Error: Property 'push' does not exist on type 'readonly number[]'

// Multidimensional arrays
const matrix: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log("Matrix Array: ", matrix);
console.log("------------------------------");

// Tuples in TypeScript
// What is a Tuple
console.log("Tuples are special types of arrays that can hold a fixed number of elements with specific types for each element.");
let tupleExample: [string, number, boolean] = ["Hello", 42, true];
console.log("Tuple Example: ", tupleExample);
// Accessing tuple elements
console.log("First Element (string): " + tupleExample[0]);
console.log("Second Element (number): " + tupleExample[1]);
console.log("Third Element (boolean): " + tupleExample[2]);
// Modifying tuple elements
tupleExample[1] = 100;
console.log("Modified Tuple Example: ", tupleExample);
// Tuple with optional elements
let optionalTuple: [string, number?] = ["Optional", 10];
console.log("Optional Tuple with both elements: ", optionalTuple);
optionalTuple = ["Only String"];
console.log("Optional Tuple with only string: ", optionalTuple);
// Tuple with rest elements
let restTuple: [string, ...number[]] = ["Numbers", 1, 2, 3, 4, 5];
console.log("Rest Tuple Example: ", restTuple); 
// Destructuring tuples
const [greeting, num] = tupleExample;
console.log("Destructured Tuple - Greeting: " + greeting + ", Number: " + num);

// Readonly tuples
const readonlyTuple: readonly [string, number] = ["ReadOnly", 50];
console.log("Readonly Tuple: ", readonlyTuple);
// readonlyTuple[0] = "Change"; // Error: Cannot assign to '0' because it is a read-only property

console.log("------------------------------");

// Enums in TypeScript
// What is an Enum
console.log("Enums (Enumerations) are a way to define a set of named constants, making it easier to work with related values.");
enum Direction {
    Up = 1,
    Down,
    Left,
    Right
}
console.log("Enum Direction Up: " + Direction.Up);
console.log("Enum Direction Down: " + Direction.Down);
console.log("Enum Direction Left: " + Direction.Left);
console.log("Enum Direction Right: " + Direction.Right);    
enum Status {
    Active = "ACTIVE",
    Inactive = "INACTIVE",
    Pending = "PENDING"
}
console.log("Enum Status Active: " + Status.Active);
console.log("Enum Status Inactive: " + Status.Inactive);
console.log("Enum Status Pending: " + Status.Pending);
// Using Enums in functions
function getDirectionMessage(direction: Direction): string {
    switch (direction) {
        case Direction.Up:
            return "You are moving Up!";
        case Direction.Down:
            return "You are moving Down!";
        case Direction.Left:
            return "You are moving Left!";
        case Direction.Right:
            return "You are moving Right!";
        default:
            return "Unknown direction!";
    }   
}
console.log(getDirectionMessage(Direction.Left));
console.log(getDirectionMessage(Direction.Right));
console.log("------------------------------");

