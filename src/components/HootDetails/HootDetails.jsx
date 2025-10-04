import React, { useState, useEffect, useContext } from 'react';
import { Link, withRouter } from 'react-router';
import * as hootService from '../services/hootService';
import { UserContext } from '../contexts/UserContext';
import CommentForm from './CommentForm';

const Comment = ({ comment, user, hootId, handleDeleteComment, history }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);

  const handleAddReply = async (commentFormData) => {
    const newComment = await hootService.createComment(hootId, {
      ...commentFormData,
      parentId: comment._id,
    });
    setShowReplyForm(false);
    return newComment;
  };

  return (
    <article style={{ marginLeft: comment.parentId ? '20px' : '0' }}>
      <header>
        <p>
          {`${comment.author?.username || 'Unknown'} posted on
          ${new Date(comment.createdAt).toLocaleDateString()}`}
        </p>
        {comment.author?._id === user?._id && (
          <>
            <Link to={`/hoots/${hootId}/comments/${comment._id}/edit`}>Edit</Link>
            <button onClick={() => handleDeleteComment(comment._id)}>Delete</button>
          </>
        )}
      </header>
      <p>{comment.text}</p>
      <button onClick={() => setShowReplyForm(!showReplyForm)}>
        {showReplyForm ? 'Cancel' : 'Reply'}
      </button>
      {showReplyForm && <CommentForm handleAddComment={handleAddReply} />}
      {comment.replies?.length > 0 && (
        <div>
          {comment.replies.map((reply) => (
            <Comment
              key={reply._id}
              comment={reply}
              user={user}
              hootId={hootId}
              handleDeleteComment={handleDeleteComment}
              history={history}
            />
          ))}
        </div>
      )}
    </article>
  );
};

const HootDetails = ({ match, handleDeleteHoot, history }) => {
  const hootId = match.params.hootId;
  const { user } = useContext(UserContext);
  const [hoot, setHoot] = useState(null);

  useEffect(() => {
    const fetchHoot = async () => {
      try {
        const hootData = await hootService.show(hootId);
        setHoot(hootData);
      } catch (error) {
        console.error('Error fetching hoot:', error);
        setHoot(null);
      }
    };
    fetchHoot();
  }, [hootId]);

  const handleAddComment = async (commentFormData) => {
    try {
      const newComment = await hootService.createComment(hootId, commentFormData);
      setHoot({ ...hoot, comments: [...hoot.comments, newComment] });
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await hootService.deleteComment(hootId, commentId);
      const updatedHoot = await hootService.show(hootId);
      setHoot(updatedHoot);
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  if (!hoot) return <main>Loading...</main>;

  const buildCommentTree = (comments) => {
    const commentMap = {};
    const tree = [];
    comments.forEach((comment) => {
      comment.replies = comment.replies || [];
      commentMap[comment._id] = comment;
    });
    comments.forEach((comment) => {
      if (comment.parentId && commentMap[comment.parentId]) {
        commentMap[comment.parentId].replies.push(comment);
      } else {
        tree.push(comment);
      }
    });
    return tree;
  };

  const visibleComments = buildCommentTree(hoot.comments);

  return (
    <main>
      <section>
        <header>
          <p>{hoot.category.toUpperCase()}</p>
          <h1>{hoot.title}</h1>
          <p>
            {`${hoot.author?.username || 'Unknown'} posted on
            ${new Date(hoot.createdAt).toLocaleDateString()}`}
          </p>
          {hoot.author?._id === user?._id && (
            <>
              <Link to={`/hoots/${hootId}/edit`}>Edit</Link>
              <button onClick={() => handleDeleteHoot(hootId)}>Delete</button>
            </>
          )}
        </header>
        <p>{hoot.text}</p>
      </section>
      <section>
        <h2>Comments</h2>
        <CommentForm handleAddComment={handleAddComment} />
        {!visibleComments.length && <p>No comments available.</p>}
        {visibleComments.map((comment) => (
          <Comment
            key={comment._id}
            comment={comment}
            user={user}
            hootId={hootId}
            handleDeleteComment={handleDeleteComment}
            history={history}
          />
        ))}
      </section>
    </main>
  );
};

export default withRouter(HootDetails);