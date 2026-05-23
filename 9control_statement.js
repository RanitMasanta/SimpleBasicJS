//control statements
// let age=18;
// if (age>=18)
// {
//     console.log("you are adult");
// }
// else{
//     console.log("you are not adult");
// }
// //
// let marks=80;
// if (marks>=80)
// {
//     console.log("Grade A+");
// }
// else if (marks>=60)
// {
//     console.log("Grade A");

// }
// else if (marks>=40)
// {
//     console.log("Grade B");
// }
// else if (marks>=30)
// {
//     console.log("Grade C");
// }
// else{
//     console.log("fail");
// }
//switch statement
//  let day=2;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday"); 
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day");
// }
//Ternary operator
//syntax
// condition ? expression1 : expression2;
//example
// let age=18;
// let result=age>=18?"you are adult":"you are not adult";
// console.log(result);
//real life example
let islogin=false;
// if (islogin) {
//     console.log("Welcome to the dashboard");
// }
// else{
//     console.log("Please login ");
// }
///
let message=islogin? "Welcome to the dashboard":"Please login";
console.log(message);
//multiple statements in ternary operator
let age=8;
let result=age>=18 ? "you are adult" : age>=13 ? "you are teenager": "you are child";
console.log(result);
 