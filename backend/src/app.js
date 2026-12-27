const express = require("express");
const app = express();
const IssueRouter = require('./routes/issues.routes');
app.use(express.json());
app.use("/api/v1/issues",IssueRouter);
// app.get("/api/v1/issues", (req, res) => {
//   res.json({
//     status: "success",
//     message: "ServiceDesk api is running",
//   });
// });
module.exports = app;
