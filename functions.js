function greet(name) {
    console.log("Hello " + name);
}

greet("Pacifique");
greet("John");
greet("Alice");

function add(a, b) {
    return a+b;
}
const res = add(10,20);
console.log('The sum is:'+res);


const multiply = (a, b) => {
    return a * b;
};

console.log('The product is: ' + multiply(5, 4));