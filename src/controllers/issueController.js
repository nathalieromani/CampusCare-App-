const supabase = require('../../supabase');

// Get all issues (for Facility Manager)
const getAllIssues = async (req, res) => {
    try {
        const { data: issues, error } = await supabase
            .from('issues')
            .select('*, users(name, email)')
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.json(issues);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get issue by ID
const getIssueById = async (req, res) => {
    try {
        const { id } = req.params;
        
        const { data: issue, error } = await supabase
            .from('issues')
            .select('*, users(name, email), comments(*)')
            .eq('id', id)
            .single();

        if (error) throw error;
        
        if (!issue) {
            return res.status(404).json({ error: "Issue not found" });
        }
        
        res.json(issue);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create new issue (Community Member)
const createIssue = async (req, res) => {
    try {
        const { description, category, location, photoUrl } = req.body;
        const userId = req.user.id;

        const { data: issue, error } = await supabase
            .from('issues')
            .insert([
                {
                    description: description,
                    category: category,
                    location: location,
                    photo_url: photoUrl,
                    user_id: userId,
                    status: 'pending'
                }
            ])
            .select()
            .single();

        if (error) throw error;
        
        res.status(201).json(issue);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update issue status
const updateIssueStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const { data: issue, error } = await supabase
            .from('issues')
            .update({ status: status })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        
        res.json(issue);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Assign issue to worker
const assignIssue = async (req, res) => {
    try {
        const { id } = req.params;
        const { workerId } = req.body;
        
        const { data: issue, error } = await supabase
            .from('issues')
            .update({ assigned_to: workerId })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        
        res.json(issue);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get my issues (for Community Member)
const getMyIssues = async (req, res) => {
    try {
        const userId = req.user.id;
        
        const { data: issues, error } = await supabase
            .from('issues')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        
        res.json(issues);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get assigned issues (for Worker)
const getAssignedIssues = async (req, res) => {
    try {
        const workerId = req.user.id;
        
        const { data: issues, error } = await supabase
            .from('issues')
            .select('*')
            .eq('assigned_to', workerId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        
        res.json(issues);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add comment to issue
const addComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { comment } = req.body;
        const workerId = req.user.id;
        
        const { data: newComment, error } = await supabase
            .from('comments')
            .insert([
                {
                    issue_id: id,
                    worker_id: workerId,
                    comment: comment
                }
            ])
            .select()
            .single();

        if (error) throw error;
        
        res.status(201).json(newComment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete issue
const deleteIssue = async (req, res) => {
    try {
        const { id } = req.params;
        
        const { error } = await supabase
            .from('issues')
            .delete()
            .eq('id', id);

        if (error) throw error;
        
        res.json({ message: "Issue deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllIssues,
    getIssueById,
    createIssue,
    updateIssueStatus,
    assignIssue,
    getMyIssues,
    getAssignedIssues,
    addComment,
    deleteIssue
};