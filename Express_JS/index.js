const express = require("express");

const app = express();

// console.dir(app);
let port = 3000;

app.listen(port, () => {
    console.log(`app is listening ${port}`);
});

// app.use((req, res) => {
//     // console.log(req);
//     console.log("New incoming request");
//     // res.send({
//     //     name : "Apple",
//     //     color : "red"
//     // });
//     res.send("<h1>Fruits</h1><ul><li>Apple</li><li>orange</li></ul>");
// });

app.get("/", (req, res) => {
    res.send("hello I am root");
});
// app.get("/apple", (req,res) => {
//     res.send("apple path");
// });
// app.get("/orange", (req,res) => {
//     res.send("orange path");
// });

// app.get("/{*splat}", (req, res) => {
//     res.send("path doesn't exist");
// });


app.get("/:username/:id", (req, res) => {
    console.log(req.params);
    let {username} = (req.params);
    res.send(`<h1>hello!, welcome @${username}</h1>`);
});

app.get("/search", (req, res) => {
    let {q} = (req.query);
    if(!q){
        res.send(`<h1>Nothing searched</h1>`)
    }
    res.send(`results for ${q}`);
});