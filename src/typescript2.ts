// Type Assertion Example
console.log("This is Type Assertion Example");
let someValue: any = "422";
let num: number = (someValue as string).length;
console.log("Length of string '422' is: " + num);

type Book = {
    title: string;
}

let myBook = {} as Book;
myBook.title = "TypeScript Basics";
console.log("Book Title: " + myBook.title);

try {
    let strLength: number = (someValue as number);
    console.log(strLength);
} catch (error) {
    console.log("Error during invalid type assertion: " + error);
}

type Role = "admin" | "user" | "guest" | "superadmin";

function getRoleMessage(role: Role): void {
    if (role === "admin") {
        console.log("Welcome, Admin!");
    } else if (role === "user") {
        console.log("Hello, User!");
    } else if (role === "guest") {
        console.log("Greetings, Guest!");
    } else{
        console.log("Welcome, Superadmin!");
    }
    role; // Ensures all cases are handled
}

getRoleMessage("admin");
getRoleMessage("superadmin");


console.log("------------------------------");

// Interface Example
console.log("This is Interface Example");
console.log("Defining an interface for a Person object");
interface Person {
    name: string;
    age: number;
    greet(): void;
}

console.log("Creating an object that implements the Person interface");
const person1: Person = {
    name: "Alice",
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }   
};

person1.greet();

console.log("Defining an interface for a Vehicle object");  
interface Vehicle {
    make: string;
    model: string;
    year: number;
    getDetails(): string;
}

class Car implements Vehicle {
    constructor(
        public make: string,
        public model: string,
        public year: number
    ) {}
    getDetails(): string {
        return `${this.year} ${this.make} ${this.model}`;
    }
}

const myCar = new Car("Toyota", "Camry", 2020);
console.log("Car Details: " + myCar.getDetails());

console.log("------------------------------");

// Object Types Example
console.log("This is Object Types Example");
    //what is object types
console.log("Defining an object type for a Point in 2D space");
type Point = {
    x: number;
    y: number;
};

const pointA: Point = { x: 10, y: 20 };

console.log(`Point A coordinates: (${pointA.x}, ${pointA.y})`);

console.log("Defining an object type for a Rectangle using Point type");
type Rectangle = {
    topLeft: Point;
    bottomRight: Point;
    getArea(): number;
};  
// Generally Object are declared using const to avoid re-assignment
const myRectangle: Rectangle = {
    topLeft: { x: 5, y: 15 },
    bottomRight: { x: 15, y: 5 },
    getArea() {
        const width = this.bottomRight.x - this.topLeft.x;
        const height = this.topLeft.y - this.bottomRight.y;
        return width * height;
    }
};

console.log("Area of the rectangle: " + myRectangle.getArea());

// Diff between Structure Typing and Duck Typing
console.log("Demonstrating Structural Typing with interfaces");
interface Bird {
    wingspan: number;
    fly(): void;
}
function makeBirdFly(bird: Bird) {
    console.log(`The bird with wingspan ${bird.wingspan} cm is flying.`);
}   
const sparrow = {
    wingspan: 25,
    fly() { 
        console.log("Sparrow is flying!");
    }
};
makeBirdFly(sparrow); // Works due to structural typing

console.log("Demonstrating Duck Typing");
interface Fish {
    swim(): void;
}
function letFishSwim(fish: Fish) {
    fish.swim();
}
const goldfish = {
    swim() {
        console.log("Goldfish is swimming!");
    }
};
letFishSwim(goldfish); // Works due to duck typing
console.log("------------------------------");

// How to use Partiasl Types
   //what is Partial Types
   console.log("Partial Types allow you to create a type that makes all properties of an existing type optional.");
console.log("This is Partial Types Example");
interface User {
    id: number;
    name: string;
    email: string;
    age?: number; // optional property
}
function updateUser(user: User, updates: Partial<User>): User {
    return { ...user, ...updates };
}   
const user1: User = {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com"
};
console.log("Original User:", user1);   
const updatedUser = updateUser(user1, { email: "john.newemail@example.com" });
console.log("Updated User:", updatedUser);
console.log("------------------------------");

// How to use Special Types
    //what is Special Types
console.log("Special Types in TypeScript include types like 'any', 'unknown', 'never', and 'void'.");
console.log("This is Special Types Example");
// 'any' type example
let randomValue: any = 10;
console.log("Random Value (any):", randomValue);
randomValue = "Now I'm a string";
console.log("Random Value (any):", randomValue);
// 'unknown' type example
let unknownValue: unknown = 20;
console.log("Unknown Value:", unknownValue);
unknownValue = { name: "TypeScript" };
console.log("Unknown Value:", unknownValue);
// 'never' type example
function throwError(message: string): never {
    throw new Error(message);
}
// Uncommenting the next line will terminate the program with an error
throwError("This is a never type example");
// 'void' type example
function logMessage(message: string): void {
    console.log("Log Message (void):", message);
}
logMessage("Hello, TypeScript!");
console.log("------------------------------");

// How to use Pick Types
   //what is Pick Types
   console.log("Pick Types allow you to create a new type by selecting specific properties from an existing type.");    
console.log("This is Pick Types Example");
interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
}   
type ProductPreview = Pick<Product, "id" | "name" | "price">;
const product1: ProductPreview = {
    id: 101,
    name: "Laptop",
    price: 999.99
};
console.log("Product Preview:", product1);
console.log("------------------------------");

// How to use Omit Types
    //what is Omit Types
console.log("Omit Types allow you to create a new type by excluding specific properties from an existing type.");
console.log("This is Omit Types Example");
interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}
type EmployeeWithoutSalary = Omit<Employee, "salary">;
const employee1: EmployeeWithoutSalary = {
    id: 1,
    name: "Jane Smith",
    position: "Developer"
};
console.log("Employee without Salary:", employee1);
console.log("------------------------------");

// Type Guards Example
//what is Type Guards
console.log("Type Guards are used to narrow down the type of a variable within a conditional block.");
console.log("This is Type Guards Example");
function isString(value: any): value is string {
    return typeof value === "string";
}   
function printValue(value: string | number) {
    if (isString(value)) {
        console.log("String value in uppercase: " + value.toUpperCase());
    } else {
        console.log("Number value fixed to 2 decimals: " + value.toFixed(2));
    }   
}
printValue("hello world");
printValue(123.456);
console.log("------------------------------");
