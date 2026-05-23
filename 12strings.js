// let name="Ranit Masanta $ 123";
// console.log(name);
// console.log(name.length);
// //Declaration of string
// let name1="Ranit Masanta";//static string
// let name2='Ranit Masanta';//static string
// let name3=`Ranit Masanta`;//dynamic string
// console.log(name1);
// console.log(name2);
// console.log(name3);

//concatination of string
// let firstname="Ranit";
// let lastname="Masanta";
// console.log(firstname + " " + lastname);
// //template literals
// console.log(`Hello ${firstname} ${lastname}!`);

//escaping characters
// let text="Hello\nWorld!"; //\n is used to add a new line
// console.log(text);
//single quote
// let text="Hello\'World";
// console.log(text);
// //double quote
// let text1="Hello\"World\"";
// console.log(text1);
// //backslash
// let text2="Hello\\World";
// console.log(text2);

//Dynamic string using template literals
let name="Ranit";
let age=22;
let text=`My name is ${name} and my age is${age}`;
console.log(text);
//String Methods 
//string length
let str="Ranit";
console.log(str.length);
//toUpperCase
console.log(str.toUpperCase());
//toLowerCase
console.log(str.toLowerCase());
//charAt
console.log(str.charAt(0));
//indexOf
console.log(str.indexOf("a"));  
//includes
console.log(str.includes("a"));
//substring and slice is practically same but slice can take negative index and substring cannot take negative index
console.log(str.substring(0,3)); //start index and end index
console.log(str.slice(0,3));
//replace
console.log(str.replace("R","M"));
//split
console.log(str.split("a")); //split by a
let str1="HTML,CSS,JS";
console.log(str1.split(",")); //split by comma
//trim
let str2="   Ranit   ";
console.log(str2.trim()); //remove whitespace from both sides
//concat
let str3="Hello";
let str4="World";
console.log(str3.concat(" ", str4)); //concat with space in between






