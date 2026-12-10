let h1 = document.querySelector("h1");

function changeColor(color, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(function () {
        let num = Math.floor(Math.random()*10) + 1;
        if(num > 3){
            reject("rejected");
        }
        h1.style.color = color;
        resolve("colore changed");
    }, delay);
  });
}

async function applyclr(){
    try {
        await changeColor("red", 1000);
        await changeColor("green", 1000);
        await changeColor("yellow", 1000);
        changeColor("blue", 1000);
    }catch{
        console.log("error");
    }
    console.log("continued");
    
}

// changeColor("red", 1000, () =>{
//     changeColor("green", 1000, () =>{
//         changeColor("yellow", 1000);
//     });
// });

// changeColor("red", 1000)
//   .then(() => {
//     console.log("red applied");
//     return changeColor("green", 1000);
//   })
//   .then(() => {
//     console.log("green applied");
//     return changeColor("yellow", 1000);
//   })
//   .then(() => {
//     console.log("yellow applied");
//   })
//   .catch(() => {
//     console.log("promise rejected");
//   });

// function savetoDb(data) {
//   return new Promise((resolve, reject) => {
//     let internet = Math.floor(Math.random() * 10) + 1;
//     if (internet > 4) {
//       resolve("success: data saved");
//     } else {
//       reject("failure : weak connection");
//     }
//   });
// }

// savetoDb("Apna College")
//   .then((result) => {
//     console.log(result);
//     console.log("data1 saved");
//     return savetoDb("Manasa");
//   })
//   .then((result) => {
//     console.log(result);
//     console.log("data2 saved");
//     return savetoDb("Welcome");
//   })
//   .then((result) => {
//     console.log(result);
//     console.log("data3 saved");
//   })
//   .catch((error) => {
//     console.log(error);
//     console.log("promise rejected");
//   });

// async function greet() {
//   //throw "404 page not found";
//   return "hello!";
// }

// greet()
//   .then(() => {
//     console.log("resolved");
//   })
//   .catch(() => {
//     console.log("rejected");
//   });

// let some = async() => {};

function getNum() {
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            let num = Math.floor(Math.random()*10)+1;            
            console.log(num);      
            resolve();      
        }, 1000);
    });
};

async function demo() {
    await getNum();
    await getNum();
    getNum();
};

