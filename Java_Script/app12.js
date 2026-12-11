// // let jsondata = '{"activity":"Invite some friends over for a game night","type":"social","participants":4,"price":0,"link":"","key":"6613428","accessibility":0.2}';

// // let validJson = JSON.parse(jsondata);

// // let student = {
// //     name : "Shradha",
// //     marks : 96
// // };

// //let url;
// //let url2;

// // fetch(url)
// // .then((res) =>{
// //     console.log(res);
// //     return res.json();
// // })
// // .then((data) =>{
// //     console.log(data.fact);
// // })
// // .catch((err) =>{
// //     console.log(err);
// // })

// // async function getFacts() {
// //     try {
// //         let res = await fetch(url);
// //         let data = await res.json();
// //         console.log(data.fact);
// //     }
// //     catch(e){
// //         console.log("error -",e);
// //     }
// // }

// let para = document.querySelector("p");
// let btn = document.querySelector("button");
// // async function catFacts() {
// //     try {
// //         let res = await axios.get(url);
// //         return res.data.fact;
// //     }
// //     catch(e){
// //         console.log(e);
// //         return "No data found";
// //     }
// // }

// // btn.addEventListener("click", async ()=> {
// //     let fact = await catFacts();
// //     para.innerText = fact;
// // });

// async function dogImages() {
//     try {
//         let res = await axios.get(url2);
//         return res.data.message;       
//     }
//     catch{
//         console.log(e);
//         return "Images are not found";
//     }
// }

// btn.addEventListener("click", async () =>{
//     let Img = await dogImages();    
//     para.innerHTML = `<Img src="${Img}" alt="Not found">`;    
// });

// let url = "https://icanhazdadjoke.com/";

// async function getJokes(){
//     try{
//         let config = {headers :{Accept : "application/json"}};
//         let res = await axios.get(url, config);

//         console.log(res.data.joke);
//     }catch(e){
//         console.log(e);
//     }
// }

let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");
let inp = document.querySelector("input");

async function getUniversity(country){
    try{
        let res = await axios.get(url+country);
        return res.data;
    }catch(e){
        console.log(e);
        return "not found";
    }
}

btn.addEventListener("click", async () =>{
    let country = inp.value;
    let colleges = await getUniversity(country);
    showcall(colleges);
});

let list = document.querySelector(".list");
function showcall(colleges){
    list.innerText = "";
    for(cal of colleges){
        let li = document.createElement("li");
        li.innerText = cal.name;
        list.appendChild(li);
    }
};

