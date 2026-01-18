//TypeInterferencingExample
console.log("This is TypeInferencing Example");
let message = "Hello, TypeScript!";
console.log(message);
console.log("let message = 34; // Error: Cannot redeclare block-scoped variable 'message'");
console.log("------------------------------");
//Type AnnotationExample
console.log("This is Type Annotation Example");
let count: number = 42;
console.log(count);
console.log("------------------------------");
//Union Types Example
console.log("This is Union Types Example");
console.log("A variable that can hold multiple data types using Union Types and we can limit declation of vaulue to those types only.");
let value: string | number;
value = "Hello";
console.log(value);
value = 42;
console.log(value);
// value = true; // Error: Type 'boolean' is not assignable to type 'string | number'
console.log("------------------------------");
// Type Narrow Functions Example
console.log("This is Type Narrowing Example");
function printId(id: number | string) {
    if (typeof id === "string") {
        console.log("ID as string: " + id.toUpperCase());
    } else {
        console.log("ID as number: " + id.toFixed(2));
    }
}

printId("abc123");
printId(456);

class Animal {
    makeSound() {
        console.log("Some generic animal sound");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Woof! Woof!");
    }
}   

function playSound(animal: Animal) {
    if (animal instanceof Dog) {
        animal.makeSound(); // Calls Dog's makeSound
    } else {
        animal.makeSound(); // Calls Animal's makeSound
    }
}
const myDog = new Dog();
playSound(myDog);

type Shape = 
    | { kind: "circle"; radius: number }
    | { kind: "square"; sideLength: number };
function area(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
            break
        case "square":
            return shape.sideLength ** 2;
            break
        default:
            throw new Error("Unknown shape kind");
    }   
}

console.log("Area of circle with radius 5: " + area({ kind: "circle", radius: 5 }));
console.log("Area of square with side length 4: " + area({ kind: "square", sideLength: 4 }));

console.log("------------------------------");



