//scope
//Global scope
// let name="Ranit";
// function fun()
// {
//     console.log(name);
// }
// console.log(name);
// fun();
//local scope or function scope
// function fun1()
// {
//     let name="Masanta";
//     console.log(name);
// }
// fun1();
//Block scope its not applicable for var but applicable for let and const
// {
//     let a=10;
//     let b=20;
//     console.log(a+b);
// }
// console.log(a+b);//error because a and b are not defined outside the block  
//Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top before code execution. behavior  are different 
//Hosting
// let a=10;
// console.log(a);
// //When code is executed engine read this way
// var a;
// console.log(a);
// a=10;
///


///let and const are not hoisted but they are in temporal dead zone
// let a;
// console.log(a);
// a=10;



//function hosting
//function is fully hoisted 
// fun("Ranit");
// function fun(parameter)
// {
//     console.log(`Hello ${parameter}`);
// }
// fun("Ranit");
//arrow function is not hoisted

const arrowFun = (parameter) => 
{
    console.log(`Hello ${parameter}`);
}
arrowFun("Ranit");
//function expression is not hoisted