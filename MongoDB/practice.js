const mongoose = require("mongoose");

main()
  .then(() => {
    console.log("connection successfull");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    uppercase: true,
    required: true,
  },
  author: {
    type: String,
  },
  price: {
    type: Number,
    min: [1, "price is too low"]
  },
  discount: {
    type: Number,
    default: 0,
  },
  genre: [String],
  category: {
    type: String,
    enum: ["fiction", "non-fiction"],
  },
});

const Book = mongoose.model("Book", bookSchema);

Book.findByIdAndUpdate(
  "6b2897640e85d5c30e288838",
  { price: -100 },
  { runValidators: true },
)
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err.errors.price.properties.message);
  });

// const book1 = new Book({
//   title : "atomic habits",
//   price : 500,
//   category : "fiction",
//   genre : ['self-help', 'personal development', 'neuroscience']
// });
// book1.save().then((res) =>console.log(res));

// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   age: Number,
// });

// const User = mongoose.model("User", userSchema);

// const user1 = new User({ name: "Adam", email: "adam@gmail.com", age: 29 });

// const user2 = new User({ name: "eve", email: "eve@yahoo.in", age: 32 });

// User.insertMany([
//   { name: "tony", email: "tony@gmail.com", age: 48 },
//   { name: "casey", email: "casey@gmail.com", age: 26 },
//   { name: "donald", email: "donald@gmail.com", age: 30 },
// ]).then((data) => {
//   console.log(data);
// });

// User.findById("6b276501913ea6b681643a62").then((res) => {
//   console.log(res);
// });

//User.updateOne({age : {$eq :42}}, {age : 65}).then((res) => console.log(res));

// User.findByIdAndUpdate(
//   "6b2769fc7fc5c6cff3b15394",
//   { name: "tina", email: "tina@gmail.com" },
//   { new: true }).then((res) => console.log(res));

//User.findOneAndDelete({name : 'donald'}).then(res => console.log(res));

// user1.save();

// user2
//   .save()
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
