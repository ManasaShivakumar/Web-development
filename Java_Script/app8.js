// let smallImges = document.getElementsByClassName("oldImg");

// for(let i=0; i<smallImges.length; i++){
//     smallImges[i].src = "assets/spiderman_img.png";
// };

// let links = document.querySelectorAll('.box a');

// for(link of links){
//     link.style.color = 'green';
// };


let newP = document.createElement('p');
newP.innerText = "Hey I'm red!";
newP.style.color = 'red';
let body = document.querySelector("body");
body.prepend(newP);
let h3 = document.createElement('h3');
h3.innerText = "I'm a blue h3";
h3.style.color = 'blue';
body.prepend(h3);
let div = document.createElement('div');
div.classList.add("container");
body.prepend(div);
let h1 = document.createElement('h1');
h1.innerText = "I'm in a div";
div.appendChild(h1);
let para = document.createElement('p');
para.innerText = "ME TOO!";
div.appendChild(para);
