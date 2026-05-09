const prisma = require("../prismaClient");

exports.getAllIssues = async (req, res) => {
  try {
    const issues = await prisma.issue.findMany();
    res.json(issues);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getIssueById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const issue = await prisma.issue.findUnique({ where: { id } });
    if (!issue) return res.status(404).json({ error: "Issue not found" });
    res.json(issue);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createIssue = async (req, res) => {
  try {
    const { description, category, location, photoUrl } = req.body;
    const issue = await prisma.issue.create({
      data: { description, category, location, photoUrl, userId: 1 }
    });
    res.status(201).json(issue);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateIssueStatus = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const issue = await prisma.issue.update({
      where: { id },
      data: { status }
    });
    res.json(issue);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteIssue = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.issue.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const issueId = parseInt(req.params.id);
    const { content } = req.body;
    const comment = await prisma.comment.create({
      data: { content, issueId, userId: 1 }
    });
    res.status(201).json(comment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};