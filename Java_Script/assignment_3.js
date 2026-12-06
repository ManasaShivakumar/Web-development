let arr = [1 ,2, 3, 4, 5, 6, 2, 3];
let num = 2;
for(let i=0; i<arr.length; i++){
    if(arr[i] == num){
        arr.splice(i, 1);
    }
}


let number = 287152;
let count = 0;
let sum = 0
while(number > 0){
    dig = number % 10;
    sum += dig;
    count++;
    number = Math.floor(number/10);
}
console.log(count);
console.log(sum);


let n = 5;
let fact = 1;
for(let i=1; i<=n; i++){
    fact *= i;
}
console.log(fact);

let largest = 0;
for(let i=0; i<arr.length; i++){
    if(arr[i] > largest){
        largest = arr[i];
    }
}

console.log(largest);