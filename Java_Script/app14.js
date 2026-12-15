// let arr = [1,2,3];
// arr.sayhello = () => {
//     console.log("hello!");
// };

// function personMaker(name, age){
//     let person = {
//         name : name,
//         age : age,  
//         talk(){
//             console.log("I can talk");
//         }      
//     };
//     return person;
// };

// function person(name, age){
//     this.name = name;
//     this.age = age;
// };
// person.prototype.talk = ()=>{"i can talk"};


// let p1 = new person("bob", 25);
// let p2 = new person("eve", 27);



class person{
    constructor(name, age){
        this.name = name;
        this.age = age;
    };
    talk(){
        console.log("I can talk");
    }
};

let p1 = new person("bob", 25);

class student extends person{
    constructor(name, age, marks){
        super(name, age);
        this.marks = marks;
    }
    greet(){
        console.log("hello");
    }
};

let s1 = new student("bobi", 25, 95);