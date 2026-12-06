// let student = {
//     name : "Manasa",
//     age : 22,
//     marks : 8.98,
//     hobies :["coding", "reading", "travelling"]
// };

// let post = {
//     username : "Manasa_shivakumar",
//     content : "My first job",
//     likes : 200,
//     reposts : 20,
//     tags : ["@harshitha","@kumudhini"]
// };

// let obj = {
//     1 : 'a',
//     2 : 'b',
//     null : 'c',
//     true : 'd'
// };

// let student = {
//     name : "shradha",
//     age : 23,
//     marks : 94.4,
//     city : "Delhi"
// };

// const classInfo = {
//     aman : {
//         grade : "A+",
//         city : "Delhi"
//     },
//     shradha : {
//         grade : "A",
//         city : "pune"
//     }
// };

// const classInfo = [
//     {
//         name : "aman",
//         grade : "A+"
//     },
//     {
//         name : "shradha",
//         grade : "A"
//     }
// ];

let max = prompt("enter maximum number");

let random = Math.floor(Math.random() * max) + 1;

let guess = prompt("guess the number");

while(true){
    if(guess == "quit"){
        console.log("u quit");
        break;
    }
    else if(guess == random){
        console.log("congrats!!");
        break;
    }
    else if(guess < random){
        guess = prompt("ur guess was too small, try again!");
    }
    else{
        guess = prompt("ur guess was too large, try again!");
    }
}

