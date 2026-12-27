const mongoose = require("mongoose");
const issuesSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "we should mention the issue title "],
    },
    description: String,
    location: String,
    category: String,
    status:{
        type : String,
        enum : ["open","in-progress","resolved"],
        default:"open"
    },
    priority:{
        type : String,
        enum : ["low","medium","high"],
        default:"medium"
    },
  },
  {
    timestamps: true,
  },
);
const Issue = mongoose.model("Issue", issuesSchema);
module.exports = Issue;
