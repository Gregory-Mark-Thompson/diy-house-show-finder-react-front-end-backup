import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router';
import * as hootService from '../services/hootService';

const CommentForm = ({ handleAddComment, match, history }) => {
  const [formData, setFormData] = useState({ text: '' });
  const hootId = match.params.hootId;
  const commentId = match.params.commentId;

  useEffect(() => {
    if (commentId) {
      const fetchComment = async () => {
        try {
          const hootData = await hootService.show(hootId);
          const comment = hootData.comments.find((c) => c._id === commentId);
          if (comment) {
            setFormData({ text: comment.text });
          }
        } catch (error) {
          console.error('Error fetching comment:', error);
        }
      };
      fetchComment();
    }
  }, [hootId, commentId]);

  const handleChange = (evt) => {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    try {
      if (commentId) {
        await hootService.updateComment(hootId, commentId, formData);
        history.push(`/hoots/${hootId}`);
      } else {
        await handleAddComment(formData);
        setFormData({ text: '' });
      }
    } catch (error) {
      console.error('Error submitting comment:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="text-input">Your comment:</label>
      <textarea
        required
        name="text"
        id="text-input"
        value={formData.text}
        onChange={handleChange}
      />
      <button type="submit">{commentId ? 'UPDATE COMMENT' : 'SUBMIT COMMENT'}</button>
    </form>
  );
};

export default withRouter(CommentForm);