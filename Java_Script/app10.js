let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click", function () {
  console.log("div clicked");
});

ul.addEventListener("click", function (event) {
  event.stopPropagation();
  console.log("ul clicked");
});

lis.forEach((el) => {
  el.addEventListener("click", function (event) {
    event.stopPropagation();
    console.log("lis clicked");
  });
});
