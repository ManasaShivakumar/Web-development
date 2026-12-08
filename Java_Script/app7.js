// let arr = [1, 2, 3, 4, 5, 6];

// // function print(el){
// //     console.log(el);
// // }

// // arr.forEach(print);

// arr.forEach((el) => {
//     console.log(el)
// });

// let arr = [
//   {
//     name: "aman",
//     marks: 95,
//   },
//   {
//     name: "shradha",
//     marks: 99,
//   },
//   {
//     name: "rajath",
//     marks: 85,
//   },
// ];

// arr.forEach((el) => {
//   console.log(el.marks);
// });

// let arr2 = [1, 2, 3, 4, 5, 6];

// let newArr = arr2.map(function (el) {
//   return el * el;
// });

// let gpa = arr.map((el) => {
//   return el.marks / 10;
// });

// let num = arr2.filter((num) => num % 2 == 0);

// let num = [1, 12, 2, 3, 20, 4, 5, 6];

// let final = num.reduce((res, el) => (res+el));

// let num2 = [1, 12, 2, 3, 20, 4, 5, 6];

// let result = num2.reduce((max, el) => {
//     if(max > el){
//         return max;
//     }else{
//         return el;
//     }
// });

// let val = [10, 20, 30, 560, 36];
// let res = val.every((el) => (el % 10 == 0));

// let minimum = val.reduce((min, el) => {
//     if(min < el){
//         return min;
//     }else{
//         return el;
//     }
// });

// function sum(a, b=3){
//     return a+b;
// }

// let odd= [1, 3, 5, 7];
// let even = [2, 4, 6, 8];
// let nums = [...even, ...odd];

// let data = {
//     email : "ironman@gmail.com",
//     password : "abcd"
// };

// let dataCopy = {...data.email};

// let obj1 = {...[1, 2, 3]};

// function sum(...args) {
//   return args.reduce((sum, el) => sum + el);
// }

// function min(msg, ...args){
//     console.log(msg);
//     return args.reduce((min, el) =>{
//         if(min < el){
//             return min;
//         }else{
//             return el;
//         }
//     });
// }

let names = ["tony", "bruce", "steve", "peter"];
let [winner, runner] = names;
console.log(winner, runner);

let student = {
    name : "karan",
    age : 14,
    class : 9,
    username : "karan@123",
    pwd : 1234
};

let {username: user, pwd : pass, age = 25} = student;