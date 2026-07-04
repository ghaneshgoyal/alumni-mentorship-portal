import React, { useState } from 'react';

export default function ForumPost({ post }) {
  const [likes, setLikes] = useState(post.likes);
  const [voteType, setVoteType] = useState(null); 
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post.comments);
  const [activeReplyBox, setActiveReplyBox] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleVote = (type) => {
    if (voteType === type) {
      setLikes(type === 'up' ? likes - 1 : likes + 1);
      setVoteType(null);
    } else {
      let currentLikes = likes;
      if (voteType === 'up') currentLikes -= 1;
      if (voteType === 'down') currentLikes += 1;

      setLikes(type === 'up' ? currentLikes + 1 : currentLikes - 1);
      setVoteType(type);
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      author: "You (NSUT Student)",
      text: commentText,
      replies: []
    };

    setComments([...comments, newComment]);
    setCommentText('');
  };

  const handleAddReply = (e, commentId, mentionAuthor = "") => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const updatedComments = comments.map(comment => {
      if (comment.id === commentId) {
        const currentReplies = comment.replies || [];
        const finalReplyText = mentionAuthor ? `@${mentionAuthor} ${replyText}` : replyText;
        
        const newReply = {
          id: Date.now(),
          author: "You (NSUT Student)",
          text: finalReplyText
        };
        return { ...comment, replies: [...currentReplies, newReply] };
      }
      return comment;
    });

    setComments(updatedComments);
    setReplyText('');
    setActiveReplyBox(null);
  };

  return (
    <div className="discussion-card">
      <div className="vote-container">
        <button 
          className={`vote-btn up ${voteType === 'up' ? 'active' : ''}`} 
          onClick={() => handleVote('up')}
        >
          ▲
        </button>
        <span className={`vote-count ${voteType ? voteType : ''}`}>{likes}</span>
        <button 
          className={`vote-btn down ${voteType === 'down' ? 'active' : ''}`} 
          onClick={() => handleVote('down')}
        >
          ▼
        </button>
      </div>

      <div className="discussion-body">
        <div className="discussion-header">
          <span className="discussion-tag">{post.tag}</span>
          <span className="discussion-meta">Posted by {post.author}</span>
        </div>
        
        <h2 className="discussion-title">{post.title}</h2>
        
        <div className="discussion-footer">
          <button 
            className="comment-toggle-btn" 
            onClick={() => setShowComments(!showComments)}
          >
            💬 {comments.length} Comments {showComments ? '▲' : '▼'}
          </button>
        </div>

        {showComments && (
          <div className="comments-wrapper">
            {comments.map(comment => (
              <div key={comment.id} className="comment-item-box">
                <div className="comment-main-content">
                  <div className="thread-line"></div>
                  <div className="comment-text-area">
                    <div className="comment-user-meta">
                      <strong>{comment.author}</strong>
                    </div>
                    <p>{comment.text}</p>
                    <button 
                      className="inline-reply-btn"
                      onClick={() => setActiveReplyBox(activeReplyBox?.id === comment.id ? null : { id: comment.id, mention: comment.author })}
                    >
                      💬 Reply
                    </button>
                  </div>
                </div>

                {comment.replies && comment.replies.map(reply => (
                  <div key={reply.id} className="comment-reply-nested">
                    <div className="thread-line secondary"></div>
                    <div className="comment-text-area">
                      <div className="comment-user-meta">
                        <strong>{reply.author}</strong>
                      </div>
                      <p>{reply.text}</p>
                      <button 
                        className="inline-reply-btn"
                        onClick={() => setActiveReplyBox({ id: comment.id, mention: reply.author })}
                      >
                        💬 Reply
                      </button>
                    </div>
                  </div>
                ))}

                {activeReplyBox && activeReplyBox.id === comment.id && (
                  <form onSubmit={(e) => handleAddReply(e, comment.id, activeReplyBox.mention)} className="nested-reply-form">
                    <input 
                      type="text" 
                      placeholder={`Reply to ${activeReplyBox.mention}...`} 
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    />
                    <button type="submit">Reply</button>
                  </form>
                )}
              </div>
            ))}

            <form onSubmit={handleAddComment} className="main-comment-form">
              <textarea 
                placeholder="What are your thoughts?" 
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows="2"
              />
              <button type="submit">Comment</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}