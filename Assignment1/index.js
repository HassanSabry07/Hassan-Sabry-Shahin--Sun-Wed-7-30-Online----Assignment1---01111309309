// ============Part 1 =============
// Q1 Convert the string "123" to a number and add 7.

// let x="123";
// let y=7;
// let sum = Number(x) + y;
// console.log(sum);


// Q2 Check if the given variable is falsy and return "Invalid" if it is.

// let value =0;

// if(!value){
//     console.log("invalid");
// }


// Q3 Use for loop to print all numbers between 1 and 10, skipping even numbers using continue

// for(let i=0; i<=10; i++){
//     if(i%2==0){
//         continue
//     }
//     console.log(i);
// }

// Q4 Create an array of numbers and return only the even numbers using filter method.

// const arr=[1,2,3,4,5]
// const result = arr.filter((ele)=>{
//     return ele%2==0
// })
// console.log(result);


// Q5 Use the spread operator to merge two arrays, then return the merged array.
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const result =arr1.concat(arr2);
// console.log(result);


// Q6 Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday).

// let num = 2;

// switch(num){
//     case 1:
//         console.log("Sunday");
//         break;
//     case 2:
//         console.log("Monday");
//         break;
//     case 3:
//         console.log("Tuesday");
//         break;
//     case 4:
//         console.log("Wednesday");
//         break;
//     case 5:
//         console.log("Thursday");
//         break;
//     case 6:
//         console.log("Friday");
//         break;
//     case 7:
//         console.log("Saturday");
//         break;
//     default:
//         console.log("Invalid number");
// }


// Q7 Create an array of strings and return their lengths using map method.

// const arr = ["a", "ab", "abc"];
// const res=arr.map((ele)=>{
//     return ele.length
// })
// console.log(res);

//Q8 Write a function that checks if a number is divisible by 3 and 5.
// let x= 15;
// function check (num){
//     if (num%3==0 && num%5==0){
//         console.log("Divisible by both");
// }
// }

// check(x);

// Q9 Write a function using arrow syntax to return the square of a number

// let x=5;
// const square = (num)=>{
//     return num*num;
// }
// console.log(square(x));


// Q10 Write a function that destructures an object to extract values and returns a formatted string.

// const person = {name: 'John', age: 25};

// function format({name, age}){
//     return `${name} is ${age} years old`;
// }
// console.log(format(person));

// Q11 11.Write a function that accepts multiple parameters (two or more) and returns their sum.

// function sum(){
//     let total =0;
//     for(let i=0; i<arguments.length; i++){
//         total += arguments[i];
//     }
//     return total;
// }
// console.log(sum(1,2,3,4,5));

// Q12 Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.
// function delayedSuccess(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             resolve("Success");
//         },3000);
//     });
// }

// delayedSuccess().then((message)=>{
//     console.log(message);
// });

// // Q13 Write a function to find the largest number in an array.
// // const arr = [1,3,7,2,4];
// // function findLargest(arr){
// //     let largest = arr[0];
// //     for(let i=1; i<arr.length; i++){
// //         if(arr[i]>largest){
// //             largest = arr[i];
// //         }}
// //     return largest;
// // }
// // console.log(findLargest(arr));

// // Q14 Write a function that takes an object and returns an array containing only its keys.

// const obj ={name:"john" , age:30}
// function getKeys(key){

//     return Object.keys(key);
// }
// console.log(getKeys(obj));

// Q15 Write a function that splits a string into an array of words based on spaces.

// const str = "The quick brown fox";
// function splitString(s){
//     return s.split(" ");
// }
// console.log(splitString(str));


// ============Part 2 =============
//Q1 What is the difference between forEach and for...of? When would you use each?

// forEach is a method that executes a provided function once for each array element. It does not support break or continue statements, and it cannot be used with async/await.
// for...of is a loop that iterates over iterable objects like arrays, strings, maps, etc. It supports break and continue statements, and it can be used with async/await.






// Q2 What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.

// hoisting is a behavior in JavaScript where variable and function declarations are moved to the top of code. This means that you can use variables and functions before they are declared in the code.
// Example of hoisting with var
// console.log(x); // undefined
// var x = 5;

// TDZ which a let or const cant accsess before intailization, and lead to error
// Example of TDZ with let
// console.log(y); // Reference error: cant access 'y' before initialization
// let y = 10;

// Q3 What are the main differences between == and ===?

// == compares only value, ignore data type
// == perform type coercion -> convert the values to the same type before comparison

// === compares both value and data type
// === no type conversion if type is different, result always false


// Q4 Explain how try-catch works and why it is important in async operations.
// async is a modern way to handle Promise in JS , try-catch is used to handle error that may occur during code 
// try block is used to write the actual code, if error occurs it is caught in catch block then return error message
// try{
//     let result = await async function();
// }catch(error){
//     console.log("Error", error);
// }




// Q5 What’s the difference between type conversion and coercion? Provide examples of each.

// type coercion -> convert the values to the same type before comparison
// 5 == '5' -> true 
// type conversion -> manually convert one data type to another using built-in functions like Number(), String(), Boolean()
// string(123)->"123" number -> string


// ===========Part 3 =============

