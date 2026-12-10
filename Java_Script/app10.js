// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelectorAll("li");

// div.addEventListener("click", function () {
//   console.log("div clicked");
// });

// ul.addEventListener("click", function (event) {
//   event.stopPropagation();
//   console.log("ul clicked");
// });

// lis.forEach((el) => {
//   el.addEventListener("click", function (event) {
//     event.stopPropagation();
//     console.log("lis clicked");
//   });
// });

let btn = document.querySelector("#add");
let inp = document.querySelector("input");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
  let item = document.createElement("li");
  item.innerText = `${inp.value} `;

  let dltbtn = document.createElement("button");
  dltbtn.innerText = "X";
  dltbtn.classList.add("remove");

  item.appendChild(dltbtn);
  ul.appendChild(item);
  inp.value = null;
});

//EVENT DELIGATION
ul.addEventListener("click", function (event) {
  if (event.target.nodeName == "BUTTON") {
    let ele = event.target.parentElement;
    ele.remove();
  }
});

