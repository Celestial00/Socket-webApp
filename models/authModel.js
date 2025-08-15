const mongo = require("mongoose");

const authSchema = new mongo.Schema({
  Uid: {
    type: String,
  },

  Name: {
    type: String,
  },

  Email: {
    type: String,
  },
  Password: {
    type: String,
  },

  Contacts: {
    type: Array,
  },
});

module.exports = mongo.model("user", authSchema);
