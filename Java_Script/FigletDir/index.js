const figlet = require('figlet');//no need to put ./ 

figlet("Manasa B S", function (err, data) {
  if (err) {
    console.log("Something went wrong...");
    console.dir(err);
    return;
  }
  console.log(data);
});