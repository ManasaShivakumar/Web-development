// console.log("First question");
// let num = 200;
// if(num%10 === 0){
//     console.log("good");
// }
// else{
//     console.log("bad");
// }

// console.log("Second question");
// let name = prompt("Enter your name");
// let age = prompt("Enter your age");
// let msg = name+" is "+age+" years old";
// alert(msg);

console.log("Third question");
let quarter = 4;
switch(quarter){
    case 1:
        console.log("January, February, March");
        break;
    case 2:
        console.log("April, May, June");
        break;
    case 3:
        console.log("July, August, September");
        break;
    case 4:
        console.log("October, November, December");
        break;
    default:
        console.log("Invalid!");
}

console.log("Fourth question");
let str = "Anuradha";
if((str[0] === 'a' || str[0] === 'A') && str.length > 5){
    console.log("Golden String");
}
else{
    console.log("Not a Golden String");
}


console.log("Fifth Quetion");
let x = 100;
let y = 1200;
let z = 500;
if((x > y) && (x > z)){
    console.log(`${x} is greater`);
}
else if(y > z){
    console.log(`${y} is greater`);
}
else{
    console.log(`${z} is greater`);
}

console.log("Sixth Question");
let num1 = 320222;
let num2 = 1542;
let rem1 = num1 % 10;
let rem2 = num2 % 10;
if(rem1 === rem2){
    console.log(`${num1} and ${num2} having same last digit`);
}
else{
    console.log(`${num1} and ${num2} not having same last digit`);
}
