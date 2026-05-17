const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
    getAllIssues,
    getIssueById,
    createIssue,
    updateIssueStatus,
    assignIssue,
    getMyIssues,
    getAssignedIssues,
    addComment,
    deleteIssue
} = require('../controllers/issueController');

// All routes require authentication
router.use(authMiddleware);

router.get('/', getAllIssues);
router.get('/my-issues', getMyIssues);
router.get('/assigned-to-me', getAssignedIssues);
router.get('/:id', getIssueById);
router.post('/', createIssue);
router.put('/:id/status', updateIssueStatus);
router.put('/:id/assign', assignIssue);
router.post('/:id/comments', addComment);
router.delete('/:id', deleteIssue);

module.exports = router;