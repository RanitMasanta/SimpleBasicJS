//function declaration Hosting applied
// ranit("Ranit");
// ranit("Masanta");
// ranit("HI");
// function ranit(name)
// {
//     console.log("Hello "+name);
//}
// function fun(parameter)
// {
//     return `Hello ${parameter}`;
// }
// console.log(fun("Ranit"));

//function expression is a function that is assigned to a variable. It can be anonymous or named.
// no hoisting 
// const ranit=function(name)
// {
//     console.log("Hello "+name);

// }
// ranit("Ranit");
//arrow function
const fun= (name) =>`Hello ${name}`;
console.log(fun("ranit"));
//
const sum =(a,b) =>`sum is: ${a+b}`;
console.log(sum(2,2));