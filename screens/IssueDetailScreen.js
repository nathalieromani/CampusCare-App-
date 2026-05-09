import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
  TextInput,
  TouchableOpacity
} from 'react-native';
import { getIssue, updateIssueStatus, addComment } from '../services/api';

export default function IssueDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadIssue();
  }, [id]);

  const loadIssue = async () => {
    try {
      const data = await getIssue(id);
      setIssue(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load issue');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    try {
      await updateIssueStatus(id, newStatus);
      loadIssue();
      Alert.alert('Success', `Status updated to ${newStatus}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to update status');
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    
    setSubmitting(true);
    try {
      await addComment(id, newComment);
      setNewComment('');
      loadIssue();
    } catch (error) {
      Alert.alert('Error', 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return '#e74c3c';
      case 'IN_PROGRESS': return '#f39c12';
      case 'RESOLVED': return '#2ecc71';
      default: return '#95a5a6';
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3498db" />
      </View>
    );
  }

  if (!issue) {
    return (
      <View style={styles.center}>
        <Text>Issue not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.category}>{issue.category}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(issue.status) }]}>
            <Text style={styles.statusText}>{issue.status}</Text>
          </View>
        </View>

        <Text style={styles.location}>📍 {issue.location}</Text>
        <Text style={styles.date}>📅 {new Date(issue.createdAt).toLocaleString()}</Text>
        <Text style={styles.description}>{issue.description}</Text>

        <Text style={styles.sectionTitle}>Update Status:</Text>
        <View style={styles.statusButtons}>
          <TouchableOpacity
            style={[styles.statusBtn, { backgroundColor: '#e74c3c' }]}
            onPress={() => handleStatusUpdate('PENDING')}
          >
            <Text style={styles.statusBtnText}>Pending</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statusBtn, { backgroundColor: '#f39c12' }]}
            onPress={() => handleStatusUpdate('IN_PROGRESS')}
          >
            <Text style={styles.statusBtnText}>In Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statusBtn, { backgroundColor: '#2ecc71' }]}
            onPress={() => handleStatusUpdate('RESOLVED')}
          >
            <Text style={styles.statusBtnText}>Resolved</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Comments:</Text>
        {issue.comments && issue.comments.length > 0 ? (
          issue.comments.map((comment, index) => (
            <View key={index} style={styles.commentBox}>
              <Text style={styles.commentText}>{comment.content}</Text>
              <Text style={styles.commentDate}>{new Date(comment.createdAt).toLocaleString()}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.noComments}>No comments yet</Text>
        )}

        <View style={styles.addCommentSection}>
          <TextInput
            style={styles.commentInput}
            placeholder="Add a comment..."
            value={newComment}
            onChangeText={setNewComment}
            multiline
          />
          <TouchableOpacity style={styles.commentButton} onPress={handleAddComment} disabled={submitting}>
            <Text style={styles.commentButtonText}>Post</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    backgroundColor: 'white',
    margin: 15,
    padding: 15,
    borderRadius: 10
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  category: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498db'
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },
  location: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5
  },
  date: {
    fontSize: 12,
    color: '#95a5a6',
    marginBottom: 15
  },
  description: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 20,
    lineHeight: 24
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
    color: '#2c3e50'
  },
  statusButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  statusBtn: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: 'center'
  },
  statusBtnText: {
    color: 'white',
    fontWeight: 'bold'
  },
  commentBox: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10
  },
  commentText: {
    fontSize: 14,
    color: '#2c3e50'
  },
  commentDate: {
    fontSize: 10,
    color: '#95a5a6',
    marginTop: 5
  },
  noComments: {
    color: '#95a5a6',
    fontStyle: 'italic',
    marginBottom: 15
  },
  addCommentSection: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 20
  },
  commentInput: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 10
  },
  commentButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center'
  },
  commentButtonText: {
    color: 'white',
    fontWeight: 'bold'
  }
});