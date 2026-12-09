// let btn = document.querySelectorAll("button");

// let sayHello = () => {
//     alert("hello");
//     console.log("Apna college");
// }

// btn.forEach((el) =>{
//     el.onclick = sayHello;
//     el.onmouseenter = () => {
//         el.style.color="purple";
//     };
//     el.onmouseleave = () => {
//         el.style = null;
//     }
// });

// btn.forEach((el) =>{
//     el.addEventListener("dblclick", function(){
//         console.error("you double clicked")});
//     el.addEventListener("mouseenter", function(){
//         el.style.backgroundColor = "yellow";
//         el.style.color = "red";
//     });
//     el.addEventListener("mouseleave", function(){
//         el.style = null;
//     })
// });

// let btn = document.querySelector("button");

// let getRandom = () => {
//   let red = Math.floor(Math.random() * 255);
//   let green = Math.floor(Math.random() * 255);
//   let blue = Math.floor(Math.random() * 255);
//   let color = `rgb(${red}, ${green}, ${blue})`;
//   return color;
// };

// btn.addEventListener("click", function () {
//   let h3 = document.querySelector("h3");
//   let randomColor = getRandom();
//   h3.innerText = randomColor;
//   let div = document.querySelector("div");
//   div.style.backgroundColor = randomColor;
// });

// let btn = document.querySelector("button");
// let p = document.querySelector("p");
// let h3 = document.querySelector("h3");
// let h1 = document.querySelector("h1");

// function changeColor(){
//     this.style.backgroundColor = "yellow";
// }

// btn.addEventListener("click", changeColor);
// p.addEventListener("click", changeColor);
// h3.addEventListener("click", changeColor);
// h1.addEventListener("click", changeColor);

//let inp = document.querySelector("input");
// inp.addEventListener("keydown", function(){
//     this.style.backgroundColor = "yellow";
// });
// inp.addEventListener("keyup", function(){
//     this.style = null;
// });

// inp.addEventListener("keydown", function(event){
//     console.log(event);
// });

let frm = document.querySelector("form");

frm.addEventListener("submit", function(event){
    event.preventDefault();
    // let user = document.querySelector("#user");
    // let pass = document.querySelector("#pass");   
    // let user = this.elements[0];
    // let pass = this.elements[1];
    // console.log(user.value);
    // console.log(pass.value);
});

let user = frm.elements[0];

user.addEventListener("change", function(){
    console.log("change event");
    console.log(this.value);
});
user.addEventListener("input", function(){
    console.log("input event");
    console.log(this.value);
});
