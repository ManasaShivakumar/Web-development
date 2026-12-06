// for(let i=0; i<=5; i++){
//     console.log(i);
// }

// for(let i=10; i>0; i--){
//     console.log(i);
// }


// for(let i=1; i<=15; i=i+2){
//     // if(i % 2 != 0){
//     //     console.log(i);
//     // }
//     console.log(i);
// }

// for(let i=2; i<=10; i=i+2){
//     console.log(i);
// }

// for(let i=1; i<=10; i++){
//     console.log(5*i);
// }

// for(let i=1; i<=3; i++){
//     for(let j=1; j<=10; j++){
//         console.log(i*j);
//     }
// }

// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// const favMovie = "Ramayana";
// let guess = prompt("guess my favorite movie");
// while((guess != favMovie) && (guess != "quit")){
//     guess = prompt("wrong! try to guess agian or u can quit");
// }
// if(guess == favMovie){
//     console.log("Congrats!!");
// }
// else{
//     console.log("you quit");
// }


// let fruits = ["banana", "apple", "mango", "pineapple", "litchi"];
// for(let i=0; i<fruits.length; i++){
//     console.log(i, fruits[i]);
// }

// let eat = [["banana", "mango","pineapple","apple"],["tomato","carrot","onion"]];
// for(let i=0; i<eat.length; i++){
//     console.log(`row ${i}`);
//     for(let j=0; j<eat[i].length; j++){
//         console.log(eat[i][j]);
//     }
// }

// let fruits = ["banana", "apple", "mango", "pineapple", "litchi"];
// for(fruit of fruits){
//     console.log(fruit);
// }

// for(char of "apnacollege"){
//     console.log(char);
// }


// let eat = [["banana", "mango","pineapple","apple"],["tomato","carrot","onion"]];
// for(outer of eat){
//     for(inner of outer){
//         console.log(inner);
//     }
// }


let todo = [];

let req = prompt("Please enter ur request");

while(true){
    if(req == "quit"){
        console.log("quitting app");
        break;
    }
    else if(req == "list"){
        console.log("---------");
        for(let i=0; i<todo.length; i++){
            console.log(i , todo[i]);
        }
        console.log("---------");
    }
    else if(req == "add"){
        let task = prompt("please enter the task u want to add");
        todo.push(task);
        console.log("task added");
    }
    else if(req == "delete"){
        let idx = prompt("please enter the index of task u want to delete");
        todo.splice(idx,1);
        console.log("task deleted");
    }
    else{
        console.log("wrong request");
    }
    req = prompt("please enter your request");
}