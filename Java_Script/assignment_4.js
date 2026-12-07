let arr = [1, 5, 85, 96, 47, 20, 34, 65, 74, 98];
let num = 10;

function getLargerNum(arr, num){
    for(let i=0; i<=arr.length; i++){
        if(arr[i] > num){
            console.log(arr[i]);
        }
    }
};

getLargerNum(arr, num);

let str = "abcdabcdefgggh"

function getUnique(str){
    let ans = "";
    for(let i=0; i<str.length; i++){
        let char = str[i];
        if(ans.indexOf(char) == -1){
            ans += char;
        }
    }
    return ans;
}

console.log(getUnique(str));

let country = ["Australia", "Germany", "United States of America"];

function getLongest(country){
    let ansIdx = 0;
    for(let i=0; i<country.length; i++){
        let ansLen = country[ansIdx].length;
        let currLen = country[i].length;
        if(currLen > ansLen){
            ansIdx = i;
        }
    }
    return country[ansIdx];
}

console.log(getLongest(country));

let start = 20;
let end = 100;

let diff = end - start;

console.log(Math.floor(Math.random() * diff) + start);

