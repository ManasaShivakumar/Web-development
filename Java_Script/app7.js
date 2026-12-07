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


let num = [1, 2, 3, 4, 5, 6];

let final = num.reduce((res, el) => (res+el));
