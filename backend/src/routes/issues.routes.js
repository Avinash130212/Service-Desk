const express = require("express");
const router = express.Router();

const Issue = require("../models/issues.model");
router.get(["/", "/:id"], async (req, res) => {
  try{

    const issues = req.params.id ? await  Issue.findById(req.params.id): await Issue.find();
    res.status(200).json({
      status: "success",
      data : issues,
    });
  }
catch(err){
  res.json({
    message: err.message
  });
}
});
router.patch("/:id",async (req,res)=>{
  try{

    const issue = await Issue.findByIdAndUpdate(req.params.id,req.body,{
      new : true,runValidators:true
    });
    res.status(200).json({
      issue:issue
    })
  }
  catch(err){
    res.json({
      message:err.message
    });
  }
});
router.delete("/:id",async (req,res)=>{
  try{

    await Issue.findByIdAndDelete(req.params.id);
    res.status(200).json({
      status : "succeeded"
    })
  }
  catch(err){
    res.json({
      message:err.message
    });
  }
});
router.post("/", async (req, res) => {
  try {
    const issue = await Issue.create(req.body);
    res.status(201).json(issue);
    console.log(issue);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;
