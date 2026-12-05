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

const favMovie = "Ramayana";
let guess = prompt("guess my favorite movie");
while((guess != favMovie) && (guess != "quit")){
    guess = prompt("wrong! try to guess agian or u can quit");
}
if(guess == favMovie){
    console.log("Congrats!!");
}
else{
    console.log("you quit");
}
