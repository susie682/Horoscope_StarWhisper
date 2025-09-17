import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import '../styles/ForumStyle/ForumBox.css'; // Updated path to the styles folder
import { useAuth } from "../context/AuthContext.jsx";

const API_URL = 'http://localhost:3008/api/forum';

const ForumBox = () => {
  const [threads, setThreads] = useState([]);
  const [newThread, setNewThread] = useState({ title: '', body: '' });
  const [comments, setComments] = useState({}); // threadId -> comment text
  const { token, user } = useAuth(); // Get token and user from AuthContext
  const [currentUsername, setCurrentUsername] = useState('');

  // Load all threads and set current username
  useEffect(() => {
    fetchThreads();
    
    // Get current username from either context or localStorage - prefer nickName over firstName
    const username = user?.nickName || user?.firstName || localStorage.getItem('nickName') || localStorage.getItem('firstName') || 'Anonymous';
    setCurrentUsername(username);
    
    console.log("Forum loaded with user:", username);
    console.log("Auth token:", token || localStorage.getItem('token'));
  }, [user, token]);

  const fetchThreads = async () => {
    try {
      const res = await axios.get(`${API_URL}/threads`);
      setThreads(res.data);
    } catch (err) {
      console.error('Failed to load threads:', err);
    }
  };

  const handlePostThread = async () => {
    if (!newThread.title || !newThread.body) return alert('Title and body are required');
    try {
      // Get token from context or localStorage
      const authToken = token || localStorage.getItem('token');
      const config = authToken ? { headers: { Authorization: `Bearer ${authToken}` } } : {};
      
      // Create thread with temporary local username display
      const threadWithLocalAuthor = { ...newThread };
      
      const response = await axios.post(`${API_URL}/threads`, threadWithLocalAuthor, config);
      setNewThread({ title: '', body: '' });
      
      // Add the new thread to the state immediately with the current username
      // This provides immediate feedback to the user without waiting for a refresh
      const newThreadData = response.data;
      newThreadData.author = currentUsername; // Set the author locally
      
      setThreads(prevThreads => [newThreadData, ...prevThreads]);
    } catch (err) {
      console.error('Failed to post thread:', err);
    }
  };

  const handlePostComment = async (threadId) => {
    if (!comments[threadId]) return alert('Comment cannot be empty');
    try {
      // Get token from context or localStorage
      const authToken = token || localStorage.getItem('token');
      const config = authToken ? { headers: { Authorization: `Bearer ${authToken}` } } : {};
      
      const response = await axios.post(`${API_URL}/threads/${threadId}/comments`, { content: comments[threadId] }, config);
      setComments(prev => ({ ...prev, [threadId]: '' }));
      
      // Update the thread in the state immediately with the new comment
      // This avoids needing to refresh to see the new comment
      const updatedComment = response.data;
      updatedComment.author = currentUsername; // Set the author locally
      
      setThreads(prevThreads => 
        prevThreads.map(thread => {
          if (thread._id === threadId) {
            return {
              ...thread,
              comments: [...(thread.comments || []), { 
                content: comments[threadId],
                author: currentUsername,
                createdAt: new Date().toISOString()
              }]
            };
          }
          return thread;
        })
      );
    } catch (err) {
      console.error('Failed to post comment:', err);
    }
  };

  return (
    <div className="forum-box">
      <h2 className="forum-title">Cosmic Forum</h2>

      {/* New Thread Form */}
      <div className="create-thread-form">
        <h4 className="form-title">Create New Thread</h4>
        <input
          type="text"
          placeholder="Title"
          value={newThread.title}
          onChange={(e) => setNewThread({ ...newThread, title: e.target.value })}
        />
        <textarea
          placeholder="Share your cosmic thoughts..."
          value={newThread.body}
          onChange={(e) => setNewThread({ ...newThread, body: e.target.value })}
          rows="4"
        />
        <button onClick={handlePostThread}>Post Thread</button>
      </div>

      {/* Thread List */}
      <div className="thread-list">
        {threads.length === 0 ? (
          <div className="empty-state">
            <p>No threads yet. Be the first to start a cosmic conversation!</p>
          </div>
        ) : (
          threads.map(thread => (
            <div key={thread._id} className="thread-card">
              <h3>{thread.title}</h3>
              <p>{thread.body}</p>
              <small>Posted by: <strong>{thread.author || 'Anonymous'}</strong> on {new Date(thread.createdAt).toLocaleString()}</small>

              <div className="comments-section">
                <h5>Comments</h5>
                {thread.comments && thread.comments.length > 0 ? (
                  <ul>
                    {thread.comments.map((comment, index) => (
                      <li key={index}>
                        <strong>{comment.author || 'Anonymous'}:</strong> {comment.content}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No comments yet.</p>
                )}

                {/* Add Comment */}
                <div className="comment-form">
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={comments[thread._id] || ''}
                    onChange={(e) => setComments(prev => ({ ...prev, [thread._id]: e.target.value }))}
                  />
                  <button onClick={() => handlePostComment(thread._id)}>Comment</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ForumBox;










