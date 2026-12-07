// const student = {
//     name : "Manasa",
//     age : 19,
//     phy : 89,
//     math : 91,
//     bio : 96,
//     getAvg() {
//         console.log(this);
//         let avg = (this.phy + this.math + this.bio)/3;
//         console.log(`${this.name}'s avg marks = ${avg}`);
//     }
// }

// function getAvg() {
//     console.log(this);
//     let avg = (this.phy + this.math + this.bio)/3;
//     console.log(`${this.name}'s avg marks = ${avg}`);
// }

// console.log("hello");
// console.log("hello");
// try{
//     console.log(a);
// }catch{
//     console.log("variable a is not defined");
// }
// console.log("hello2");
// console.log("hello2");
// console.log("hello2");
// console.log("hello2");

// const sum = (a,b) => (
//     a+b
// );

// const cube = (n) => (
//     n*n*n
// );

// const hello = () => {
//     console.log("hello world");
// }

// const mul = (a,b) => (
//     a * b
// );

// const sub = (a, b) => (a-b);

// console.log("Hi there!");
// setTimeout(()=>{
//     console.log("Apna college");
// }, 4000);
// console.log("Welcome to");

// let id = setInterval(() => {
//     console.log("Apna college");
// }, 2000);

// const student = {
//     name : "aman",
//     marks : 95,
//     prop : this
// };

const square = (n) => (n*n);

let id = setInterval(()=>{
    console.log("Hello World");
}, 2000);

setTimeout(()=>{
    clearInterval(id);
    console.log("clear interval ran");
}, 10000);
