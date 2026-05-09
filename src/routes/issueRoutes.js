const express = require("express");
const controller = require("../controllers/issueController");
const router = express.Router();

router.get("/", controller.getAllIssues);
router.get("/:id", controller.getIssueById);
router.post("/", controller.createIssue);
router.put("/:id/status", controller.updateIssueStatus);
router.delete("/:id", controller.deleteIssue);
router.post("/:id/comments", controller.addComment);

module.exports = router;