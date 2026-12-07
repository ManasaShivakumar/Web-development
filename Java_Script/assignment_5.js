const arrayAverage = (arr)=>{
    let avg = 0;
    for(let i=0; i<arr.length; i++){
        avg += arr[i];
    }
    return (avg/arr.length);
}

const isEven = n => ((n%2 == 0));


const object = {
    message: 'Hello, World!',
    logMessage() {
        console.log(this.message);
    }
};
setTimeout(object.logMessage, 1000);

