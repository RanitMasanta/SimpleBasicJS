//Heap memory example
let person1={
    name:"Ranit",
    age:22,
    city:"Kolkata"
}
let person2=person1;
person2.name="Rahul";
console.log(person1.name); //Rahul
console.log(person2.name); //Rahul

//stack memory store primitive data types and heap memory store reference data types.
//stack memory is static memory and heap memory is dynamic memory.
//stack memory is immutable and heap memory is mutable.



//stack memory example
let a=20;
let b=a;
b=30;
console.log(a);
console.log(b);