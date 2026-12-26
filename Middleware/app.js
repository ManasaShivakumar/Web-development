const express = require("express");
const app = express();
const ExpressError = require("./ExpressError.js");


// app.use((req, res, next) => {
//     req.time = new Date(Date.now()).toLocaleDateString();
//     console.log(req.method, req.hostname, req.path, req.time);
//     next();
// });

app.use("/random", (req, res, next) => {
    console.log("I am only for random page");
    next();
});

const checkToken = (req,res,next) => {
    let {token} = req.query;
    if(token === "giveaccess"){
        next();
    }
    else{
        throw new ExpressError(401, "ACCESS DENIED!");
    }
};

app.get("/api", checkToken, (req,res) => {
    res.send("data");
});



app.get("/random", (req, res) => {
    res.send("random page");
});

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});

app.get("/err", (req, res) => {
    abcd = abcd
});

app.get("/admin", (req, res) => {
    throw new ExpressError(403, "Access to admin is Forbidden");
});

app.use((err, req, res, next) => {
    console.log("-------ERROR 1-------");
    let {status=500, message="Something went wrong"} = err;
    res.status(status).send(message);
});



// app.use((req, res) => {
//     res.send("page not found");
// });

app.listen("8080", () => {
    console.log("Listening to port 8080");
});
