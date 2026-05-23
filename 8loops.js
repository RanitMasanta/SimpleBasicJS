//for loops
//syntax
// for(initialization; condition; increment/decrement){
//     //code to be executed
// }
//example
// for (let i = 0; i < 6; i++) {
//     console.log(i);
// }
//for in loop
//syntax
// for(variable in object){
//     //code to be executed
// }
//example
// let person = {
//     name: "Ranit",
//     age: 24,
//     city: "Kolkata"
// }
// for (let key in person) {
//     console.log(key +": "+person[key]);
    
// }
//for of loop
//syntax
// for(variable of iterable){
//     //code to be executed
// }
//example
// let fruites=["Apple","Banana","Orange"];
// for (let fruit of fruites) {
//     console.log(fruit);
// }
// //Real life example
// const students=[
//     {name:"Ranit",age:24,city:"Kolkata"},
//     {name:"Masanta",age:25,city:"Delhi"},
//     {name:"HI",age:26,city:"Mumbai"}
// ]
// for (let student of students) {
//     console.log(student.name+" is "+student.age+" years old and lives in "+student.city);
// }
//while loop
//difference between while loop and do while loop is that while loop checks the condition before executing the code block and do while loop checks the condition after executing the code block at least once.
//syntax
// while(condition){
//     //code to be executed
// }
// let i=0;
// while(i<5){
//     console.log(i);
//     i++;
// }
//do while loop
//syntax
// do{
//     //code to be executed
// }while(condition)
do{
    console.log("Hello World");
}
while(false);
//
let j=0;
do{
    console.log(j);
    j++;
}while(j<5);

//real life example
let password="";
let correctPassword="admin";
do{
    password=prompt("Enter your password:");
}while(password!==correctPassword);
console.log("Welcome!");