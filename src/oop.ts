// We're goging to learn Object-Oriented Programming (OOP) in TypeScript
console.log("We're going to learn Object-Oriented Programming (OOP) in TypeScript");
// What is OOP
console.log("Object-Oriented Programming (OOP) is a programming paradigm that uses 'objects' to represent data and methods to manipulate that data. It helps in organizing code, promoting reusability, and modeling real-world entities.");    
// Classes and Objects
console.log("Classes are blueprints for creating objects. An object is an instance of a class that contains properties and methods defined by the class."); 
class Car {
    // Properties
    make: string;
    model: string;
    year: number;
    // Constructor
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
}
// Creating an object
const myCar = new Car("Toyota", "Corolla", 2020);
console.log("My Car: " + myCar.make + " " + myCar.model + " " + myCar.year);
// Methods in Classes
console.log("Methods are functions defined inside a class that operate on the data contained in the object.");
class Rectangle {
    width: number
    height: number
    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }
    // Method to calculate area
    area(): number {
        return this.width * this.height;
    }
}
const myRectangle = new Rectangle(5, 10);
console.log("Area of Rectangle: " + myRectangle.area());
// Inheritance
console.log("Inheritance is a mechanism where a new class can inherit")
// properties and methods from an existing class.");
class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    speak(): void {
        console.log(`${this.name} makes a noise.`);
    }
}
class Dog extends Animal {
    constructor(name: string) {
        super(name); // Call the parent class constructor
    }
    speak(): void {
        console.log(`${this.name} barks.`);
    }
}
const myDog = new Dog("Buddy");
myDog.speak();
// Access Modifiers
console.log("Access Modifiers control the visibility of class members. TypeScript provides three access modifiers: public, private, and protected.");
class Person {
    public name: string; // Accessible from anywhere
    private age: number; // Accessible only within the class
    protected ssn: string; // Accessible within the class and subclasses
    constructor(name: string, age: number, ssn: string) {
        this.name = name;
        this.age = age;
        this.ssn = ssn;
    }
    public getAge(): number {
        return this.age;
    }
}
const person = new Person("Alice", 30, "123-45-6789");
console.log("Person's Name: " + person.name);
console.log("Person's Age: " + person.getAge());
// console.log("Person's SSN: " + person.ssn); // Error: Property 'ssn' is protected

// Encapsulation
console.log("Encapsulation is the bundling of data (properties) and methods that operate on that data within a single unit or class. It restricts direct access to some of the object's components.");
class BankAccount {
    private balance: number
    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }   
    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Deposited: $${amount}`);
        }
    }
    public withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log(`Withdrew: $${amount}`);
        } else {
            console.log("Insufficient funds or invalid amount.");
        }
    }
    public getBalance(): number {
        return this.balance;
    }
}
const myAccount = new BankAccount(1000);
myAccount.deposit(500);
myAccount.withdraw(200);
console.log("Current Balance: $" + myAccount.getBalance());
// Polymorphism
console.log("Polymorphism allows methods to do different things based on the object it is acting upon, even though they share the same name.");
class Shape {
    area(): number {
        return 0;
    }
}
class Circle extends Shape {
    radius: number;
    constructor(radius: number) {
        super();
        this.radius = radius;
    }
    area(): number {
        return Math.PI * this.radius * this.radius;
    }
}
class Square extends Shape {
    side: number
    constructor(side: number) {
        super();
        this.side = side;
    }
    area(): number {
        return this.side * this.side;
    }
}
const shapes: Shape[] = [new Circle(5), new Square(4)];
shapes.forEach(shape => {
    console.log("Area: " + shape.area());
});

// Abstraction
console.log("Abstraction is the concept of hiding the complex implementation details and showing only the essential features of the object.");
abstract class Vehicle {
    abstract startEngine(): void;
    abstract stopEngine(): void;
}
class Motorcycle extends Vehicle {
    startEngine(): void {
        console.log("Motorcycle engine started.");
    }
    stopEngine(): void {
        console.log("Motorcycle engine stopped.");
    }
}
const myMotorcycle = new Motorcycle();
myMotorcycle.startEngine();
myMotorcycle.stopEngine();
console.log("End of OOP in TypeScript example.");
console.log("End of OOP in TypeScript example.");

// --------------------------------------------------
//use of this keyword in classes
console.log("Demonstrating the use of 'this' keyword in classes.");
class Point {
    x: number;
    y: number;
    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }
    display(): void {
        console.log(`Point coordinates are (x: ${this.x}, y: ${this.y})`);
    }
}
const point = new Point(10, 20);
point.display();
console.log("End of 'this' keyword demonstration.");
console.log(" --------------------------------------------------");
// --------------------------------------------------

//Interface and Generics in TypeScript
console.log("Demonstrating Interface and Generics in TypeScript.");
// Interface
console.log("An Interface in TypeScript defines the structure that an object should adhere to. It can include properties and method signatures.");      
interface Employee {
    id: number;
    name: string;
    getDetails(): string;
}
class FullTimeEmployee implements Employee {
    id: number;
    name: string;
    salary: number;
    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }       
    getDetails(): string {
        return `ID: ${this.id}, Name: ${this.name}, Salary: $${this.salary}`;
    }   
}
const employee = new FullTimeEmployee(1, "John Doe", 60000);
console.log(employee.getDetails());
// Generics
console.log("Generics allow you to create reusable components that can work with different data types while maintaining type safety."); 
function identity<T>(arg: T): T {
    return arg;
}   
const numberIdentity = identity<number>(42);
console.log("Number Identity: " + numberIdentity);
const stringIdentity = identity<string>("Hello, Generics!");
console.log("String Identity: " + stringIdentity);  
console.log("End of Interface and Generics demonstration.");
console.log(" --------------------------------------------------");
// --------------------------------------------------
