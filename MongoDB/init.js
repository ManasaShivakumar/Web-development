const mongoose = require("mongoose");

const Chat = require("./models/chat.js");


main()
  .then(() => {
    console.log("connection successfull");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}


Chat.insertMany([
    {
        from: "adam",
        to: "eve",
        msg: "send me your photo",
        created_at : new Date()
    },
    {
        from: "bob",
        to: "casey",
        msg: "how are you?",
        created_at : new Date()
    },
    {
        from: "donald",
        to: "tony",
        msg: "come to our home",
        created_at : new Date()
    },
    {
        from: "rohith",
        to: "kums",
        msg: "can you tell me your laptop model details",
        created_at : new Date()
    },
    {
        from: "harshitha",
        to: "aishwarys",
        msg: "had your breakfast",
        created_at : new Date()
    },
    {
        from: "sumith",
        to: "keshav",
        msg: "can we go for a movie",
        created_at : new Date()
    },
    {
        from: "koushiki",
        to: "jagdhathri",
        msg: "just follow me",
        created_at : new Date()
    },
    {
        from: "sandhya",
        to: "girija",
        msg: "are you coming today",
        created_at : new Date()
    },
    {
        from: "spiderman",
        to: "ironman",
        msg: "we have to protect our people",
        created_at : new Date()
    },
]);