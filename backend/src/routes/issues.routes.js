const express = require("express");
const router = express.Router();

const Issue = require("../models/issues.model");
router.get(["/", "/:id"], async (req, res) => {
  try {
    const issues = req.params.id
      ? await Issue.findById(req.params.id)
      : await Issue.find();

    if (req.params.id && !issues) {
      return res.status(404).json({
        message: "Issue not found",
      });
    }
    res.status(200).json({
      status: "success",
      data: issues,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        status: "fail",
        message: "Invalid id",
      });
    }
    res.status(500).json({
      message: err.message,
    });
  }
});
router.patch("/:id", async (req, res) => {
  try {
    const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!issue) {
      return res.status(404).json({
        message: "Issue not found",
      });
    }
    res.status(200).json({
      issue: issue,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        status: "fail",
        message: "Invalid id",
      });
    }

    res.status(500).json({
      message: err.message,
    });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "Issue deleted successfully",
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        status: "fail",
        message: "Invalid id",
      });
    }
    res.status(500).json({
      message: err.message,
    });
  }
});
router.post("/", async (req, res) => {
  try {
    const issue = await Issue.create(req.body);
    res.status(201).json(issue);
    console.log(issue);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;
