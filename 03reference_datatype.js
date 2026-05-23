//objects
let person={
    name:"Ranit",
    age:22,
    city:"Kolkata"
}
console.log(person.name);
console.log(person);
console.log(typeof person); //objects
//array
let fruites=["apple","banana","orenge"]
console.log(fruites[0]);
console.log(fruites); ///interview question.
console.log(typeof fruites); //objects  In JavaScript, arrays are a type of object.
//functions
function ranit(){
    console.log("hello world");
}
console.log(typeof ranit); //function
ranit();

//alert not working in node js environment but it works in browser console
alert("Ranit");
//stack memory store primitive data types and heap memory store reference data types.
//stack memory is static memory and heap memory is dynamic memory.
//stack memory is immutable and heap memory is mutable.