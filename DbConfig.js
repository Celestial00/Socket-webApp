const mongoose = require("mongoose");

module.exports = ConnectDatabase = () => {
  try {
    mongoose.connect("mongodb://localhost:27017/Socket");
    console.log("Connected to Database");
  } catch (error) {
    console.log("Db Error: ", error.message);
  }
};
