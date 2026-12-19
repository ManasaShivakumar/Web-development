const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require("uuid");

let app = express();

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "/public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta_app",
  password: "Manasabs@2004",
});

app.get("/", (req, res) => {
  let q = `SELECT COUNT(*) FROM user`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let count = result[0]["COUNT(*)"];
      res.render("home.ejs", { count });
    });
  } catch (err) {
    console.log(err);
    res.send("Error in DataBase");
  }
});

app.get("/user", (req, res) => {
  let q = `SELECT * FROM user`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let userInfo = result;
      res.render("show.ejs", { userInfo });
    });
  } catch (err) {
    console.log(err);
    res.send("Error in DataBase");
  }
});

app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      res.render("edit.ejs", { user });
    });
  } catch (err) {
    console.log(err);
    res.send("Error in DataBase");
  }
});

app.patch("/user/:id", (req, res) => {
  let { id } = req.params;
  let newuserName = req.body.username;
  let newpassword = req.body.password;

  let query = `SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query(query, (err, result) => {
      if (err) throw err;
      let userpassword = result[0].password;
      if (newpassword != userpassword) {
        res.send("WRONG password");
      } else {
        let q = `UPDATE user SET username = '${newuserName}' WHERE id = '${id}'`;
        connection.query(q, (err, result) => {
          if (err) throw err;
          res.redirect("/user");
        });
      }
    });
  } catch (err) {
    console.log(err);
    res.send("Error in DataBase");
  }
});

app.get("/user/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/user/new", (req, res) => {
  let { username, email, password } = req.body;
  let newId = uuidv4();
  let q = `INSERT INTO user (id, username, email, password) VALUES ('${newId}', '${username}', '${email}', '${password}')`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      console.log(result);
      res.redirect("/user");
    });
  } catch (err) {
    console.log(err);
    res.send("Error in DataBase");
  }
});

app.get("/user/:id/delete", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      res.render("delete.ejs", { user });
    });
  } catch (err) {
    console.log(err);
    res.send("Error in DataBase");
  }
});

app.delete("/user/:id", (req, res) => {
  let { id } = req.params;
  let newpassword = req.body.password;
  let query = `SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query(query, (err, result) => {
      if (err) throw err;
      let userpassword = result[0].password;
      if (newpassword != userpassword) {
        res.send("WRONG password");
      } else {
        let q = `DELETE FROM user WHERE id = '${id}'`;
        connection.query(q, (err, result) => {
          if (err) throw err;
          res.redirect("/user");
        });
      }
    });
  } catch (err) {
    console.log(err);
    res.send("Error in DataBase");
  }
});

app.listen("8080", () => {
  console.log("listening");
});

