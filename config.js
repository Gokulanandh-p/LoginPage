const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/Login")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));


const LoginSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  }
});


const collection = mongoose.model("users", LoginSchema);


module.exports = collection;



