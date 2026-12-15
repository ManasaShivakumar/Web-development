const express = require("express");
let app = express();
let port = 8080;

app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.get("/register", (req, res)=> {    
    let {username:user, password:pass} = req.query;   
    res.send(`Standard get request. Welcome ${user}!`);    
});
app.post("/register", (req, res)=> {
    let {username:user, password:pass} = req.body;   
    res.send(`Standard post request. Welcome ${user}!`); 
});

app.listen(port, () => {
    console.log("listening");
});

