// function hello(){
//     console.log("Hello!");
// }

// hello();

// function rollDice(){
//     let rand = Math.floor(Math.random()*6)+1;
//     console.log(rand);
// }

// rollDice(); 

// function sum(a , b){
//     console.log(a+b);
// }

// sum(1, 2);
// sum(47865, 78965213);
// sum(5);

// function info(name, age){
//     console.log(name, age);
// }

// info("man", 18);

// function average(a, b, c){
//     console.log((a+b+c)/3);
// }
// average(19, 25, 30);

// function numTables(n){
//     for(let i=1; i<=10; i++){
//         console.log(n*i);
//     }
// }

// numTables(12);

// function sum2(a, b){
//     return a+b;
// }

// function sumOfnum(n){
//     let sum = 0;
//     for(let i=1; i<=n; i++){
//         sum += i;
//     }
//     return sum;
// }
// console.log(sumOfnum(15));

// function concatenate(arr){
//     let str ="";
//     for(let i=0; i<arr.length; i++){
//         str += arr[i]+" ";
//     }
//     return str;
// }

// console.log(concatenate(["Manasa", "B", "S", "is", "good", "girl"]));


// {
//     let a = 5;
// }

// console.log(a);

// let greet = "hello";
// function changeGreet() {
//     let greet = "namaste";
//     console.log(greet);
//     function innerGreet() {
//         console.log(greet);
//     }
// }
// console.log(greet);
// changeGreet();


// let sum = function(a , b){
//     return a+b;
// }

// // console.log(sum(2,3));

// sum = function(){
//     return "hello";
// }

// function multipleGreet(func, n){
//     for(let i=1; i<=n; i++){
//         func();
//     }
// }
// let greet = function(){
//     console.log("hello");
// }
// multipleGreet(greet, 120);

// function oddEvenTest(request){
//     if(request == "odd"){
//         return function(n){
//             console.log(!(n % 2 == 0));
//         }
//     }
//     else if(request == "even"){
//         return function(n){
//             console.log(n%2 == 0);
//         }
//     }
// }

// const calculator = {
//     add : function(a,b){
//         return a+b;
//     },
//     sub : function(a,b){
//         return a-b;
//     },
//     mul : function(a,b){
//         return a*b;
//     }
// };

const calculator = {
    add(a,b){
        return a+b;
    },
    sub(a,b){
        return a-b;
    },
    mul(a,b){
        return a*b;
    }
};