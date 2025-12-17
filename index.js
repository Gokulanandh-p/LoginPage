const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');
const collection = require('./config');

const app = express();
app.use (express.json());
app.use (express.urlencoded({extended:false}));
//using ejs as view engine
app.set ('view engine', 'ejs');
app.use (express.static("public"));


app.get ('/', (req, res) =>
{
    res.render('login');

});

app.get ('/signup', (req, res) =>
{
    res.render('signup');

});

app.post("/signup", async (req, res) => {
  try {
    await collection.create({
      name: req.body.username,
      password: req.body.password
    });

      res.redirect("/");
  } catch (err) {
    console.error(err);
    res.send("Signup failed");
  }
});






const port = 4000;
app.listen(port,() =>
{
    console.log(`Server is running on ${port}`)
}
)

