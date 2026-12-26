const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const Chat = require("./models/chat.js");
const ExpressError = require("./ExpressError.js");
const app = express();

app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

app.use(express.static(path.join(__dirname, "/public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

main()
  .then(() => {
    console.log("connection successfull");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  res.render("index.ejs", { chats });
});

app.get("/chats/new", (req, res) => {
  res.render("new.ejs");
});

app.post(
  "/chats",
  asyncWrap(async (req, res, next) => {
    let { from, msg, to } = req.body;
    const newChat = new Chat({
      from: `${from}`,
      msg: `${msg}`,
      to: `${to}`,
      created_at: new Date(),
    });
    await newChat.save();
    res.redirect("/chats");

    next(err);
  }),
);

function asyncWrap(fn) {
  return function (req, res, next) {
    fn(req, res, next).catch((err) => next(err));
  };
};

app.get(
  "/chats/:id/edit",
  asyncWrap(async (req, res, next) => {
    let id = req.params.id;
    let chat = await Chat.findById(`${id}`);
    if (!chat) {
      next(new ExpressError(404, "chat not found"));
    }
    res.render("edit.ejs", { chat });
  }),
);

app.put("/chats/:id", async (req, res) => {
  let id = req.params.id;
  let newmsg = req.body.msg;
  await Chat.findByIdAndUpdate(
    `${id}`,
    { msg: `${newmsg}` },
    { runValidators: true },
  );
  console.log("updated");
  res.redirect("/chats");
});

app.delete("/chats/:id", async (req, res) => {
  let id = req.params.id;
  await Chat.findByIdAndDelete(`${id}`);
  console.log("Deleted");
  res.redirect("/chats");
});

app.get("/", (req, res) => {
  res.send("root is working");
});

const handleValidationErr = (err) =>{
  console.log("This was a Validation error. please follow the rules");
  console.dir(err.message);
  return new ExpressError(404, "Validation Error");
}
app.use((err, req, res, next) => {
  if(err.name === "ValidationError"){
    err = handleValidationErr(err);
  }
  next(err);
});

app.use((err, req, res, next) => {
  let { status = 500, message = "page not found" } = err;
  res.status(status).send(message);
});

app.listen("8080", () => {
  console.log("listening");
});
