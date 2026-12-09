let body = document.querySelector("body");

let input = document.createElement('input');
let btnn = document.createElement('button');
btnn.innerText = "Click me";
body.prepend(input);
body.insertAdjacentElement('beforeend', btnn);

input.placeholder = "userName";
btnn.setAttribute('id', 'btn');
let button = document.querySelector('#btn');
button.style.backgroundColor = "blue";
button.style.color = "white";

let h1 = document.createElement('h1');
h1.innerText = "DOM Practice";
body.prepend(h1);
h1.classList.add("styling");

let para = document.createElement('p');
para.innerHTML = "Apna College <b>Delta</b> Practice";

h1.insertAdjacentElement('afterend', para);



