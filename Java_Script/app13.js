// let args = process.argv;
// for (let i=2; i<args.length; i++){
//     console.log("hello,",args[i]);
// }

// let obj = require("./math");

// console.log(obj);
// console.log(obj.sum(2, 5));
// console.log(obj.pi);

// let info = require("./Fruits");

// console.log(info);

// for(data of info){
//     console.log(data.name, data.color);
// };

import {sum, mul} from "./math.js";

console.log(sum(1,2), mul(6, 5));